const test = require('node:test');
const assert = require('node:assert');
const { ARTICLES } = require('../js/data.js');
const { search } = require('../js/search.js');
const ids = q => search(ARTICLES, q).map(a => `${a.code}-${a.num}`);

test('поиск по номеру', () => assert.deepStrictEqual(ids('158'), ['uk-158']));
test('кодекс и номер', () => assert.deepStrictEqual(ids('КоАП 12.8'), ['koap-12.8']));
test('запятая вместо точки', () => assert.deepStrictEqual(ids('12,9'), ['koap-12.9']));
test('номер ищется точно', () => assert.deepStrictEqual(ids('15'), ['gk-15']));
test('поиск по слову без учета ё', () => assert.deepStrictEqual(ids('грабеж'), ['uk-161']));
test('префикс ст.', () => assert.deepStrictEqual(ids('ст. 105 УК РФ'), ['uk-105']));
test('пустой запрос', () => assert.deepStrictEqual(ids('   '), []));
test('несуществующая статья', () => assert.deepStrictEqual(ids('999'), []));
