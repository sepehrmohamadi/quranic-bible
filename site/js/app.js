// app.js — Quranic Bible reader
// Vanilla JS, no dependencies. Bolls-style deep links: /{translation}/{book}/{chapter}/{verse}/
'use strict';

window.QB_STATE = { uiLang: 'fa', theme: 'dark' }; // consumed by i18n.js

const LS_PREFS = 'qb-prefs';
const FA_DIGITS = '۰۱۲۳۴۵۶۷۸۹';
const DEFAULT_ROUTE = { translation: 'fa.opv', book: 'GEN', chapter: 1, verse: null };

let BASE = '/';           // site root, derived from index.html location
let manifest = null;      // data/manifest.json
let indexCache = {};      // translation id → index.json
let chapterCache = {};    // translation id → { book → { chapter → verses } }

const state = { translation: null, book: null, chapter: 1, verse: null };

// ------------------------------------------------------------------ helpers
const el = id => document.getElementById(id);
const toFa = n => String(n).replace(/\d/g, d => FA_DIGITS[d]);
const num = n => (QB_STATE.uiLang === 'fa' ? toFa(n) : String(n));

function loadPrefs() {
  try { return JSON.parse(localStorage.getItem(LS_PREFS) || '{}'); }
  catch (e) { return {}; }
}
function savePrefs() {
  localStorage.setItem(LS_PREFS, JSON.stringify({
    uiLang: QB_STATE.uiLang, theme: QB_STATE.theme,
    translation: state.translation, book: state.book, chapter: state.chapter,
  }));
}

function computeBase() {
  let p = location.pathname;
  if (p.endsWith('/index.html')) return p.slice(0, -'index.html'.length);
  if (p.endsWith('/')) return p;
  return p.slice(0, p.lastIndexOf('/') + 1);
}

function buildUrl(r) {
  const seg = [r.translation, r.book, r.chapter];
  if (r.verse) seg.push(r.verse);
  return BASE + seg.join('/') + '/';
}

function parseRoute(pathname) {
  let seg = pathname.startsWith(BASE) ? pathname.slice(BASE.length) : pathname;
  seg = seg.replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
  const parts = seg.split('/').filter(Boolean);
  if (!parts.length) return null;
  const [tr, book, ch, vs] = parts;
  if (!manifest || !manifest.translations.some(x => x.id === tr)) return null;
  return {
    translation: tr,
    book: book || null,
    chapter: ch ? (parseInt(ch, 10) || 1) : null,
    verse: vs ? (parseInt(vs, 10) || null) : null,
  };
}

// ------------------------------------------------------------------- data
async function fetchJSON(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(res.status + ' ' + url);
  return res.json();
}

async function loadIndex(trId) {
  if (!indexCache[trId]) indexCache[trId] = await fetchJSON(BASE + 'data/translations/' + trId + '/index.json');
  return indexCache[trId];
}

async function loadChapter(trId, book, chapter) {
  chapterCache[trId] = chapterCache[trId] || {};
  chapterCache[trId][book] = chapterCache[trId][book] || {};
  if (!chapterCache[trId][book][chapter]) {
    chapterCache[trId][book][chapter] = await fetchJSON(
      BASE + 'data/translations/' + trId + '/' + book + '/' + chapter + '.json');
  }
  return chapterCache[trId][book][chapter];
}

// ----------------------------------------------------------------- routing
function currentBookIndex() {
  const idx = indexCache[state.translation];
  return idx ? idx.books.findIndex(b => b.id === state.book) : -1;
}

function resolveRoute(route) {
  // fill missing pieces from prefs/default; validate against the translation's books
  const prefs = loadPrefs();
  let tr = route && manifest.translations.some(x => x.id === route.translation)
    ? route.translation : prefs.translation;
  if (!manifest.translations.some(x => x.id === tr)) tr = DEFAULT_ROUTE.translation;
  const idx = indexCache[tr];
  let book = route && route.book ? route.book : (tr === (state.translation || prefs.translation) ? prefs.book : null);
  let bi = idx.books.findIndex(b => b.id === book);
  if (bi < 0) { book = DEFAULT_ROUTE.book; bi = idx.books.findIndex(b => b.id === book); }
  if (bi < 0) bi = 0, book = idx.books[0].id;
  let chapter = route && route.chapter ? route.chapter
    : (tr === prefs.translation && book === prefs.book && prefs.chapter ? prefs.chapter : 1);
  if (chapter < 1) chapter = 1;
  if (chapter > idx.books[bi].chapters) chapter = idx.books[bi].chapters;
  const verse = route && route.verse && route.verse >= 1 ? route.verse : null;
  return { translation: tr, book, chapter, verse };
}

function navigate(route, mode) {
  const url = buildUrl(route);
  if (mode === 'push') history.pushState({}, '', url);
  else if (mode === 'replace') history.replaceState({}, '', url);
  renderRoute(route);
}

// ---------------------------------------------------------------- rendering
function bookName(bookEntry, lang) {
  return (bookEntry.name && bookEntry.name[lang]) || bookEntry.name.en || bookEntry.id;
}

function chapterLabel() {
  const idx = indexCache[state.translation];
  const book = idx.books[currentBookIndex()];
  const tr = manifest.translations.find(x => x.id === state.translation);
  if (book.chapterNames) {
    const cn = book.chapterNames[state.chapter - 1];
    const nm = QB_STATE.uiLang === 'fa' ? cn.ar : (cn.en || cn.enT);
    return nm + ' ' + num(state.chapter);
  }
  return bookName(book, QB_STATE.uiLang) + ' ' + num(state.chapter);
}

async function renderRoute(route, opts) {
  const r = resolveRoute(route || state);
  const changedTr = r.translation !== state.translation;
  Object.assign(state, r);
  savePrefs();

  const content = el('content');
  const verses = el('verses');
  const message = el('message');
  message.classList.add('hidden');
  verses.innerHTML = '';

  let book, trEntry, data;
  try {
    trEntry = manifest.translations.find(x => x.id === state.translation);
    const idx = await loadIndex(state.translation);
    book = idx.books.find(b => b.id === state.book);
    if (!book) throw new Error('book');
    if (!data) data = await loadChapter(state.translation, state.book, state.chapter);
  } catch (e) {
    message.textContent = t('notFound');
    message.classList.remove('hidden');
    return;
  }

  // direction + document chrome
  content.dir = trEntry.direction;
  document.title = chapterLabel() + ' — ' + t('appName');
  el('chapter-label').textContent = chapterLabel();
  el('translation-select').value = state.translation;

  const frag = document.createDocumentFragment();
  data.v.forEach((text, i) => {
    const p = document.createElement('p');
    p.className = 'verse';
    p.dataset.v = String(i + 1);
    const sup = document.createElement('sup');
    sup.className = 'vnum';
    sup.textContent = String(i + 1);
    p.appendChild(sup);
    if (text) p.appendChild(document.createTextNode(' ' + text));
    frag.appendChild(p);
  });
  verses.appendChild(frag);

  // keep the (possibly open) books sidebar in sync with the active book
  if (!el('drawer').classList.contains('hidden')) renderDrawerBody();

  // verse highlight + scroll (deep link, verse click, or verse 1 subtle band)
  const target = state.verse || (opts && opts.flashFirst ? 1 : null);
  if (target) {
    const targetEl = verses.querySelector('[data-v="' + target + '"]');
    if (targetEl) {
      targetEl.classList.add('highlight');
      setTimeout(() => targetEl.scrollIntoView({ block: 'center' }), 30);
      setTimeout(() => targetEl.classList.remove('highlight'), 2400);
      if (!state.verse) return; // transient flash — no persistent state
    }
  }
}

// ------------------------------------------------------------ interactions
function onVerseClick(e) {
  const p = e.target.closest('.verse');
  if (!p) return;
  const v = +p.dataset.v;
  state.verse = v;
  history.replaceState({}, '', buildUrl(state));
  document.querySelectorAll('.verse.highlight').forEach(x => x.classList.remove('highlight'));
  p.classList.add('highlight');
}

function stepChapter(delta) {
  const idx = indexCache[state.translation];
  let bi = currentBookIndex(), c = state.chapter + delta;
  while (c < 1 || c > idx.books[bi].chapters) {
    bi += delta > 0 ? 1 : -1;
    if (bi < 0 || bi >= idx.books.length) return; // no more books
    c = delta > 0 ? 1 : idx.books[bi].chapters;
  }
  navigate({ translation: state.translation, book: idx.books[bi].id, chapter: c, verse: null }, 'push');
}

// ------------------------------------------------------------- book drawer
// Wide screens: the drawer acts as a default-open sidebar (no overlay dim).
// Narrow screens keep the overlay-drawer pattern.
const isWide = () => window.matchMedia('(min-width: 900px)').matches;

function renderDrawerBody() {
  const body = el('drawer-body');
  body.innerHTML = '';
  const idx = indexCache[state.translation];
  const tr = manifest.translations.find(x => x.id === state.translation);

  const addGroup = label => {
    const d = document.createElement('div');
    d.className = 'drawer-group';
    d.textContent = label;
    body.appendChild(d);
  };
  // `chapter` given → direct navigation target (Quran surahs); else chapter picker
  const addItem = (book, label, dim, direct, chapter) => {
    const active = chapter
      ? (book.id === state.book && chapter === state.chapter)
      : (book.id === state.book);
    const b = document.createElement('button');
    b.className = 'drawer-item' + (active ? ' active' : '');
    const s1 = document.createElement('span'); s1.textContent = label;
    const s2 = document.createElement('span'); s2.className = 'dim'; s2.textContent = dim;
    b.append(s1, s2);
    b.addEventListener('click', () => {
      if (!isWide()) closeDrawer();
      if (direct) navigate({ translation: state.translation, book: book.id, chapter: chapter || 1, verse: null }, 'push');
      else openPicker(book);
    });
    body.appendChild(b);
  };

  if (tr.kind === 'quran') {
    addGroup(t('surahs'));
    idx.books[0].chapterNames.forEach((cn, i) => {
      const nm = QB_STATE.uiLang === 'fa' ? cn.ar : (cn.en || cn.enT);
      addItem({ id: 'QUR', name: { fa: nm, en: nm } }, num(i + 1) + '. ' + nm, '', true, i + 1);
    });
    el('drawer-title').textContent = t('surahs');
  } else {
    addGroup(t('groupBible'));
    idx.books.forEach(bk => addItem(bk, bookName(bk, QB_STATE.uiLang), num(bk.chapters), false));
    el('drawer-title').textContent = t('books');
  }
}

function openDrawer() {
  renderDrawerBody();
  el('drawer').classList.remove('hidden');
  document.body.classList.add('drawer-open');
  el('drawer-overlay').classList.toggle('hidden', isWide());
}
function closeDrawer() {
  el('drawer').classList.add('hidden');
  document.body.classList.remove('drawer-open');
  el('drawer-overlay').classList.add('hidden');
}

// ---------------------------------------------------------- chapter picker
function openPicker(book) {
  el('picker-title').textContent = bookName(book, QB_STATE.uiLang) + ' — ' + t('chapters');
  const body = el('picker-body');
  body.innerHTML = '';
  for (let c = 1; c <= book.chapters; c++) {
    const b = document.createElement('button');
    b.className = 'ch-btn' + (book.id === state.book && c === state.chapter ? ' active' : '');
    b.textContent = num(c);
    b.addEventListener('click', () => {
      closePicker();
      navigate({ translation: state.translation, book: book.id, chapter: c, verse: null }, 'push');
    });
    body.appendChild(b);
  }
  el('picker').classList.remove('hidden');
  el('picker-overlay').classList.remove('hidden');
}
function closePicker() {
  el('picker').classList.add('hidden');
  el('picker-overlay').classList.add('hidden');
}

// ------------------------------------------------------------------- about
function openAbout() {
  const body = el('about-body');
  const L = QB_STATE.uiLang;
  const sections = manifest.translations.map(tr => {
    const lic = tr.license || {};
    const desc = tr.description ? (tr.description[L] || tr.description.en || '') : '';
    const src = lic.source
      ? (/^https?:\/\//.test(lic.source)
        ? '<a href="' + lic.source + '">' + lic.source + '</a>'
        : lic.source)
      : '';
    return '<div class="tr-block">' +
      '<h3>' + (tr.name[L] || tr.name.en) + '</h3>' +
      (desc ? '<p class="tr-desc">' + desc + '</p>' : '') +
      '<p class="tr-meta"><span class="tr-label">' + t('license') + ':</span> ' + (lic.type || '') +
      (lic.attribution ? ' · <span class="tr-label">' + t('attribution') + ':</span> ' + lic.attribution : '') +
      (src ? ' · <span class="tr-label">' + t('source') + ':</span> ' + src : '') +
      '</p></div>';
  }).join('');
  body.innerHTML =
    '<p>' + t('siteLicense') + '</p>' +
    '<h3>' + t('selectTranslation') + '</h3>' +
    sections;
  el('about').classList.remove('hidden');
  el('about-overlay').classList.remove('hidden');
}
function closeAbout() {
  el('about').classList.add('hidden');
  el('about-overlay').classList.add('hidden');
}

// -------------------------------------------------------------- UI chrome
function applyChrome() {
  const html = document.documentElement;
  html.lang = QB_STATE.uiLang;
  html.dir = QB_STATE.uiLang === 'fa' ? 'rtl' : 'ltr';
  html.dataset.theme = QB_STATE.theme;
  el('app-title').textContent = t('appName');
  el('btn-lang').textContent = QB_STATE.uiLang === 'fa' ? 'EN' : 'فا';
  el('btn-theme').textContent = QB_STATE.theme === 'dark' ? '☀' : '☾';
  el('btn-about').title = t('about');
  el('about-title').textContent = t('about');
  el('drawer-title').textContent = QB_STATE.uiLang === 'fa' ? 'کتاب‌ها' : 'Books';
  el('picker-title').textContent = t('chapters');
  el('translation-select').setAttribute('aria-label', t('selectTranslation'));
}

function populateSelect() {
  const sel = el('translation-select');
  sel.innerHTML = '';
  for (const kind of ['quran', 'bible']) {
    const group = manifest.translations.filter(x => x.kind === kind);
    if (!group.length) continue;
    const og = document.createElement('optgroup');
    og.label = t(kind === 'quran' ? 'groupQuran' : 'groupBible');
    for (const tr of group) {
      const o = document.createElement('option');
      o.value = tr.id;
      o.textContent = tr.name[QB_STATE.uiLang] || tr.name.en;
      og.appendChild(o);
    }
    sel.appendChild(og);
  }
}

function setUiLang(lang) {
  QB_STATE.uiLang = lang;
  savePrefs();
  applyChrome();
  populateSelect();
  if (state.translation) {
    el('chapter-label').textContent = chapterLabel();
    if (!el('drawer').classList.contains('hidden')) { closeDrawer(); openDrawer(); }
    renderRoute(state, { silent: true });
  }
}

function setTheme(theme) {
  QB_STATE.theme = theme;
  savePrefs();
  applyChrome();
}

// -------------------------------------------------------------------- init
async function init() {
  BASE = computeBase();
  const prefs = loadPrefs();
  QB_STATE.uiLang = prefs.uiLang === 'en' ? 'en' : 'fa';
  QB_STATE.theme = prefs.theme === 'light' ? 'light' : 'dark';
  applyChrome();

  // deep-link recovery from 404.html (GitHub Pages SPA fallback)
  let recoveredPath = null;
  try {
    recoveredPath = sessionStorage.getItem('qb-redirect');
    sessionStorage.removeItem('qb-redirect');
  } catch (e) { /* ignore */ }

  manifest = await fetchJSON(BASE + 'data/manifest.json');
  populateSelect();

  // pre-load the default/last translation index so route validation works
  let route = parseRoute(recoveredPath && recoveredPath.startsWith(BASE) ? recoveredPath : location.pathname);
  const firstTr = route ? route.translation : (prefs.translation || DEFAULT_ROUTE.translation);
  try { await loadIndex(firstTr); } catch (e) { /* manifest will handle absence */ }

  route = resolveRoute(route || {});
  Object.assign(state, route);
  history.replaceState({}, '', buildUrl(state));
  await renderRoute(state, { flashFirst: true });

  // books list is open by default on wide screens (sidebar)
  if (isWide()) openDrawer();

  // ---- events
  el('verses').addEventListener('click', onVerseClick);
  el('btn-prev').addEventListener('click', () => stepChapter(-1));
  el('btn-next').addEventListener('click', () => stepChapter(1));
  el('chapter-label').addEventListener('click', () => {
    const book = indexCache[state.translation].books[currentBookIndex()];
    if (book) openPicker(book);
  });
  el('translation-select').addEventListener('change', e => {
    const trId = e.target.value;
    loadIndex(trId).then(async () => {
      const idx = indexCache[trId];
      // keep the book if present in the target translation, else its first book
      let book = state.book;
      if (!idx.books.some(b => b.id === book)) book = idx.books[0].id;
      const bookEntry = idx.books.find(b => b.id === book);
      let chapter = Math.min(Math.max(state.chapter || 1, 1), bookEntry.chapters);
      // keep the verse too, clamped to the target chapter's verse count
      let verse = state.verse;
      if (verse) {
        try {
          const ch = await loadChapter(trId, book, chapter);
          if (verse > ch.v.length) verse = null;
        } catch (err) { verse = null; }
      }
      navigate({ translation: trId, book, chapter, verse }, 'push');
    });
  });
  el('btn-lang').addEventListener('click', () => setUiLang(QB_STATE.uiLang === 'fa' ? 'en' : 'fa'));
  el('btn-theme').addEventListener('click', () => setTheme(QB_STATE.theme === 'dark' ? 'light' : 'dark'));
  el('btn-menu').addEventListener('click', () => {
    if (el('drawer').classList.contains('hidden')) openDrawer(); else closeDrawer();
  });
  el('btn-drawer-close').addEventListener('click', closeDrawer);
  el('drawer-overlay').addEventListener('click', closeDrawer);
  el('btn-picker-close').addEventListener('click', closePicker);
  el('picker-overlay').addEventListener('click', closePicker);
  el('btn-about').addEventListener('click', openAbout);
  el('btn-about-close').addEventListener('click', closeAbout);
  el('about-overlay').addEventListener('click', closeAbout);

  window.addEventListener('popstate', () => {
    const r = parseRoute(location.pathname);
    if (r) ren