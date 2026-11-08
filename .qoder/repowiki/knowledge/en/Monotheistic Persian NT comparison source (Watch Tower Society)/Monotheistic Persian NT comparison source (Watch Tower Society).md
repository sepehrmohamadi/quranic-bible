---
kind: external_dependency
name: Monotheistic Persian NT comparison source (Watch Tower Society)
slug: nwt-watchtower
category: external_dependency
category_hints:
    - client_constraint
scope:
    - '**'
---

The Persian New World Translation is used as a monotheistic benchmark for NT passages. Downloaded as part of the official JWPUB package from the JW CDN (`b.jw-cdn.org`) with MD5 validation.

- Client constraint: copyrighted by Watch Tower Society; no redistribution granted. Only short quotations with attribution are permissible in public repos.
- Stable usage model: keep the full package local under `.bible-sources/nwt/` (ignored by git); extract chapter text via tools rather than committing the source.