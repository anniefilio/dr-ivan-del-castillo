/* Measure a verified booking once, without a cookie prompt. Contains no contact or appointment details. */
(function () {
 'use strict';
 if (!/^(www\.)?drcolumnavertebral\.com$/.test(window.location.hostname)) return;
 const KEY = 'ivan_booking_confirmation_v1', TTL = 30 * 60 * 1000;
 let emitted = false;
 function measure() {
  if (emitted) return;
  try {
   const receipt = JSON.parse(window.sessionStorage.getItem(KEY) || 'null');
   const now = Date.now();
   if (!receipt || receipt.version !== 1 || !Number.isFinite(receipt.expires) || receipt.expires <= now || receipt.expires > now + TTL) {
    window.sessionStorage.removeItem(KEY);
    return;
   }
   // Consume before sending so reload, Back and repeated page events cannot count again.
   window.sessionStorage.removeItem(KEY);
   emitted = true;
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({ event: 'appointment_confirmed' });
  } catch { /* Optional measurement never blocks confirmation or cancellation. */ }
 }
 measure();
 // Repeated page events cannot consume the same confirmation twice.
 document.addEventListener('click', measure);
 window.addEventListener('storage', measure);
 window.addEventListener('pageshow', measure);
})();
