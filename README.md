# Abhilekh

Offline, print-ready accreditation documents for Indian hospitals. Runs entirely in the browser — no server, no database, no account. Your data stays on the machine you type it on.

Built for homoeopathic colleges and hospitals first, against the standards in force in November 2026.

## What it does

1. **Master settings** — the hospital's identity, the people who sign, departments, committees and licences. Fill once; every document after that arrives pre-filled.
2. **Library** — templates with their real structure, working table columns and exemplar text marked so it cannot be shipped by accident.
3. **Author, view, edit, finalise** — a block editor with merge fields, a print preview at true A4, and a finalise gate that blocks export until the document is genuinely complete.
4. **Print or save PDF** — A4 with running header, footer, page X of Y, signature and seal block.

## Standards covered

| Programme | Standard in force | From |
|---|---|---|
| NCH MES (this build) | Minimum Essential Standards for Homoeopathic Colleges and Attached Hospitals, Regulations 2024, with the annual relaxation orders | 11 Mar 2024 |
| NABH hospital accreditation | 6th Edition | 1 Jan 2025 |
| NABH SHCO | 3rd Edition | Aug 2022 |
| NABH Entry Level | 2nd Edition | 1 Jan 2026 |
| NABH AYUSH | Accreditation Standards for AYUSH Hospitals, 1st Edition | 1 Aug 2026 |
| NABH AYUSH Entry Level | 1st Edition (2nd Edition in draft) | May 2019 |

The NABH packs are next. Each standard ships as a JSON pack with its effective and supersession dates, so a new edition is a data change, not a code change.

**On the standards text.** Requirement summaries in this repository are written in our own words. NABH publishes its standards free as PDFs and sells the guidebooks; the NCH regulations are in the Gazette. Buy or download the authoritative document — the app links to requirement codes, not to copyrighted prose.

## Run it

Open the GitHub Pages site. To run locally, serve the folder over HTTP (ES modules need it):

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Install it from the browser menu to use it offline.

## How it is built

- Vanilla ES modules, no build step, no dependencies
- IndexedDB for storage, Web Crypto for the audit hash chain
- A hand-written A4 paginator (splits tables by row, repeats headers, avoids orphan headings and stranded section titles)
- Service worker for offline use, GitHub Pages for hosting

```
index.html
css/app.css          screen + print styles
js/store.js          IndexedDB, settings, audit chain, backup
js/tokens.js         merge fields and role resolution
js/doc.js            document build, A4 pagination, print
js/views.js          screens
js/main.js           router
packs/*.json         standard packs
```

## Honest limits

- Role-based access is enforced by the interface, not by the machine. Anyone with the browser profile can read the data.
- The audit log is tamper-evident, not tamper-proof: any edit breaks the hash chain and the app reports it.
- No email, no eSign, no Aadhaar. Signatures are typed and locked, not legally certified.
- Print output is sharp and searchable but not PDF/A.
- One machine is the source of truth. Move data between machines with the backup file.

## Licence

Content and code © the author. Not legal advice; not a substitute for the published standards.
