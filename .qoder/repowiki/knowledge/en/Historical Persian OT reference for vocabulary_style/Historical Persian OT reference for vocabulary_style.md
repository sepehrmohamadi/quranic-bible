---
kind: external_dependency
name: Historical Persian OT reference for vocabulary/style
slug: pesopv
category: external_dependency
category_hints:
    - client_constraint
scope:
    - '**'
---

The Persian Old Version (tarjome-ye ghadim) from eBible.org is used as a lexical and stylistic reference for the Arabic/Persian rendering of biblical terms — not as the translation target itself. It is downloaded as USFM (`archives/pesOPV_usfm.zip`, 66 books) and extracted under `.bible-sources/pesopv/usfm/`.

- Client constraint: public-domain text on eBible.org; full distribution permitted.
- Stable usage model: compare chapter-level translations against pesOPV word choices (e.g., «فلک», «نیر») when evaluating algorithmic decisions.