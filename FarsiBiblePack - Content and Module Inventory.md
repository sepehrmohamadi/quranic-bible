# FarsiBiblePack V2 — Content, Modules and Extraction Status

> A complete inventory of the `FarsiBiblePack` collection (a pack of Persian Bible modules for the SWORD engine): what it contains, where each module came from, how large it is, what its licence allows, and which parts can actually be extracted as text.

## 1. Pack identity

| Item | Value |
|---|---|
| Name | Persian Bible Software Collection — Second Edition (FarsiBiblePack V2) |
| Author | Sepehr Mohamadi |
| Contact | `sepehr@mohamadi.name` — http://sepehr.mohamadi.name |
| Date on accompanying documents | "1 Khordad 1390" (per the pack's own cover pages) |
| Audience | Persian-speaking researchers wanting searchable translations plus the Hebrew/Aramaic source text |
| Install prerequisite | SWORD software (e.g. Xiphos) installed beforehand; content is copied into that installation directory |
| Packaging | `FarsiBiblePack_V2.exe` (installer, 11.4 MB) and `FarsiBiblePack_V2.zip` (11.0 MB) |
| Content size | `modules\` ≈ 16.2 MB on disk, 7 modules |
| Archive location | `E:\Archive\Desktop\Research Desktop\FarsiBiblePack` |

## 2. Directory structure

```
FarsiBiblePack\
├── mods.d\                     per-module metadata — 7 .conf files (path, encoding, licence, About)
├── modules\
│   ├── texts\ztext\hot_ant\        ot.bzs / ot.bzv / ot.bzz  +  nt.*
│   ├── texts\ztext\farsiopv\       ot.* + nt.*
│   ├── texts\ztext\fartpv\         ot.* + nt.*
│   ├── texts\ztext\dari\           ot.* + nt.*
│   ├── texts\ztext\farhezarenoh\   nt.* only
│   ├── texts\rawtext\farflb\       ot, nt, ot.vss, nt.vss  (raw text + verse map)
│   └── genbook\rawgenbook\farbibatlas\  farbibatlas.dat/.idx/.bdt + atlas.imp + 12 images
├── Info\                       AutoPlay launcher (project.aedprj), audio, icon, file lists and readmes
├── Arabic_Transliteration.htm  Persian methodology page for the transliteration (+ _files folder with two table images)
├── Farsi_Bible_Pack.htm        Pack introduction page (+ _files folder)
├── HAT.pdf / AAT.pdf           Hebrew and Aramaic transliteration tables
├── Nejat.JPG                   Image
└── FarsiBiblePack_V2.exe / .zip
```

Both HTML pages are stored in **Windows-1256** (Word-exported), so they look like mojibake in a normal editor; readable text versions live in `.bible-sources\tools\fbp-pages\`.

## 3. Module list

| Module | Display name | Content | Driver | Language | Size |
|---|---|---|---|---|---|
| `FarsiOPV` | Old Translation (Tarjumeh-ye Ghadeem) | OT + NT | zText | `fa` | 1.81 MB |
| `FarTPV` | Today's Persian Version (Mojdeh) | OT + NT | zText | `fa` | 2.11 MB |
| `FarFLB` | Interpretive Translation (Tafsiri) | OT + NT | RawText | `fa` | 6.26 MB |
| `FarHezareNoh` | Hezare Noh (Elam) | NT only | zText | `fa` | 0.53 MB |
| `Dari` | Dari Translation | OT + NT | zText | `prs` | 1.96 MB |
| `FarBibAtlas` | Bible Maps | image book (maps) | RawGenBook | `fa` | 2.11 MB |
| **`HOT_ANT`** | **Transliterated source text** | Hebrew OT + Aramaic NT | zText | `fa` | 1.38 MB |

## 4. Technical data per module

Measured from the `.bzs` / `.bzv` / `.bzz` files themselves: each index "slot" is one verse/chapter/book entry, and an empty slot (size zero) marks a chapter boundary.

| Module | Testament | Blocks | Index slots | Non-empty slots | Compressed bytes | OSIS markup |
|---|---|---|---|---|---|---|
| `hot_ant` | OT | 39 | 24,115 | **23,145** | 819,207 | none (plain text) |
| `hot_ant` | NT | 27 | 8,246 | **7,956** | 303,203 | none (plain text) |
| `farsiopv` | OT | 75 | 24,115 | 23,093 | 1,130,984 | yes |
| `farsiopv` | NT | 54 | 8,246 | 8,210 | 435,377 | yes |
| `fartpv` | OT | 40 | 24,115 | 24,073 | 1,386,292 | yes |
| `fartpv` | NT | 28 | 8,246 | 8,244 | 499,190 | yes |
| `dari` | OT | 40 | 24,115 | 24,111 | 1,244,942 | yes |
| `dari` | NT | 28 | 8,246 | 8,243 | 483,964 | yes |
| `farhezarenoh` | NT | 28 | 8,246 | 8,028 | 475,441 | yes |
| `farflb` | OT | — | verse map in `ot.vss` | — | 4.39 MB (raw) | raw text |
| `farflb` | NT | — | verse map in `nt.vss` | — | 1.68 MB (raw) | raw text |

Key point: **every zText module uses the same padded index layout** (24,115 and 8,246 slots, based on KJV versification). Only `HOT_ANT` leaves those slots empty so that they can mark chapter boundaries; in the others the boundary slots are filled with markup, e.g.:

```
<title type="main">کتاب پیدایش</title><lb type="x-begin-paragraph"/><div type="section">…
```

## 5. Module-by-module description

### HOT_ANT — Hebrew/Aramaic transliteration (the author's own work)

- Version 1.0, dated 2008-11-26, author Sepehr Mohamadi.
- Old Testament: transliteration of **BHS** (ed. Elliger & Rudolph, Stuttgart 1967/77) using the **HAT** table; electronic text from the Oxford Text Archive, IDNO `bibl0525`.
- New Testament: transliteration of the **Peshitta** (Unicode version for E-Sword, Robert Hommel, 2006) using the **AAT** table.
- Output in Persian/Arabic script, unvocalised, right-to-left, `Encoding=UTF-8`, `Font=Arial`, `BlockType=BOOK`.
- Licence: free for non-commercial use provided the header is retained in full.
- Full account: [HOT_ANT - منابع و پیشینه.md](HOT_ANT%20-%20منابع%20و%20پیشینه.md)

### FarsiOPV — Old Translation

`Description`: Persian Holy Bible (Tarjumeh-ye Ghadeem) — version 1.0, `SwordVersionDate=2006-12-01`.
Based on Henry Martyn's translation; after repeated revisions it was published in its current form in 1896, reissued with new headings in 1996, and subsequently by Elam Ministries with headings and cross-references (the headings are not included in this module). Known in Iranian and Afghan churches as the "Old Translation" and famous for its literary quality and fidelity to the source texts. The text comes from SIL, as USFM exported from Paratext.
Licence: by permission of the International Bible Society, non-commercial use only; the text notes that the original rights holder (the Iranian Bible Society) was dissolved in 1990 and the text is very likely public domain now, but asks that non-commercial use be respected until the legal status is fully clarified.
**This is the same text the project already holds as `pesopv/usfm`.**

### FarTPV — Today's Persian Version

`Description`: Today's Persian Version (Mojdeh Baraye Asre Jadid) — version 1.1, 2009-01-15, `InstallSize≈2.2 MB`.
A new Persian translation emphasising clarity and simplicity while remaining faithful to the Hebrew and Greek texts, modelled on the widely accepted "Injil Sharif". Filters `OSISFootnotes` and `OSISHeadings` are enabled.
Licence: copyrighted; distribution permission granted to CrossWire only (UBS), non-commercial, content and format unaltered.

### FarFLB — Interpretive Translation

`Description`: Tarjumeh-ye Tafsiri (Farsi Contemporary Translation) — version 1.0.
Raw text (`RawText`) in two files `ot`/`nt` with custom verse maps `ot.vss`/`nt.vss`; font Arial.
Licence: Copyright 1995 IBS; personal use only, no copying or reposting on the internet, no alteration, not for sale; non-commercial redistribution of this unaltered module is allowed (IBS — contact: Graham Sopp).

### FarHezareNoh — Hezare Noh (Elam)

`Description`: Tarjumeh-ye Hezare Noh — version 1.0, 2009-02-21, New Testament only, `InstallSize≈0.55 MB`, font **Nazli**.
Licence: copyrighted, Copyright Elam Ministries (Rev. Sam Yeghnazar); distribution permission granted to CrossWire only.

### Dari — Dari Translation

`Description`: Dari Translation — version 1.0, 2009-01-15, `Lang=prs` (Afghan Persian), `InstallSize≈2.05 MB`, with `OSISHeadings` filter and `OSISqToTick=false`.
Its note reads: "Farsi (Dari) Translation for Afghanistan. This module may be distributed for God's glory without any alteration to format or content."
Licence: copyrighted; distribution permission granted to CrossWire only (afghanbibles.org), non-commercial.

### FarBibAtlas — Bible Maps

`ModDrv=RawGenBook`, `Category=Maps`, `Feature=Images`, version 1.1 (2007-09-11).
Taken from the maps at the back of the Mojdeh translation; `TextSource=UBS`.
Licence: Copyright 2007 United Bible Societies; distribution permission granted to CrossWire only. It is an image book, not text.

## 6. Accompanying documentation inside the pack

| File | Content |
|---|---|
| `Farsi_Bible_Pack.htm` | Second-edition introduction, each module listed with a one-line description |
| `Arabic_Transliteration.htm` | Persian methodology page: definition of transliteration, motivation, mention of `HOT_ANT`'s release, and two worked examples (Deut 6:4 and Luke 11:47) compared against Van Dyck's Arabic and the Old Persian translation |
| `Arabic_Transliteration_files\image001.jpg`, `image002.jpg` | The two transliteration tables as embedded in that page |
| `HAT.pdf` / `AAT.pdf` | Single-page transliteration tables (V1.0 — 2008-11-22) |
| `Info\FarsiBiblePack.about.txt` | Pack name, version, author e-mail and website |
| `Info\FarsiBiblePack.message.txt` | Install message and the list of seven modules |
| `Info\files.txt` | 122 `wget` commands for public CrossWire modules (the author's download list) |
| `Info\Bible Pack.xlsx`, `Info\files.xlsx` | Administrative lists of modules and files |
| `Info\project.aedprj` | AutoPlay project; launcher shell only (WAV audio, icon, images, XML) — **contains no Bible text and no source statement** |

## 7. Extraction status in this project

| Module | Status | Reason |
|---|---|---|
| `HOT_ANT` | **fully extracted** | plain text, no markup; `.bible-sources\hot_ant\ot` (39 books / 929 chapters / 23,145 verses) and `nt` (27 books / 260 chapters / 7,957 verses, one empty verse: Rev 20:9) |
| `farsiopv`, `fartpv`, `dari`, `farhezarenoh` | not extracted | (1) boundary slots carry titles/OSIS markup, so automatic chapter segmentation is impossible and a versification table would be required; (2) third-party translations under restricted licences; (3) `farsiopv` is the pesOPV the project already holds |
| `farflb` | not extracted | raw text plus a custom `.vss` verse map; technically possible, but the IBS licence does not permit reuse |
| `farbibatlas` | irrelevant | image book (maps), not text |

Extraction tool: `.bible-sources\tools\extract-sword-ztext.mjs` with `sword-extract-overrides.json` — dependency-free, built on Node's own `zlib`.

## 8. Licensing summary

| Module | Rights holder | Permitted use here |
|---|---|---|
| `HOT_ANT` | Work of Sepehr Mohamadi, derived from BHS (German Bible Society/UBS) and Hommel's Peshitta | non-commercial + full header retained |
| `FarsiOPV` | International Bible Society (probably public domain) | non-commercial, by IBS permission |
| `FarTPV` | UBS (contact: David Thorne) | CrossWire only, non-commercial, unaltered |
| `FarFLB` | IBS 1995 | CrossWire only, non-commercial, unaltered |
| `FarHezareNoh` | Elam Ministries | CrossWire only |
| `Dari` | afghanbibles.org | CrossWire only, non-commercial |
| `FarBibAtlas` | United Bible Societies 2007 | CrossWire only |

None of the seven modules is public domain or CC-BY. Under project policy no full text from this pack is published in the public repository; extracted data stays in `.bible-sources\` (git-ignored), and public documents may only cite sources and quote short samples with attribution.

## 9. Related documents

- [HOT_ANT - منابع و پیشینه.md](HOT_ANT%20-%20منابع%20و%20پیشینه.md) — the module's full source statement, text-transmission chain and legal status
- [HAT - نویسه‌گردانی عبری به عربی.md](HAT%20-%20نویسه‌گردانی%20عبری%20به%20عربی.md) — the complete HAT table
- [AAT - نویسه‌گردانی آرامی به عربی.md](AAT%20-%20نویسه‌گردانی%20آرامی%20به%20عربی.md) — the complete AAT table
- [FarsiBiblePack - محتوا و فهرست ماژولها.md](FarsiBiblePack%20-%20محتوا%20و%20فهرست%20ماژولها.md) — Persian original of this document
