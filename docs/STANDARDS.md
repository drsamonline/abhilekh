# Standards register

Checked against NABH and NCH in November 2026. Re-check before each build phase; two of these changed inside the last twelve months.

| Programme | Standard in force | Effective | Cycle | Applies to | In this repo |
|---|---|---|---|---|---|
| NCH MES | Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals, Regulations 2024, plus annual relaxation orders | 11 Mar 2024 | annual assessment and rating | homoeopathic colleges and their attached hospitals | **built** |
| NABH hospital accreditation | 6th Edition | 1 Jan 2025 | 4 years, surveillance in year 2 | more than 50 sanctioned beds, allopathic | **built — 50 templates** |
| NABH SHCO | 3rd Edition | Aug 2022 | 4 years | 50 sanctioned beds or fewer | **built — 29 templates** |
| NABH Entry Level | 2nd Edition | 1 Jan 2026 (portal 16 Feb 2026) | 2 years | allopathic, up to 50 beds and above; above 300 beds excluded | **built — 19 templates** |
| NABH AYUSH | Accreditation Standards for AYUSH Hospitals, 1st Edition | 1 Aug 2026 | 4 years | all AYUSH disciplines, homoeopathy included | **built — 41 templates** |
| NABH AYUSH Entry Level | 1st Edition | May 2019 (2nd Edition in draft) | 2 years | AYUSH hospitals, 5 beds or more | **built — 17 templates** |

## What changed, and what it means here

**The NABH 5th Edition is closed.** No fresh or renewal application was accepted after 31 December 2024, and no surveillance assessment after 31 March 2025. Supporting it concurrently, as the original brief asked, would be work nobody can use.

**SHCO is a separate programme, not a level.** Fifty beds or fewer runs on its own book. Most homoeopathy hospitals sit under that threshold, so it is likely the route that matters most.

**AYUSH became one standard.** The system-wise books — Ayurveda 2nd Edition April 2016, Homoeopathy 2nd Edition July 2016, Unani and Siddha 1st Edition 2009, Yoga and Naturopathy 2nd Edition February 2017 — were replaced by a single 1st Edition effective 1 August 2026, uniform across all six disciplines.

**NCH numbers move annually.** The 2024 regulations are the base, but the 2025-26 admission cycle ran on a relaxation order of 16 April 2025: 10% off teaching staff at 100 seats, 15% at 60, 20% off non-teaching, 10% off laboratory equipment, and a phased bed rise from 25 to 50 and 20 to 30 over five years. The pack therefore treats the requirement as a dated layer, and the staff-list template carries a field for the order relied upon.

## Two revisions already in the pipeline

- Draft 2nd Edition of the AYUSH Entry Level standards, out for public consultation 17 July 2026.
- Draft amendment to the NCH MES Regulations 2024, published for comment in mid-2024, not yet notified.

Both are why standards ship as JSON packs with effective and supersession dates rather than as code.

## On the text

NABH publishes its standards free as PDFs and sells the guidebooks; the NCH regulations are in the Gazette of India. Nothing in this repository reproduces that text. Requirement summaries are in our own words, and the app stores element codes and our own evidence checklists. Where an assessor's exact wording matters, paste it into your own copy after purchase — it stays in your local data, never in the shipped pack.
