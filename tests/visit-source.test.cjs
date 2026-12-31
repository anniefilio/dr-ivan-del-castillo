const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs'), path = require('node:path'), vm = require('node:vm');
const text = fs.readFileSync(path.join(__dirname, '../assets/main.js'), 'utf8');
const code = text.slice(0, text.indexOf('\n})();\n') + 7);
const HOME = 'https://drcolumnavertebral.com/';
function visit(address, referrer = '', store = new Map(), blocked = false) {
 const sessionStorage = { getItem: k => { if (blocked) throw Error('x'); return store.get(k) ?? null; }, setItem: (k, v) => { if (blocked) throw Error('x'); store.set(k, v); }, removeItem: k => store.delete(k) };
 const window = { location: new URL(address), sessionStorage };
 vm.runInNewContext(code, { window, document: { referrer }, URL });
 return window.IvanVisitSource.current();
}
test('each arrival gets one general label', () => {
 for (const [query, referrer, label] of [
  ['?gclid=abc', 'https://www.google.com/', 'anuncio'], ['?gad_source=1&gbraid=x', '', 'anuncio'], ['?utm_medium=cpc', '', 'anuncio'],
  ['', 'https://www.google.com/', 'google'], ['', 'https://www.google.com.mx/', 'google'], ['', 'android-app://com.google.android.googlequicksearchbox/', 'google'],
  ['', 'https://www.bing.com/', 'otro_buscador'], ['', 'https://mx.search.yahoo.com/', 'otro_buscador'], ['', 'https://chatgpt.com/', 'ia'], ['?utm_source=chatgpt.com', '', 'ia'], ['', 'https://gemini.google.com/', 'ia'], ['', 'https://copilot.microsoft.com/', 'ia'],
  ['', 'https://l.instagram.com/', 'redes'], ['', 'https://m.facebook.com/', 'redes'], ['?fbclid=1', '', 'redes'], ['', 'https://www.doctoralia.com.mx/', 'doctoralia'],
  ['', 'https://hospital.example/', 'otro_sitio'], ['', 'https://notgoogle.com/', 'otro_sitio'], ['', 'https://tagassistant.google.com/', 'directo'], ['', 'https://mail.google.com/', 'directo'], ['', '', 'directo'], ['', HOME + 'blog/', 'directo'],
 ]) assert.equal(visit(HOME + query, referrer), label, query + ' ' + referrer);
});
test('keeps the label while the tab is open; a new tab starts again', () => {
 const store = new Map();
 visit(HOME + '?gclid=private-id', 'https://www.google.com/', store);
 assert.equal(visit(HOME + 'agendar-cita/', HOME, store), 'anuncio');
 assert.equal(visit(HOME + 'agendar-cita/', '', store), 'anuncio');
 assert.equal(visit(HOME, '', new Map()), 'directo');
});
test('stores only the label; blocked or altered storage is harmless', () => {
 const store = new Map(); visit(HOME + '?gclid=private-id', 'https://www.google.com/search?q=secret', store);
 assert.deepEqual([...store.values()], ['anuncio']);
 assert.equal(visit(HOME, 'https://www.google.com/', new Map(), true), 'google');
 assert.equal(visit(HOME, '', new Map([['ivan_visit_source_v1', '<x>']])), 'directo');
});
