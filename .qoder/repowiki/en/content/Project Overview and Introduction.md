# Project Overview and Introduction

<cite>
**Referenced Files in This Document**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- [پیدایش 1.md](file://پیدایش 1.md)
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
10. [Appendices](#appendices)

## Introduction
This project is an algorithmic translation of the Bible into Persian grounded in Islamic theological principles, with a focus on monotheism and comparative religious studies. It treats divine terminology as a systematic linguistic problem: translating Hebrew Elohim, Greek theos, and related terms consistently across both Testaments while preserving textual fidelity to source manuscripts and classical translations. The project’s theoretical foundation draws on Sephr Mohammadi’s comparative articles, which argue that “Elohim” functions as a type or class (a category of transcendent beings) rather than a proper name for a single deity. Under this framework, the translation maintains strict monotheism by distinguishing between the supreme individual God (YHWH/theos with definite reference) and members of the divine class (Elohim/theos without definite reference), rendering them with distinct Persian families (“ایزدان/ایزد” vs “یزدان/خدا”) depending on grammatical form and context.

The core objectives are:
- Create a systematic translation methodology based on explicit rules for divine terminology.
- Maintain consistency with Quranic theology and monotheistic interpretation.
- Provide scholarly analysis of divine terminology across Hebrew, Greek, and Syriac sources.
- Offer practical examples showing how the algorithmic approach differs from traditional interpretations.

Target audience includes scholars, theologians, researchers in comparative religion, and advanced students interested in biblical linguistics and Islamic theological perspectives.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:14-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L14-L35)
- [یوحنا 1.md:17-28](file://یوحنا 1.md#L17-L28)

## Project Structure
The repository contains methodological documentation and translated passages demonstrating the translation rules in practice. Key files include:
- A comprehensive methodology document outlining fixed translation rules, alternative approaches, and New Testament extension.
- Translated chapters illustrating rule application: Genesis 1, Exodus 3, Psalm 82, and John 1.
- Comparative notes against Septuagint, ESV, JPS, and classical Persian translations.

```mermaid
graph TB
Method["روش ترجمه و یادداشت‌های پیدایش ۱.md<br/>Translation Rules & Framework"] --> Gen1["پیدایش 1.md<br/>Genesis 1 Translation"]
Method --> Ex3["خروج 3.md<br/>Exodus 3 Translation"]
Method --> Ps82["مزمور 82.md<br/>Psalm 82 Translation"]
Method --> Jn1["یوحنا 1.md<br/>John 1 Translation"]
Gen1 --> Notes1["Notes & Comparisons"]
Ex3 --> Notes3["Notes & Comparisons"]
Ps82 --> Notes82["Notes & Comparisons"]
Jn1 --> NotesJn["Notes & Comparisons"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:14-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L14-L35)
- [پیدایش 1.md:16-21](file://پیدایش 1.md#L16-L21)
- [خروج 3.md:17-22](file://خروج 3.md#L17-L22)
- [مزمور 82.md:15-21](file://مزمور 82.md#L15-L21)
- [یوحنا 1.md:17-28](file://یوحنا 1.md#L17-L28)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:14-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L14-L35)
- [پیدایش 1.md:16-21](file://پیدایش 1.md#L16-L21)
- [خروج 3.md:17-22](file://خروج 3.md#L17-L22)
- [مزمور 82.md:15-21](file://مزمور 82.md#L15-L21)
- [یوحنا 1.md:17-28](file://یوحنا 1.md#L17-L28)

## Core Components
The project’s core components are the translation rules and their application across testaments:
- Fixed rules for translating Elohim forms (indefinite, definite, construct).
- Handling of YHWH as a proper name preserved verbatim.
- Consistent verb agreement and speaker attribution.
- Extension to Greek theos and Syriac aloha in the New Testament.
- Monotheistic interpretive boundary ensuring distinction between the supreme God and members of the divine class.

These components ensure that the translation remains faithful to source texts while aligning with Islamic monotheism.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-65](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L65)

## Architecture Overview
The translation architecture integrates source text analysis, morphological tagging, and rule-based rendering into Persian. It compares multiple traditions (Masoretic Text, Septuagint, classical Persian, ESV, JPS) to validate decisions and highlight significant variants.

```mermaid
flowchart TD
Start(["Start Translation"]) --> SourceText["Source Text Analysis<br/>Hebrew/Greek/Syriac"]
SourceText --> Morphology["Morphological Tagging<br/>OSHB/morphgnt"]
Morphology --> Rules["Apply Translation Rules<br/>Elohim/theos families"]
Rules --> MonoBoundary{"Monotheistic Boundary?<br/>Definite vs Indefinite"}
MonoBoundary --> |Yes| RenderPersian["Render Persian<br/>یزدان/خدا vs ایزد/الوهیم"]
MonoBoundary --> |No| ClassMember["Class Member Rendering<br/>ایزدان/بنی الوهیم"]
RenderPersian --> Compare["Compare Traditions<br/>Septuagint, ESV, JPS, Classical Persian"]
ClassMember --> Compare
Compare --> Output(["Output Translation + Notes"])
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [یوحنا 1.md:29-50](file://یوحنا 1.md#L29-L50)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [یوحنا 1.md:29-50](file://یوحنا 1.md#L29-L50)

## Detailed Component Analysis

### Translation Rules and Monotheistic Framework
The fixed rules define how divine terminology is rendered:
- Indefinite Elohim → “ایزدان” with plural verbs.
- Definite Elohim → “یزدان” with singular verbs.
- Construct Elohim → “ایزدِ” singular when referring to the God of Israel; plural for foreign gods.
- YHWH always appears as “یهوه”.
- Verbs agree with speakers and subjects explicitly stated.
- Monotheistic goal ensures Jesus is “Elohim” or “sons of Elohim,” not “God.”

Alternative approach (“Elohim in text”) preserves transliteration for indefinite forms and uses “خدا” for definite forms, maintaining consistency across Testaments via Syriac aloha.

```mermaid
flowchart TD
Rule1["Rule 1: Base Text = WLC"] --> Rule2["Rule 2: Vocabulary from Classical Persian"]
Rule2 --> Rule3["Rule 3: Indefinite Elohim → ایزدان (plural verbs)"]
Rule3 --> Rule4["Rule 4: Definite Elohim → یزدان (singular verbs)"]
Rule4 --> Rule5["Rule 5: JPS Genesis 1:1 temporal reading"]
Rule5 --> Rule6["Rule 6: Compare with Septuagint"]
Rule6 --> Rule7["Rule 7: Spirit of Elohim → روح ایزدان"]
Rule7 --> Rule8["Rule 8: Shamayim → آسمان‌ها (plural)"]
Rule8 --> Rule9["Rule 9: YHWH → یهوه (verbatim)"]
Rule9 --> Rule10["Rule 10: Construct Elohim → ایزدِ (singular)"]
Rule10 --> Rule11["Rule 11: Verb agreement with speaker"]
Rule11 --> Rule12["Rule 12: Absolute El → یزدان"]
Rule12 --> Rule13["Rule 13: Monotheistic Goal"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)

### Application in Genesis 1
Genesis 1 demonstrates the consistent use of “ایزدان” for all 32 occurrences of indefinite Elohim, with plural verbs despite Hebrew singular verbs. The chapter also shows “آسمان‌ها” for plural shamayim and “روح ایزدان” following classical Persian.

Key differences from traditional translations:
- JPS temporal reading for verse 1.
- Plural “ایزدان” vs singular “God” in English versions.
- Preservation of plural “آسمان‌ها.”

**Section sources**
- [پیدایش 1.md:22-84](file://پیدایش 1.md#L22-L84)
- [پیدایش 1.md:86-99](file://پیدایش 1.md#L86-L99)

### Application in Exodus 3
Exodus 3 showcases all three forms of Elohim:
- Indefinite → “ایزدان” (verses 4, 14, 15).
- Definite → “یزدان” (verses 1, 6, 11, 12, 13).
- Construct → “ایزدِ” singular (verses 6, 13, 15, 16, 18).

YHWH appears seven times as “یهوه.” Significant Septuagint variants include substitution of κύριος for YHWH and Elohim, and interpretive renderings of “I am who I am.”

**Section sources**
- [خروج 3.md:23-68](file://خروج 3.md#L23-L68)
- [خروج 3.md:69-86](file://خروج 3.md#L69-L86)
- [خروج 3.md:87-111](file://خروج 3.md#L87-L111)

### Application in Psalm 82
Psalm 82 tests the monotheistic boundary: four occurrences of indefinite Elohim, two interpreted as singular (verses 1, 8) due to internal evidence (contrast with plural addressees, singular commands/pronouns). The psalm lacks YHWH, fitting the “Elohim psalms” range (42–83).

Key points:
- Verse 1: “ایزد در جماعتِ یزدان ایستاده است” (singular judge vs plural accused).
- Verse 6: “شما ایزدانید” (plural membership in divine class).
- Verse 8: Singular address to the judge.

**Section sources**
- [مزمور 82.md:21-40](file://مزمور 82.md#L21-L40)
- [مزمور 82.md:41-51](file://مزمور 82.md#L41-L51)

### Application in John 1
John 1 extends rules to Greek theos and Syriac aloha:
- Definite theos → “یزدان/خدا” (family of supreme God).
- Indefinite theos → “ایزد/الوهیم” (class member).
- Construct theos → “ایزدِ/الوهیمِ”.
- “بنی الوهیم” for membership formula (verse 12–13).

Monotheistic boundary applied to verses 6 and 18a (definite reference to unseen God), keeping other indefinite forms in the divine class family.

**Section sources**
- [یوحنا 1.md:29-50](file://یوحنا 1.md#L29-L50)
- [یوحنا 1.md:51-154](file://یوحنا 1.md#L51-L154)
- [یوحنا 1.md:155-258](file://یوحنا 1.md#L155-L258)
- [یوحنا 1.md:259-277](file://یوحنا 1.md#L259-L277)

## Dependency Analysis
The project depends on:
- Source texts: WLC (Hebrew), SBLGNT (Greek), Peshitta (Syriac).
- Classical Persian translation (pesOPV) for vocabulary and phrasing.
- Comparative references: Septuagint, ESV, JPS, NWT (Watchtower).
- Morphological tools: OSHB, morphgnt.

Dependencies ensure accuracy and allow cross-tradition validation.

```mermaid
graph TB
WLC["WLC (Hebrew)"] --> Translation["Translation Engine"]
SBLGNT["SBLGNT (Greek)"] --> Translation
Peshitta["Peshitta (Syriac)"] --> Translation
pesOPV["Classical Persian (pesOPV)"] --> Translation
Septuagint["Septuagint"] --> Validation["Validation & Comparison"]
ESV["ESV"] --> Validation
JPS["JPS"] --> Validation
NWT["NWT (Watchtower)"] --> Validation
Translation --> Output["Translated Texts + Notes"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-123](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L123)
- [یوحنا 1.md:287-294](file://یوحنا 1.md#L287-L294)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-123](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L123)
- [یوحنا 1.md:287-294](file://یوحنا 1.md#L287-L294)

## Performance Considerations
- Algorithmic consistency reduces subjective variation in divine terminology.
- Morphological tagging enables precise rule application.
- Cross-tradition comparison highlights significant variants without altering source fidelity.
- Local archives minimize dependency on external resources during translation.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Ambiguity in Elohim reference: Use internal evidence (verbs, pronouns, contrasts) to determine singular vs plural.
- Construct form ambiguity: Rely on morphological tags and sister languages (Aramaic) to confirm singular reference for divine chains.
- New Testament indefinite theos: Apply monotheistic boundary for definite reference (unseen God, prophetic sender) vs class membership.
- Textual variants: Document significant differences (e.g., Septuagint substitutions) but maintain source text fidelity.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:73-84](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L73-L84)
- [یوحنا 1.md:267-277](file://یوحنا 1.md#L267-L277)

## Conclusion
The Quranic Bible project offers a rigorous, theologically grounded translation methodology that distinguishes between the supreme God and members of the divine class. By applying consistent rules to Hebrew, Greek, and Syriac sources, it provides a monotheistic interpretation accessible to scholars and researchers. The project’s comparative framework and local archives support reproducible scholarship in comparative religion and Islamic theology.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Installation Instructions
To access source materials:
- Clone the repository.
- Ensure local archives in `.bible-sources` are present (morphhb, pesOPV, grclxx, SBLGNT, Peshitta, NWT).
- Use provided tools to build and compare translations (e.g., `tools/build-gen1-sources.mjs`, `tools/build-john1.mjs`).

Basic usage patterns:
- Review methodology in [روش ترجمه و یادداشت‌های پیدایش ۱.md:14-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L14-L35).
- Study translated chapters for rule application: [پیدایش 1.md:22-84](file://پیدایش 1.md#L22-L84), [خروج 3.md:23-68](file://خروج 3.md#L23-L68), [مزمور 82.md:21-40](file://مزمور 82.md#L21-L40), [یوحنا 1.md:51-154](file://یوحنا 1.md#L51-L154).
- Compare with traditional translations using notes and reports in `.bible-sources/tools`.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-123](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L123)
- [یوحنا 1.md:287-294](file://یوحنا 1.md#L287-L294)