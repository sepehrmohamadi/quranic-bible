# Core Translation Rules (13 Principles)

<cite>
**Referenced Files in This Document**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- [پیدایش 1.md](file://پیدایش 1.md)
- [خروج 3.md](file://خروج 3.md)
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

## Introduction
This document explains the core translation rules that govern the project’s algorithmic translation from Hebrew to Persian. The rules are designed to preserve textual fidelity to the Westminster Leningrad Codex while maintaining theological consistency with Quranic monotheism. They define how divine terminology is translated across grammatical forms, how verb agreement is handled, and how contextual evidence resolves ambiguity.

The principles apply consistently across Genesis 1, Exodus 3, Deuteronomy 6, and Psalm 82, with comparative notes against the ancient Persian translation, the Septuagint, JPS, and ESV where relevant.

## Project Structure
The documentation objective centers on the fixed translation rules documented in the project’s methodology file, with applied examples in the chapter translations:

- Methodology and rule definitions: [روش ترجمه و یادداشت‌های پیدایش ۱.md](file://روش ترجمه و یادداشت‌های پیدایش ۱.md)
- Applied translation and notes for Genesis 1: [پیدایش 1.md](file://پیدایش 1.md)
- Applied translation and notes for Exodus 3: [خروج 3.md](file://خروج 3.md)
- Applied translation and notes for Psalm 82: [مزمور 82.md](file://مزمور 82.md)

```mermaid
graph TB
Rules["Translation Rules<br/>Methodology"] --> Gen1["Genesis 1<br/>Applied Translation"]
Rules --> Ex3["Exodus 3<br/>Applied Translation"]
Rules --> Ps82["Psalm 82<br/>Applied Translation"]
Gen1 --> NotesGen["Notes & Comparisons"]
Ex3 --> NotesEx["Notes & Comparisons"]
Ps82 --> NotesPs["Notes & Comparisons"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [پیدایش 1.md:22-84](file://پیدایش 1.md#L22-L84)
- [خروج 3.md:23-67](file://خروج 3.md#L23-L67)
- [مزمور 82.md:21-39](file://مزمور 82.md#L21-L39)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [پیدایش 1.md:22-84](file://پیدایش 1.md#L22-L84)
- [خروج 3.md:23-67](file://خروج 3.md#L23-L67)
- [مزمور 82.md:21-39](file://مزمور 82.md#L21-L39)

## Core Components
The 13 fundamental translation principles are:

1. **Hebrew source text — WLC**: The base text is the Westminster Leningrad Codex; Masoretic variants were compared without meaningful differences.
2. **Persian vocabulary based on the ancient translation**: Lexical choices follow the oldest complete Persian Old Testament translation.
3. **Absolute Elohim → “divine beings” (plural)**: Unmarked אֱלֹהִים translates as plural “divine beings,” including plural verbs for speakers addressing themselves or commanding others. A singular exception applies when internal context clearly indicates a singular referent (e.g., Psalm 82).
4. **Defined Elohim → “God” (singular)**: הָאֱלֹהִים translates as singular “God,” keeping singular verbs.
5. **Special attention to Genesis 1:1**: The verse is read as a temporal clause following JPS structure; this is accepted only for this verse.
6. **Compare with the Septuagint**: Significant differences between Hebrew and Greek must be explicitly noted.
7. **“Spirit” in Genesis 1:2 follows the ancient translation**: רוּחַ אֱלֹהִים renders as “spirit of divine beings,” preserving sentence form.
8. **שָׁמַיְם → plural “heavens”**: The dual/plural form is preserved throughout (e.g., “heavens and earth,” “firmament of the heavens,” “birds of the heavens”).
9. **יהוה always rendered exactly as “YHWH”**: The divine name is never replaced by a title like “Lord.”
10. **Possessive Elohim → “god of” (singular)**: Construct אֱלֹהֵי translates as singular “god of,” except when referring to multiple foreign deities.
11. **Speaker verb and explicit subject in dialogue**: Persian verb number agrees with the speaker; explicit subjects clarify speaker changes.
12. **Absolute El → “God”**: Standalone אֵל typically refers to the God of Israel and belongs to the “God” family.
13. **Monotheistic goal**: The translation commits to monotheism, ensuring readings align with Quranic monotheism while remaining faithful to the Hebrew text.

These rules collectively determine how divine names and forms are translated, how verbs agree, and how ambiguous cases are resolved using internal and external witnesses.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)

## Architecture Overview
The translation architecture integrates source-text fidelity, lexical tradition, and theological consistency through a layered decision process:

```mermaid
flowchart TD
Start(["Input: Hebrew Text"]) --> BaseText["Base Text: WLC"]
BaseText --> Lexicon["Lexicon: Ancient Persian Translation"]
BaseText --> CompareLXX["Compare: Septuagint"]
BaseText --> CompareJPS["Compare: JPS"]
BaseText --> CompareESV["Compare: ESV"]
SubRules["Rule Engine"] --> R3["Rule 3: Absolute Elohim"]
SubRules --> R4["Rule 4: Defined Elohim"]
SubRules --> R8["Rule 8: שָׁמַיְם → Heavens"]
SubRules --> R9["Rule 9: יהוה → YHWH"]
SubRules --> R10["Rule 10: Possessive Elohim"]
SubRules --> R11["Rule 11: Speaker Verb Agreement"]
SubRules --> R12["Rule 12: Absolute El"]
SubRules --> R13["Rule 13: Monotheistic Goal"]
Context["Contextual Decision-Making"] --> Ambiguity{"Ambiguous Case?"}
Ambiguity --> |Yes| InternalEvidence["Internal Evidence<br/>Grammar + In-text Clues"]
Ambiguity --> |No| ApplyRules["Apply Fixed Rules"]
InternalEvidence --> ExternalWitnesses["External Witnesses<br/>Ancient Persian / Septuagint / JPS / ESV"]
ExternalWitnesses --> FinalDecision["Final Translation Decision"]
ApplyRules --> FinalDecision
FinalDecision --> Output(["Output: Persian Translation"])
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)
- [پیدایش 1.md:86-99](file://پیدایش 1.md#L86-L99)
- [خروج 3.md:69-85](file://خروج 3.md#L69-L85)
- [مزمور 82.md:41-51](file://مزمور 82.md#L41-L51)

## Detailed Component Analysis

### Rule 1: Hebrew Source Text — WLC
Purpose: Establish the authoritative base text for all translations. Implementation: Use the Westminster Leningrad Codex; compare with Masoretic variants where available. Practical example: Genesis 1 translation relies on WLC; structural decisions such as Genesis 1:1 follow JPS but remain anchored to WLC.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-20](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L20)
- [پیدایش 1.md:22-24](file://پیدایش 1.md#L22-L24)

### Rule 2: Persian Vocabulary Based on the Ancient Translation
Purpose: Preserve historical lexical continuity. Implementation: Adopt terms from the oldest complete Persian Old Testament translation. Practical example: Words like “firmament,” “beasts,” “according to their kind,” and “evening was and morning was” come from the ancient translation.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:20-21](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L20-L21)
- [پیدایش 1.md:86-92](file://پیدایش 1.md#L86-L92)

### Rule 3: Absolute Elohim → “Divine Beings” (Plural)
Purpose: Translate unmarked אֱלֹהִים as plural “divine beings,” reflecting its default plural form. Implementation: Use plural Persian verbs even when Hebrew verbs are singular; maintain plural address and self-reference. Exception: When internal context clearly indicates a singular referent, translate as singular “divine being.”

Practical examples:
- Genesis 1: All occurrences of אֱלֹהִים are unmarked; the translation uses plural “divine beings” with plural verbs.
- Exodus 3: Verses 4–6 and 14 use plural “divine beings” with plural verbs.
- Psalm 82: Two of four absolute occurrences are singular due to clear internal context (judge vs. judged), translating as singular “divine being.”

```mermaid
flowchart TD
Start3(["Encounter אֱלֹהִים"]) --> CheckDef{"Defined?"}
CheckDef --> |No| PluralDefault["Translate as plural 'divine beings'"]
PluralDefault --> CheckContext{"Internal context indicates singular?"}
CheckContext --> |Yes| SingularException["Translate as singular 'divine being'"]
CheckContext --> |No| KeepPlural["Keep plural"]
CheckDef --> |Yes| GoToRule4["Go to Rule 4"]
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:22-23](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L22-L23)
- [پیدایش 1.md:86-92](file://پیدایش 1.md#L86-L92)
- [خروج 3.md:71-76](file://خروج 3.md#L71-L76)
- [مزمور 82.md:43-48](file://مزمور 82.md#L43-L48)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:22-23](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L22-L23)
- [پیدایش 1.md:86-92](file://پیدایش 1.md#L86-L92)
- [خروج 3.md:71-76](file://خروج 3.md#L71-L76)
- [مزمور 82.md:43-48](file://مزمور 82.md#L43-L48)

### Rule 4: Defined Elohim → “God” (Singular)
Purpose: Translate הָאֱלֹהִים as singular “God,” keeping singular verbs. Implementation: Maintain singular speaker verbs and avoid pluralization. Practical example: Exodus 3:12 uses “God said” with singular verb.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:23-24](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L23-L24)
- [خروج 3.md:71-76](file://خروج 3.md#L71-L76)

### Rule 5: Special Treatment of Genesis 1:1
Purpose: Accept JPS structural reading for Genesis 1:1 as a temporal clause linked to verse 2. Implementation: Read verse 1 as “when divine beings began…” rather than an independent sentence. Scope: Only for this verse.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:24-25](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L24-L25)
- [پیدایش 1.md:88-90](file://پیدایش 1.md#L88-L90)

### Rule 6: Compare with the Septuagint
Purpose: Ensure significant differences between Hebrew and Greek are explicitly flagged. Implementation: Note interpretive or textual divergences; do not alter base text unless justified. Practical example: Genesis 1 has no major textual differences; Exodus 3 has several notable differences requiring warnings.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:25-26](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L25-L26)
- [پیدایش 1.md:100-102](file://پیدایش 1.md#L100-L102)
- [خروج 3.md:87-98](file://خروج 3.md#L87-L98)

### Rule 7: “Spirit” in Genesis 1:2 Follows the Ancient Translation
Purpose: Render רוּחַ אֱלֹהִים as “spirit of divine beings,” preserving sentence form. Implementation: Do not adopt alternative readings like “wind”; follow the ancient translation’s phrasing.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:26-27](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L26-L27)
- [پیدایش 1.md:91-92](file://پیدایش 1.md#L91-L92)

### Rule 8: שָׁמַיְם → Plural “Heavens”
Purpose: Preserve the dual/plural form of שָׁמַיְם as “heavens.” Implementation: Use plural in all occurrences (e.g., “heavens and earth,” “firmament of the heavens,” “birds of the heavens”). Practical example: Genesis 1 consistently uses plural “heavens.”

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:27-28](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L27-L28)
- [پیدایش 1.md:90-91](file://پیدایش 1.md#L90-L91)

### Rule 9: יהוה Always Rendered Exactly as “YHWH”
Purpose: Avoid substituting titles like “Lord.” Implementation: Write יהוה as “YHWH” everywhere, contrasting with common practices in other translations. Practical example: Exodus 3 uses “YHWH” seven times; Genesis 2:4 marks the first occurrence in the project’s scope.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:28-29](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L28-L29)
- [خروج 3.md:71-72](file://خروج 3.md#L71-L72)

### Rule 10: Possessive Elohim → “God of” (Singular)
Purpose: Translate construct אֱלֹהֵי as singular “god of,” except when referring to multiple foreign deities. Implementation: Use singular possessive chains (e.g., “god of Abraham,” “god of your fathers”). External witnesses (Masoretic grammar, Septuagint, ancient Persian) support singular reference. Practical example: Exodus 3 contains thirteen instances of construct Elohim, all rendered singular.

```mermaid
flowchart TD
Start10(["Encounter אֱלֹהֵי"]) --> ForeignCheck{"Refers to multiple foreign deities?"}
ForeignCheck --> |Yes| PluralForeign["Translate as plural 'gods of'"]
ForeignCheck --> |No| SingularConstruct["Translate as singular 'god of'"]
SingularConstruct --> VerifyWitnesses["Verify with Grammar + Septuagint + Ancient Persian"]
PluralForeign --> VerifyWitnesses
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:29-30](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L29-L30)
- [خروج 3.md:76-83](file://خروج 3.md#L76-L83)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:29-30](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L29-L30)
- [خروج 3.md:76-83](file://خروج 3.md#L76-L83)

### Rule 11: Speaker Verb and Explicit Subject in Dialogue
Purpose: Ensure Persian verb number agrees with the speaker and clarify speaker changes. Implementation: Use plural verbs for “divine beings,” singular for “God” or “god of”; add explicit subjects when Hebrew lacks them and the speaker changes. Practical example: Exodus 3 clarifies speaker shifts between “divine beings” and “God,” and maintains plural self-reference in verse 14.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:31-32](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L31-L32)
- [خروج 3.md:75-76](file://خروج 3.md#L75-L76)

### Rule 12: Absolute El → “God”
Purpose: Treat standalone אֵל as referring to the God of Israel, belonging to the “God” family. Implementation: Translate as “God” or “god of” in construct chains; verify morphology. Practical example: Deuteronomy 6:15 “אל קנא” → “God of zeal”; Psalm 82:1 “עדת אל” → “assembly of God.”

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:33-34](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L33-L34)
- [مزمور 82.md:44-45](file://مزمور 82.md#L44-L45)

### Rule 13: Monotheistic Goal
Purpose: Commit to monotheism while preserving Hebrew fidelity. Implementation: Choose readings that align with Quranic monotheism when ambiguity exists; ensure “divine beings” are not equated with “God.” Practical example: Psalm 82 distinguishes the singular judge (“divine being”) from the plural judged (“divine beings”), maintaining monotheistic clarity.

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:35-36](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L35-L36)
- [مزمور 82.md:43-48](file://مزمور 82.md#L43-L48)

## Dependency Analysis
The rules interact in a hierarchical manner:

- Base text and lexicon feed into rule application.
- Rule 3 and Rule 4 handle אֱלֹהִים forms.
- Rule 10 handles construct forms.
- Rule 11 ensures verb agreement and speaker clarity.
- Rule 12 handles אֵל.
- Rule 8 preserves plural “heavens.”
- Rule 9 preserves “YHWH.”
- Rule 13 provides the overarching theological constraint.

```mermaid
graph LR
WLC["WLC"] --> Rules["Rules 1-13"]
Ancient["Ancient Persian"] --> Rules
LXX["Septuagint"] --> Rules
JPS["JPS"] --> Rules
ESV["ESV"] --> Rules
Rules --> R3["Rule 3: Absolute Elohim"]
Rules --> R4["Rule 4: Defined Elohim"]
Rules --> R10["Rule 10: Possessive Elohim"]
Rules --> R11["Rule 11: Speaker Agreement"]
Rules --> R12["Rule 12: Absolute El"]
Rules --> R8["Rule 8: Heavens"]
Rules --> R9["Rule 9: YHWH"]
Rules --> R13["Rule 13: Monotheism"]
R3 --> Output["Persian Translation"]
R4 --> Output
R10 --> Output
R11 --> Output
R12 --> Output
R8 --> Output
R9 --> Output
R13 --> Output
```

**Diagram sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:18-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L18-L35)

## Performance Considerations
- Consistency: Applying fixed rules reduces ambiguity and improves translation speed.
- Comparative checks: Using Septuagint, JPS, and ESV as references helps validate decisions without altering the base text.
- Morphological verification: Tools and reports (e.g., OSHB tags) assist in confirming forms like absolute, defined, and construct Elohim.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common ambiguous cases and resolutions:

- Absolute Elohim with singular Hebrew verbs:
  - Default: Translate as plural “divine beings” (Rule 3).
  - Exception: If internal context clearly indicates singular (e.g., Psalm 82 judge vs. judged), translate as singular “divine being.”
  - Verification: Check internal grammar, pronouns, and external witnesses (ancient Persian, Septuagint, JPS, ESV).

- Construct Elohim:
  - Default: Translate as singular “god of” (Rule 10).
  - Exception: When referring to multiple foreign deities, keep plural “gods of.”
  - Verification: Confirm with Masoretic grammar, Septuagint singular usage, and ancient Persian singular renderings.

- Divine name יהוה:
  - Always render as “YHWH” (Rule 9); do not substitute titles.
  - Cross-check with Exodus 3 occurrences and project notes.

- Plural “heavens”:
  - Preserve שָׁמַיְם as plural “heavens” (Rule 8).
  - Verify across Genesis 1 occurrences.

- Speaker changes in dialogue:
  - Add explicit subjects and adjust verb number per speaker (Rule 11).
  - Use Exodus 3 to track shifts between “divine beings” and “God.”

**Section sources**
- [روش ترجمه و یادداشت‌های پیدایش ۱.md:22-35](file://روش ترجمه و یادداشت‌های پیدایش ۱.md#L22-L35)
- [پیدایش 1.md:86-99](file://پیدایش 1.md#L86-L99)
- [خروج 3.md:71-85](file://خروج 3.md#L71-L85)
- [مزمور 82.md:43-51](file://مزمور 82.md#L43-L51)

## Conclusion
The 13 core translation rules provide a robust framework for translating Hebrew biblical texts into Persian while maintaining fidelity to the WLC and alignment with Quranic monotheism. By systematically handling divine terminology across grammatical forms, ensuring verb agreement, and resolving ambiguities through internal and external evidence, the project achieves both textual accuracy and theological consistency. These principles are demonstrated across Genesis 1, Exodus 3, Deuteronomy 6, and Psalm 82, offering a reliable model for ongoing translation work.

[No sources needed since this section summarizes without analyzing specific files]