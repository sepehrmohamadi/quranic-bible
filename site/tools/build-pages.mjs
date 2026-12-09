// build-pages.mjs — static deep-link pages for chat-app link previews.
// GitHub Pages serves only static files and the reader is a root SPA, so a
// crawler fetching /fa.opv/GEN/1/1/ gets 404.html with no passage information
// (broken Telegram/WhatsApp previews). This script materialises those URLs as
// small index.html stubs carrying Open Graph/Twitter meta: og:title = site
// name, og:description = reference line + verse text. Crawlers read the tags
// (they never run JS); human visitors get the same sessionStorage recovery
// hand-off that 404.html uses, so the reader opens at the linked passage.
//
// Reads only the committed site/data — no .bible-sources needed — so it runs
// both locally and in CI (deploy.yml, before the Pages artifact upload).
//
// Generated (dirs cleaned on each run):
//   <translation>/<book>/<chapter>/index.html          chapter pages
//   <translation>/<book>/<chapter>/<verse>/index.html  verse pages (non-empty verses)
// Multi-verse selection URLs ("1-3", "1,5") stay combinatorial and keep the
// branded 404.html fallback preview.
//
// Usage: node tools/build-pages.mjs

import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const SITE = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const DATA = path.join(SITE, 'data');

// og:url prefix — update when the repo moves or a custom domain is added
const SITE_URL = 'https://sepehrmohamadi.github.io/quranic-bible';
const SITE_NAME = 'کتاب مقدس قرآنی';   // preview headline (og:title / og:site_name)
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const DESC_MAX = 500;                  // og:description length cap (chars)

const toFa = n => String(n).replace(/\d/g, d => FA_DIGITS[d]);
const esc = s => String(s)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const clip = s => (s.length > DESC_MAX ? s.slice(0, DESC_MAX - 1).trimEnd() + '…' : s);

// one static stub page: meta tags for crawlers + redirect hand-off for humans
function pageHTML(title, description, urlPath) {
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="robots" content="noindex,follow">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE_NAME)}">
  <meta property="og:title" content="${esc(SITE_NAME)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE_URL}${urlPath}">
  <meta property="og:locale" content="fa_IR">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(SITE_NAME)}">
  <meta name="twitter:description" content="${esc(description)}">
  <script>
    var seg = location.pathname.split('/')[1];
    var SITE_ROOT = (/(^|\\.)github\\.io$/.test(location.hostname) && seg && seg.indexOf('.') === -1)
      ? '/' + seg + '/'
      : '/';
    try {
      sessionStorage.setItem('qb-redirect', location.pathname + location.search + location.hash);
    } catch (e) { /* storage unavailable — deep-link recovery disabled */ }
    location.replace(SITE_ROOT);
  </script>
</head>
<body>
  <noscript><p><a href="${SITE_URL}/">${esc(SITE_NAME)}</a></p></noscript>
</body>
</html>
`;
}

const manifest = JSON.parse(fs.readFileSync(path.join(DATA, 'manifest.json'), 'utf8'));

// clean previous output: every directory under site/ shaped like a translation
// id ("xx.yyy") is owned by this script
const removed = [];
for (const d of fs.readdirSync(SITE)) {
  if (/^[a-z]{2}\.[a-z0-9.]+$/i.test(d) && fs.statSync(path.join(SITE, d)).isDirectory()) {
    fs.rmSync(path.join(SITE, d), { recursive: true, force: true });
    removed.push(d);
  }
}
if (removed.length) console.log('Cleaned: ' + removed.join(', '));

let totalPages = 0;
for (const tr of manifest.translations) {
  const trDir = path.join(DATA, 'translations', tr.id);
  let idx;
  try { idx = JSON.parse(fs.readFileSync(path.join(trDir, 'index.json'), 'utf8')); }
  catch (e) { console.log('  ' + tr.id + ': index.json missing — SKIPPED'); continue; }
  const trName = tr.name.fa || tr.name.en;
  let pages = 0;
  fs.mkdirSync(path.join(SITE, tr.id), { recursive: true });
  for (const book of idx.books) {
    const bookDir = path.join(SITE, tr.id, book.id);
    for (let c = 1; c <= book.chapters; c++) {
      const ch = JSON.parse(fs.readFileSync(path.join(trDir, book.id, c + '.json'), 'utf8'));
      // reference label mirrors the fa UI (app.js chapterLabel): surah names
      // for the Quran, Persian book names elsewhere, Persian digits throughout
      const bookLabel = book.chapterNames ? book.chapterNames[c - 1].ar : book.name.fa;
      const refLine = bookLabel + ' ' + toFa(c) + ' (' + trName + ')';
      const chDir = path.join(bookDir, String(c));
      fs.mkdirSync(chDir, { recursive: true });
      const first = ch.v.find(t => t) || '';
      fs.writeFileSync(path.join(chDir, 'index.html'),
        pageHTML(refLine + ' — ' + SITE_NAME, clip(refLine + '\n«' + first + '»'),
          '/' + tr.id + '/' + book.id + '/' + c + '/'), 'utf8');
      pages++;
      ch.v.forEach((text, i) => {
        if (!text) return;               // empty slots (documented merges) → 404 fallback
        const v = i + 1;
        const vRef = bookLabel + ' ' + toFa(c) + ':' + toFa(v) + ' (' + trName + ')';
        fs.mkdirSync(path.join(chDir, String(v)));
        fs.writeFileSync(path.join(chDir, String(v), 'index.html'),
          pageHTML(vRef + ' — ' + SITE_NAME, clip(vRef + '\n«' + text + '»'),
            '/' + tr.id + '/' + book.id + '/' + c + '/' + v + '/'), 'utf8');
        pages++;
      });
    }
  }
  totalPages += pages;
  console.log('  ' + tr.id + ': ' + pages + ' pages');
}

console.log('\nTotal: ' + totalPages + ' static deep-link pages under ' + SITE);
