# Morphological Analysis Pipeline

<cite>
**Referenced Files in This Document**
- [check-aramaic.mjs](file://.bible-sources/tools/check-aramaic.mjs)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- [خروج 3.md](file://خروج 3.md)
- [مزمور 82.md](file://مزمور 82.md)
- [یوحنا 1.md](file://یوحنا 1.md)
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

## Introduction
This document explains the morphological analysis pipeline that powers automated translation decisions for Hebrew, Greek, and Aramaic texts. The system uses OSHB (OSIS with Hebrew/Biblical tags) data to classify grammatical forms—such as absolute, defined, and construct—and then applies rule-based translation logic. Node.js scripts process OSIS XML files from the Westminster Leningrad Codex (WLC) and related corpora to extract morphological information, disambiguate divine terminology, and produce consistent translations across languages.

## Project Structure
The repository organizes source texts, morphological datasets, and processing tools under a .bible-sources directory. Key elements include:
- WLC/OSHB XML files for Hebrew books (e.g., Exodus, Psalms)
- Greek morphgnt text for New Testament analysis
- Aramaic corpus within Daniel and Ezra for cross-linguistic validation
- Node.js scripts for extraction, verification, and reporting
- Reports summarizing morphological distributions per chapter or book

```mermaid
graph TB
subgraph "Sources"
WLC["WLC/OSHB XML<br/>Hebrew"]
SBLGNT["SBLGNT/morphgnt<br/>Greek"]
PESHITTA["Peshitta<br/>Syriac"]
end
subgraph "Tools"
CHECK_ARAM["check-aramaic.mjs"]
CHECK_EL["check-el-occurrences.mjs"]
BUILD_JOHN["build-john1.mjs"]
BUILD_SYR["build-syr-john1.mjs"]
end
subgraph "Outputs"
REPORTS["Morphological Reports"]
TRANSLATIONS["Rule-Based Translations"]
end
WLC --> CHECK_ARAM
WLC --> CHECK_EL
SBLGNT --> BUILD_JOHN
PESHITTA --> BUILD_SYR
CHECK_ARAM --> REPORTS
CHECK_EL --> REPORTS
BUILD_JOHN --> REPORTS
BUILD_SYR --> REPORTS
REPORTS --> TRANSLATIONS
```

**Diagram sources**
- [check-aramaic.mjs:1-33](file://.bible-sources/tools/check-aramaic.mjs#L1-L33)
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-119](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L119)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-119](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L119)
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)

## Core Components
- OSHB tagging system: Provides word-level lemma and morphological tags for Hebrew, enabling classification into absolute, defined, and construct forms.
- Rule engine: Applies translation rules based on morphological classification and contextual agreement (e.g., singular vs plural modifiers).
- Cross-linguistic validators: Use Aramaic and Syriac evidence to resolve ambiguities in Hebrew divine terminology.
- Node.js processing scripts: Parse OSIS XML, extract morphological attributes, and generate reports used by the rule engine.

Key examples of OSHB tags:
- Ncmpc: Plural construct noun (Hebrew)
- HVqsmsa: Perfect singular masculine verb (Hebrew)
- Ncmsc: Singular construct noun (Aramaic)

These tags determine whether a term like אֱלֹהֵי (elohê) is treated as a plural construct form but translated according to context and cross-linguistic evidence.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:78-79](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L78-L79)
- [خروج 3.md:71](file://خروج 3.md#L71)

## Architecture Overview
The morphological analysis pipeline integrates multiple textual traditions and tools to support automated translation:

```mermaid
sequenceDiagram
participant Input as "Source Texts<br/>WLC/OSHB, SBLGNT, Peshitta"
participant Parser as "Node.js Scripts<br/>XML/Text Parsers"
participant Analyzer as "Morphological Analyzer<br/>Tag Classification"
participant Rules as "Translation Rules<br/>Absolute/Defined/Construct"
participant Output as "Translations & Reports"
Input->>Parser : Load OSIS XML / morphgnt / Syriac
Parser->>Analyzer : Extract lemma/morph tags
Analyzer->>Rules : Classify forms (absolute, defined, construct)
Rules->>Output : Apply translation rules
Analyzer-->>Output : Generate morphological reports
Rules-->>Output : Produce final translations
```

**Diagram sources**
- [check-aramaic.mjs:1-33](file://.bible-sources/tools/check-aramaic.mjs#L1-L33)
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-119](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L119)

## Detailed Component Analysis

### Hebrew Morphological Processing (WLC/OSHB)
- Data source: WLC/OSHB XML files provide word-level lemma and morph tags.
- Classification: Terms are classified as absolute (unmarked), defined (with definite article), or construct (in genitive chains).
- Example: In Exodus 3, אֱלֹהִים appears 21 times; OSHB distinguishes three forms:
  - Absolute without article → plural “gods”
  - Defined → “God”
  - Construct → singular “god of…”
- Reports: Per-chapter morphological distributions are generated for validation.

```mermaid
flowchart TD
Start(["Load WLC/OSHB XML"]) --> Extract["Extract <w> elements<br/>lemma + morph"]
Extract --> Classify{"Form Type?"}
Classify --> |Absolute| Abs["Classify as Absolute"]
Classify --> |Defined| Def["Classify as Defined"]
Classify --> |Construct| Cons["Classify as Construct"]
Abs --> RuleAbs["Apply Rule: Plural 'gods'"]
Def --> RuleDef["Apply Rule: Singular 'God'"]
Cons --> RuleCons["Apply Rule: Singular 'god of...'"]
RuleAbs --> Report["Generate Report"]
RuleDef --> Report
RuleCons --> Report
Report --> End(["Translation Output"])
```

**Diagram sources**
- [خروج 3.md:71](file://خروج 3.md#L71)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:83](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L83)

**Section sources**
- [خروج 3.md:71](file://خروج 3.md#L71)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:83](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L83)

### Aramaic Validation Script (check-aramaic.mjs)
- Purpose: Validates construct forms of Aramaic אֱלָהּ (lemma 426) to confirm singular usage in “God of…” contexts.
- Method: Parses OSIS XML for Daniel and Ezra, extracts words with lemma 426, and logs morph tags.
- Findings: All construct forms in Daniel and Ezra are tagged Ncmsc (singular construct), supporting singular translation of Hebrew construct אֱלֹהֵי.

```mermaid
sequenceDiagram
participant Script as "check-aramaic.mjs"
participant FS as "File System"
participant XML as "OSIS XML<br/>Daniel/Ezra"
participant Log as "Console Logs"
Script->>FS : Read BASE path
Script->>XML : Match verse elements
XML-->>Script : Verse content
Script->>XML : Extract <w> with lemma="426"
XML-->>Script : Word tokens
Script->>Log : Print morph tag per occurrence
Script->>XML : Count Ncmsc vs Ncmpc
XML-->>Script : Counts
Script->>Log : Summary statistics
```

**Diagram sources**
- [check-aramaic.mjs:1-33](file://.bible-sources/tools/check-aramaic.mjs#L1-L33)

**Section sources**
- [check-aramaic.mjs:1-33](file://.bible-sources/tools/check-aramaic.mjs#L1-L33)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:79](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L79)

### Greek Morphological Processing (SBLGNT/morphgnt)
- Data source: SBLGNT with morphgnt tags provides Greek morphological information.
- Integration: Used alongside Syriac Peshitta to validate Greek θεός usage patterns.
- Example: In John 1, θεός appears 13 times (7 defined, 6 indefinite); Peshitta consistently uses ܐܠܗܐ (aloha) across all instances.

```mermaid
flowchart TD
Start(["Load SBLGNT/morphgnt"]) --> ExtractGreek["Extract θεός occurrences"]
ExtractGreek --> ClassifyGreek{"Defined or Indefinite?"}
ClassifyGreek --> |Defined| DefGreek["Classify as Defined"]
ClassifyGreek --> |Indefinite| IndGreek["Classify as Indefinite"]
DefGreek --> RuleGreekDef["Apply Rule: Specific deity reference"]
IndGreek --> RuleGreekInd["Apply Rule: Generic/type reference"]
RuleGreekDef --> Compare["Compare with Peshitta"]
RuleGreekInd --> Compare
Compare --> OutputGreek["Translation & Validation Report"]
```

**Diagram sources**
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)

**Section sources**
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)

### Disambiguating Divine Terminology
- Challenge: Hebrew construct forms like אֱלֹהֵי carry plural morphology (Ncmpc) but often refer to singular divine entities in context.
- Resolution: Cross-linguistic evidence from Aramaic (Ncmsc for construct) and syntactic agreement (singular verbs/adjectives) disambiguate meaning.
- Examples:
  - Genesis 9:26: HVqsmsa (perfect singular masculine verb) agrees with singular divine chain.
  - Isaiah 37:16: HVqrmsa (perfect singular masculine participle) and singular pronouns confirm singular reference.

```mermaid
flowchart TD
Start(["Analyze Divine Term"]) --> CheckMorph["Check OSHB morph tag"]
CheckMorph --> Ambiguous{"Ambiguous Form?<br/>e.g., Ncmpc"}
Ambiguous --> |Yes| CrossLang["Use Aramaic/Syriac Evidence"]
Ambiguous --> |No| DirectRule["Apply Direct Translation Rule"]
CrossLang --> Agreement["Check Syntactic Agreement<br/>verbs/adjectives/pronouns"]
Agreement --> Decision["Determine Singular vs Plural Reference"]
Decision --> Translate["Translate Accordingly"]
DirectRule --> Translate
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:78-79](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L78-L79)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:78-79](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L78-L79)

## Dependency Analysis
The pipeline depends on:
- WLC/OSHB XML for Hebrew morphological data
- SBLGNT/morphgnt for Greek morphological data
- Peshitta Syriac text for cross-linguistic validation
- Node.js scripts for parsing and analysis
- Generated reports for rule validation and debugging

```mermaid
graph LR
WLC["WLC/OSHB"] --> Tools["Node.js Tools"]
SBLGNT["SBLGNT/morphgnt"] --> Tools
PESHITTA["Peshitta"] --> Tools
Tools --> Reports["Reports"]
Reports --> Rules["Translation Rules"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-119](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L119)
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:116-119](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L116-L119)
- [یوحنا 1.md:21-31](file://یوحنا 1.md#L21-L31)

## Performance Considerations
- Large corpus processing: OSIS XML files can be large; efficient parsing and streaming are recommended to avoid memory issues.
- Regex performance: Regular expressions for matching verse elements and word tokens should be optimized for speed.
- Caching: Precompute lemma/morph mappings for frequently accessed terms to reduce repeated parsing.
- Parallelization: Process multiple books or chapters concurrently where possible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing verses in XML: Ensure correct osisID formatting and file paths.
- Incorrect morph tag extraction: Verify regex patterns for <w> element parsing.
- Inconsistent lemma IDs: Confirm lemma numbers match expected values (e.g., lemma 426 for Aramaic אֱלָהּ).
- Report discrepancies: Cross-check generated reports against known distributions (e.g., Exodus 3: 21 occurrences of אֱלֹהִים).

**Section sources**
- [check-aramaic.mjs:1-33](file://.bible-sources/tools/check-aramaic.mjs#L1-L33)
- [خروج 3.md:71](file://خروج 3.md#L71)

## Conclusion
The morphological analysis pipeline leverages OSHB tagging, Node.js processing scripts, and cross-linguistic validation to enable accurate, rule-based translation of divine terminology across Hebrew, Greek, and Aramaic texts. By classifying grammatical forms and applying contextual rules, the system resolves ambiguities and supports consistent theological interpretation. Integration with WLC/OSHB, SBLGNT/morphgnt, and Peshitta ensures robustness and reliability across diverse biblical corpora.

[No sources needed since this section summarizes without analyzing specific files]