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
const flatten = s => String(s).replace(/\s+/g, ' ').trim();

// Windows scanners (Defender, IDE indexers) transiently lock freshly written
// files (EBUSY/EPERM) — retry a few times before giving up; harmless on Linux/CI
const sleep = ms => Atomics.wait(new Int32Array(new SharedArrayBuffer(4)), 0, 0, ms);
function withRetry(fn, what, tries) {
  const max = tries || 8;
  for (let i = 0; ; i++) {
    try { return fn(); }
    catch (e) {
      if (i >= max - 1 || (e.code !== 'EBUSY' && e.code !== 'EPERM')) throw e;
      console.log('  retry ' + (i + 1) + ' (' + e.code + '): ' + what);
      sleep(500 * (i + 1));
    }
  }
}

// one static stub page: standard metadata head for crawlers + the passage as
// real body content + redirect hand-off for human visitors. Kept deliberately
// ordinary — no robots meta (some crawlers skip noindex pages), single-line
// description attribute, script at the end of body — so link-preview parsers
// (Telegram, WhatsApp, …) never stumble on anything exotic.
function pageHTML(refLine, verseText, urlPath) {
  const text = flatten(verseText);
  const title = refLine + ' — ' + SITE_NAME;
  const description = clip(refLine + ' — «' + text + '»');
  return `<!DOCTYPE html>
<html lang="fa" dir="rtl">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="icon" type="image/png" href="${SITE_URL}/img/favicon.png">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="${esc(SITE_NAME)}">
  <meta property="og:title" content="${esc(SITE_NAME)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:url" content="${SITE_URL}${urlPath}">
  <meta property="og:image" content="${SITE_URL}/img/logo.png">
  <meta property="og:image:width" content="1024">
  <meta property="og:image:height" content="1024">
  <meta property="og:image:alt" content="نشان معرفت بینامتنی">
  <meta property="og:locale" content="fa_IR">
  <meta name="twitter:card" content="summary">
  <meta name="twitter:title" content="${esc(SITE_NAME)}">
  <meta name="twitter:description" content="${esc(description)}">
</head>
<body>
  <p>${esc(refLine)}</p>
  <p>${esc('«' + text + '»')}</p>
  <p><a href="${SITE_URL}/">${esc(SITE_NAME)}</a></p>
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
    try {
      withRetry(() => fs.rmSync(path.join(SITE, d), { recursive: true, force: true }), 'rm ' + d, 5);
      removed.push(d);
    } catch (e) {
      console.log('  WARN: could not clean ' + d + ' (' + e.code + ') — regenerating over it');
    }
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
      withRetry(() => fs.mkdirSync(chDir, { recursive: true }), 'mkdir ' + chDir);
      const first = ch.v.find(t => t) || '';
      withRetry(() => fs.writeFileSync(path.join(chDir, 'index.html'),
        pageHTML(refLine, first, '/' + tr.id + '/' + book.id + '/' + c + '/'), 'utf8'),
        'write ' + chDir + '/index.html');
      pages++;
      ch.v.forEach((text, i) => {
        if (!text) return;               // empty slots (documented merges) → 404 fallback
        const v = i + 1;
        const vRef = bookLabel + ' ' + toFa(c) + ':' + toFa(v) + ' (' + trName + ')';
        const vDir = path.join(chDir, String(v));
        withRetry(() => fs.mkdirSync(vDir, { recursive: true }), 'mkdir ' + vDir);
        withRetry(() => fs.writeFileSync(path.join(vDir, 'index.html'),
          pageHTML(vRef, text, '/' + tr.id + '/' + book.id + '/' + c + '/' + v + '/'), 'utf8'),
          'write ' + vDir + '/index.html');
        pages++;
      });
    }
  }
  totalPages += pages;
  console.log('  ' + tr.id + ': ' + pages + ' pages');
}

console.log('\nTotal: ' + totalPages + ' static deep-link pages under ' + SITE);
