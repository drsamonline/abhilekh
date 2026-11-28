# Decisions

Short records, newest last. Each one is a choice that would be expensive to reverse.

## D1 — Programme before level

*Context.* The brief modelled accreditation as Entry Level → Progressive → Full.
*Decision.* The wizard asks which **programme** applies (HCO, SHCO, Entry Level, AYUSH), and the chapter list is loaded from the programme.
*Why.* They are separate standard books with separate eligibility and separate cycles. A level dropdown produces documents written against the wrong book.

## D2 — Do not build the NABH 5th Edition

*Decision.* Skip it. Ship 6th Edition, SHCO 3rd and AYUSH 1st instead.
*Why.* The 5th Edition closed to new and renewal applications on 31 December 2024 and to surveillance on 31 March 2025. Concurrency was a 2024 requirement.

## D3 — Standards as data packs, not code

*Decision.* Each standard is a JSON file with `id`, `name`, `standard`, `effective`, `note` and `templates[]`.
*Why.* AYUSH Entry Level has a 2nd Edition in draft and NCH has an amendment pending. Swapping a pack must not mean a code change.

## D4 — Paraphrase the requirement, never copy it

*Decision.* The pack carries element codes, our own summaries and our own evidence checklists. No standard text.
*Why.* NABH's book is all-rights-reserved. Shipping it in a public repository would be indefensible, and the app has to be safe to host.

## D5 — No eSign, no email, no Aadhaar

*Decision.* Signatures are typed, stamped and locked with a hash. Reminders are in-app and as a calendar file.
*Why.* All three need a network round trip and a licensed gateway. A static app cannot do them, and pretending otherwise produces a signature nobody can rely on.

## D6 — Tamper-evident, and say so

*Decision.* The audit log is a SHA-256 hash chain, labelled tamper-evident everywhere it appears.
*Why.* A browser cannot make anything immutable. Calling it "immutable" would be the kind of badge that lies.

## D7 — One classic script instead of ES modules

*Decision.* Merge the modules into `docs/play/abhilekh.js` with a UMD wrapper.
*Why.* ES modules do not load from `file://`. A hospital PC with no internet and no server is exactly the case this app exists for, so the page has to open by double-click.

## D8 — Hand-written paginator

*Decision.* ~120 lines of JavaScript instead of Paged.js.
*Why.* No browser implements `@page` margin boxes, so running headers and `Page X of Y` need a polyfill anyway. Owning the layout means owning the table splitting, the orphan-heading rule and the letterhead offset, and it removes the only runtime dependency.

## D9 — Memory fallback rather than a hard failure

*Decision.* If IndexedDB is unavailable, keep working in memory and show a banner.
*Why.* A private window should not make the app unusable, but it must not look like it saved either. The banner is the honest middle.
