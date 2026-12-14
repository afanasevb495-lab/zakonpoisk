const content = document.getElementById('content');
const input = document.getElementById('query');
const filters = document.getElementById('filters');
let currentCode = 'all';

const idOf = a => `${a.code}-${a.num}`;

function loadFavorites() {
  try { return JSON.parse(localStorage.getItem('favorites')) || []; }
  catch { return []; }
}
function toggleFavorite(id) {
  const favs = loadFavorites();
  const next = favs.includes(id) ? favs.filter(f => f !== id) : [...favs, id];
  try { localStorage.setItem('favorites', JSON.stringify(next)); } catch {}
}

function showList(list, heading) {
  content.innerHTML = `<h2>${heading}</h2>` + (list.map(a =>
    `<a class="card" href="#${idOf(a)}"><b>${CODES[a.code].name}, ст. ${a.num}</b><br>${a.title}</a>`
  ).join('') || '<p>Ничего не найдено. Проверьте номер или измените запрос.</p>');
}

function showArticle(a) {
  const fav = loadFavorites().includes(idOf(a));
  content.innerHTML = `<article class="card">
    <small>${CODES[a.code].name}</small>
    <h2>Статья ${a.num}. ${a.title}</h2>
    <h3>Что означает</h3><p>${a.text}</p>
    <h3>Ответственность</h3><p class="liability">${a.liability}</p>
    <p><a href="${CODES[a.code].url}" target="_blank" rel="noopener">Официальный текст кодекса</a></p>
    <button id="fav">${fav ? '★ В избранном' : '☆ В избранное'}</button>
  </article>`;
  document.getElementById('fav').onclick = () => { toggleFavorite(idOf(a)); showArticle(a); };
}

function renderFilters() {
  const items = [['all', 'Все'], ...Object.entries(CODES).map(([k, v]) => [k, v.name]), ['fav', '★ Избранное']];
  filters.innerHTML = items.map(([k, n]) =>
    `<button data-code="${k}" class="${k === currentCode ? 'active' : ''}">${n}</button>`).join('');
}

function route() {
  const id = location.hash.slice(1);
  const article = ARTICLES.find(a => idOf(a) === id);
  if (article) return showArticle(article);
  const favs = loadFavorites();
  showList(ARTICLES.filter(a => currentCode === 'all' || a.code === currentCode ||
    (currentCode === 'fav' && favs.includes(idOf(a)))), 'Статьи');
}

filters.onclick = e => {
  if (!e.target.dataset.code) return;
  currentCode = e.target.dataset.code;
  renderFilters();
  history.pushState('', '', location.pathname);
  route();
};

document.getElementById('searchForm').onsubmit = e => {
  e.preventDefault();
  const found = search(ARTICLES, input.value);
  // Единственное совпадение — сразу открываем статью
  if (found.length === 1) {
    if (location.hash === '#' + idOf(found[0])) route();
    else location.hash = idOf(found[0]);
  } else {
    history.pushState('', '', location.pathname);
    showList(found, 'Результаты поиска');
  }
};

window.addEventListener('hashchange', route);
window.addEventListener('popstate', route);
renderFilters();
route();
