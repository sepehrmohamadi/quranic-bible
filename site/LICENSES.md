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
| `gr.sblgnt` | Greek New Testament (SBL Edition, MorphGNT edition) | **CC BY 4.0** | © 2010 Society of Biblical Literature and Logos Bible Software |

## Fonts

| Font | License |
|---|---|
| Vazirmatn (loaded from jsDelivr CDN; vendored copies must keep this license) | SIL OFL 1.1 — see [fonts/OFL.txt](fonts/OFL.txt) |

## Notes

- The **KJV** is built by `tools/build-data.mjs` only when the eBible.org download is present (`tools/fetch-kjv.ps1`); it is public domain.
- **Fooladvand** (`fa.fooladvand`) is a copyrighted translation included per its terms: non-commercial use with attribution. A free, attribution-carrying GitHub Pages site qualifies as non-commercial use. If you use this repo commercially, remove `data/translations/fa.fooladvand/` or obtain permission.
- **HOT_ANT** (`fa.hotant`) ships under its module header condition: non-commercial use, header included verbatim. The verbatim English header lives in `data/manifest.json` (`description.en`) and is shown in the site's About panel; the Persian description is its translation. The header's contact links point to the author's current site (sepehrmohamadi.ir — AAT/HAT tables as direct PDF links), updated 2026-11-30 at the author's request; the original 2008 URLs (sepehr.mohamadi.name) are preserved in the archival doc `HOT_ANT - منابع و پیشینه.md`.
