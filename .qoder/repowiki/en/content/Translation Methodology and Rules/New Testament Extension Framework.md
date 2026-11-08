# New Testament Extension Framework

<cite>
**Referenced Files in This Document**   
- [یوحنا 1.md](file://یوحنا 1.md)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- [پیدایش 1.md](file://پیدایش 1.md)
- [مزمور 82.md](file://مزمور 82.md)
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
This document explains the New Testament extension framework for the translation methodology, focusing on how rules established for Hebrew texts are extended to Greek and Aramaic sources. It details the treatment of θεός in the New Testament and its Aramaic counterpart אלהא (Peshitta), the parallel structure between Old Testament Elohim variants and New Testament divine terminology, type boundary rules for collective versus individual references, and the integration of Peshitta as a cross-reference tool. It also documents handling of κύριος in NT contexts, comparison with World English Bible translations, and evaluation metrics used to assess consistency across testaments.

## Project Structure
The repository contains chapter-level analyses and methodological notes that together define the translation framework:
- John 1 analysis demonstrates the NT extension and two translation methods.
- Genesis 1 and Psalm 82 establish OT baseline rules for Elohim variants.
- The master methodology document defines fixed rules and the “Elohim-in-text” alternative design, including NT extension rules.

```mermaid
graph TB
A["Methodology Document<br/>Fixed Rules + Alternative Design"] --> B["Genesis 1<br/>OT Baseline"]
A --> C["Psalm 82<br/>Boundary Cases"]
A --> D["John 1<br/>NT Extension Test"]
D --> E["SBLGNT (Greek)<br/>morphgnt"]
D --> F["Peshitta (Aramaic)<br/>ܐܠܗܐ"]
D --> G["World English Bible / NWT<br/>Comparison Reports"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)
- [یوحنا 1.md:29-48](file://یوحنا 1.md#L29-L48)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:14-16](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L14-L16)
- [یوحنا 1.md:17-28](file://یوحنا 1.md#L17-L28)

## Core Components
- Translation Methodology Rules: Fixed rules for Hebrew (WLC) and an alternative “Elohim-in-text” design.
- NT Extension Rules: Mapping from Greek θεός and Aramaic אלהא to Persian terms under both methods.
- Type Boundary Rules: Collective/type vs individual reference distinctions applied to θεός.
- Cross-Reference Integration: Peshitta as a comparative witness for NT divine terminology.
- Comparative Evaluation: Consistency checks against other translations (including World English Bible/NWT).

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:37-51](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L37-L51)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)

## Architecture Overview
The NT extension architecture aligns Greek morphological forms with Persian translation families while preserving theological intent (monotheism). Two parallel translation methods operate:
- Method 1 (current): Uses “ایزد/یزدان” family for generic/divine types and definite references respectively.
- Method 2 (alternative): Keeps “الوهیم” in text for generic/type usage and uses “خدا” for definite individual references.

```mermaid
flowchart TD
Start(["Input: SBLGNT morphgnt"]) --> Parse["Parse θεός forms<br/>Definite vs Indefinite"]
Parse --> Boundaries{"Apply Type Boundaries"}
Boundaries --> |Collective/Type| KeepType["Keep type reference<br/>Method 1: ایزد<br/>Method 2: الوهیم"]
Boundaries --> |Individual Reference| SwitchToDef["Switch to definite reference<br/>Method 1: یزدان<br/>Method 2: خدا"]
KeepType --> Output["Persian Text"]
SwitchToDef --> Output
Output --> Compare["Compare with Peshitta<br/>ܐܠܗܐ occurrences"]
Compare --> Evaluate["Evaluate consistency<br/>vs WLC/LXX/NWT"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)
- [یوحنا 1.md:29-48](file://یوحنا 1.md#L29-L48)

## Detailed Component Analysis

### Mapping Table: Greek Forms to Persian Translations
The NT extension establishes a mapping table for Greek θεός forms under both methods:

| Greek Form | Meaning | Method 1 (Current) | Method 2 (Alternative) |
|---|---|---|---|
| ὁ θεός | Definite | یزدان | خدا |
| θεός | Indefinite (type/reference) | ایزد | الوهیم |
| τοῦ θεοῦ | Genitive definite | یزدانِ | خدایِ |
| τέκνα / υἱοί + θεοῦ | Children/Sons of God (genitive indefinite) | فرزندانِ ایزد | بنی الوهیم |

These mappings ensure consistency with the OT Elohim strategy and maintain monotheistic reading by distinguishing type references from definite individual references.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)

### Type Boundary Rules for θεός
Two boundary rules extend from OT practice to NT:
- Type Boundary: When θεός refers to a class or collective (not a specific individual), keep type reference (ایزد/الوهیم).
- Individual Boundary: When context indicates a specific individual (e.g., unseen God, prophetic sender), switch to definite reference (یزدان/خدا), even if the form is indefinite.

Examples in John 1:
- John 1:18a: θεὸν without article but referring to the unseen God → definite (یزدان/خدا).
- John 1:6: prophetic sender → definite (یزدان/خدا).
- John 1:1, 12, 13, 18b: type/reference or membership formulas → type (ایزد/الوهیم).

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)
- [یوحنا 1.md:261-276](file://یوحنا 1.md#L261-L276)

### John 1: Comprehensive Application Across 13 Occurrences
John 1 contains 13 occurrences of θεός: 7 definite and 6 indefinite. After applying individual boundaries (verses 6 and 18a), the distribution becomes:
- 9 applications in the definite family (یزدان/خدا)
- 4 applications in the type family (ایزد/الوهیم)

Key verses and decisions:
- John 1:1: Definite τὸν θεόν → یزدان/خدا; Indefinite θεὸς → ایزد/الوهیم.
- John 1:6: Indefinite but individual boundary → یزدان/خدا.
- John 1:12-13: Membership formula “بنی الوهیم” → type family.
- John 1:18a: Indefinite but individual boundary (unseen God) → یزدان/خدا.
- John 1:18b: Indefinite type/reference → ایزد/الوهیم.
- John 1:29, 34, 36, 49, 51: Definite genitive constructions → یزدانِ/خدایِ.

**Section sources**
- [یوحنا 1.md:31-48](file://یوحنا 1.md#L31-L48)
- [یوحنا 1.md:261-276](file://یوحنا 1.md#L261-L276)

### Peshitta Integration as Cross-Reference Tool
The Peshitta (Aramaic NT) consistently uses אלהא (aloha) at all 13 locations corresponding to θεός in John 1. Since Aramaic lacks a definite article, the distinction between definite and indefinite forms remains anchored in the Greek source. Peshitta serves as a comparative witness confirming the type/reference nature of certain passages (e.g., John 1:1 predicate clause) and supports the “Elohim-in-text” approach by maintaining lexical continuity with Hebrew Elohim.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)
- [یوحنا 1.md:276-277](file://یوحنا 1.md#L276-L277)

### Handling of κύριος in NT Contexts
The rule for κύριος in the NT is not yet finalized. In John 1:23, Isaiah 40:3 is quoted where the Hebrew has יהוה; currently rendered as “خداوند” following the older translation. The decision for κύριος in NT contexts is deferred to future policy development.

**Section sources**
- [یوحنا 1.md:272](file://یوحنا 1.md#L272)

### Comparison with World English Bible (NWT) and Evaluation Metrics
The World English Bible (NWT) translation in Persian renders all 13 occurrences of θεός in John 1 using the “خدا” family, employing indefinite markers in type clauses (e.g., “یک خدا” in John 1:1 and 1:18b). This supports the type reading of indefinite predicates. The comparison report evaluates consistency across testaments using seven criteria, including lexical fidelity, morphological alignment, and theological coherence.

**Section sources**
- [یوحنا 1.md:277-278](file://یوحنا 1.md#L277-L278)
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)

## Dependency Analysis
The NT extension depends on:
- SBLGNT morphgnt for Greek forms and morphology.
- Peshitta for Aramaic cross-referencing.
- Established OT rules for Elohim variants to ensure consistency.
- Comparative translations (NWT) for evaluation metrics.

```mermaid
graph LR
SBLGNT["SBLGNT morphgnt"] --> NTRules["NT Extension Rules"]
Peshitta["Peshitta (Aramaic)"] --> NTRules
OTRules["OT Elohim Rules"] --> NTRules
NWT["NWT Comparison"] --> Evaluation["Evaluation Metrics"]
NTRules --> Evaluation
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:53-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L53-L64)
- [یوحنا 1.md:277-278](file://یوحنا 1.md#L277-L278)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:112-122](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L112-L122)

## Performance Considerations
- Morphological parsing of SBLGNT requires accurate identification of definite/indefinite forms.
- Cross-referencing with Peshitta adds computational overhead but improves reliability.
- Evaluation metrics should be automated to compare large corpora across testaments efficiently.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Misclassification of θεός forms: Verify morphological tags in SBLGNT and apply boundary rules carefully.
- Peshitta discrepancies: Remember that Aramaic lacks articles; rely on Greek for definite/indefinite distinctions.
- κύριος handling: Defer to future policy; avoid premature standardization.

**Section sources**
- [یوحنا 1.md:269-277](file://یوحنا 1.md#L269-L277)

## Conclusion
The New Testament extension framework successfully adapts Hebrew-based translation rules to Greek and Aramaic sources, maintaining theological consistency through careful application of type boundary rules. The integration of Peshitta enhances cross-referential accuracy, while comparative evaluation against translations like NWT ensures robustness. Future work includes finalizing the handling of κύριος and expanding evaluation metrics for broader corpus analysis.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Appendix A: OT Baseline Rules for Elohim Variants
- Genesis 1 establishes the use of “ایزدان” for indefinite Elohim and “یزدان” for definite forms.
- Psalm 82 demonstrates boundary cases where indefinite forms refer to singular entities based on contextual evidence.

**Section sources**
- [پیدایش 1.md:20-24](file://پیدایش 1.md#L20-L24)
- [مزمور 82.md:19-48](file://مزمور 82.md#L19-L48)

### Appendix B: Methodology Document Summary
- Fixed rules for Hebrew translation.
- Alternative “Elohim-in-text” design.
- NT extension rules and comparison frameworks.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-64](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L64)