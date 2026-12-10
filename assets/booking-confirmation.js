/* Measure a verified booking once, after consent. Contains no contact or appointment details. */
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
   const item = document.cookie.split(';').map(value => value.trim()).find(value => value.startsWith('ivan_cookie_consent_v1='));
   const consent = item ? JSON.parse(decodeURIComponent(item.slice('ivan_cookie_consent_v1='.length))) : null;
   if (!consent || consent.version !== 2 || consent.analytics !== 'granted' || !Number.isFinite(consent.expires) || consent.expires <= now) return;
   // Consume before sending so reload, Back and repeated consent clicks cannot count again.
   window.sessionStorage.removeItem(KEY);
   emitted = true;
   window.dataLayer = window.dataLayer || [];
   window.dataLayer.push({ event: 'appointment_confirmed' });
  } catch { /* Optional measurement never blocks confirmation or cancellation. */ }
 }
 measure();
 // The banner writes the decision before its click bubbles to document.
 document.addEventListener('click', measure);
 window.addEventListener('storage', measure);
 window.addEventListener('pageshow', measure);
})();
