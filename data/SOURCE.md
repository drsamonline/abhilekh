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

## Repertory data — deliberately not bundled

The repertorisation engine ships with no rubrics. The candidate sources in this estate are:

| Source | Licence | Usable here |
|---|---|---|
| `Repertorium-Publicum` (Kent-derived, 2008) | GPL-3.0 | **no** — GPL is incompatible with this repository's PolyForm licence |
| `boericke-repertory` (Boericke 1927) | free to use with attribution | possible, with an attribution block |
| `remedy-relationship-explorer` | PolyForm Noncommercial | possible, same licence as this repo |

The underlying texts are public domain; the compilations are not. Until a dataset with a compatible licence is chosen, the engine takes rubrics pasted by the doctor from a repertory they hold.

## Queued data

If the repertorisation kit lands, its rubrics will come from `Repertorium-Publicum` (Kent-derived, 2008) and its remedy relationships from Boericke 1927, Clarke 1900 and Hering 1879 — all public domain. When that happens this file will record the edition, the source file and the fetch date, and the licence of the data will be checked before it ships.

## Fetch dates

Nothing here was fetched automatically. The edition dates in `docs/STANDARDS.md` were verified against NABH and NCH publications on 29 November 2026.
