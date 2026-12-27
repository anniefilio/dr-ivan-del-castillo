/* Todos los enlaces están en el HTML. JS limita las filas visibles, no descarga artículos. */
(() => {
 'use strict';
 const archive = document.querySelector('[data-blog-archive]');
 if (!archive) return;
 const list = archive.querySelector('[data-blog-list]');
 const items = Array.from(list.children);
 const form = archive.querySelector('[data-blog-filters]');
 const search = form.querySelector('[name="buscar"]');
 const topic = form.querySelector('[name="tema"]');
 const count = archive.querySelector('[data-blog-count]');
 const empty = archive.querySelector('[data-blog-empty]');
 const navigation = archive.querySelector('[data-blog-pagination]');
 const previous = navigation.querySelector('[data-blog-previous]');
 const next = navigation.querySelector('[data-blog-next]');
 const pageSelect = navigation.querySelector('[data-blog-page]');
 const pageTotal = navigation.querySelector('[data-blog-pages]');
 const pageSize = 8;
 const normalize = value => value.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLocaleLowerCase('es').replace(/\s+/g, ' ').trim();
 const entries = items.map(item => ({ item, title: normalize(item.textContent), topic: item.dataset.topic }));
 const state = { search: '', topic: '', page: 1 };
 const parameters = ['buscar', 'tema', 'articulos'];
 let timer;

 function readLocation() {
  const params = new URL(location.href).searchParams;
  state.search = params.get('buscar') || '';
  state.topic = Array.from(topic.options).some(option => option.value === params.get('tema')) ? params.get('tema') : '';
  const page = Number(params.get('articulos'));
  state.page = Number.isSafeInteger(page) && page > 0 ? page : 1;
  search.value = state.search;
  topic.value = state.topic;
 }
 function address(page) {
  const url = new URL(location.href);
  parameters.forEach(key => url.searchParams.delete(key));
  if (state.search.trim()) url.searchParams.set('buscar', state.search.trim());
  if (state.topic) url.searchParams.set('tema', state.topic);
  if (page > 1) url.searchParams.set('articulos', String(page));
  return url;
 }
 function setLink(link, enabled, page) {
  link.setAttribute('aria-disabled', String(!enabled));
  if (enabled) link.href = address(page).href;
  else link.removeAttribute('href');
 }
 function render() {
  const words = normalize(state.search).split(' ').filter(Boolean);
  const matches = entries.filter(entry => (!state.topic || entry.topic === state.topic) && words.every(word => entry.title.includes(word)));
  const pages = Math.max(1, Math.ceil(matches.length / pageSize));
  state.page = Math.min(state.page, pages);
  entries.forEach(entry => { entry.item.hidden = true; });
  const start = (state.page - 1) * pageSize;
  matches.slice(start, start + pageSize).forEach(entry => { entry.item.hidden = false; });
  count.textContent = matches.length ? `${start + 1}–${Math.min(start + pageSize, matches.length)} de ${matches.length} artículos` : '0 artículos';
  empty.hidden = matches.length !== 0;
  list.hidden = matches.length === 0;
  navigation.hidden = pages <= 1;
  pageSelect.replaceChildren();
  for (let page = 1; page <= pages; page++) {
   const option = document.createElement('option');
   option.value = String(page); option.textContent = String(page); option.selected = page === state.page;
   pageSelect.append(option);
  }
  pageTotal.textContent = String(pages);
  setLink(previous, state.page > 1, state.page - 1);
  setLink(next, state.page < pages, state.page + 1);
 }
 function save(push) {
  const url = address(state.page);
  if (url.href !== location.href) history[push ? 'pushState' : 'replaceState'](null, '', url);
 }
 function changePage(page) {
  clearTimeout(timer);
  state.page = page; render(); save(true);
  archive.focus({ preventScroll: true });
  archive.scrollIntoView({ block: 'start', behavior: 'instant' });
 }
 form.addEventListener('submit', event => { event.preventDefault(); clearTimeout(timer); state.search = search.value; state.topic = topic.value; state.page = 1; render(); save(false); });
 search.addEventListener('input', () => {
  clearTimeout(timer);
  state.search = search.value; state.page = 1; render();
  timer = setTimeout(() => save(false), 250);
 });
 topic.addEventListener('change', () => { clearTimeout(timer); state.topic = topic.value; state.page = 1; render(); save(false); });
 form.addEventListener('reset', () => {
  clearTimeout(timer); state.search = ''; state.topic = ''; state.page = 1;
  search.value = ''; topic.value = ''; render(); save(false); search.focus();
 });
 previous.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); if (state.page > 1) changePage(state.page - 1);
 });
 next.addEventListener('click', event => {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
  event.preventDefault(); if (next.hasAttribute('href')) changePage(state.page + 1);
 });
 pageSelect.addEventListener('change', () => changePage(Number(pageSelect.value)));
 window.addEventListener('popstate', () => { clearTimeout(timer); readLocation(); render(); });
 readLocation(); render(); form.hidden = false; count.hidden = false;
})();
