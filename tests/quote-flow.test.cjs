const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');

const root = path.join(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const form = read('teklif-al.html');
const app = read('assets/js/app.js');
const base = 'https://www.sigortaguru.com';
const products = {
  'bireysel-emeklilik-sigortasi': 'Bireysel Emeklilik Sigortası',
  dask: 'DASK',
  'evcil-hayvan-sigortasi': 'Evcil Hayvan Sigortası',
  'ferdi-kaza-sigortasi': 'Ferdi Kaza',
  'isyeri-sigortasi': 'İşyeri Sigortası',
  'kasko-sigortasi': 'Kasko',
  'konut-sigortasi': 'Konut Sigortası',
  'ozel-saglik-sigortasi': 'Özel Sağlık Sigortası',
  'seyahat-saglik-sigortasi': 'Seyahat Sağlık Sigortası',
  'tamamlayici-saglik-sigortasi': 'Tamamlayıcı Sağlık',
  'trafik-sigortasi': 'Trafik Sigortası'
};

// Execute the actual shared browser script against the form options from HTML.
// The only simulated boundary is DOM access (no browser dependency in CI).
function selectedType(url) {
  const markup = form.match(/<select\b[^>]*name="type"[^>]*>([\s\S]*?)<\/select>/)[1];
  const options = [...markup.matchAll(/<option([^>]*)>([^<]+)<\/option>/g)]
    .map(([, attrs, label]) => ({ value: attrs.match(/\bvalue="([^"]*)"/)?.[1] ?? label }));
  let value = options[0].value;
  const select = {
    options,
    get value() { return value; },
    set value(v) { value = options.some(o => o.value === v) ? v : ''; }
  };
  const document = {
    querySelectorAll: () => [],
    querySelector: selector => selector === '#quote-form select[name="type"]' ? select : null,
    addEventListener: (event, callback) => { if (event === 'DOMContentLoaded') callback(); }
  };
  vm.runInNewContext(app, { document, window: { location: new URL(url) }, URLSearchParams });
  return select.value;
}

for (const [slug, label] of Object.entries(products)) {
  const html = read('urun/' + slug + '.html');
  const linkPairs = [...html.matchAll(/<a\b[^>]*href="([^"]+)"[^>]*>(Teklif İste|Bilgi İste|Talep Oluştur)<\/a>/g)];
  test(slug + ' has two contextual quote links', () => assert.equal(linkPairs.length, 2));
  for (const [, href, action] of linkPairs) {
    test(slug + ': ' + action + ' selects ' + label, () => {
      const url = new URL(href, base + '/urun/' + slug + '.html');
      assert.equal(url.pathname, '/teklif-al.html');
      assert.equal(selectedType(url), label);
    });
  }
}
test('direct quote leaves type unselected', () => assert.equal(selectedType(base + '/teklif-al.html'), ''));
test('unknown and malformed types remain unselected', () => {
  assert.equal(selectedType(base + '/teklif-al.html?type=unknown'), '');
  assert.equal(selectedType(base + '/teklif-al.html?type=%3Cscript%3E'), '');
});
test('form accepts a known requested type with Turkish characters', () => {
  assert.equal(selectedType(base + '/teklif-al.html?type=' + encodeURIComponent('İşyeri Sigortası')), 'İşyeri Sigortası');
});
