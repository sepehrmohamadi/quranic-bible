# Quranic Bible

A dependency-free static reader for the **Quran and the Bible** — Persian UI by default, switchable to English. No frameworks, no backend, no build step for the frontend: plain HTML + CSS + JS + JSON, ready for **GitHub Pages**.

![view](https://img.shields.io/badge/deployment-GitHub%20Pages-blue) ![license](https://img.shields.io/badge/code-GPL--3.0-informational)

## Features

- Minimal dark reader (reactive-bible-style) with bolls.life-style deep links:
  - `/fa.opv/GEN/1/` — chapter
  - `/fa.opv/1SA/4/14/` — verse (auto-scroll + highlight)
  - `/fa.opv/GEN/1/3,7,12-14/` — **multi-verse selection**: click verses to toggle, then share
    the link or a formatted quote (reference + translation name) from the floating share bar
  - clicking any verse updates the URL instantly (shareable)
- **Persian UI default** («فا/EN» toggle), RTL/LTR aware per translation
- 11 translations: 3 Quran entries (Uthmani Arabic, Fooladvand fa, Progressive Muslims en) + 8 Bibles (Old Persian Version, HOT_ANT transliteration, Rahlfs LXX, Hebrew WLC, SBLGNT Greek, Peshitta Syriac, Van Dyke Arabic, King James Version en — complete, with the KJV Apocrypha and the Greek additions to Esther)
- Book drawer, chapter picker, About panel with live license data
- **Full-text search** within the active translation (🔍 button or `/`): build-time
  inverted index per translation (`data/translations/<id>/search.json`, lazy-loaded),
  multi-word AND queries, exact words with prefix fallback (3+ letters or trailing
  `*`), diacritic/letter folding for Persian, Arabic, Greek, Hebrew, Syriac and English — results
  deep-link to the verse with a highlighted snippet
- Dark/light theme, everything persisted in `localStorage`

## Run locally

```bash
node tools/serve.mjs        # → http://localhost:8787/
```

(Any static server works; `tools/serve.mjs` additionally mimics GitHub Pages' 404-fallback so deep links behave exactly like production.)

## Rebuild the data

Data is pre-built under `data/`. To regenerate from source texts:

```bash
node tools/build-data.mjs   # writes data/ + tools/build-report.json
powershell -File tools/fetch-kjv.ps1   # optional: download the KJV bulk zip (bolls.life), then re-run build-data
```

## Deploy to GitHub Pages

Deployment is automated: `.github/workflows/deploy.yml` (at the repo root, one level above this folder) publishes `site/` on every push to `main` that touches `site/**` or the workflow itself.

1. One-time setup: repo **Settings → Pages → Build and deployment → Source: GitHub Actions**.
2. Deep links work out of the box: `404.html` (SPA fallback) hands unknown paths to `index.html`.
   - `404.html` auto-detects the site root at runtime (deep links start with a translation id containing a dot, so on `*.github.io` a dotless first segment is the repo name) — nothing to edit when the repo name changes, and it works identically on localhost, user pages and custom domains.
   - The workflow sets `include-hidden-files: true` on `upload-pages-artifact` so `.nojekyll` ships with the artifact.
3. Run locally with `node tools/serve.mjs`, which mimics the same 404-fallback; the reader auto-detects the base path from the URL, so no code changes are needed between local and Pages.

## Folder layout

```
index.html  404.html  .nojekyll     reader + Pages SPA fallback
css/style.css                       RTL-first dark theme
js/i18n.js  js/app.js               UI strings + reader logic (vanilla)
data/manifest.json                  translation registry (id, name, direction, license)
data/translations/<id>/index.json   books, chapter names, provenance (source/date/license)
data/translations/<id>/search.json  build-time inverted index for full-text search (lazy-loaded)
data/translations/<id>/<BOOK>/<c>.json   {"v": ["verse 1", "verse 2", …]}
tools/build-data.mjs                source → JSON converter (Node, dependency-free)
tools/fetch-kjv.ps1                 optional KJV downloader (bolls.life bulk zip)
tools/serve.mjs                     local dev server
LICENSE (GPL-3.0)  LICENSES.md      site license + per-text license table
```

## Licensing

Site code: **GPL-3.0**. Original content: **CC BY-SA 4.0**. Bundled texts keep their own licenses — public domain (OPV, KJV, LXX, WLC Hebrew text, Peshitta 1905, Van Dyke Arabic, Arabic Quran, Progressive Muslims Quran), CC BY 4.0 (SBLGNT, OSHB lemma/morphology), non-commercial-with-attribution (Fooladvand, HOT_ANT). Full table: [LICENSES.md](LICENSES.md), live data in the About panel.
