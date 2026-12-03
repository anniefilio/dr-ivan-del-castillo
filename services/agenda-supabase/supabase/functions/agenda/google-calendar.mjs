import { cancellationUrl } from './cancellation.mjs';
// Server-side adapter. Never import this module into a public page.
const ZONE = 'America/Mexico_City';
const HOUR = 3600000;
const OFFICE_EMAIL = 'info@drcolumnavertebral.com';
export class GoogleCalendarError extends Error {
  constructor(status, code) { super(code); this.status = status; this.code = code; }
}
const escapeHtml = text => String(text).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const requireValue =(ok, status = 503, code = 'not_configured') => {
  if (!ok) throw new GoogleCalendarError(status, code);
};
export function googleConfiguration(env) {
  let busyIds;
  try { busyIds = JSON.parse(env.GOOGLE_CALENDAR_BUSY_IDS); } catch { busyIds = null; }
  // Explicit IDs, never a guessed account or the ambiguous "primary" alias.
  const validId = id => typeof id === 'string' && id.length > 3 && id.length <= 1024 && id !== 'primary' && !/[\s\u0000-\u001f]/.test(id);
  requireValue(validId(env.GOOGLE_CALENDAR_ID) && Array.isArray(busyIds) && busyIds.length >= 1 && busyIds.length <= 10 && busyIds.every(validId));
  requireValue(new Set(busyIds).size === busyIds.length && busyIds.includes(env.GOOGLE_CALENDAR_ID));
  requireValue(['GOOGLE_CLIENT_ID', 'GOOGLE_CLIENT_SECRET', 'GOOGLE_REFRESH_TOKEN'].every(k => typeof env[k] === 'string' && !!env[k].trim()));
  return { calendarId: env.GOOGLE_CALENDAR_ID, busyIds, duration: 60 };
}
// How far ahead patients can book (days after today, Mexico City date).
export const HORIZON_DAYS = 60;
export function googleSlotStarts(day, now = Date.now()) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(day)) return [];
  const first = new Date(`${day}T11:00:00-06:00`);
  if (!Number.isFinite(+first) || first.toISOString().slice(0, 10) !== day || [0, 6].includes(first.getUTCDay())) return [];
  // In the current Mexico City rules the offset is UTC-06 throughout the year.
  const lastDate = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(now));
  const horizon = new Date(`${lastDate}T12:00:00Z`); horizon.setUTCDate(horizon.getUTCDate() + HORIZON_DAYS);
  if (day > horizon.toISOString().slice(0, 10)) return [];
  return Array.from({ length: 9 }, (_, n) => +first + n * HOUR)
    .filter(start => start >= now + 24 * HOUR).map(start => new Date(start).toISOString());
}
export function createGoogleProvider({ env, fetcher = fetch, now = () => Date.now() }) {
  let accessToken, validUntil = 0;
  // Diagnostics name the step and Google's error code only: never tokens, IDs or patient data.
  const step = url => url.includes('oauth2') ? 'token' : url.includes('freeBusy') ? 'freebusy' : 'events';
  async function request(url, options = {}) {
    try {
      const response = await fetcher(url, { ...options, redirect: 'error', signal: AbortSignal.timeout(8000) });
      if (!response.ok) {
        if (response.status !== 409) {
          let reason = '';
          try { const e = JSON.parse((await response.text()).slice(0, 4096)); reason = typeof e.error === 'string' ? e.error : e.error?.errors?.[0]?.reason || e.error?.status || ''; } catch {}
          console.error(JSON.stringify({ google: step(url), status: response.status, reason: String(reason).replace(/[^\w.-]/g, '').slice(0, 64) }));
        }
        throw new GoogleCalendarError(response.status === 409 ? 409 : 502, response.status === 409 ? 'event_exists' : 'provider_unavailable');
      }
      const reader = response.body?.getReader(); let size = 0; const chunks = [];
      if (reader) while (true) {
        const { done, value } = await reader.read(); if (done) break;
        size += value.length;
        if (size > 1048576) { await reader.cancel(); throw new Error('large_response'); }
        chunks.push(value);
      }
      const bytes = new Uint8Array(size); let offset = 0;
      for (const value of chunks) { bytes.set(value, offset); offset += value.length; }
      return size ? JSON.parse(new TextDecoder().decode(bytes)) : null;
    } catch (error) {
      if (error instanceof GoogleCalendarError) throw error;
      console.error(JSON.stringify({ google: step(url), failure: String(error?.name || 'error').slice(0, 64) }));
      throw new GoogleCalendarError(502, 'provider_unavailable');
    }
  }
  async function auth() {
    if (!accessToken || now() >= validUntil) {
      const token = await request('https://oauth2.googleapis.com/token', {
        method: 'POST', headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: new URLSearchParams({ grant_type: 'refresh_token', client_id: env.GOOGLE_CLIENT_ID,
          client_secret: env.GOOGLE_CLIENT_SECRET, refresh_token: env.GOOGLE_REFRESH_TOKEN }).toString(),
      });
      requireValue(typeof token.access_token === 'string' && token.access_token && Number(token.expires_in) > 60, 502, 'provider_unavailable');
      accessToken = token.access_token; validUntil = now() + (Number(token.expires_in) - 60) * 1000;
    }
    return { Authorization: `Bearer ${accessToken}`, 'Content-Type': 'application/json' };
  }
  async function availability(day) {
    const c = googleConfiguration(env), starts = googleSlotStarts(day, now());
    if (!starts.length) return [];
    const payload = await request('https://www.googleapis.com/calendar/v3/freeBusy', {
      method: 'POST', headers: await auth(), body: JSON.stringify({
        timeMin: `${day}T00:00:00-06:00`, timeMax: `${day}T23:59:59-06:00`, timeZone: ZONE,
        items: c.busyIds.map(id => ({ id })),
      }),
    });
    const periods = [];
    for (const [n, id] of c.busyIds.entries()) {
      const calendar = payload.calendars?.[id];
      if (!calendar || calendar.errors?.length) console.error(JSON.stringify({ google: 'freebusy-calendar', position: n + 1, reason: String(calendar?.errors?.[0]?.reason || 'missing').replace(/[^\w.-]/g, '').slice(0, 64) }));
      // A missing or inaccessible calendar is NOT an empty calendar.
      requireValue(calendar && !calendar.errors?.length && Array.isArray(calendar.busy), 502, 'provider_unavailable');
      for (const period of calendar.busy) {
        const start = Date.parse(period.start), end = Date.parse(period.end);
        requireValue(Number.isFinite(start) && Number.isFinite(end) && end > start, 502, 'provider_unavailable');
        periods.push({ start, end });
      }
    }
    return starts.filter(start => !periods.some(p => Date.parse(start) < p.end && Date.parse(start) + HOUR > p.start));
  }
  async function book(start, patient, requestKey) {
    const c = googleConfiguration(env);
    requireValue(typeof requestKey === 'string' && /^[a-f0-9-]{36}$/.test(requestKey), 422, 'invalid_request');
    const day = new Intl.DateTimeFormat('en-CA', { timeZone: ZONE, year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date(start));
    requireValue((await availability(day)).includes(start), 409, 'slot_unavailable');
    const hash = new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(requestKey)));
    const eventId = Array.from(hash, b => b.toString(16).padStart(2, '0')).join('');
    const end = new Date(Date.parse(start) + HOUR).toISOString();
    const resource = `https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(c.calendarId)}/events`;
    const cancelLink = await cancellationUrl(env,eventId,start,requestKey);
    const event = {
      id: eventId, summary: 'Consulta con el Dr. Iván del Castillo',
      location: 'Hospital Ángeles Metropolitano, Torre Platino, consultorio 1202. Tlacotalpan 59, Roma Sur, Ciudad de México.',
      // Google Calendar renders this HTML in the event and in the invitation email.
      description: [
        'Consulta de ortopedia y columna. Duración: 60 minutos.',
        'Costo: $1,700 MXN (tarjeta de crédito, débito o efectivo).',
        '',
        `Paciente: ${escapeHtml(`${patient.name} ${patient.surname}`)}`,
        `Teléfono: ${escapeHtml(patient.phone)}`,
        '',
        `<a href="${escapeHtml(cancelLink)}">Cancelar mi cita</a>`,
        'Rechazar la invitación no cancela la cita. Para cambios: 55 7533 9867.',
      ].join('<br>'),
      start: { dateTime: start, timeZone: ZONE }, end: { dateTime: end, timeZone: ZONE },
      // The office mailbox gets the same invitation, update and cancellation as the patient.
      attendees: [{ email: patient.email, displayName: `${patient.name} ${patient.surname}` },
        ...(patient.email.toLowerCase() === OFFICE_EMAIL ? [] : [{ email: OFFICE_EMAIL, displayName: 'Consultorio Dr. Iván del Castillo' }])],
      transparency: 'opaque', visibility: 'private', status: 'confirmed',
      guestsCanInviteOthers: false, guestsCanModify: false, guestsCanSeeOtherGuests: false,
      reminders: { useDefault: false, overrides: [{ method: 'email', minutes: 1440 }] },
      extendedProperties: { private: { source: 'ivan-website', bookingKey: eventId } },
    };
    let saved;
    try {
      saved = await request(`${resource}?sendUpdates=all`, { method: 'POST', headers: await auth(), body: JSON.stringify(event) });
    } catch (error) {
      // Google event IDs are deterministic; a duplicate must refer to this exact attempt.
      if (!(error instanceof GoogleCalendarError) || error.code !== 'event_exists') throw error;
      saved = await request(`${resource}/${eventId}`, { headers: await auth() });
    }
    requireValue(saved?.id === eventId && saved.status === 'confirmed' &&
      Date.parse(saved.start?.dateTime) === Date.parse(start) && Date.parse(saved.end?.dateTime) === Date.parse(end) &&
      saved.extendedProperties?.private?.bookingKey === eventId &&
      saved.attendees?.some(a => a.email?.toLowerCase() === patient.email.toLowerCase()), 502, 'confirmation_unknown');
    return eventId;
  }
  async function reservationVacated(reference, originalStart) {
    const c = googleConfiguration(env);
    requireValue(typeof reference === 'string' && /^[a-f0-9]{64}$/.test(reference), 422, 'invalid_request');
    const event = await request(`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(c.calendarId)}/events/${reference}?fields=id,status,start,extendedProperties`, { headers: await auth() });
    if (event?.id !== reference) return false;
    if (event.status === 'cancelled') return true;
    return event.status === 'confirmed' && event.extendedProperties?.private?.bookingKey === reference &&
      Number.isFinite(Date.parse(event.start?.dateTime)) && Date.parse(event.start.dateTime) !== Date.parse(originalStart);
  }
  async function manageCancellation(reference, originalStart, confirm=false) {
    const c=googleConfiguration(env);
    requireValue(/^[a-f0-9]{64}$/.test(reference),422,'invalid_cancellation');
    const resource=`https://www.googleapis.com/calendar/v3/calendars/${encodeURIComponent(c.calendarId)}/events/${reference}`;
    // Only inspect this exact website event. Declining an invitation is irrelevant.
    let event=await request(resource+'?fields=id,status,start,extendedProperties',{headers:await auth()});
    requireValue(event?.id===reference,502,'cancellation_unknown');
    if(event.status==='cancelled')return {status:'cancelled',start:originalStart};
    requireValue(event.status==='confirmed' && event.extendedProperties?.private?.source==='ivan-website' && event.extendedProperties?.private?.bookingKey===reference,422,'invalid_cancellation');
    requireValue(Date.parse(event.start?.dateTime)===Date.parse(originalStart),409,'appointment_changed');
    requireValue(Date.parse(originalStart)>now(),422,'appointment_started');
    if(!confirm)return {status:'confirmed',start:originalStart};
    await request(resource+'?sendUpdates=all',{method:'DELETE',headers:await auth()});
    event=await request(resource+'?fields=id,status',{headers:await auth()});
    requireValue(event?.id===reference && event.status==='cancelled',502,'cancellation_unknown');
    return {status:'cancelled',start:originalStart};
  }
  return { availability, book, reservationVacated, manageCancellation };
}
