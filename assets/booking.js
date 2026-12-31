(function () {
 'use strict';
 const app = document.querySelector('[data-native-booking]');
 if (!app || !window.ClinicBookingCore) return;
 const core = window.ClinicBookingCore;
 const find = selector => app.querySelector(selector);
 const calendar = find('[data-booking-days]');
 const monthTitle = find('[data-booking-month]');
 const dateTitle = find('[data-booking-date]');
 const status = find('[data-booking-status]');
 const formStatus = find('[data-booking-form-status]');
 const slotList = find('[data-booking-slots]');
 const form = find('[data-booking-form]');
 const result = find('[data-booking-result]');
 const submit = form.querySelector('button[type="submit"]');
 const today = core.dateKey(Date.now()), lastDay = core.addDays(today, Math.min(120, Math.max(1, parseInt(app.dataset.bookingHorizon, 10) || 21)));
 // Slots need 24 hours of notice, so today never has one: start on the next clinic day.
 const bookable = day => day > today && day <= lastDay && core.isClinicDay(day);
 const nextBookable = day => { let next = core.addDays(day, 1); while (next <= lastDay && !bookable(next)) next = core.addDays(next, 1); return next <= lastDay ? next : null; };
 const SEARCH_DAYS = 15;
 // Days asked for at the same time while looking for the first one with times.
 const PARALLEL_DAYS = 4;
 let selectedDay = nextBookable(today) || today, month = selectedDay.slice(0, 7), selectedSlot = null, slots = [];
 let requestNumber = 0, availabilityRequest, submitting = false, bookingLocked = false, requestKey;
 let slotsLoadedAt = 0;
 const FRESH_SLOT_AGE = 8 * 60 * 1000;
 let humanToken = '', humanWidget = null;
 const needsHumanCheck = !!app.dataset.turnstileSitekey;
 const thanksTarget = core.confirmationTarget(app.dataset.bookingThanks, window.location.href);
 function resetHumanCheck() {
  humanToken = '';
  if (humanWidget !== null) window.turnstile?.reset(humanWidget);
 }
 if (needsHumanCheck) {
  const challengeScript = document.createElement('script');
  challengeScript.src = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';
  challengeScript.async = true;
  challengeScript.onload = () => {
   humanWidget = window.turnstile.render(find('[data-booking-human]'), {
    sitekey: app.dataset.turnstileSitekey, action: 'appointment',
    callback: token => { humanToken = token; },
    'expired-callback': () => { humanToken = ''; },
    'error-callback': () => { humanToken = ''; setStatus('No pudimos verificar el formulario. Recarga la página o llama al consultorio.'); }
   });
  };
  challengeScript.onerror = () => setStatus('No pudimos cargar la verificación. Recarga la página o llama al consultorio.');
  document.head.append(challengeScript);
 }
 let endpoint = null;
 const rawEndpoint = app.dataset.bookingEndpoint.trim();
 if (rawEndpoint) {
  try {
   const parsed = new URL(rawEndpoint);
   if (parsed.protocol === 'https:' && !parsed.username && !parsed.password && !parsed.search && !parsed.hash) endpoint = parsed.href.replace(/\/$/, '');
  } catch {}
 }
 const longDate = day => new Intl.DateTimeFormat('es-MX', { dateStyle: 'full', timeZone: 'UTC' }).format(core.parseDay(day));
 const timeLabel = start => new Intl.DateTimeFormat('es-MX', { timeZone: core.ZONE, hour: '2-digit', minute: '2-digit', hour12: false }).format(new Date(start));
 const setStatus = text => { (form.hidden ? status : (formStatus || status)).textContent = text; };
 const clearSelection = () => {
  selectedSlot = null; requestKey = null; form.hidden = true; result.hidden = true;
  if (formStatus) formStatus.textContent = '';
  submit.disabled = false;
 };
 function renderMonth(focusDay) {
  monthTitle.textContent = new Intl.DateTimeFormat('es-MX', { month: 'long', year: 'numeric', timeZone: 'UTC' }).format(core.parseDay(`${month}-01`));
  find('[data-booking-prev]').disabled = month <= today.slice(0, 7);
  find('[data-booking-next]').disabled = month >= lastDay.slice(0, 7);
  calendar.replaceChildren();
  const inRange = core.monthCells(month).filter(day => day.startsWith(month) && bookable(day));
  const active = focusDay || (selectedDay.startsWith(month) ? selectedDay : inRange[0]);
  for (const day of core.monthCells(month)) {
   if (!day.startsWith(month)) {
    const spacer = document.createElement('span'); spacer.setAttribute('aria-hidden', 'true'); calendar.append(spacer); continue;
   }
   const button = document.createElement('button');
   button.type = 'button'; button.dataset.bookingDay = day;
   button.textContent = String(Number(day.slice(-2)));
   button.setAttribute('aria-label', longDate(day));
   button.setAttribute('aria-pressed', String(day === selectedDay));
   if (day === today) button.setAttribute('aria-current', 'date');
   button.disabled = !bookable(day);
   button.tabIndex = day === active && !button.disabled ? 0 : -1;
   calendar.append(button);
  }
  if (focusDay) calendar.querySelector(`[data-booking-day="${focusDay}"]`)?.focus({ preventScroll: true });
 }
 async function fetchDay(day, controller) {
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  try {
   const response = await fetch(`${endpoint}/availability?date=${encodeURIComponent(day)}`, { signal: controller.signal, credentials: 'omit', cache: 'no-store', headers: { Accept: 'application/json' } });
   if (!response.ok) throw new Error('Availability unavailable');
   return { day, slots: core.validateSlots(await response.json(), day), loadedAt: Date.now() };
  } finally { window.clearTimeout(timeout); }
 }
 // searchAhead: how many more clinic days to try when a day has no times (0 = only this day).
 async function loadAvailability(searchAhead = 0, advanced = false) {
  const ownRequest = ++requestNumber;
  availabilityRequest?.abort(); availabilityRequest = new AbortController();
  const controller = availabilityRequest;
  clearSelection(); slots = []; slotList.replaceChildren();
  dateTitle.textContent = longDate(selectedDay);
  if (!endpoint) {
   setStatus('Elige el día que prefieras y envía tu solicitud. El consultorio te confirmará el horario.'); return;
  }
  setStatus(advanced ? 'Buscando el próximo día con horarios…' : 'Consultando horarios disponibles…'); slotList.setAttribute('aria-busy', 'true');
  const days = [selectedDay];
  while (days.length <= searchAhead) { const day = nextBookable(days[days.length - 1]); if (!day) break; days.push(day); }
  const lookups = [];
  const startLookup = () => {
   if (lookups.length === days.length) return;
   const lookup = fetchDay(days[lookups.length], controller);
   lookup.catch(() => {}); // Errors count only if that day is reached below.
   lookups.push(lookup);
  };
  try {
   for (let i = 0; i < Math.min(PARALLEL_DAYS, days.length); i++) startLookup();
   let found;
   // Read the answers in date order, so the earliest day with times always wins.
   for (let i = 0; i < days.length; i++) {
    found = await lookups[i];
    if (ownRequest !== requestNumber) return;
    if (found.slots.length) break;
    startLookup();
    if (i === 0 && days.length > 1) setStatus('Buscando el próximo día con horarios…');
   }
   controller.abort(); // The remaining days are no longer needed.
   if (found.day !== days[0]) {
    // Land patients on real times, not on an empty day.
    advanced = true; selectedDay = found.day; month = found.day.slice(0, 7);
    dateTitle.textContent = longDate(found.day); renderMonth();
   }
   slots = found.slots; slotsLoadedAt = found.loadedAt;
   if (!slots.length) {
    const next = nextBookable(found.day);
    setStatus(next ? 'No quedan horarios este día.' : 'No hay horarios disponibles en las próximas semanas. Llama al consultorio para agendar.');
    if (next) {
     const more = document.createElement('button'); more.type = 'button'; more.className = 'booking-next-day'; more.dataset.bookingFindNext = '';
     more.textContent = 'Ver el siguiente día con horarios';
     slotList.append(more);
    }
    return;
   }
   setStatus(advanced ? 'Este es el próximo día con horarios. Elige una hora (Ciudad de México) o cambia la fecha en el calendario.' : 'Selecciona un horario. Hora de Ciudad de México.');
   for (const slot of slots) {
    const button = document.createElement('button'); button.type = 'button'; button.dataset.bookingSlot = slot.id;
    button.textContent = timeLabel(slot.start); button.setAttribute('aria-pressed', 'false');
    slotList.append(button);
   }
  } catch (error) {
   if (ownRequest !== requestNumber) return;
   setStatus('No pudimos consultar la agenda. Intenta con otra fecha o solicita tu cita por WhatsApp.');
  } finally {
   if (ownRequest === requestNumber) slotList.removeAttribute('aria-busy');
  }
 }
 calendar.addEventListener('click', event => {
  const button = event.target.closest('[data-booking-day]');
  if (!button || button.disabled || submitting || bookingLocked) return;
  selectedDay = button.dataset.bookingDay; renderMonth(); loadAvailability();
 });
 calendar.addEventListener('keydown', event => {
  const button = event.target.closest('[data-booking-day]');
  if (!button || submitting || bookingLocked) return;
  const movement = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
  if (!(event.key in movement)) return;
  event.preventDefault(); let day = core.addDays(button.dataset.bookingDay, movement[event.key]);
  // Skip weekends so the arrows keep moving between days that can be booked.
  while (day > today && day <= lastDay && !bookable(day)) day = core.addDays(day, Math.sign(movement[event.key]));
  if (!bookable(day)) return;
  month = day.slice(0, 7); renderMonth(day);
 });
 for (const [selector, step] of [['[data-booking-prev]', -1], ['[data-booking-next]', 1]]) {
  find(selector).addEventListener('click', () => {
   if (submitting || bookingLocked) return;
   const nextMonth = core.shiftMonth(month, step);
   if (nextMonth < today.slice(0, 7) || nextMonth > lastDay.slice(0, 7)) return;
   month = nextMonth; renderMonth();
  });
 }
 slotList.addEventListener('click', event => {
  if (event.target.closest('[data-booking-find-next]')) {
   const next = nextBookable(selectedDay);
   if (!next || submitting || bookingLocked) return;
   selectedDay = next; month = next.slice(0, 7); renderMonth(); loadAvailability(SEARCH_DAYS - 1, true); return;
  }
  const button = event.target.closest('[data-booking-slot]');
  if (!button || submitting || bookingLocked) return;
  selectedSlot = slots.find(slot => slot.id === button.dataset.bookingSlot);
  if (!selectedSlot) return;
  requestKey = crypto.randomUUID();
  slotList.querySelectorAll('button').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  find('[data-booking-selection]').textContent = `${longDate(selectedDay)}, ${timeLabel(selectedSlot.start)}. Hora de Ciudad de México.`;
  result.hidden = true; form.hidden = false;
  if (formStatus) formStatus.textContent = '';
 });
 // Renew the signed slot shortly before its ten-minute server expiry. No POST
 // has been sent here; temporary lookup failures are safe to retry.
 async function refreshSelectedSlot() {
  if (Date.now() - slotsLoadedAt < FRESH_SLOT_AGE) return true;
  const controller = new AbortController();
  const timeout = window.setTimeout(() => controller.abort(), 12000);
  setStatus('Comprobando que tu horario siga disponible…');
  try {
   const response = await fetch(`${endpoint}/availability?date=${encodeURIComponent(selectedDay)}`, { signal: controller.signal, credentials: 'omit', cache: 'no-store', headers: { Accept: 'application/json' } });
   if (!response.ok) throw new Error('Availability unavailable');
   const freshSlots = core.validateSlots(await response.json(), selectedDay);
   const freshSlot = freshSlots.find(slot => Date.parse(slot.start) === Date.parse(selectedSlot.start));
   if (!freshSlot) {
    submitting = false;
    await loadAvailability();
    setStatus('Ese horario ya no está disponible. Elige otro; conservamos los datos que escribiste.');
    return false;
   }
   // The key stays stable for this selection. The refreshed ID has not been submitted yet.
   const previousId = selectedSlot.id;
   selectedSlot = freshSlot;
   slots = slots.map(slot => slot.id === previousId ? freshSlot : slot);
   const selectedButton = Array.from(slotList.querySelectorAll('button')).find(button => button.dataset.bookingSlot === previousId);
   if (selectedButton) selectedButton.dataset.bookingSlot = freshSlot.id;
   // Other displayed slots still have their original IDs. Refresh again after selection.
   return true;
  } catch {
   setStatus('No pudimos comprobar el horario. Intenta confirmar de nuevo; tus datos se conservaron.');
   return false;
  } finally { window.clearTimeout(timeout); }
 }
 form.addEventListener('submit', async event => {
  event.preventDefault();
  if (submitting || bookingLocked || !endpoint || !selectedSlot || !form.reportValidity()) return;
  if (form.elements.namedItem('privacy')?.checked !== true) return;
  if (needsHumanCheck && !humanToken) { setStatus('Completa la verificación del formulario antes de confirmar.'); return; }
  const surname = form.elements.namedItem('surname');
  const name = form.elements.namedItem('name'), phone = form.elements.namedItem('phone'), email = form.elements.namedItem('email');
  name.setCustomValidity(name.value.trim().length >= 2 ? '' : 'Escribe tu nombre.');
  surname.setCustomValidity(surname.value.trim().length >= 2 ? '' : 'Escribe tus apellidos.');
  phone.setCustomValidity(/^\+?[\d\s()-]+$/.test(phone.value.trim()) && /^\d{10,15}$/.test(phone.value.replace(/\D/g, '')) ? '' : 'Escribe un teléfono de contacto válido.');
  if (!form.reportValidity()) return;
  submitting = true; submit.disabled = true; form.setAttribute('aria-busy', 'true');
  const patient = { name: name.value.trim(), surname: surname.value.trim(), phone: phone.value.trim(), email: email.value.trim() };
  if (!await refreshSelectedSlot()) { submitting = false; submit.disabled = false; form.removeAttribute('aria-busy'); return; }
  if (needsHumanCheck && !humanToken) { submitting = false; submit.disabled = false; form.removeAttribute('aria-busy'); setStatus('Completa la verificación del formulario antes de confirmar. Tus datos se conservaron.'); return; }
  setStatus('Enviando tu solicitud de reserva…');
  const slot = selectedSlot;
  const bookingController = new AbortController();
  const bookingTimeout = window.setTimeout(() => bookingController.abort(), needsHumanCheck ? 75000 : 20000);
  try {
   const response = await fetch(`${endpoint}/appointments`, { method: 'POST', signal: bookingController.signal, credentials: 'omit', cache: 'no-store', headers: { 'Content-Type': 'application/json', Accept: 'application/json', 'Idempotency-Key': requestKey }, body: JSON.stringify({ slotId: slot.id, patient, privacyAccepted: true, source: window.IvanVisitSource?.current() || 'sin_dato', ...(needsHumanCheck ? { humanToken } : {}) }) });
   if (response.status === 422) {
    const problem = await response.json().catch(() => ({}));
    if (problem.error === 'idempotency_key_reused') { bookingLocked = true; setStatus('No pudimos verificar la confirmación. Contacta al consultorio antes de volver a enviar la solicitud.'); return; }
    slotsLoadedAt = 0; resetHumanCheck(); submit.disabled = false;
    setStatus('Revisa tus datos y completa de nuevo la verificación antes de confirmar. Tus datos se conservaron.'); return;
   }
   if (response.status === 409) { resetHumanCheck(); submitting = false; await loadAvailability(); setStatus('Ese horario acaba de ocuparse. Selecciona otro horario disponible; tus datos se conservaron.'); return; }
   if (!response.ok) throw new Error('Reservation not confirmed');
   const payload = await response.json();
   if (!core.confirmedBooking(payload, slot)) throw new Error('Invalid confirmation');
   find('[data-booking-reference]').textContent = payload.reference;
   find('[data-booking-confirmed-date]').textContent = `${longDate(selectedDay)}, ${timeLabel(slot.start)}.`;
   form.reset(); form.hidden = true; slotList.replaceChildren();
   result.hidden = false; result.focus({ preventScroll: true });
   bookingLocked = true;
   setStatus('Tu cita está confirmada.');
   if (payload.cancellationUrl) {
    try {
     const manage=new URL(payload.cancellationUrl);
     if(manage.origin===window.location.origin && manage.pathname==='/cancelar-cita/' && !manage.search && /^[A-Za-z0-9_-]{1,1400}\.[a-f0-9]{64}$/.test(manage.hash.slice(1))) window.sessionStorage.setItem('ivan_cancel_url',manage.href);
    } catch { /* The invitation also contains the private cancellation link. */ }
   }
   try {
    window.sessionStorage.setItem('ivan_booking_confirmation_v1', JSON.stringify({ version: 1, expires: Date.now() + 30 * 60 * 1000 }));
   } catch { /* Confirmation works even when optional measurement storage is blocked. */ }
   if (thanksTarget) window.location.assign(thanksTarget);
  } catch {
   bookingLocked = true;
   setStatus('No pudimos verificar la confirmación. Contacta al consultorio antes de volver a enviar la solicitud.');
   // Keep resubmission disabled after an uncertain response to avoid duplicate bookings.
  } finally { window.clearTimeout(bookingTimeout); submitting = false; form.removeAttribute('aria-busy'); }
 });
 form.addEventListener('input', event => event.target.setCustomValidity?.(''));
 if (endpoint) find('.booking-pending').hidden = true;
 app.hidden = false; renderMonth(); loadAvailability(SEARCH_DAYS);
})();
