// Модуль поиска: не зависит от страницы, поэтому тестируется отдельно.
const ALIASES = { 'ук': 'uk', 'коап': 'koap', 'тк': 'tk', 'гк': 'gk', 'конституция': 'const' };

function normalize(s) {
  return s.toLowerCase().replace(/ё/g, 'е').replace(/,/g, '.').trim();
}

function parseQuery(query) {
  let code = null;
  const rest = [];
  for (const word of normalize(query).split(/\s+/)) {
    if (ALIASES[word]) code = ALIASES[word];
    else if (!['рф', 'ст', 'ст.', 'статья'].includes(word)) rest.push(word);
  }
  return { code, text: rest.join(' ') };
}

function search(articles, query) {
  const { code, text } = parseQuery(query);
  if (!code && !text) return [];
  const list = articles.filter(a => !code || a.code === code);
  if (/^\d+(\.\d+)?$/.test(text)) return list.filter(a => a.num.includes(text));
  return list.filter(a => normalize(a.title + ' ' + a.text).includes(text));
}

if (typeof module !== 'undefined') module.exports = { search, parseQuery };
