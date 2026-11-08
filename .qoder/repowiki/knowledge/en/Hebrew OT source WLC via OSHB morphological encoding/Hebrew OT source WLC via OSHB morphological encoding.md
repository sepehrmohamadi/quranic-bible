---
kind: external_dependency
name: 'Hebrew OT source: WLC via OSHB morphological encoding'
slug: oshb-wlc
category: external_dependency
category_hints:
    - sdk_real_api
scope:
    - '**'
---

The project's Old Testament base text is the Westminster Leningrad Codex as distributed by Open Scriptures Hebrew Bible (morphhb), providing OSIS XML with per-word lemma and morphology tags (lemma-430 Elohim, lemma-410 El, etc.). The archive `archives/morphhb-master.zip` is fetched once and locally extracted into `wlc/osis/*.xml`; scripts in `.bible-sources/tools/` then query these XMLs for automated morphological auditing of the Elohim/El family across translated chapters.

- Integration point: `.bible-sources/wlc/` + `.bible-sources/tools/*.mjs` reading `wlc/osis/*.xml`.
- Stable usage model: treat OSHB lemma IDs as the canonical lookup keys for algorithmic translation rules (not raw Hebrew strings); morphology reports (`tools/*-elohim-report.txt`) are the audit output.
- Verify exact lemma IDs and OSIS tag schema against the current morphhb release.