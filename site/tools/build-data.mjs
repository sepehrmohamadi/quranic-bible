// build-data.mjs — Quranic Bible static site data builder
// Dependency-free (Node built-ins only). Converts the already-downloaded source
// texts into per-chapter JSON files + manifest.json under site/data/.
//
// Usage: node build-data.mjs
// KJV is built only when .bible-sources/kjv/KJV.json exists (fetch-kjv.ps1 — bolls.life bulk zip).

import fs from 'fs';
import path from 'path';

const ROOT  = 'E:/Programs/Quranic Bible';
const B     = ROOT + '/.bible-sources';
const OUT   = ROOT + '/site/data';
const GEN_DATE = new Date().toISOString().slice(0, 10);

// ---------------------------------------------------------------- book tables
const OT_CODES = ['GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL'];
const NT_CODES = ['MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE','2PE','1JN','2JN','3JN','JUD','REV'];
const CODES = [...OT_CODES, ...NT_CODES];

const FA_NAMES = ['پیدایش','خروج','لاویان','اعداد','تثنیه','یوشع','داوران','روت','اول سموئیل','دوم سموئیل','اول پادشاهان','دوم پادشاهان','اول تواریخ','دوم تواریخ','عزرا','نحمیا','استر','ایوب','مزامیر','امثال','جامعه','غزل غزلهای سلیمان','اشعیا','ارمیا','مراثی ارمیا','حزقیال','دانیال','هوشع','یوئیل','عاموس','عوبدیا','یونس','میکاح','ناحوم','حبقوق','صفنیا','حجی','زکریا','ملاکی','متی','مرقس','لوقا','یوحنا','اعمال رسولان','رومیان','اول قرنتیان','دوم قرنتیان','غلاطیان','افسسیان','فیلیپیان','کولسیان','اول تسالونیکیان','دوم تسالونیکیان','اول تیموتئوس','دوم تیموتئوس','تیطوس','فیلیمون','عبرانیان','یعقوب','اول پطرس','دوم پطرس','اول یوحنا','دوم یوحنا','سوم یوحنا','یهودا','مکاشفه'];
const EN_NAMES = ['Genesis','Exodus','Leviticus','Numbers','Deuteronomy','Joshua','Judges','Ruth','1 Samuel','2 Samuel','1 Kings','2 Kings','1 Chronicles','2 Chronicles','Ezra','Nehemiah','Esther','Job','Psalms','Proverbs','Ecclesiastes','Song of Solomon','Isaiah','Jeremiah','Lamentations','Ezekiel','Daniel','Hosea','Joel','Amos','Obadiah','Jonah','Micah','Nahum','Habakkuk','Zephaniah','Haggai','Zechariah','Malachi','Matthew','Mark','Luke','John','Acts','Romans','1 Corinthians','2 Corinthians','Galatians','Ephesians','Philippians','Colossians','1 Thessalonians','2 Thessalonians','1 Timothy','2 Timothy','Titus','Philemon','Hebrews','James','1 Peter','2 Peter','1 John','2 John','3 John','Jude','Revelation'];
const CODE_INFO = Object.fromEntries(CODES.map((c, i) => [c, { fa: FA_NAMES[i], en: EN_NAMES[i] }]));

// deuterocanonical / LXX extras (used by gr.lxx)
const EXTRA_INFO = {
  TOB: { fa: 'طوبیت', en: 'Tobit' }, JDT: { fa: 'یودیت', en: 'Judith' },
  ESG: { fa: 'استر (یونانی)', en: 'Esther (Greek)' }, WIS: { fa: 'حکمت سلیمان', en: 'Wisdom of Solomon' },
  SIR: { fa: 'حکمت بن سیراخ', en: 'Sirach' }, BAR: { fa: 'باروک', en: 'Baruch' },
  LJE: { fa: 'نامهٔ ارمیا', en: 'Epistle of Jeremiah' }, S3Y: { fa: 'سرود سه جوان', en: 'Song of the Three Jews' },
  SUS: { fa: 'سوزنّا', en: 'Susanna' }, DAG: { fa: 'دانیال (یونانی)', en: 'Daniel (Greek)' },
  BEL: { fa: 'بل و اژدها', en: 'Bel and the Dragon' }, MAN: { fa: 'دعای مناسه', en: 'Prayer of Manasseh' },
  MAN2: { fa: 'دعای مناسه (تکرار منبع)', en: 'Prayer of Manasseh (duplicate fragment)' },
  '1ES': { fa: 'اول عزرا (یونانی)', en: '1 Esdras' }, '2ES': { fa: 'دوم عزرا', en: '2 Esdras' },
  '1MA': { fa: 'اول مکابیان', en: '1 Maccabees' }, '2MA': { fa: 'دوم مکابیان', en: '2 Maccabees' },
  '3MA': { fa: 'سوم مکابیان', en: '3 Maccabees' }, '4MA': { fa: 'چهارم مکابیان', en: '4 Maccabees' },
  ODE: { fa: 'اودها', en: 'Odes' }, PS2: { fa: 'مزامیر سلیمان', en: 'Psalms of Solomon' },
};

// hot_ant uses KJV-style English file names
const HOT_ANT_MAP = {
  Genesis:'GEN', Exodus:'EXO', Leviticus:'LEV', Numbers:'NUM', Deuteronomy:'DEU', Joshua:'JOS',
  Judges:'JDG', Ruth:'RUT', '1Samuel':'1SA', '2Samuel':'2SA', '1Kings':'1KI', '2Kings':'2KI',
  '1Chronicles':'1CH', '2Chronicles':'2CH', Ezra:'EZR', Nehemiah:'NEH', Esther:'EST', Job:'JOB',
  Psalms:'PSA', Proverbs:'PRO', Ecclesiastes:'ECC', SongofSongs:'SNG', Isaiah:'ISA', Jeremiah:'JER',
  Lamentations:'LAM', Ezekiel:'EZK', Daniel:'DAN', Hosea:'HOS', Joel:'JOL', Amos:'AMO',
  Obadiah:'OBA', Jonah:'JON', Micah:'MIC', Nahum:'NAM', Habakkuk:'HAB', Zephaniah:'ZEP',
  Haggai:'HAG', Zechariah:'ZEC', Malachi:'MAL',
  Matthew:'MAT', Mark:'MRK', Luke:'LUK', John:'JHN', Acts:'ACT', Romans:'ROM',
  '1Corinthians':'1CO', '2Corinthians':'2CO', Galatians:'GAL', Ephesians:'EPH', Philippians:'PHP',
  Colossians:'COL', '1Thessalonians':'1TH', '2Thessalonians':'2TH', '1Timothy':'1TI',
  '2Timothy':'2TI', Titus:'TIT', Philemon:'PHM', Hebrews:'HEB', James:'JAS', '1Peter':'1PE',
  '2Peter':'2PE', '1John':'1JN', '2John':'2JN', '3John':'3JN', Jude:'JUD', Revelation:'REV',
};

// MorphGNT file short names → USFM codes
const MORPHGNT_MAP = {
  Mt:'MAT', Mk:'MRK', Lk:'LUK', Jn:'JHN', Ac:'ACT', Ro:'ROM', '1Co':'1CO', '2Co':'2CO',
  Ga:'GAL', Eph:'EPH', Php:'PHP', Col:'COL', '1Th':'1TH', '2Th':'2TH', '1Ti':'1TI',
  '2Ti':'2TI', Tit:'TIT', Phm:'PHM', Heb:'HEB', Jas:'JAS', '1Pe':'1PE', '2Pe':'2PE',
  '1Jn':'1JN', '2Jn':'2JN', '3Jn':'3JN', Jud:'JUD', Re:'REV',
};

// OSIS book file names (morphhb wlc/osis/*.xml) → USFM codes
const OSIS_MAP = {
  Gen:'GEN', Exod:'EXO', Lev:'LEV', Num:'NUM', Deut:'DEU', Josh:'JOS', Judg:'JDG', Ruth:'RUT',
  '1Sam':'1SA', '2Sam':'2SA', '1Kgs':'1KI', '2Kgs':'2KI', '1Chr':'1CH', '2Chr':'2CH',
  Ezra:'EZR', Neh:'NEH', Esth:'EST', Job:'JOB', Ps:'PSA', Prov:'PRO', Eccl:'ECC', Song:'SNG',
  Isa:'ISA', Jer:'JER', Lam:'LAM', Ezek:'EZK', Dan:'DAN', Hos:'HOS', Joel:'JOL', Amos:'AMO',
  Obad:'OBA', Jonah:'JON', Mic:'MIC', Nah:'NAM', Hab:'HAB', Zeph:'ZEP', Hag:'HAG', Zech:'ZEC', Mal:'MAL',
};

// book headings inside the John Richards / BFBS-1905 Peshitta HTML (tertullian.org)
const PNT_MAP = {
  Matthew:'MAT', Mark:'MRK', Luke:'LUK', John:'JHN', Acts:'ACT', Romans:'ROM',
  '1Corinthians':'1CO', '2Corinthians':'2CO', Galatians:'GAL', Ephesians:'EPH',
  Philippians:'PHP', Colossians:'COL', '1Thessalonians':'1TH', '2Thessalonians':'2TH',
  '1Timothy':'1TI', '2Timothy':'2TI', Titus:'TIT', Philemon:'PHM', Hebrews:'HEB',
  James:'JAS', '1Peter':'1PE', '2Peter':'2PE', '1John':'1JN', '2John':'2JN',
  '3John':'3JN', Jude:'JUD', Revelation:'REV',
};

// ---------------------------------------------------------------- helpers
const warnings = [];
const results = {};   // id → stats

function warn(msg) { warnings.push(msg); console.log('  WARN: ' + msg); }
function fail(msg) { console.error('  FAIL: ' + msg); process.exit(1); }

function readJSON(p) { return JSON.parse(fs.readFileSync(p, 'utf8')); }

// verbatim HOT_ANT module header (mods.d/hot_ant.conf About field) — the
// license requires it "included in its entirety with any copy distributed"
const HOTANT_HEADER = [
  'HOT_ANT v1.0',
  'Dated: 2008-11-26',
  'Published by Sepehr Mohamadi — https://sepehrmohamadi.ir/',
  '',
  'Aramaic(Syriac) New Testament transliterated accourding to https://sepehrmohamadi.ir/AAT.pdf',
  '',
  'Aramaic Text Reference:',
  'The Syriac New Testament (The Peshitta)',
  'Unicode Version for E-Sword — Published by Robert Hommel 2006',
  '',
  'Hebrew Old Testament transliterated accourding to https://sepehrmohamadi.ir/HAT.pdf',
  '',
  'Hebrew Text Reference:',
  'Biblia Hebraica Stuttgartensia, ed. K. Elliger and W. Rudolph (Stuttgart: Deutsche Bibelgesellschaft, 1967/77).',
  'Copyright held by the German Bible Society, in cooperation with the United Bible Societies (UBS).',
  '',
  'Publication Statement:',
  'Date 1987-02-07',
  'Oxford Text Archive, Oxford',
  'Address: Oxford University Computing Services, 13 Banbury Road, Oxford, OX2 6NN, info@ota.ahds.ac.uk',
  'IDNO: bibl0525',
  '',
  'Availability: Freely available for non-commercial use provided that this header is included in its entirety with any copy distributed. From the printed Code manual deposited with the elecronic text: "The project was made possible ... by the gracious release granted by the Deutsche Bibelstiftung, Stuttgart, publishers of Biblia Hebraica Stuttgartensia."',
  '',
  'License: Freely available for non-commercial use provided that this header is included in its entirety with any copy distributed.',
].join('\n');

// Persian rendering of the same header (fa UI) — en stays verbatim
const HOTANT_HEADER_FA = [
  'HOT_ANT نسخهٔ ۱.۰',
  'تاریخ: 2008-11-26',
  'منتشرشده به‌دست سپهر محمدی — https://sepehrmohamadi.ir/',
  '',
  'عهد جدید آرامی (سریانی) نویسه‌گردانی‌شده بر پایهٔ https://sepehrmohamadi.ir/AAT.pdf',
  '',
  'مرجع متن آرامی:',
  'عهد جدید سریانی (پشیتا)',
  'نسخهٔ یونیکد برای E-Sword — منتشرشدهٔ رابرت هومل، ۲۰۰۶',
  '',
  'عهد عتیق عبری نویسه‌گردانی‌شده بر پایهٔ https://sepehrmohamadi.ir/HAT.pdf',
  '',
  'مرجع متن عبری:',
  'Biblia Hebraica Stuttgartensia، ویراست K. Elliger و W. Rudolph (اشتوتگارت: Deutsche Bibelgesellschaft، ۱۹۶۷/۷۷).',
  'حق نشر نزد انجمن کتاب مقدس آلمان، با همکاری انجمن‌های کتاب مقدس متحد (UBS) است.',
  '',
  'اظهارنامهٔ انتشار:',
  'تاریخ 1987-02-07',
  'آرشیو متنی آکسفورد، آکسفورد',
  'نشانی: Oxford University Computing Services، 13 Banbury Road، آکسفورد، OX2 6NN، info@ota.ahds.ac.uk',
  'شناسه (IDNO): bibl0525',
  '',
  'دسترس‌پذیری: به‌طور آزاد برای استفادهٔ غیرتجاری در دسترس است، به شرط آنکه این سرصفحه با هر نسخهٔ توزیع‌شده به‌طور کامل همراه باشد. از راهنمای چاپیِ Code همراهِ متن الکترونیکیِ سپرده‌شده در آرشیو: «این پروژه ممکن شد ... با اجازهٔ محبت‌آمیزِ Deutsche Bibelstiftung اشتوتگارت، ناشرانِ Biblia Hebraica Stuttgartensia.»',
  '',
  'مجوز: به‌طور آزاد برای استفادهٔ غیرتجاری در دسترس است، به شرط آنکه این سرصفحه با هر نسخهٔ توزیع‌شده به‌طور کامل همراه باشد.',
].join('\n');

// provenance block for index.json, derived from a manifest license entry
function provenanceFrom(me) {
  return {
    source: me.license.source,
    fetched: GEN_DATE,
    license: me.license.type,
    attribution: me.license.attribution || '',
    note: me.license.note || '',
  };
}

function ensureDirs(p) { fs.mkdirSync(p, { recursive: true }); }

// write a translation: books (ordered array of {code, name{fa,en}, chapters, verses}),
// each book carries { chapters: Map(int → array of verse strings) }
function writeTranslation(tr) {
  const dir = path.join(OUT, 'translations', tr.id);
  ensureDirs(dir);
  const booksOut = [];
  for (const book of tr.books) {
    const bookDir = path.join(dir, book.code);
    ensureDirs(bookDir);
    let verseTotal = 0;
    const chapterNums = [...book.chapters.keys()].sort((a, b) => a - b);
    const maxChapter = Math.max(...chapterNums);
    for (let c = 1; c <= maxChapter; c++) {
      const verses = book.chapters.get(c) || [];
      verseTotal += verses.length;
      fs.writeFileSync(path.join(bookDir, c + '.json'), JSON.stringify({ v: verses }), 'utf8');
    }
    const entry = { id: book.code, name: book.name, chapters: maxChapter };
    if (book.chapterNames) entry.chapterNames = book.chapterNames;
    booksOut.push(entry);
  }
  const index = { books: booksOut, provenance: tr.provenance };
  fs.writeFileSync(path.join(dir, 'index.json'), JSON.stringify(index, null, 1), 'utf8');
  const sidx = buildSearchIndex(tr);
  fs.writeFileSync(path.join(dir, 'search.json'), JSON.stringify(sidx), 'utf8');
  results[tr.id] = {
    books: booksOut.length,
    chapters: booksOut.reduce((s, b) => s + b.chapters, 0),
    verses: tr.books.reduce((s, b) => s + [...b.chapters.values()].reduce((x, a) => x + a.length, 0), 0),
    searchWords: Object.keys(sidx.words).length,
    searchKB: Math.round(fs.statSync(path.join(dir, 'search.json')).size / 1024),
  };
  console.log(`  ${tr.id}: ${results[tr.id].books} books, ${results[tr.id].chapters} chapters, ${results[tr.id].verses} verses`);
}

// -------------------------------------------------------------- search index
// Text folding for the full-text search index. The identical functions live in
// site/js/app.js (query side) — keep the two copies in sync.
//  - Arabic-script: strips tatweel, harakat, Quranic annotation marks, bidi/
//    zero-width controls; folds alef/yeh/kaf/teh-marbuta so a Persian keyboard
//    finds Arabic text (and vice versa). Uthmani dagger alef (ٰ U+0670, 9700+
//    in the mushaf text) is a letter, not a mark: converted to full alef unless
//    silent (after ى) or mushaf-only (ذلك الرحمن هذا اولئك لكن — simplified
//    spelling has no alef there); mushaf small waw/ya are real letters
//    (إِبْرَٰهِـۧمَ → ابراهیم), word-initial hamza+alef = آ
//  - Greek: NFD + strip combining marks, final sigma → sigma, lowercase
//  - ZWNJ becomes a word separator (می‌شود → "می" + "شود")
function normalizeSearchText(text) {
  return String(text)
    .toLowerCase()
    .replace(/[\u0640\u064B-\u065F\u0610-\u061A\u06D6-\u06E4\u06E8-\u06ED\u08D3-\u08FF\u200B-\u200F\u202A-\u202E]/g, '')
    .replace(/[\u0591-\u05C7]/g, '')                  // Hebrew niqqud + teamim
    .replace(/[\u0700-\u070F\u0730-\u074F]/g, '')     // Syriac marks + punctuation (܀ …)
    .replace(/\u0724/g, '\u0723')                     // Syriac final semkath → semkath
    .replace(/[\u0622\u0623\u0625\u0671]/g, '\u0627') // آ أ إ ٱ → ا
    .replace(/\u06E5/g, '\u0648')                     // mushaf small waw → و
    .replace(/[\u06E6\u06E7]/g, '\u064A')             // mushaf small ya → ي
    .replace(/(^|[^\p{L}])ءا/gu, '$1ا')               // word-initial ءا = آ (ءَايَـٰتٍ → آیات)
    .replace(/(^|[^\p{L}])ي\u0670/gu, '$1\u064A\u0627 ') // vocative يٰ → يا + space (separate word)
    .replace(/ى\u0670/g, '\u0649')                    // silent dagger alef after alef-maqsura (علىٰ)
    .replace(/\u0670/g, '\u0627')                     // standing dagger alef = true alef (كِتَـٰبِ → كتاب)
    .replace(/ذالك/g, 'ذلك')                          // mushaf-only alefs: simplified spelling
    .replace(/الرحمان/g, 'الرحمن')                    //   has no alef in هذه هؤلاء اولئك لكن
    .replace(/هاذا/g, 'هذا')                          //   هذا ذلك الرحمن حتى …
    .replace(/هاذه/g, 'هذه')
    .replace(/هاؤلاء/g, 'هؤلاء')
    .replace(/اولائك/g, 'اولئك')
    .replace(/لاكن/g, 'لكن')
    .replace(/حتاى/g, 'حتى')
    .replace(/[\u064A\u0649]/g, '\u06CC')             // ي ى → ی
    .replace(/\u0643/g, '\u06A9')                     // ك → ک
    .replace(/\u0629/g, '\u0647')                     // ة → ه
    .normalize('NFD').replace(/[\u0300-\u036F]/g, '') // Greek diacritics
    .replace(/ς/g, 'σ')
    .normalize('NFC');
}
function tokenizeSearchText(text) {
  return normalizeSearchText(text).match(/[\p{L}]+/gu) || [];
}

// build the per-translation inverted index written to <id>/search.json:
//   { lang, verses, refs: [bookIdx, chapter, verse, …] (flat, per non-empty verse,
//    vid = row), words: { token: [firstVid, delta, …] } }
function buildSearchIndex(tr) {
  const refs = [];                 // flat [bi, c, v] triplets → vid = index/3
  const words = new Map();         // token → Set(vid)
  tr.books.forEach((book, bi) => {
    for (const [c, verses] of book.chapters) {
      verses.forEach((text, i) => {
        if (!text) return;
        const vid = refs.length / 3;
        refs.push(bi, c, i + 1);
        for (const tok of new Set(tokenizeSearchText(text))) {
          let set = words.get(tok);
          if (!set) words.set(tok, set = new Set());
          set.add(vid);
        }
      });
    }
  });
  const wordsOut = {};
  for (const tok of [...words.keys()].sort()) {
    const vids = [...words.get(tok)].sort((a, b) => a - b);
    const enc = [vids[0]];                         // delta-encode ascending vids
    for (let i = 1; i < vids.length; i++) enc.push(vids[i] - vids[i - 1]);
    wordsOut[tok] = enc;
  }
  return { lang: tr.manifestEntry.language, verses: refs.length / 3, refs, words: wordsOut };
}

// ---------------------------------------------------------------- USFM parsing
function stripUSFM(text) {
  return text
    .replace(/\f[a-z0-9-]*\s[\s\S]*?\f\*/g, '')   // footnotes
    .replace(/\x[a-z0-9-]*\s[\s\S]*?\x\*/g, '')   // cross-references
    .replace(/\\[a-zA-Z0-9]+\*?/g, '')            // remaining markers + enders
    .replace(/[ \t]+/g, ' ')
    .trim();
}

function parseUSFM(text) {
  text = text.replace(/\r\n?/g, '\n');
  const id = (text.match(/\\id\s+([A-Z0-9]{3})/) || [])[1] || null;
  const h = ((text.match(/\\h\s+(.+)/) || [])[1] || '').replace(/\\[a-zA-Z0-9]+\*?/g, '').trim();
  // split into chapters
  const chapters = new Map();
  const cRe = /\\c\s+(\d+)\b/g;
  let marks = [], m;
  while ((m = cRe.exec(text))) marks.push({ n: +m[1], start: m.index });
  for (let i = 0; i < marks.length; i++) {
    const seg = text.slice(marks[i].start, i + 1 < marks.length ? marks[i + 1].start : text.length);
    const vMap = new Map();
    const vRe = /\\v\s+(\d+)\b/g;
    let vs = [], vm;
    while ((vm = vRe.exec(seg))) vs.push({ n: +vm[1], start: vm.index });
    for (let j = 0; j < vs.length; j++) {
      const vseg = seg.slice(vs[j].start, j + 1 < vs.length ? vs[j + 1].start : seg.length);
      let t = stripUSFM(vseg.replace(/^\\v\s+\d+\s*/, ''));
      vMap.set(vs[j].n, t);
    }
    chapters.set(marks[i].n, vMap);
  }
  return { id, h, chapters };
}

// normalize a chapter Map(int → text) into a dense verse array with "" gaps
function dense(vMap, warnCtx) {
  if (vMap.size === 0) return [];
  const max = Math.max(...vMap.keys());
  const out = [];
  for (let i = 1; i <= max; i++) {
    if (!vMap.has(i)) { warn(`missing verse number ${warnCtx}`); out.push(''); }
    else out.push(vMap.get(i));
  }
  return out;
}

// ---------------------------------------------------------------- builders
function buildUSFMTranslation({ id, dir, fileRe, languages, manifestEntry, expect }) {
  console.log('Building ' + id + ' from ' + dir);
  if (!fs.existsSync(dir)) { warn(id + ' source missing — SKIPPED'); return null; }
  const files = fs.readdirSync(dir).filter(f => fileRe.test(f)).sort();
  if (files.length === 0) fail(id + ': no matching USFM files in ' + dir);
  const books = [];
  for (const f of files) {
    const code = f.match(fileRe)[1];
    if (!CODE_INFO[code] && !EXTRA_INFO[code]) fail(id + ': unknown book code ' + code + ' (' + f + ')');
    const info = CODE_INFO[code] || EXTRA_INFO[code];
    const parsed = parseUSFM(fs.readFileSync(path.join(dir, f), 'utf8'));
    const chapters = new Map();
    for (const [n, vMap] of parsed.chapters) chapters.set(n, dense(vMap, `${id} ${code} ${n}`));
    books.push({
      code,
      name: { fa: parsed.h && languages.faFromH ? parsed.h : info.fa, en: languages.enFromH && parsed.h ? parsed.h : info.en },
      chapters,
    });
    if (expect && expect.books && !expect.codes.includes(code)) warn(id + ': unexpected book ' + code);
  }
  return { id, books, provenance: provenanceFrom(manifestEntry), manifestEntry };
}

function buildHotAnt() {
  console.log('Building fa.hotant from hot_ant/{ot,nt}');
  const books = [];
  for (const [testament, codes] of [['ot', OT_CODES], ['nt', NT_CODES]]) {
    const dir = path.join(B, 'hot_ant', testament);
    const files = fs.readdirSync(dir).filter(f => f.endsWith('.json') && !f.startsWith('_'));
    if (files.length !== codes.length) fail(`hot_ant ${testament}: ${files.length} files, expected ${codes.length}`);
    const byCode = {};
    for (const f of files) {
      const stem = f.replace(/\.json$/, '');
      const code = HOT_ANT_MAP[stem];
      if (!code) fail('hot_ant: unknown book name ' + stem);
      byCode[code] = readJSON(path.join(dir, f));
    }
    for (const code of codes) {
      const j = byCode[code];
      if (!j) fail('hot_ant: missing ' + code);
      const chapters = new Map();
      for (const ch of j.chapters) {
        const verses = ch.verses.map(t => (t || '').replace(/ {2,}/g, ' ').trim());
        chapters.set(ch.chapter, verses);
      }
      books.push({ code, name: { fa: CODE_INFO[code].fa, en: CODE_INFO[code].en }, chapters });
    }
  }
  const manifestEntry = {
    id: 'fa.hotant', kind: 'bible', language: 'fa', direction: 'rtl',
    name: { fa: 'نویسه‌گردانی عبری و آرامی', en: 'HOT_ANT — Persian transliteration (Hebrew OT / Aramaic NT)' },
    // en: verbatim module header (license requires it "in its entirety"); fa: its translation
    description: { fa: HOTANT_HEADER_FA, en: HOTANT_HEADER },
    license: {
      type: 'copyrighted-noncommercial',
      attribution: 'Published by Sepehr Mohamadi — https://sepehrmohamadi.ir/',
      source: 'FarsiBiblePack V2 — HOT_ANT SWORD module (zText)',
      note: 'Freely available for non-commercial use provided that this header is included in its entirety with any copy distributed.',
    },
  };
  return {
    id: 'fa.hotant', books,
    provenance: provenanceFrom(manifestEntry),
    manifestEntry,
  };
}

function buildSblgnt() {
  console.log('Building gr.sblgnt from sblgnt');
  const dir = path.join(B, 'sblgnt');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('-morphgnt.txt')).sort();
  if (files.length !== 27) fail('sblgnt: ' + files.length + ' files, expected 27');
  const books = [];
  for (const f of files) {
    const short = f.match(/^\d\d-(.+?)-morphgnt\.txt$/)[1];
    const code = MORPHGNT_MAP[short];
    if (!code) fail('sblgnt: unknown short name ' + short);
    const lines = fs.readFileSync(path.join(dir, f), 'utf8').split('\n');
    const chapters = new Map();
    let cur = null, words = [];
    const flush = () => {
      if (!cur) return;
      const vMap = chapters.get(cur[0]) || new Map();
      vMap.set(cur[1], words.join(' '));
      chapters.set(cur[0], vMap);
    };
    for (const line of lines) {
      const mm = line.match(/^(\d{2})(\d{2})(\d{2})\s+\S+\s+\S+\s+(\S+)/);
      if (!mm) continue;
      const key = [+mm[2], +mm[3]];
      if (!cur || cur[0] !== key[0] || cur[1] !== key[1]) { flush(); cur = key; words = []; }
      words.push(mm[4]);
    }
    flush();
    const denseCh = new Map();
    for (const [n, vMap] of chapters) denseCh.set(n, dense(vMap, `sblgnt ${code} ${n}`));
    books.push({ code, name: { fa: CODE_INFO[code].fa, en: CODE_INFO[code].en }, chapters: denseCh });
  }
  return {
    id: 'gr.sblgnt', books,
    provenance: {
      source: 'MorphGNT/sblgnt (https://github.com/morphgnt/sblgnt)',
      fetched: '2026-11-06',
      license: 'CC BY 4.0 — The Greek New Testament: SBL Edition, © 2010 Society of Biblical Literature and Logos Bible Software',
    },
    manifestEntry: {
      id: 'gr.sblgnt', kind: 'bible', language: 'gr', direction: 'ltr',
      name: { fa: 'عهد جدید یونانی (SBL)', en: 'Greek New Testament (SBLGNT)' },
      description: {
        fa: 'عهد جدید یونانی ویرایش انجمن کتاب مقدس (SBLGNT) در ویراست MorphGNT؛ با مجوز CC BY 4.0. شماره‌گذاری آیه‌ها به روایت متن انتقادی است (مثلاً یوحنا ۸:۱–۱۱ در این متن نیست).',
        en: 'The Greek New Testament (SBL Edition), MorphGNT edition; licensed CC BY 4.0. Versification follows the critical text (e.g. John 8:1–11 absent).',
      },
      license: {
        type: 'CC-BY-4.0',
        attribution: 'The Greek New Testament: SBL Edition — © 2010 Society of Biblical Literature and Logos Bible Software',
        source: 'https://github.com/morphgnt/sblgnt',
        note: 'MorphGNT edition (lemma text columns joined); critical-text versification (e.g. John 8:1–11 absent).',
      },
    },
  };
}

// ------------------------------------------------------- WLC / OSHB (he.wlc)
// Plain reading text from the OSIS XML: word contents joined with spaces.
// The per-word lemma/morph attributes stay in the local library only — the
// site ships the reading text (with niqqud + teamim), not the analysis layer.
function osisVerseText(inner) {
  return inner
    .replace(/<note[\s\S]*?<\/note>/g, '')   // editorial remarks + KJV mapping + qere apparatus
    .replace(/<[^>]+>/g, ' ')                // strip tags, keep text and <seg> punctuation
    .replace(/\//g, '')                      // OSHB morpheme separator (בְּ/רֵאשִׁית → בְּרֵאשִׁית)
    .replace(/\s+/g, ' ')
    .replace(/ *\u05BE */g, '\u05BE')        // tighten maqqef
    .replace(/ *\u05C3/g, '\u05C3')          // tighten sof pasuq
    .trim();
}

function buildWlcOsis() {
  console.log('Building he.wlc from wlc/osis');
  const dir = path.join(B, 'wlc/osis');
  const files = fs.readdirSync(dir).filter(f => f.endsWith('.xml') && f !== 'VerseMap.xml');
  if (files.length !== 39) fail('wlc: ' + files.length + ' book files, expected 39');
  const byCode = {};
  for (const f of files) {
    const osis = f.replace(/\.xml$/, '');
    const code = OSIS_MAP[osis];
    if (!code) fail('wlc: unknown OSIS book ' + osis);
    const text = fs.readFileSync(path.join(dir, f), 'utf8');
    const chapters = new Map();
    const vRe = /<verse osisID="([^"]+)"[^>]*>([\s\S]*?)<\/verse>/g;
    let m;
    while ((m = vRe.exec(text))) {
      const [, c, v] = m[1].split('.');
      const vMap = chapters.get(+c) || new Map();
      if (vMap.has(+v)) fail('wlc: duplicate verse ' + m[1]);
      vMap.set(+v, osisVerseText(m[2]));
      chapters.set(+c, vMap);
    }
    if (chapters.size === 0) fail('wlc: no verses in ' + f);
    const denseCh = new Map();
    for (const [n, vMap] of chapters) denseCh.set(n, dense(vMap, 'he.wlc ' + code + ' ' + n));
    byCode[code] = { code, name: { fa: CODE_INFO[code].fa, en: CODE_INFO[code].en }, chapters: denseCh };
  }
  const books = OT_CODES.map(c => { if (!byCode[c]) fail('wlc: missing ' + c); return byCode[c]; });
  const manifestEntry = {
    id: 'he.wlc', kind: 'bible', language: 'he', direction: 'rtl',
    name: { fa: 'عهد عتیق عبری (WLC)', en: 'Hebrew Old Testament (WLC)' },
    description: {
      fa: 'متن عبری عهد عتیق بر پایهٔ Westminster Leningrad Codex (WLC، ویراست ۴.۲۰) — نویسه‌گردانی دیجیتالِ استاندارد از قانون لنینگراد B19A (سال ۱۰۰۸ میلادی) به‌کار Groves Center. متن WLC در مالکیت عمومی است، همان‌گونه که در سرصفحهٔ OSIS خودش تصریح شده است. نشانه‌گذاری واژه‌به‌واژهٔ ریشه و صرف و نشانه‌گذاری OSIS از پروژهٔ Open Scriptures Hebrew Bible (OSHB) است با مجوز CC BY 4.0 که در همین‌جا به آن اعتبار داده می‌شود؛ لایهٔ تحلیلی در کتابخانهٔ محلی پروژه نگه داشته شده و متن قرائت به سایت می‌آید. شماره‌گذاری آیه‌ها بر مبنای تقسیم‌بندی خودِ متن عبری است (عنوان مزامیر آیهٔ ۱ به‌شمار می‌آید و مجموع مزامیر ۲٬۵۲۷ آیه است)؛ هر ترجمه در این سایت شماره‌گذاری خودش را دارد. از یادداشت‌های حاشیهٔ قِری/کتیبِ منبع صرف‌نظر شده و متن کتیب همراه نشانهٔ پایان آیه (׃) حفظ شده است.',
      en: 'The Hebrew Old Testament — Westminster Leningrad Codex (WLC 4.20), the standard digital transcription of the Leningrad Codex B19A (1008 CE) produced under the Groves Center. The WLC text is in the Public Domain, as declared in its own OSIS work header. The word-level lemma/morphology encoding and OSIS markup come from the Open Scriptures Hebrew Bible (OSHB) project, licensed CC BY 4.0 and credited here; the analysis layer stays in the local library and the site ships the reading text. Versification follows the Hebrew text divisions (a Psalm superscription counts as verse 1, giving Psalms 2,527 verses); every translation on this site keeps its own numbering. The source module\u2019s ketiv/qere margin is not carried; the reading text keeps the ketiv with verse-end sof pasuq (\u05C3).',
    },
    license: {
      type: 'public-domain',
      attribution: 'Westminster Leningrad Codex — Groves Center / Westminster Theological Seminary (text: Public Domain); Open Scriptures Hebrew Bible Project (OSIS + lemma/morphology encoding: CC BY 4.0)',
      source: 'https://github.com/openscriptures/morphhb',
      note: 'The WLC Hebrew text is Public Domain; the OSHB OSIS/lemma/morphology encoding is CC BY 4.0 and is attributed here.',
    },
  };
  return { id: 'he.wlc', books, provenance: provenanceFrom(manifestEntry), manifestEntry };
}

// ------------------------------------------------------- Peshitta (sy.peshitta)
// John Richards\u2019 digital transcription of the BFBS 1905 Peshitta NT, hosted
// inline on Roger Pearse\u2019s Syriac Library page: chapter headings like
// "<br>Matthew  1<br>" (one header — 1John — lacks the leading <br>), verses
// as "  N  text ܀" lines; all Syriac stored as numeric character references.
function decodeEntities(s) {
  return s
    .replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(+n))
    .replace(/&#x([0-9a-fA-F]+);/g, (_, n) => String.fromCodePoint(parseInt(n, 16)));
}

// Verse numbers normally sit on their own physical line; in one spot
// (Rev 20:8/9) the next number is embedded mid-line right after the previous
// verse's end-mark entity, so split it back out before decoding.
function splitInlineVerses(raw) {
  const out = [];
  let rest = raw, pending = null;
  for (;;) {
    const im = /&#1792;\s*(\d{1,3})\s{1,3}/.exec(rest);
    if (!im) { out.push({ num: pending, text: rest }); break; }
    out.push({ num: pending, text: rest.slice(0, im.index) + '&#1792;' });
    pending = +im[1];
    rest = rest.slice(im.index + im[0].length);
  }
  return out;
}

function buildPeshitta() {
  console.log('Building sy.peshitta from syr/bfbs1905');
  const file = path.join(B, 'syr/bfbs1905/new_testament.htm');
  if (!fs.existsSync(file)) { warn('sy.peshitta source missing — SKIPPED'); return null; }
  const lines = fs.readFileSync(file, 'utf8').replace(/\r\n?/g, '\n').split('\n');
  const byCode = new Map();
  const headerRe = /^(?:<br>)?([A-Za-z0-9 .]+?)\s+(\d+)<br>\s*$/;
  const verseRe = /^\s*(\d+)\s+(.+?)\s*$/;
  let cur = null, chapter = 0;
  for (const raw of lines) {
    const hm = raw.match(headerRe);
    if (hm) {
      const code = PNT_MAP[hm[1].trim()];
      if (!code) fail('peshitta: unknown book heading "' + hm[1] + '"');
      if (!byCode.has(code)) byCode.set(code, { code, name: { fa: CODE_INFO[code].fa, en: CODE_INFO[code].en }, chapters: new Map() });
      cur = byCode.get(code);
      chapter = +hm[2];
      if (cur.chapters.has(chapter)) fail('peshitta: duplicate chapter ' + code + ' ' + chapter);
      cur.chapters.set(chapter, new Map());
      continue;
    }
    if (!cur) continue;
    const vm = raw.match(verseRe);
    if (!vm) continue;                      // <br> lines, </span>, footer prose …
    const vMap = cur.chapters.get(chapter);
    for (const seg of splitInlineVerses(vm[2])) {
      const n = seg.num !== null ? seg.num : +vm[1];
      const text = decodeEntities(seg.text)
        .replace(/[\u0700-\u070F]/g, '')      // ܀ verse-end / book-end marks + abbreviation signs
        .replace(/<[^>]+>/g, '')
        .replace(/[ \t]+/g, ' ')
        .trim();
      if (!text) warn('peshitta: empty verse ' + cur.code + ' ' + chapter + ':' + n);
      if (vMap.has(n)) fail('peshitta: duplicate verse ' + cur.code + ' ' + chapter + ':' + n);
      vMap.set(n, text);
    }
  }
  if (byCode.size !== 27) fail('peshitta: ' + byCode.size + ' books, expected 27');
  for (const b of byCode.values()) {
    if (b.chapters.size === 0) fail('peshitta: no verses in ' + b.code);
    const denseCh = new Map();
    for (const [n, vMap] of b.chapters) denseCh.set(n, dense(vMap, 'sy.peshitta ' + b.code + ' ' + n));
    b.chapters = denseCh;
  }
  const books = NT_CODES.map(c => { if (!byCode.has(c)) fail('peshitta: missing ' + c); return byCode.get(c); });
  const manifestEntry = {
    id: 'sy.peshitta', kind: 'bible', language: 'sy', direction: 'rtl',
    name: { fa: 'عهد جدید سریانی (پشیتا)', en: 'Syriac New Testament (Peshitta)' },
    description: {
      fa: 'عهد جدید سریانی (پشیتا) بر پایهٔ چاپ انجمن کتاب مقدس بریتانیا و خارجی (BFBS)، لندن ۱۹۰۵؛ نسخهٔ دیجیتال به‌دست جان ریچاردز (۱۵ مهٔ ۲۰۰۱) و میزبانی‌شده در کتابخانهٔ سریانی راجر پیرس (tertullian.org)؛ صفحهٔ میزبان به‌تصریح آن را «Public domain» اعلام کرده است. هر ۲۷ کتاب — از جمله پنج کتاب متأخر (دوم پطرس، دوم و سوم یوحنا، یهودا و مکاشفه) — در همین چاپ آمده است و شماره‌گذاری آیه‌ها با شماره‌گذاری رایج (هم‌ارز کینگ جیمز) یکسان است؛ بند مرد زانی (یوحنا ۷:۵۳–۸:۱۱) در همین چاپ موجود است.',
      en: 'The Syriac New Testament (Peshitta) after the British and Foreign Bible Society printing, London 1905; digitized by John Richards (15 May 2001) and hosted on Roger Pearse\u2019s Syriac Library (tertullian.org); the hosting page states verbatim that it is "Public domain". All 27 books — including the five later books (2 Peter, 2\u20133 John, Jude, Revelation) — appear in this printing, and versification matches the common (KJV-equivalent) numbering; the pericope adulterae (John 7:53\u20138:11) is included in this printing.',
    },
    license: {
      type: 'public-domain',
      attribution: 'The Syriac New Testament (Peshitta) — British and Foreign Bible Society, 1905 printing; digital transcription by John Richards (2001), hosted by Roger Pearse (tertullian.org)',
      source: 'https://www.tertullian.org/rpearse/thesyriaclibrary/new_testament.htm',
      note: 'Public domain — stated verbatim on the hosting page.',
    },
  };
  return { id: 'sy.peshitta', books, provenance: provenanceFrom(manifestEntry), manifestEntry };
}

// ------------------------------------------------------- Van Dyke Arabic (ar.svd)
// bolls.life bulk SVD.zip → .bible-sources/svd/: per-book dirs use the exact
// hot_ant module names, so the book→code map is HOT_ANT_MAP inverted. Verse
// numbering follows the printed SVD edition: Ps 72:20, Ps 150:6, Mt 17:26 and
// Mark 4:3 are merged into the preceding verse — dense() keeps an empty slot
// so later verse numbers stay aligned. 2Corinthians 8:3, missing from the
// bolls source, is restored by build-svd-library.mjs (RESTORED_VERSES);
// everything else is KJV-equivalent (31,098 verses).
function buildSvd() {
  console.log('Building ar.svd from svd');
  const root = path.join(B, 'svd');
  if (!fs.existsSync(root)) { warn('ar.svd source missing — SKIPPED'); return null; }
  const dirByCode = Object.fromEntries(Object.entries(HOT_ANT_MAP).map(([name, code]) => [code, name]));
  const books = [];
  for (const code of CODES) {
    const bookDir = path.join(root, dirByCode[code]);
    if (!fs.existsSync(bookDir)) fail('svd: missing book dir ' + dirByCode[code]);
    const chapters = new Map();
    const nums = fs.readdirSync(bookDir)
      .filter(f => f.endsWith('.json')).map(f => parseInt(f, 10)).sort((a, b) => a - b);
    for (const c of nums) {
      const vMap = new Map();
      for (const v of readJSON(path.join(bookDir, c + '.json'))) {
        if (vMap.has(v.verse)) fail('svd: duplicate verse ' + code + ' ' + c + ':' + v.verse);
        vMap.set(v.verse, (v.text || '').replace(/ {2,}/g, ' ').trim());
      }
      chapters.set(c, dense(vMap, 'ar.svd ' + code + ' ' + c));
    }
    books.push({ code, name: { fa: CODE_INFO[code].fa, en: CODE_INFO[code].en }, chapters });
  }
  const manifestEntry = {
    id: 'ar.svd', kind: 'bible', language: 'ar', direction: 'rtl',
    name: { fa: 'ترجمهٔ عربی وندایک (SVD)', en: 'Van Dyke Arabic Bible (Smith & Van Dyke)' },
    description: {
      fa: 'ترجمهٔ عربی کتاب مقدس از اسمیت و وندایک (۱۸۶۵) — ترجمهٔ کلاسیک عربیِ پروتستانتی، در مالکیت عمومی؛ متن کامل با اِعراب از bolls.life (بستهٔ SVD.zip). شماره‌گذاری آیه‌ها هم‌ارز کینگ جیمز است، جز چهار ادغامِ متن چاپی وندایک (مزامیر ۷۲:۲۰ و ۱۵۰:۶ و متی ۱۷:۲۶ و مرقس ۴:۳ در آیهٔ پیشین ادغام شده‌اند و جای‌شان خالی می‌ماند). دوم قرنتیان ۸:۳ که در بستهٔ منبع bolls جا افتاده بود، دستی بر مبنای متن چاپی وندایک بازگردانده شده است.',
      en: 'The Smith & Van Dyke Arabic Bible (1865) — the classic Protestant Arabic translation, in the public domain; full text with tashkeel from bolls.life (bulk SVD.zip). Versification matches KJV except four SVD-edition merges (Ps 72:20, Ps 150:6, Mt 17:26 and Mark 4:3 are folded into the preceding verse — their slots stay empty). 2 Corinthians 8:3, missing from the bolls source, has been restored from the standard Van Dyke text.',
    },
    license: {
      type: 'public-domain',
      attribution: 'Smith & Van Dyke Arabic Bible (1865) — commonly known as the Van Dyke translation',
      source: 'https://bolls.life/static/translations/SVD.zip (bolls.life SVD)',
      note: 'Public domain. 31,098 verses: Ps 72:20, Ps 150:6, Mt 17:26 and Mark 4:3 are SVD-edition merges into the preceding verse (empty slots kept for alignment); 2 Corinthians 8:3, missing from the bolls source, is restored from the standard Van Dyke text.',
    },
  };
  return { id: 'ar.svd', books, provenance: provenanceFrom(manifestEntry), manifestEntry };
}

// ------------------------------------------------------- King James (en.kjv)
// bolls.life bulk KJV.zip → .bible-sources/kjv/KJV.json: one flat array of
// {pk, translation, book, chapter, verse, text} rows. Book numbers 1-66 are
// the Protestant canon, numbers 67-88 the KJV Apocrypha (1 Esdras, Tobit,
// Judith, Wisdom, Sirach, Epistle of Jeremiah, Baruch, 1-2 Maccabees, Prayer
// of Manasseh, 2 Esdras, Susanna, Bel and the Dragon; 83 = the source's
// duplicate Prayer of Manasseh fragment, shipped verbatim as MAN2; 88 =
// "Azariah", the Song of the Three Holy Children), and the Greek additions
// to Esther (10:4-13 + chapters 11-16) extend book 17 inside the book of
// Esther. Per project policy nothing is removed: all 36,810 rows / 81 books /
// 1,362 chapters ship; only tags are stripped from the reading text.
function kjvVerseText(t) {
  return (t || '')
    .replace(/<sup>[\s\S]*?<\/sup>/g, '') // 1769 margin notes (Heb. readings / "or," variants)
    .replace(/<S>[^<]*<\/S>/g, '')        // Strong numbers — analysis layer stays out of the reading text
    .replace(/<[^>]+>/g, '')              // <i>/<b> emphasis wrappers — keep the words, drop the tags
    .replace(/ {2,}/g, ' ')
    .trim();
}

// bolls bookids beyond the 66-book canon → codes (fa/en names from EXTRA_INFO)
const KJV_APOC_BY_ID = { 67: '1ES', 68: 'TOB', 69: 'JDT', 70: 'WIS', 71: 'SIR', 72: 'LJE', 73: 'BAR', 74: '1MA', 75: '2MA', 76: 'MAN', 77: '2ES', 78: 'SUS', 79: 'BEL', 83: 'MAN2', 88: 'S3Y' };

function buildKjvBolls() {
  console.log('Building en.kjv from kjv/KJV.json');
  const file = path.join(B, 'kjv/KJV.json');
  if (!fs.existsSync(file)) { warn('en.kjv source missing — SKIPPED'); return null; }
  const rows = readJSON(file);
  const byBook = new Map(); // bolls bookid → Map(chapter → Map(verse → text))
  for (const r of rows) {
    if (!(r.book >= 1 && r.book <= 66) && !KJV_APOC_BY_ID[r.book]) fail('en.kjv: unexpected book number ' + r.book);
    const vMap = byBook.get(r.book) || new Map();
    const chMap = vMap.get(r.chapter) || new Map();
    if (chMap.has(r.verse)) fail('en.kjv: duplicate verse ' + r.book + ' ' + r.chapter + ':' + r.verse);
    chMap.set(r.verse, kjvVerseText(r.text));
    vMap.set(r.chapter, chMap);
    byBook.set(r.book, vMap);
  }
  const order = Array.from({ length: 66 }, (_, i) => i + 1)
    .concat(Object.keys(KJV_APOC_BY_ID).map(Number).sort((a, b) => a - b));
  const books = [];
  for (const n of order) {
    const code = n <= 66 ? CODES[n - 1] : KJV_APOC_BY_ID[n];
    const info = CODE_INFO[code] || EXTRA_INFO[code];
    if (!info) fail('en.kjv: no book info for ' + code);
    const chMap = byBook.get(n);
    if (!chMap || chMap.size === 0) fail('en.kjv: no verses in ' + code);
    const denseCh = new Map();
    for (const [c, vMap] of [...chMap.entries()].sort((a, b) => a[0] - b[0])) denseCh.set(c, dense(vMap, 'en.kjv ' + code + ' ' + c));
    books.push({ code, name: { fa: info.fa, en: info.en }, chapters: denseCh });
  }
  const manifestEntry = {
    id: 'en.kjv', kind: 'bible', language: 'en', direction: 'ltr',
    name: { fa: 'ترجمه انگلیسی شاه جیمز (KJV)', en: 'King James Version (KJV)' },
    description: {
      fa: 'ترجمهٔ کینگ جیمز (۱۷۶۹)، در مالکیت عمومی؛ متن کامل از بستهٔ انبوه bolls.life (KJV.zip) با همهٔ ۸۱ کتاب — شریعهٔ ۶۶ کتابی به‌همراه آپوکریفای چاپ کینگ جیمز (اول و دوم عزرا، طوبیت، یودیت، حکمت، حکمت بن سیراخ، نامهٔ ارمیا، باروک، اول و دوم مکابیان، دعای مناسه، سوزنّا، بل و اژدها و سرود سه مرد مقدس/آزریا) — و افزوده‌های یونانی استر در درون کتاب استر (استر ۱۰:۴–۱۳ و باب‌های ۱۱–۱۶). بر پایهٔ سیاست کامل‌بودن، هیچ چیز از منبع حذف نشده است: هر ۳۶٬۸۱۰ آیهٔ منبع در ۱٬۳۶۲ باب عرضه می‌شود. متن قرائت با حذف شماره‌های استرانگ درون‌خطی (<S>) و یادداشت‌های حاشیهٔ چاپ ۱۷۶۹ (<sup>) و ساده‌سازی برچسب‌های تأکید (<i>/<b>) عرضه می‌شود؛ چاپ ۱۷۶۹ آیه‌شماری خودش را دارد (مثلاً استر ۱۰ = ۱۳ آیه) و هر ترجمه در این سایت شماره‌گذاری خودش را نگه می‌دارد. در دادهٔ منبع «دعای مناسه» دو بار آمده است (شناسهٔ کتاب ۷۶ و ۸۳) و هر دو همان‌طور که هستند عرضه می‌شوند (MAN و MAN2). این ترجمه با اجرای tools/fetch-kjv.ps1 به سایت افزوده می‌شود.',
      en: 'The King James Version (1769), public domain; the complete text from the bolls.life bulk KJV.zip with all 81 books \u2014 the 66-book canon together with the KJV Apocrypha (1\u20132 Esdras, Tobit, Judith, Wisdom, Sirach, Epistle of Jeremiah, Baruch, 1\u20132 Maccabees, Prayer of Manasseh, Susanna, Bel and the Dragon, and the Song of the Three Holy Children / Azariah) \u2014 and the Greek additions to Esther inside the book of Esther (Esther 10:4\u201313 + chapters 11\u201316). Nothing is removed from the source: all 36,810 verses ship in 1,362 chapters. The reading text strips the inline <S> Strong-number tags and the 1769 margin notes (<sup>) and flattens <i>/<b> emphasis wrappers; the 1769 edition keeps its own versification (e.g. Esther 10 = 13 verses). The source carries "Prayer of Manasseh" twice (book ids 76 and 83); both ship verbatim (MAN and MAN2). Built into the site by tools/fetch-kjv.ps1.',
    },
    license: {
      type: 'public-domain',
      attribution: '',
      source: 'https://bolls.life/static/translations/KJV.zip (bolls.life KJV — bulk JSON with Strong numbers)',
      note: 'Public domain. Nothing excluded: all 81 books and all 36,810 verses of the bolls bulk file ship (66-book canon + KJV Apocrypha + the Greek additions to Esther; the source\u2019s duplicate Prayer of Manasseh fragment ships verbatim as MAN2). Strong tags and 1769 margin notes stripped from the reading text.',
    },
  };
  return { id: 'en.kjv', books, provenance: provenanceFrom(manifestEntry), manifestEntry };
}

// ---------------------------------------------------------------- Quran
function quranVerseMap(file) {
  const j = readJSON(file);
  return j.verses; // { "s:v": text }
}

function buildQuranFromMap({ id, file, manifestEntry, direction }) {
  console.log('Building ' + id);
  const verses = quranVerseMap(file);
  const chapters = new Map();
  for (const [k, t] of Object.entries(verses)) {
    const [s, v] = k.split(':').map(Number);
    const vMap = chapters.get(s) || new Map();
    vMap.set(v, (t || '').trim());
    chapters.set(s, vMap);
  }
  return finalizeQuran({ id, chapters, manifestEntry, direction });
}

function buildQuranPM({ dir, manifestEntry }) {
  console.log('Building en.quranpm from ' + dir);
  const index = readJSON(path.join(dir, 'index.json'));
  const chapters = new Map();
  for (const [sn, meta] of Object.entries(index.surahs)) {
    const page = readJSON(path.join(dir, meta.file));
    const wt = page.wikitext;
    const vMap = new Map();
    for (const line of wt.split('\n')) {
      const mm = line.match(/^\|\s*(\d{3}):(\d{3})\s*\|\|/);
      if (!mm) continue;
      const parts = line.split('||');
      if (parts.length < 2) continue;
      let t = parts[1].trim();
      t = t
        .replace(/<ref[\s\S]*?<\/ref>/g, '').replace(/<ref[^>]*\/>/g, '')
        .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
        .replace(/\{\{[^}]*\}\}/g, '')
        .replace(/&nbsp;/g, ' ')
        .replace(/<(u|b|big|i|small|sub|sup)[^>]*>/g, '').replace(/<\/(u|b|big|i|small|sub|sup)>/g, '')
        .replace(/''/g, '')
        .replace(/&amp;/g, '&').replace(/&lt;/g, '<').replace(/&gt;/g, '>')
        .replace(/&quot;/g, '"').replace(/&#39;/g, "'")
        .replace(/\s{2,}/g, ' ').trim();
      vMap.set(+mm[2], t);
    }
    chapters.set(+sn, vMap);
  }
  return finalizeQuran({ id: 'en.quranpm', chapters, manifestEntry, direction: 'ltr' });
}

function finalizeQuran({ id, chapters, manifestEntry, direction }) {
  if (chapters.size !== 114) fail(id + ': ' + chapters.size + ' surahs, expected 114');
  // normalize Map(int → Map(int → text)) into Map(int → dense verse array)
  const denseCh = new Map();
  for (const [n, vMap] of chapters) denseCh.set(n, dense(vMap, `${id} ${n}`));
  const chapterNames = SURAH_NAMES.map(s => ({ n: s.n, ar: s.ar, en: s.en, enT: s.enT }));
  return {
    id, direction,
    books: [{ code: 'QUR', name: { fa: 'قرآن', en: 'Quran' }, chapters: denseCh, chapterNames }],
    provenance: provenanceFrom(manifestEntry),
    manifestEntry,
  };
}

function loadSurahNames() {
  const raw = readJSON('E:/Programs/Research/.scratch/alquran_fa_fooladvand.json');
  const clean = s => s.replace(/\s+/g, ' ').trim();
  SURAH_NAMES = raw.data.surahs.map(s => ({ n: s.number, ar: clean(s.name), en: clean(s.englishName), enT: clean(s.englishNameTranslation) }));
  if (SURAH_NAMES.length !== 114) fail('surah names: ' + SURAH_NAMES.length + ', expected 114');
}
let SURAH_NAMES = null;

// ---------------------------------------------------------------- main
fs.rmSync(OUT, { recursive: true, force: true });
ensureDirs(OUT);

loadSurahNames();

const manifest = { generated: GEN_DATE, site: { name: 'Quranic Bible' }, translations: [] };

// --- Quran translations
const quranAr = buildQuranFromMap({
  id: 'ar.uthmani', file: 'E:/Programs/Research/sources/quran/ar.uthmani.json', direction: 'rtl',
  manifestEntry: {
    id: 'ar.uthmani', kind: 'quran', language: 'ar', direction: 'rtl',
    name: { fa: 'قرآن — متن عثمانی', en: 'Quran — Uthmani text' },
    description: {
      fa: 'متن عربی قرآن کریم با رسم‌الخط عثمانی؛ همان متن استاندارد مورد استفاده در مصحف. متن عربی قرآن در مالکیت عمومی است.',
      en: 'The standard Uthmani-script Arabic text of the Quran. The Arabic text of the Quran is in the public domain.',
    },
    license: { type: 'public-domain', attribution: '', source: 'https://api.quran.com/api/v4/quran/verses/uthmani', note: 'The Arabic text of the Quran is public domain.' },
  },
});
const quranFa = buildQuranFromMap({
  id: 'fa.fooladvand', file: 'E:/Programs/Research/sources/quran/fa.fooladvand.json', direction: 'rtl',
  manifestEntry: {
    id: 'fa.fooladvand', kind: 'quran', language: 'fa', direction: 'rtl',
    name: { fa: 'قرآن — ترجمهٔ فولادوند', en: 'Quran — Fooladvand translation' },
    description: {
      fa: 'ترجمهٔ فارسی قرآن کریم از محمد مهدی فولادوند، از ترجمه‌های رایج و معتبر فارسی. از طریق Tanzil.net و AlQuran.cloud به‌صورت رایگان برای استفادهٔ غیرتجاری همراه با ذکر منبع عرضه شده است.',
      en: 'Persian translation of the Quran by Mohammad Mehdi Fooladvand, one of the most widely used Persian translations. Served via Tanzil.net / AlQuran.cloud — free for non-commercial use with attribution.',
    },
    license: {
      type: 'copyrighted-noncommercial', attribution: 'ترجمهٔ قرآن کریم: محمد مهدی فولادوند',
      source: 'https://api.alquran.cloud/v1/quran/fa.fooladvand',
      note: 'Served via Tanzil.net / AlQuran.cloud — free for non-commercial use with attribution.',
    },
  },
});
const quranPm = buildQuranPM({
  dir: 'E:/Programs/Research-en/references/quran-progressive-muslims',
  manifestEntry: {
    id: 'en.quranpm', kind: 'quran', language: 'en', direction: 'ltr',
    name: { fa: 'قرآن — ترجمهٔ مسلمانان مترقی', en: 'Quran — The Message (Progressive Muslims)' },
    description: {
      fa: 'ترجمهٔ انگلیسی «The Message» از سازمان مسلمانان مترقی؛ ترجمه‌ای مدرن و تحت‌اللفظی که توسط صاحب اثر به مالکیت عمومی جهانی اهدا شده است. از ویکی‌منبع با حفظ شناسهٔ نسخه‌ها بازنشر می‌شود.',
      en: '"The Message" — a modern literal English translation by the Progressive Muslims Organization, released into the public domain worldwide by its copyright holder. Republished from Wikisource with page revision IDs preserved.',
    },
    license: {
      type: 'public-domain',
      attribution: 'The Message: A Modern Literal Translation of the Quran — Progressive Muslims Organization',
      source: 'https://en.wikisource.org/wiki/Quran_(Progressive_Muslims_Organization)',
      note: 'Public domain worldwide — released by the copyright holder.',
    },
  },
});

// --- Bible translations
const opv = buildUSFMTranslation({
  id: 'fa.opv', dir: path.join(B, 'pesopv/usfm'), fileRe: /^\d\d-([A-Z0-9]{3})pesOPV\.usfm$/,
  languages: { faFromH: true, enFromH: false },
  manifestEntry: {
    id: 'fa.opv', kind: 'bible', language: 'fa', direction: 'rtl',
    name: { fa: 'ترجمهٔ فارسی قدیم', en: 'Old Persian Version (POV)' },
    description: {
      fa: 'ترجمهٔ قدیم فارسی (سنت هنری مارتین، بازنگری ۱۸۹۶) — یکی از نخستین ترجمه‌های کامل کتاب مقدس به زبان فارسی، در مالکیت عمومی. متن USFM از eBible.org (pesOPV).',
      en: 'The Old Persian Version (Henry Martyn tradition, 1896 revision) — one of the earliest complete Persian Bible translations, in the public domain. USFM text from eBible.org (pesOPV).',
    },
    license: { type: 'public-domain', attribution: '', source: 'eBible.org pesOPV (Henry Martyn tradition, 1896 revision)', note: '' },
  },
  expect: { books: 66, codes: CODES },
});
const hotant = buildHotAnt();
const lxx = buildUSFMTranslation({
  id: 'gr.lxx', dir: path.join(B, 'lxx/usfm'), fileRe: /^\d\d-([A-Z0-9]{3})grclxx\.usfm$/,
  languages: { faFromH: false, enFromH: false },
  manifestEntry: {
    id: 'gr.lxx', kind: 'bible', language: 'gr', direction: 'ltr',
    name: { fa: 'هفتادگانی یا سبعینه', en: 'Septuagint (Rahlfs LXX)' },
    description: {
      fa: 'هفتادگانی یا سبعینه (نسخهٔ رالفس) — یونانیِ عهد عتیق با ۵۲ کتاب شامل آپوکریفای یونانی؛ در مالکیت عمومی. متن USFM از eBible.org (grclxx).',
      en: 'The Septuagint (Rahlfs edition) — the Greek Old Testament in 52 books including the Greek deuterocanon; public domain. USFM text from eBible.org (grclxx).',
    },
    license: { type: 'public-domain', attribution: '', source: 'eBible.org grclxx (Rahlfs Septuagint)', note: '' },
  },
});
const sblgnt = buildSblgnt();
const wlc = buildWlcOsis();
const peshitta = buildPeshitta();
const svd = buildSvd();
const kjv = buildKjvBolls();

// --- finalize
for (const tr of [quranAr, quranFa, quranPm, opv, hotant, lxx, wlc, sblgnt, peshitta, svd, kjv]) {
  if (!tr) continue;
  manifest.translations.push(tr.manifestEntry);
  writeTranslation(tr);
}
fs.writeFileSync(path.join(OUT, 'manifest.json'), JSON.stringify(manifest, null, 1), 'utf8');

// ---------------------------------------------------------------- validation
console.log('\n=== VALIDATION ===');
const getCh = (trId, code, c) => {
  const j = JSON.parse(fs.readFileSync(path.join(OUT, 'translations', trId, code, c + '.json'), 'utf8'));
  return j.v;
};
function assert(cond, msg) { if (!cond) fail(msg); else console.log('  ok: ' + msg); }

if (results['fa.opv']) {
  assert(results['fa.opv'].books === 66 && results['fa.opv'].chapters === 1189, 'fa.opv 66 books / 1189 chapters');
  assert(results['fa.opv'].verses > 30000 && results['fa.opv'].verses < 32000, 'fa.opv verse total in range (' + results['fa.opv'].verses + ')');
  assert(getCh('fa.opv', 'GEN', 1)[0].includes('ابتدا'), 'fa.opv Gen 1:1');
}
if (results['fa.hotant']) {
  assert(results['fa.hotant'].books === 66 && results['fa.hotant'].chapters === 1189, 'fa.hotant 66 books / 1189 chapters');
  const gen1 = getCh('fa.hotant', 'GEN', 1);
  assert(gen1[0].startsWith('براشیت'), 'fa.hotant Gen 1:1');
  const rev20 = getCh('fa.hotant', 'REV', 20);
  assert(rev20[8] === '', 'fa.hotant Rev 20:9 empty');
}
{
  // hot_ant exact verse totals
  const idx = JSON.parse(fs.readFileSync(path.join(OUT, 'translations', 'fa.hotant', 'index.json'), 'utf8'));
  let ot = 0, nt = 0;
  idx.books.forEach((b, i) => { const n = i < 39 ? 'ot' : 'nt'; if (n === 'ot') ot += 0; });
  const sumVerses = (codes) => codes.reduce((s, c) => {
    const max = idx.books.find(b => b.id === c).chapters;
    for (let cnum = 1; cnum <= max; cnum++) s += getCh('fa.hotant', c, cnum).length;
    return s;
  }, 0);
  const otSum = sumVerses(OT_CODES), ntSum = sumVerses(NT_CODES);
  assert(otSum === 23145, 'fa.hotant OT verses 23,145 (got ' + otSum + ')');
  assert(ntSum === 7957, 'fa.hotant NT verses 7,957 incl. empty Rev 20:9 (got ' + ntSum + ')');
}
if (results['gr.lxx']) {
  assert(results['gr.lxx'].books === 52, 'gr.lxx 52 books (got ' + results['gr.lxx'].books + ')');
  assert(getCh('gr.lxx', 'GEN', 1)[0].startsWith('ΕΝ ἀρχῇ'), 'gr.lxx Gen 1:1');
}
if (results['gr.sblgnt']) {
  assert(results['gr.sblgnt'].books === 27 && results['gr.sblgnt'].chapters === 260, 'gr.sblgnt 27 books / 260 chapters');
  assert(getCh('gr.sblgnt', 'MAT', 1)[0].startsWith('Βίβλος γενέσεως'), 'gr.sblgnt Mt 1:1');
  assert(getCh('gr.sblgnt', 'JHN', 1)[0].startsWith('Ἐν ἀρχῇ ἦν ὁ λόγος'), 'gr.sblgnt John 1:1');
}
if (results['en.kjv']) {
  assert(results['en.kjv'].books === 81, 'en.kjv 81 books = 66 canon + 15 KJV Apocrypha (got ' + results['en.kjv'].books + ')');
  assert(results['en.kjv'].chapters === 1362, 'en.kjv 1,362 chapters incl. Esther additions (got ' + results['en.kjv'].chapters + ')');
  assert(results['en.kjv'].verses === 36810, 'en.kjv all 36,810 source verses shipped, nothing dropped (got ' + results['en.kjv'].verses + ')');
  assert(getCh('en.kjv', 'GEN', 1)[0] === 'In the beginning God created the heaven and the earth.', 'en.kjv Gen 1:1');
  assert(getCh('en.kjv', 'MAT', 1)[0] === 'The book of the generation of Jesus Christ, the son of David, the son of Abraham.', 'en.kjv Mt 1:1');
  assert(getCh('en.kjv', 'EST', 10).length === 13 && getCh('en.kjv', 'EST', 16).length === 24, 'en.kjv Esther Greek additions kept (Est 10 = 13, Est 16 = 24)');
  assert(getCh('en.kjv', '2ES', 16).length === 78 && getCh('en.kjv', 'SIR', 1).length === 30, 'en.kjv Apocrypha intact (2 Esd 16 = 78, Sir 1 = 30)');
  assert(getCh('en.kjv', 'MAN', 1).length === 2 && getCh('en.kjv', 'MAN2', 1).length === 1, 'en.kjv both Prayer of Manasseh fragments ship (MAN = 2, MAN2 = 1)');
  assert(getCh('en.kjv', 'JHN', 3)[15].includes('God so loved'), 'en.kjv John 3:16');
}
if (results['he.wlc']) {
  assert(results['he.wlc'].books === 39 && results['he.wlc'].chapters === 929, 'he.wlc 39 books / 929 chapters');
  assert(results['he.wlc'].verses === 23213, 'he.wlc 23,213 verses (got ' + results['he.wlc'].verses + ')');
  const bare = s => s.replace(/[\u0591-\u05C7]/g, '');
  assert(bare(getCh('he.wlc', 'GEN', 1)[0]).startsWith('בראשית'), 'he.wlc Gen 1:1');
  assert(bare(getCh('he.wlc', 'PSA', 3)[0]).startsWith('מזמור'), 'he.wlc Ps 3:1 = superscription as verse 1');
  assert(bare(getCh('he.wlc', 'EXO', 3)[13]).includes('אהיה אשר אהיה'), 'he.wlc Exod 3:14');
}
if (results['sy.peshitta']) {
  assert(results['sy.peshitta'].books === 27 && results['sy.peshitta'].chapters === 260, 'sy.peshitta 27 books / 260 chapters');
  assert(results['sy.peshitta'].verses === 7957, 'sy.peshitta 7,957 verses (got ' + results['sy.peshitta'].verses + ')');
  assert(getCh('sy.peshitta', 'MAT', 1)[0].startsWith('ܟܬܒܐ'), 'sy.peshitta Mt 1:1');
  assert(getCh('sy.peshitta', 'JHN', 1)[0].includes('ܐܠܗܐ'), 'sy.peshitta Jhn 1:1');
  assert(getCh('sy.peshitta', 'JHN', 7).length === 53 && getCh('sy.peshitta', 'JHN', 8).length === 59, 'sy.peshitta John 7=53 / 8=59 (pericope adulterae numbering matches KJV)');
  const r20 = getCh('sy.peshitta', 'REV', 20);
  assert(r20.length === 15 && r20[8].includes('ܢܘܪܐ'), 'sy.peshitta Rev 20:9 recovered from inline numbering');
}
if (results['ar.svd']) {
  assert(results['ar.svd'].books === 66 && results['ar.svd'].chapters === 1189, 'ar.svd 66 books / 1189 chapters');
  assert(results['ar.svd'].verses === 31100, 'ar.svd 31,100 slots = 31,098 verses + 2 documented gaps (got ' + results['ar.svd'].verses + ')');
  const bareAr = s => s.replace(/[\u064B-\u065F\u0670\u0640]/g, '');
  assert(bareAr(getCh('ar.svd', 'GEN', 1)[0]).startsWith('في البدء خلق الله السماوات'), 'ar.svd Gen 1:1');
  assert(bareAr(getCh('ar.svd', 'PSA', 23)[0]).startsWith('الرب راعي فلا يعوزني شيء'), 'ar.svd Ps 23:1 (Van Dyke reading)');
  assert(bareAr(getCh('ar.svd', 'JHN', 1)[0]).startsWith('في البدء كان الكلمة، والكلمة كان عند الله'), 'ar.svd John 1:1');
  assert(getCh('ar.svd', 'MAT', 17)[25] === '', 'ar.svd Mt 17:26 empty slot (SVD-edition merge)');
  assert(getCh('ar.svd', 'MRK', 4)[2] === '', 'ar.svd Mark 4:3 empty slot (SVD-edition merge)');
  assert(getCh('ar.svd', '2CO', 8).length === 24 && bareAr(getCh('ar.svd', '2CO', 8)[2]).startsWith('لأنهم أعطوا حسب الطاقة، أنا أشهد، وفوق الطاقة، من تلقاء أنفسهم'), 'ar.svd 2Cor 8:3 restored (Van Dyke text)');
}
for (const q of ['ar.uthmani', 'fa.fooladvand', 'en.quranpm']) {
  if (!results[q]) continue;
  assert(results[q].books === 1 && results[q].chapters === 114, q + ' 1 book / 114 surahs');
  assert(results[q].verses === 6236, q + ' 6,236 ayat (got ' + results[q].verses + ')');
  const f1 = getCh(q, 'QUR', 1);
  assert(f1.length === 7 && f1[0].length > 5, q + ' Fatiha 7 ayat');
}

// search index spot checks — query side mirrors app.js (exact terms, then
// prefix fallback for tokens of 3+ letters)
{
  const searchFind = (trId, query) => {
    const s = JSON.parse(fs.readFileSync(path.join(OUT, 'translations', trId, 'search.json'), 'utf8'));
    const decode = enc => { const out = [enc[0]]; for (let i = 1; i < enc.length; i++) out.push(out[i - 1] + enc[i]); return out; };
    const toks = [...new Set(tokenizeSearchText(query))];
    if (!toks.length) return { s, vids: [] };
    let lists = toks.map(t => (s.words[t] ? decode(s.words[t]) : null));
    if (!lists.every(Boolean)) {
      const keys = Object.keys(s.words);
      lists = toks.map(t => {
        if (s.words[t]) return decode(s.words[t]);
        if (t.length < 3) return null;
        const acc = [];
        for (const w of keys) if (w.startsWith(t)) acc.push(...decode(s.words[w]));
        acc.sort((a, b) => a - b);
        return acc.length ? acc : null;
      });
    }
    if (!lists.every(Boolean)) return { s, vids: [] };
    lists.sort((a, b) => a.length - b.length);
    const sets = lists.slice(1).map(l => new Set(l));
    return { s, vids: lists[0].filter(v => sets.every(st => st.has(v))) };
  };
  const hasRef = (r, bi, c, v) => r.vids.some(vid =>
    r.s.refs[vid * 3] === bi && r.s.refs[vid * 3 + 1] === c && r.s.refs[vid * 3 + 2] === v);
  if (results['fa.opv'])
    assert(hasRef(searchFind('fa.opv', 'ابتدا'), 0, 1, 1), 'fa.opv search «ابتدا» → GEN 1:1');
  if (results['fa.hotant'])
    assert(hasRef(searchFind('fa.hotant', 'براشیت'), 0, 1, 1), 'fa.hotant search «براشیت» → GEN 1:1');
  if (results['fa.fooladvand'])
    assert(hasRef(searchFind('fa.fooladvand', 'خداوند'), 0, 1, 1), 'fa.fooladvand search «خداوند» → QUR 1:1');
  if (results['ar.uthmani']) {
    assert(hasRef(searchFind('ar.uthmani', 'الله'), 0, 1, 1), 'ar.uthmani search «الله» → QUR 1:1');
    // dagger-alef words: «تُجَـٰدِلُوٓا۟» must be found from its simplified query form
    assert(hasRef(searchFind('ar.uthmani', 'تجادلو'), 0, 29, 46), 'ar.uthmani search «تجادلو» (dagger alef) → QUR 29:46');
    // mushaf-only alef exceptions keep the no-alef simplified spellings findable
    assert(hasRef(searchFind('ar.uthmani', 'الرحمن'), 0, 1, 1), 'ar.uthmani search «الرحمن» (mushaf-only alef) → QUR 1:1');
    assert(hasRef(searchFind('ar.uthmani', 'ذلك'), 0, 2, 2), 'ar.uthmani search «ذلك» (mushaf-only alef) → QUR 2:2');
    assert(searchFind('ar.uthmani', 'هذا').vids.length > 0, 'ar.uthmani search «هذا» (mushaf-only alef) has matches');
  }
  if (results['gr.lxx'])
    assert(hasRef(searchFind('gr.lxx', 'αρχη'), 0, 1, 1), 'gr.lxx search «αρχη» → GEN 1:1');
  if (results['gr.sblgnt'])
    assert(hasRef(searchFind('gr.sblgnt', 'αρχη'), NT_CODES.indexOf('JHN'), 1, 1),
      'gr.sblgnt search «αρχη» → JHN 1:1');
  if (results['en.kjv'])
    assert(hasRef(searchFind('en.kjv', 'beginning'), 0, 1, 1), 'en.kjv search «beginning» → GEN 1:1');
  if (results['he.wlc'])
    assert(hasRef(searchFind('he.wlc', 'אלהים'), OT_CODES.indexOf('GEN'), 1, 1), 'he.wlc search «אלהים» → GEN 1:1');
  if (results['sy.peshitta'])
    assert(hasRef(searchFind('sy.peshitta', 'ܐܠܗܐ'), NT_CODES.indexOf('JHN'), 1, 1), 'sy.peshitta search «ܐܠܗܐ» → JHN 1:1');
  if (results['ar.svd']) {
    assert(hasRef(searchFind('ar.svd', 'الله'), 0, 1, 1), 'ar.svd search «الله» → GEN 1:1');
    assert(hasRef(searchFind('ar.svd', 'الرب'), OT_CODES.indexOf('PSA'), 23, 1), 'ar.svd search «الرب» → PSA 23:1');
  }
}

console.log('\n=== SUMMARY ===');
console.log(JSON.stringify(results, null, 1));
if (warnings.length) console.log('\nWARNINGS (' + warnings.length + '):\n' + warnings.slice(0, 40).join('\n'));
fs.writeFileSync(path.join(ROOT, 'site/tools/build-report.json'), JSON.stringify({ generated: GEN_DATE, results, warnings }, null, 1), 'utf8');
console.log('\nDone. Manifest translations: ' + manifest.translations.map(t => t.id).join(', '));
