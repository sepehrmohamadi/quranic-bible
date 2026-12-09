# License Inventory — Quranic Bible

## Site itself

| What | License |
|---|---|
| Site code (HTML/CSS/JS, converter, dev server) | **GPL-3.0** — see [LICENSE](LICENSE) |
| Original content (About texts, site copy, future original translations) | **CC BY-SA 4.0** |

## Bundled texts

Every translation's `index.json` carries a `provenance` block (source URL, fetch date, license); the About panel renders the same data from `data/manifest.json`.

| id | Text | License | Attribution |
|---|---|---|---|
| `ar.uthmani` | Quran — Uthmani Arabic text | Public domain | — |
| `fa.fooladvand` | Quran — ترجمهٔ فولادوند | © — free for non-commercial use with attribution | محمد مهدی فولادوند (via Tanzil.net / AlQuran.cloud) |
| `en.quranpm` | Quran — The Message (Progressive Muslims Organization) | Public domain worldwide (released by the copyright holder) | Progressive Muslims Organization |
| `fa.opv` | Old Persian Version (ترجمهٔ فارسی قدیم, 1896 Henry Martyn tradition) | Public domain | — |
| `fa.hotant` | HOT_ANT — نویسه‌گردانی عبری و آرامی (Persian transliteration of BHS Hebrew OT & Peshitta Aramaic NT) | Freely available for non-commercial use **provided that this header is included in its entirety with any copy distributed** | Published by Sepehr Mohamadi — https://sepehrmohamadi.ir/ — verbatim header in `manifest.json` (`description.en`) + About |
| `en.kjv` | King James Version (1769) | Public domain | — |
| `gr.lxx` | Septuagint (هفتادگانی یا سبعینه, Rahlfs) | Public domain | — |
| `he.wlc` | Hebrew Old Testament — Westminster Leningrad Codex (OSHB OSIS edition, WLC 4.20) | Public domain (Hebrew text); OSHB OSIS/lemma/morphology encoding **CC BY 4.0** | Groves Center / Westminster Theological Seminary (text); Open Scriptures Hebrew Bible Project (encoding + morphology) |
| `gr.sblgnt` | Greek New Testament (SBL Edition, MorphGNT edition) | **CC BY 4.0** | © 2010 Society of Biblical Literature and Logos Bible Software |
| `sy.peshitta` | Syriac New Testament — Peshitta (BFBS 1905 printing) | Public domain (stated verbatim on the hosting page) | British and Foreign Bible Society, 1905; digital transcription by John Richards (2001), hosted by Roger Pearse (tertullian.org) |
| `ar.svd` | Van Dyke Arabic Bible — ترجمهٔ عربی وندایک (SVD) (Smith & Van Dyke, 1865) | Public domain | — |

## Fonts

| Font | License |
|---|---|
| Vazirmatn (loaded from jsDelivr CDN; vendored copies must keep this license) | SIL OFL 1.1 — see [fonts/OFL.txt](fonts/OFL.txt) |

## Notes

- The **KJV** (`en.kjv`) is built by `tools/build-data.mjs` from the bolls.life bulk `KJV.zip` (fetched by `tools/fetch-kjv.ps1`, sha256 recorded in `.bible-sources/index.json`); the 1769 translation is Public Domain. The reading text strips the source's inline `<S>` Strong-number tags and 1769 margin notes (`<sup>`) and flattens `<i>`/`<b>` emphasis wrappers. Nothing is excluded from the source: all 81 books ship — the 66-book canon plus the KJV Apocrypha (1–2 Esdras, Tobit, Judith, Wisdom, Sirach, Epistle of Jeremiah, Baruch, 1–2 Maccabees, Prayer of Manasseh, Susanna, Bel and the Dragon, Song of the Three Holy Children) — with the Greek additions to Esther inside the book of Esther (Esther 10:4–13 + chapters 11–16). The source carries "Prayer of Manasseh" twice (book ids 76 and 83); both fragments ship verbatim (MAN and MAN2). Totals: 36,810 verses in 1,362 chapters.
- **Fooladvand** (`fa.fooladvand`) is a copyrighted translation included per its terms: non-commercial use with attribution. A free, attribution-carrying GitHub Pages site qualifies as non-commercial use. If you use this repo commercially, remove `data/translations/fa.fooladvand/` or obtain permission.
- **HOT_ANT** (`fa.hotant`) ships under its module header condition: non-commercial use, header included verbatim. The verbatim English header lives in `data/manifest.json` (`description.en`) and is shown in the site's About panel; the Persian description is its translation. The header's contact links point to the author's current site (sepehrmohamadi.ir — AAT/HAT tables as direct PDF links), updated 2026-11-30 at the author's request; the original 2008 URLs (sepehr.mohamadi.name) are preserved in the archival doc `HOT_ANT - منابع و پیشینه.md`.
- **WLC** (`he.wlc`) is built from the Open Scriptures Hebrew Bible OSIS files (`.bible-sources/wlc/osis`). The Hebrew text — a transcription of the Leningrad Codex B19A maintained by the Groves Center — is Public Domain (stated verbatim in the source: "The text of the WLC remains in the Public Domain."); the OSHB OSIS encoding and lemma/morphology data are CC BY 4.0 and are credited in the manifest's license block. The shipped reading text keeps niqqud + teamim, ketiv readings, maqqef and sof pasuq; the qere apparatus and editorial notes are not carried. Hebrew versification is kept as encoded (Psalms superscriptions = verse 1; 23,213 verses in 929 chapters).
- **Peshitta** (`sy.peshitta`) is built from the tertullian.org transcription of the British and Foreign Bible Society's 1905 Syriac New Testament (digitized by John Richards, 15 May 2001, hosted by Roger Pearse); the hosting page states verbatim that the text is "Public domain". The source page is archived byte-verbatim at `.bible-sources/syr/bfbs1905/new_testament.htm` (sha256 recorded in `.bible-sources/index.json`). All 27 books are present, including the five later books (2 Peter, 2–3 John, Jude, Revelation); versification matches the common KJV-equivalent numbering — the pericope adulterae is included (John 7 = 53, John 8 = 59); 7,957 verses in 260 chapters.
- **Van Dyke Arabic** (`ar.svd`) is built from the bolls.life bulk `SVD.zip` (sha256 recorded in `.bible-sources/index.json`); the Smith & Van Dyke translation (1865) is Public Domain. The text ships verbatim with full tashkeel. Versification follows the printed SVD edition: 31,098 verses in 1,189 chapters — Ps 72:20, Ps 150:6, Mt 17:26 and Mark 4:3 are merged into the preceding verse in that edition (empty slots kept so later verse numbers stay aligned); 2 Corinthians 8:3, missing from the bolls source, has been restored from the standard Van Dyke text; everything else is KJV-equivalent.
