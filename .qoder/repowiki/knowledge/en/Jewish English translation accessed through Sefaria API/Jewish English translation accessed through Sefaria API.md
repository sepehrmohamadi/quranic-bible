---
kind: external_dependency
name: Jewish English translation accessed through Sefaria API
slug: jps-tanakh-sefaria
category: external_dependency
category_hints:
    - auth_protocol
    - client_constraint
scope:
    - '**'
---

JPS Tanakh (Revised 2023 / gender-sensitive edition) is retrieved via the Sefaria REST API (`https://www.sefaria.org/api/texts/<Book>.<Chapter>`). Used as a structural/Hebrew-reading reference because it represents the Jewish community's own best Hebrew translation.

- Auth protocol: no authentication required; rate-limited free API.
- Client constraint: license CC BY-NC (non-commercial, attribution required); full text must NOT be committed to a public repo — only short quotations with attribution are permitted.
- Stable usage model: fetch-on-demand or cache per-chapter under `.bible-sources/jps/` with sha256 provenance.