const { test } = require('node:test');
const assert = require('node:assert/strict');
const vm = require('node:vm');
const fs = require('node:fs');
const path = require('node:path');
const source = fs.readFileSync(path.join(__dirname, '../assets/booking-confirmation.js'), 'utf8');
const KEY = 'ivan_booking_confirmation_v1';
const now = Date.now();
function browser({ receipt, consent = 'granted', hostname = 'drcolumnavertebral.com', blocked = false } = {}) {
 const store = new Map(receipt === undefined ? [] : [[KEY, JSON.stringify(receipt)]]);
 const events = {};
 const document = { cookie: consent ? 'ivan_cookie_consent_v1=' + encodeURIComponent(JSON.stringify({ version: 2, analytics: consent, expires: now + 86400000 })) : '', addEventListener: (name, fn) => { events[name] = fn; } };
 const window = { location: { hostname }, dataLayer: [], sessionStorage: {
  getItem: key => { if (blocked) throw new Error('blocked'); return store.get(key); },
  removeItem: key => { if (blocked) throw new Error('blocked'); store.delete(key); }
 }, addEventListener: (name, fn) => { events[name] = fn; } };
 const run = () => vm.runInNewContext(source, { window, document, Date, Number, JSON });
 run();
 return { window, document, events, store, run };
}
const valid = () => ({ version: 1, expires: Date.now() + 29 * 60 * 1000 });
test('direct, malformed and expired visits never become bookings', () => {
 for (const receipt of [undefined, null, {}, { version: 1, expires: 1 }, { version: 9, expires: now + 10000 }, { version: 1, expires: now + 86400000 }]) {
  const b = browser({ receipt });
  assert.equal(b.window.dataLayer.length, 0);
 }
});
test('verified receipt and accepted consent send only the event name, once across reload', () => {
 const b = browser({ receipt: valid() });
 assert.equal(JSON.stringify(b.window.dataLayer), JSON.stringify([{ event: 'appointment_confirmed' }]));
 assert.equal(b.store.has(KEY), false);
 b.events.click(); b.events.pageshow(); b.events.storage(); b.run();
 assert.equal(b.window.dataLayer.length, 1);
});
test('rejecting or not choosing sends nothing; accepting later can send the pending confirmation', () => {
 for (const consent of ['denied', null]) {
  const b = browser({ receipt: valid(), consent });
  assert.equal(b.window.dataLayer.length, 0);
  assert.equal(b.store.has(KEY), true);
  b.document.cookie = 'ivan_cookie_consent_v1=' + encodeURIComponent(JSON.stringify({ version: 2, analytics: 'granted', expires: now + 86400000 }));
  b.events.click(); b.events.click();
  assert.equal(b.window.dataLayer.length, 1);
 }
});
test('preview host and blocked storage never produce production conversions', () => {
 for (const options of [{ hostname: 'anniefilio.github.io' }, { blocked: true }]) assert.equal(browser({ receipt: valid(), ...options }).window.dataLayer.length, 0);
});
test('old, expired and malformed consent cannot grant measurement', () => {
 for (const consent of [{ version: 1, analytics: 'granted', expires: now + 10000 }, { version: 2, analytics: 'granted', expires: 1 }, { version: 2, analytics: 'granted' }]) {
  const b = browser({ receipt: valid(), consent: null });
  b.document.cookie = 'ivan_cookie_consent_v1=' + encodeURIComponent(JSON.stringify(consent));
  b.events.click();
  assert.equal(b.window.dataLayer.length, 0);
 }
});
