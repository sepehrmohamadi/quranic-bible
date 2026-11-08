# Source Texts and Materials

<cite>
**Referenced Files in This Document**
- [README.md](file://README.md)
- [.gitignore](file://.gitignore)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- [مزمور 82.md](file://مزمور 82.md)
- [build-ex3-sources.mjs](file://.bible-sources/tools/build-ex3-sources.mjs)
- [build-ps82-sources.mjs](file://.bible-sources/tools/build-ps82-sources.mjs)
- [build-deut6-sources.mjs](file://.bible-sources/tools/build-deut6-sources.mjs)
- [build-gen1-sources.mjs](file://.bible-sources/tools/build-gen1-sources.mjs)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
This document explains the source texts and materials used by the project, focusing on:
- Primary source materials: Westminster Leningrad Codex (WLC) for Hebrew, SBLGNT for Greek New Testament, and Peshitta for Aramaic/Syriac sources.
- Reference translations: Traditional Persian Bible (pesOPV), JPS Tanakh, ESV, and New World Translation (NWT).
- Textual criticism methodology for evaluating manuscript variations and source reliability.
- Local archive structure under .bible-sources, version control metadata, and checksum verification.
- Licensing and copyright considerations for each source.
- Guidance for accessing and working with the materials for research.

## Project Structure
The repository is flat at the top level, with translation articles and method notes in the root, while all primary and reference source materials are kept locally under .bible-sources and excluded from Git. The README outlines the purpose, methodology, sources, licensing, and structure. The method note documents the fixed translation rules, comparative workflow, and local library layout. The .gitignore excludes .bible-sources to prevent publishing copyrighted or large archives.

```mermaid
graph TB
Root["Repository Root"]
Docs["Translation Articles<br/>and Method Notes"]
Sources[".bible-sources<br/>(Local Library)"]
Tools["Extraction Scripts<br/>(tools/*)"]
Index["index.json<br/>(Metadata + sha256)"]
Root --> Docs
Root --> Sources
Sources --> Tools
Sources --> Index
```

**Diagram sources**
- [README.md:92-100](file://README.md#L92-L100)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L122)

**Section sources**
- [README.md:1-112](file://README.md#L1-L112)
- [.gitignore:1-6](file://.gitignore#L1-L6)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L122)

## Core Components
Primary source materials:
- WLC (Westminster Leningrad Codex) via OSHB morphological tagging for Hebrew Old Testament.
- SBLGNT with morphgnt tags for Greek New Testament.
- Peshitta Syriac text for cross-checking New Testament readings.

Reference translations:
- pesOPV (Traditional Persian Bible) as the lexical and stylistic base for Persian.
- JPS Tanakh for structural Hebrew readings and modern English scholarship.
- ESV for up-to-date textual alignment and footnotes.
- NWT (New World Translation) for monotheistic alignment checks in the New Testament.

Roles:
- WLC provides the authoritative Hebrew base text with per-word morphology.
- SBLGNT and Peshitta provide parallel evidence for New Testament passages.
- pesOPV supplies Persian vocabulary and style.
- JPS and ESV serve as scholarly comparators for textual decisions.
- NWT serves as a theological comparator for monotheistic consistency.

**Section sources**
- [README.md:34-44](file://README.md#L34-L44)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-121](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L121)

## Architecture Overview
The source pipeline integrates multiple corpora into a reproducible local library. Extraction scripts build chapter files from archives and online sources, then update index.json with provenance, timestamps, and sha256 checksums.

```mermaid
flowchart TD
Start(["Start"]) --> FetchArchives["Fetch Archives<br/>(morphhb, pesOPV, grclxx)"]
FetchArchives --> ExtractOSIS["Extract OSIS XML<br/>(wlc/osis/*.xml)"]
FetchArchives --> ExtractUSFM["Extract USFM<br/>(pesopv/usfm/*.usfm,<br/>lxx/usfm/*.usfm)"]
OnlineJPS["Online JPS API"] --> BuildJPS["Build Chapter Files<br/>(jps/*.txt)"]
OnlineESV["Online ESV Pages"] --> BuildESV["Build Chapter Files<br/>(esv/*.txt)"]
SBLGNT["SBLGNT/morphgnt"] --> BuildNT["Build NT Chapter Files<br/>(sblgnt/*.txt)"]
Peshitta["Peshitta Parallel"] --> BuildSyriac["Build Syriac Chapter Files<br/>(syr/*.txt)"]
ExtractOSIS --> MergeChapters["Merge Chapters<br/>(wlc/*.txt)"]
ExtractUSFM --> MergeChapters
BuildJPS --> MergeChapters
BuildESV --> MergeChapters
BuildNT --> MergeChapters
BuildSyriac --> MergeChapters
MergeChapters --> ComputeChecksums["Compute sha256<br/>for each file"]
ComputeChecksums --> UpdateIndex["Update index.json<br/>(provenance + checksums)"]
UpdateIndex --> End(["End"])
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)
- [build-ex3-sources.mjs:134-177](file://.bible-sources/tools/build-ex3-sources.mjs#L134-L177)
- [build-ps82-sources.mjs:191-220](file://.bible-sources/tools/build-ps82-sources.mjs#L191-L220)
- [build-deut6-sources.mjs:189-214](file://.bible-sources/tools/build-deut6-sources.mjs#L189-L214)
- [build-gen1-sources.mjs:139-163](file://.bible-sources/tools/build-gen1-sources.mjs#L139-L163)

## Detailed Component Analysis

### Primary Source Materials

#### Westminster Leningrad Codex (WLC)
- Role: Base Hebrew text for the Old Testament.
- Format: OSHB morphologically tagged OSIS XML; chapter-level plain text outputs are generated for analysis.
- Morphology: Per-word lemma and morph tags enable automated counting and classification (e.g., Elohim occurrences).
- Comparative edition: Cross-checked against Masoretic editions available via Sefaria.

Evidence and usage:
- The method note states that Genesis 1 was compared with Miqra according to the Masorah (Sefaria) and found consistent.
- The Psalm 82 note references local extraction from wlc/osis/Ps.xml and comparison with Aleppo-based Masoretic edition.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-117](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L117)
- [مزمور 82.md:80-81](file://مزمور 82.md#L80-L81)

#### SBLGNT and morphgnt
- Role: Greek New Testament base with morphological tagging.
- Usage: Used alongside Peshitta to evaluate readings such as John 1.

Evidence and usage:
- The method note lists SBLGNT with morphgnt as the NT base and points to sblgnt/64-Jn-morphgnt.txt.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:118](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L118)

#### Peshitta (Syriac)
- Role: Early Syriac witness for NT readings; supports comparative evaluation of Greek forms.
- Usage: Paired with SBLGNT for John 1 analysis.

Evidence and usage:
- The method note lists syr/john1-peshitta.txt and syr/john-raw.json as sources.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:118](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L118)

### Reference Translations

#### Traditional Persian Bible (pesOPV)
- Role: Lexical and stylistic foundation for Persian output.
- Format: USFM complete Bible; chapter-level text files extracted for use.

Evidence and usage:
- The method note describes pesOPV as the Persian Old Version source and lists archives and extracted directories.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-117](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L117)

#### JPS Tanakh
- Role: Structural Hebrew reading comparator; modern scholarly English reference.
- Access: Via Sefaria API; chapter files stored locally for offline work.

Evidence and usage:
- The method note and Psalm 82 note cite Sefaria API endpoints and local jps chapter files.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:118-121](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L118-L121)
- [مزمور 82.md:83-84](file://مزمور 82.md#L83-L84)

#### ESV
- Role: Up-to-date textual alignment and footnote-rich comparator.
- Access: Via BibleHub pages; chapter files stored locally.

Evidence and usage:
- The method note and Psalm 82 note cite ESV 2016 and local esv chapter files.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:118-121](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L118-L121)
- [مزمور 82.md:84-85](file://مزمور 82.md#L84-L85)

#### New World Translation (NWT)
- Role: Monotheistic alignment comparator for NT readings.
- Access: Official JWPUB package; extraction script and comparison report maintained locally.

Evidence and usage:
- The method note lists nwt/fa/ and the extraction/comparison toolchain.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:119-121](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L119-L121)

### Textual Criticism Methodology
The project applies a structured comparative approach:
- Base text selection: WLC for OT; SBLGNT for NT.
- Parallel witnesses: Septuagint (LXX), Peshitta, JPS, ESV, NWT.
- Morphological analysis: Automated OSHB tagging enables precise counts and classifications (e.g., Elohim forms).
- Decision boundaries: Fixed rules govern when plural forms translate to singular contexts based on internal grammatical evidence.
- Documentation: Each chapter includes detailed notes comparing variants and explaining choices.

Key examples:
- Genesis 1: Comparison between WLC and LXX shows no substantive textual differences; translation choices align with pesOPV and JPS where relevant.
- Psalm 82: Four occurrences of Elohim are analyzed with internal grammar and witnesses; two instances are rendered singular due to contextual markers.

```mermaid
flowchart TD
SelectBase["Select Base Text<br/>(WLC / SBLGNT)"] --> GatherWitnesses["Gather Witnesses<br/>(LXX, Peshitta, JPS, ESV, NWT)"]
GatherWitnesses --> MorphAnalysis["Morphological Analysis<br/>(OSHB/morphgnt)"]
MorphAnalysis --> ApplyRules["Apply Fixed Rules<br/>(Elohim, Aleph, etc.)"]
ApplyRules --> CompareVariants["Compare Variants<br/>(Internal Grammar + External Witnesses)"]
CompareVariants --> DocumentDecisions["Document Decisions<br/>(Chapter Notes)"]
DocumentDecisions --> Output["Final Persian Translation<br/>with Notes"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [مزمور 82.md:43-51](file://مزمور 82.md#L43-L51)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [مزمور 82.md:43-51](file://مزمور 82.md#L43-L51)

### Local Archive Structure (.bible-sources)
The local library organizes raw archives, extracted corpora, chapter files, tools, and metadata:
- archives/: Complete archives for morphological Hebrew (morphhb-master.zip), Persian Old Version (pesOPV_usfm.zip), and Septuagint (grclxx_usfm.zip).
- wlc/, pesopv/, lxx/: Extracted OSIS/USFM corpora.
- sblgnt/, syr/: NT Greek and Syriac materials.
- jps/, esv/, nwt/: Reference translations.
- tools/: Extraction/build scripts and reports.
- index.json: Provenance, timestamps, and sha256 checksums for reproducibility.

```mermaid
graph TB
Lib[".bible-sources"]
Arch["archives/"]
WLC["wlc/"]
PES["pesopv/"]
LXX["lxx/"]
NTG["sblgnt/"]
SYR["syr/"]
REF["jps/, esv/, nwt/"]
T["tools/"]
IDX["index.json"]
Lib --> Arch
Lib --> WLC
Lib --> PES
Lib --> LXX
Lib --> NTG
Lib --> SYR
Lib --> REF
Lib --> T
Lib --> IDX
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)

### Version Control Metadata and Checksum Verification
- .gitignore excludes .bible-sources to prevent publishing full source texts and large archives.
- index.json records:
  - Source URLs or local paths.
  - Timestamps of fetch/generation.
  - sha256 checksums for every file entry.
- Extraction scripts compute sha256 for generated chapter files and append entries to index.json.

```mermaid
sequenceDiagram
participant Script as "Extraction Script"
participant FS as "File System"
participant Index as "index.json"
Script->>FS : Read source files
Script->>Script : Compute sha256 per file
Script->>Index : Append entries (path, source, version, fetched, sha256)
Index-->>Script : Updated manifest
```

**Diagram sources**
- [.gitignore:1-6](file://.gitignore#L1-L6)
- [build-ex3-sources.mjs:134-177](file://.bible-sources/tools/build-ex3-sources.mjs#L134-L177)
- [build-ps82-sources.mjs:191-220](file://.bible-sources/tools/build-ps82-sources.mjs#L191-L220)
- [build-deut6-sources.mjs:189-214](file://.bible-sources/tools/build-deut6-sources.mjs#L189-L214)
- [build-gen1-sources.mjs:139-163](file://.bible-sources/tools/build-gen1-sources.mjs#L139-L163)

**Section sources**
- [.gitignore:1-6](file://.gitignore#L1-L6)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L122)

### Licensing and Copyright Considerations
The README provides a clear licensing matrix:
- Public domain or CC BY 4.0 sources can be distributed with attribution:
  - WLC (Hebrew): public domain; OSHB tagging CC BY 4.0.
  - pesOPV (Persian Old Version): public domain (eBible.org).
  - Septuagint (LXX): public domain.
  - SBLGNT/morphgnt: CC BY 4.0 (© SBL and Logos).
  - Peshitta: ancient text public domain; digitalization subject to repository license.
- Restricted sources must not be published in full:
  - JPS Tanakh: CC BY-NC (non-commercial); only short quotes with attribution.
  - ESV: Copyrighted; limited quotation allowed; full publication requires permission.
  - NWT: Copyrighted; no redistribution permission granted; short quotes with attribution.

```mermaid
flowchart TD
LicenseCheck{"License Type?"}
PD["Public Domain / CC BY 4.0"] --> Distribute["Distribute with Attribution"]
NC["CC BY-NC"] --> QuoteOnly["Short Quotes Only<br/>With Attribution"]
Restricted["Copyrighted / No Redistribution"] --> QuoteOnly
QuoteOnly --> Comply["Comply with Terms"]
Distribute --> Comply
```

**Diagram sources**
- [README.md:75-90](file://README.md#L75-L90)

**Section sources**
- [README.md:75-90](file://README.md#L75-L90)

### Guidance for Accessing and Working with Source Materials
- Offline-first workflow: All primary corpora and reference chapters are stored locally under .bible-sources; scripts operate without network access once archives are present.
- Reproducibility: Use index.json to verify provenance and checksums; re-run extraction scripts to regenerate chapter files deterministically.
- Research steps:
  - Inspect base texts: wlc/osis/*.xml for Hebrew morphology; sblgnt/*.txt for Greek; syr/*.txt for Syriac.
  - Compare references: jps/*.txt, esv/*.txt, nwt/fa/*.txt for scholarly and theological perspectives.
  - Validate integrity: Confirm sha256 values in index.json match local files.
  - Extend coverage: Add new chapters using existing build scripts and update index.json accordingly.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)

## Dependency Analysis
The extraction/build scripts depend on:
- Local archives (morphhb-master.zip, pesOPV_usfm.zip, grclxx_usfm.zip).
- Online APIs/pages (Sefaria for JPS; BibleHub for ESV).
- External repositories (morphgnt for SBLGNT; peshitta-parallel for Syriac).
- Output manifests (index.json) updated with checksums.

```mermaid
graph LR
Scripts["tools/*"] --> Archives["archives/*"]
Scripts --> Online["Online Sources<br/>(Sefaria, BibleHub)"]
Scripts --> Repos["External Repos<br/>(morphgnt, peshitta-parallel)"]
Scripts --> Manifest["index.json"]
```

**Diagram sources**
- [build-ex3-sources.mjs:134-177](file://.bible-sources/tools/build-ex3-sources.mjs#L134-L177)
- [build-ps82-sources.mjs:191-220](file://.bible-sources/tools/build-ps82-sources.mjs#L191-L220)
- [build-deut6-sources.mjs:189-214](file://.bible-sources/tools/build-deut6-sources.mjs#L189-L214)
- [build-gen1-sources.mjs:139-163](file://.bible-sources/tools/build-gen1-sources.mjs#L139-L163)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)

## Performance Considerations
- Offline processing reduces network latency and dependency on external services.
- Pre-extracted corpora minimize repeated parsing overhead.
- SHA256 computation is lightweight and ensures data integrity without significant cost.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing archives: Ensure archives exist under .bible-sources/archives before running extraction scripts.
- Network-dependent sources: For JPS and ESV, ensure connectivity if fetching fresh copies; otherwise rely on local chapter files.
- Checksum mismatches: Re-run the extraction script to regenerate index.json and verify file integrity.
- Licensing compliance: Avoid publishing restricted texts (JPS, ESV, NWT) in full; use short quotes with attribution as permitted.

**Section sources**
- [.gitignore:1-6](file://.gitignore#L1-L6)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)
- [README.md:75-90](file://README.md#L75-L90)

## Conclusion
The project’s source materials are carefully curated, locally archived, and rigorously documented. WLC, SBLGNT, and Peshitta provide robust primary evidence; pesOPV, JPS, ESV, and NWT offer valuable comparative perspectives. A transparent methodology grounded in morphology and multi-witness comparison ensures reliable textual decisions. The .bible-sources architecture, combined with index.json checksums, guarantees reproducibility and integrity. Licensing constraints are respected, guiding responsible use and distribution.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: Source Roles Summary
- WLC: Hebrew base text with morphology.
- SBLGNT: Greek NT base with morphology.
- Peshitta: Syriac NT witness.
- pesOPV: Persian lexical/stylistic base.
- JPS: Scholarly Hebrew/English comparator.
- ESV: Modern English comparator with footnotes.
- NWT: Monotheistic comparator for NT.

**Section sources**
- [README.md:34-44](file://README.md#L34-L44)

### Appendix B: Key File Paths
- Hebrew base: wlc/osis/*.xml; chapter files: wlc/*.txt
- Persian base: pesopv/usfm/*.usfm; chapter files: pesopv/*.txt
- Septuagint: lxx/usfm/*.usfm; chapter files: lxx/*.txt
- NT Greek: sblgnt/*.txt
- Syriac: syr/*.txt
- References: jps/*.txt, esv/*.txt, nwt/fa/*.txt
- Tools: tools/*
- Metadata: index.json

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L122)