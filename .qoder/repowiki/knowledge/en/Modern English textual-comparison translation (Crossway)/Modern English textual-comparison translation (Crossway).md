---
kind: external_dependency
name: Modern English textual-comparison translation (Crossway)
slug: esv-crossway
category: external_dependency
category_hints:
    - client_constraint
scope:
    - '**'
---

ESV Text Edition 2016 is used for modern textual alignment, notably reflecting newly discovered texts such as the Dead Sea Scrolls. Retrieved via BibleHub HTML pages.

- Client constraint: copyrighted by Crossway; redistribution prohibited without permission. Only up to 500 verses may be quoted without authorization; full text must remain local under `.bible-sources/` excluded by `.gitignore`.
- Stable usage model: chapter snapshots captured verbatim in build scripts (e.g., `tools/build-ps82-sources.mjs`) with sha256 checksums for reproducibility.