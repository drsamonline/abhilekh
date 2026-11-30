# Sources

## The standards

| Standard | Where the authoritative text comes from | What this repo holds |
|---|---|---|
| NCH (Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals) Regulations, 2024 | Gazette of India, 11 March 2024; nch.org.in | requirement summaries in our own words, schedule references |
| NCH relaxation order | Medical Assessment and Rating Board letter of 16 April 2025 | the fact of the relaxation and its percentages, as a dated layer |
| NABH Accreditation Standards for Hospitals, 6th Edition | nabh.co, free PDF; guidebook sold separately | not yet included |
| NABH SHCO 3rd Edition | nabh.co | not yet included |
| NABH Accreditation Standards for AYUSH Hospitals, 1st Edition | nabh.co, effective 1 August 2026 | not yet included |

**No standard text is reproduced in this repository.** NABH's books carry an all-rights-reserved notice; the NCH regulations are public but the app ships summaries, not copies. Chapter codes, element numbers and category names are factual references; the sentences are ours.

## The document content

Written for this repository. The clinical formats follow the classical homoeopathic case-taking structure — presenting complaint with chronology, mental and physical generals, particulars, constitution, miasmatic analysis, repertorisation, prescription, follow-up — which is standard practice rather than any single author's text.

## Vendored code

`docs/play/web-kit.js` and `docs/play/export-kit.js` are the author's own, taken from `drsamonline/app-paperwork` under the same licence.

## Repertory data

| Item | Detail |
|---|---|
| Text | Oscar Eugene Boericke, *A Pocket Manual of Homoeopathic Materia Medica with Repertory*, 9th edition, 1927 |
| Status | public domain |
| Digitised from | homeoint.org, `books4/boerirep` |
| Compiled and graded by | Dr Sohil Momin, `github.com/drsamonline/boericke-repertory` |
| Licence of the compilation | "free to use, with attribution" — attributed here and in `NOTICE` |
| Shipped as | `docs/play/packs/repertory-boericke.pack.js`, 604 KB, loaded on demand |
| Content | 5,415 rubrics with remedies, 1,461 remedies, 25 chapters |

Two things were done to it and both are worth stating: rubrics whose parent heading carried the meaning are shipped as `HEADING — tail`, because the source stores a two-level tree and "of death" on its own is unfindable; and rubrics with no remedies attached were dropped, because they contribute nothing to a score.

**Not used:** `Repertorium-Publicum` (Kent-derived, 2008) is GPL-3.0, which is incompatible with this repository's PolyForm licence.

## Queued data

If the repertorisation kit lands, its rubrics will come from `Repertorium-Publicum` (Kent-derived, 2008) and its remedy relationships from Boericke 1927, Clarke 1900 and Hering 1879 — all public domain. When that happens this file will record the edition, the source file and the fetch date, and the licence of the data will be checked before it ships.

## Fetch dates

Nothing here was fetched automatically. The edition dates in `docs/STANDARDS.md` were verified against NABH and NCH publications on 29 November 2026.
