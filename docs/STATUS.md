# Status — Abhilekh

Version 0.13.1 · 2026-12-03 · repo `drsamonline/abhilekh` · demo `https://drsamonline.github.io/abhilekh/` (pending Pages switch to `/docs`)

Three tables: what is done, what is left, and every enhancement worth doing. Size: **S** under a day, **M** one to two days, **L** more than two. Priority: **P0** an assessor notices its absence, **P1** the work gets harder without it, **P2** polish.

---

## 1. Done

| ID | Area | What exists | Evidence |
|---|---|---|---|
| D01 | Structure | `docs/play/` app, `docs/index.html` landing, house layout | repo tree |
| D02 | Structure | Single classic UMD script, opens from `file://` | `audit/TEST-EVIDENCE.md` |
| D03 | Structure | Vendored `web-kit.js`, `export-kit.js` | `NOTICE` |
| D04 | Structure | `PAGES.json`, `PROGRESS.log`, `CHANGELOG.md`, `NOTICE`, `LICENSE` | repo root |
| D05 | Content | 26 Homoeopathy templates, 251 blocks, NCH MES 2024 | `packs/homoeopathy-nch.pack.js` |
| D06 | Content | Requirement summaries in our own words, no standard text | `data/SOURCE.md` |
| D07 | Master settings | Hospital identity, logo, accreditation logo, bed strength | app |
| D08 | Master settings | People with 10 named roles driving tokens | app |
| D09 | Master settings | Departments, committees, licences with expiry | app |
| D10 | Tokens | 20 merge fields, role resolution, unknown-token reporting | 77 assertions |
| D11 | Documents | Auto document ID `SHORT-CODE-NNN`, issue/review/effective dates | tests |
| D12 | Editor | Block editing, exemplar marking, table row/column controls | browser run |
| D13 | Editor | Merge-field insert menus, autosave, persistence | browser run |
| D14 | Gate | Six finalise checks, export blocked until clean | tests |
| D15 | Render | Hand-written A4 paginator, table splitting, repeated headers | PDF run |
| D16 | Render | Orphan-heading and stranded-heading rules | PDF run |
| D17 | Render | Signature and seal block, never split | PDF run |
| D18 | Print | Running header, footer, `Page X of Y`, true A4 | PDF run |
| D19 | Print | `beforeprint` hook so Ctrl+P works from preview | code |
| D20 | Storage | IndexedDB with memory fallback and visible warning | tests |
| D21 | Storage | Backup export and restore, merge or replace | browser run |
| D22 | Storage | Corrupt records skipped and counted, not imported | tests |
| D23 | Audit | SHA-256 hash chain, verify in UI, tamper-evident labelling | tests |
| D24 | Offline | Service worker, manifest, installable | `sw.js` |
| D25 | Quality | 77 assertions, mutation-tested three ways | `audit/TEST-EVIDENCE.md` |
| D26 | Docs | Architecture, standards register, decisions, roadmap, reuse, guides | `docs/` |
| D27 | Audit | Build log, test evidence, self-audit with 8 findings | `audit/` |
| D28 | Content | NABH SHCO 3rd Edition pack, 29 templates across all ten chapters | pack lint |
| D29 | Content | Multi-pack library with a standard selector | browser run |
| D30 | Automation | Repeaters `{{committee_members}}` and `{{staff_list}}` fill whole tables | 20 assertions |
| D31 | Automation | Committee tokens and a committee members editor | 20 assertions |
| D32 | Quality | Layout tests in a real browser: 55 templates, 64 pages inspected | `tests/layout-tests.js` |
| D33 | Export | Whole-set screen: bulk print in one job, ZIP with `index.csv` | browser run |
| D34 | Quality | CI with two jobs — suite and layout | both green |
| D35 | Content | NABH 6th Edition pack, 50 templates across all ten chapters | pack lint |
| D36 | Content | Element codes and the Core flag on every template | 13 assertions |
| D37 | Content | Core-only filter and Core-first ordering in the library | browser run |
| D38 | Content | 146 templates across four standards | layout suite |
| D39 | Content | NABH AYUSH 1st Edition pack, 41 templates, effective 1 Aug 2026 | pack lint |
| D40 | Content | NABH Entry Level 2nd Edition pack, 19 templates, effective 1 Jan 2026 | pack lint |
| D41 | Content | NABH AYUSH Entry Level 1st Edition pack, 17 templates, eight chapters including CPI | pack lint |
| D42 | Content | all six standards in the register are built | layout suite |
| D43 | Analysis | Coverage screen: elements per chapter against documents written | browser run |
| D44 | Analysis | Per-chapter element and core counts for NABH 6 and AYUSH, with the source discrepancy recorded | 7 assertions |
| D45 | Content | Homoeopathy depth: 12 more templates, 38 total | pack lint |
| D46 | Content | 194 templates, 205 A4 pages | layout suite |
| D47 | Workflow | Six states with legal transitions and an audit entry per move | 22 assertions |
| D48 | Workflow | Publishing supersedes the previous published version automatically | browser run |
| D49 | Workflow | Export blocked for superseded and obsolete documents | browser run |
| D50 | Workflow | Locked editing once approved, so approval cannot be edited away | 22 assertions |
| D51 | Reminders | `.ics` calendar with review dates and licence expiries, 30 and 90 day alarms | 7 assertions |
| D52 | Export | `print-all.html` in the archive: every document, paginated, in one print job | browser run + PDF |
| D53 | Export | Stylesheet shipped as text, with a drift test, because `file://` blocks `cssRules` | drift assertion |
| D54 | Access | Approver gate: publishing needs a named Superintendent or Principal | 6 assertions + browser run |
| D55 | Access | Audit actor recorded from "acting as" | code |
| D56 | Workflow | Compare screen: block-level diff against any earlier version | browser run |
| D57 | Storage | Backup reminder on the home screen after seven days, or never | 6 assertions |
| D58 | Quality | Build stamp guarded against drift by a test | 4 assertions |
| D59 | Print | Print-on-letterhead offset, logo and name dropped, body pushed down | browser run |
| D60 | Print | Controlled-copy watermark, automatic until the document is published | browser run |
| D61 | Storage | Document-number clash detection on import, with renumbering | 10 assertions |
| D62 | Content | 10 more Homoeopathy templates, 48 total | pack lint |
| D63 | Security | Optional passphrase: AES-256-GCM at rest, PBKDF2 200k, key never leaves the browser | 9 assertions |
| D64 | Security | Lock screen on start, clear refusal on a wrong passphrase | browser run |
| D65 | Security | Encrypted records keep their key path outside the envelope | browser run |
| D66 | Language | Noto Sans Devanagari bundled as woff2, 141 KB, no CDN | browser run |
| D67 | Language | Bilingual output: English primary, Hindi beneath, per block | 10 assertions + PDF |
| D68 | Language | Export gate lists blocks that have no Hindi yet | 10 assertions |
| D69 | Language | Hindi content for the patient rights charter | PDF render |
| D70 | Language | Hindi for the consent form and the LAMA record | 3 assertions |
| D71 | Language | Screen-language switch for nav and document states | browser run |
| D72 | Workflow | New version: duplicates a document into a draft with the version bumped and `supersedes` set | browser run |
| D73 | Workflow | 30-day grace: a superseded document still prints until the window closes | 7 assertions |
| D74 | Content | 8 more Homoeopathy templates, 56 total | pack lint |
| D75 | Search | Full-text search across titles, people, paragraphs and table cells, on the home screen | 12 assertions + browser run |
| D76 | Automation | Compile a register from the filled rows of one document type | 8 assertions + browser run |
| D77 | Automation | Compile an action-taken report from the action tables in committee minutes | 11 assertions + browser run |
| D78 | Content | 10 more Homoeopathy templates, 66 total | pack lint |
| D79 | Admin | Template editor: edit, add, reorder and duplicate document types without touching code | 8 assertions + browser run |
| D80 | Admin | Overrides stored locally, applied over the shipped pack, resettable | browser run |
| D81 | Content | 24 more Homoeopathy templates — the pack reaches its 90-template target | pack lint |
| D82 | Clinical | Repertorisation engine: paste rubrics, grade 1–3, grade-weighted ranking with breadth | 14 assertions + browser run |
| D83 | Clinical | Panel in the case record that writes the top three into the repertorisation table | browser run |
| D84 | Clinical | Boericke 1927 bundled: 5,415 rubrics, 1,461 remedies, loaded on demand | 12 assertions + browser run |
| D85 | Clinical | Repertory search by word and chapter, add with a grade, ranking updates live | browser run |
| D86 | Language | Marathi as a document language, five modes: English, Hindi, Marathi, and two bilingual | 9 assertions + PDF |
| D87 | Language | Patient leaflet and discharge instructions translated into Hindi and Marathi | PDF render |
| D88 | Analysis | Translation coverage counted per pack, so the remaining work is a number | 10 assertions + browser run |
| D89 | Clinical | Scoring delegates to `repertory-kit.js`, the estate's own engine, vendored | 348 assertions |
| D90 | Tooling | `tools/import-repertory.py` converts any CC0 book from the JSON library into a pack | runs on Hering, Kent |
| D91 | Analysis | Audited `homoeopathic-materia-medica-repertory-json`: CC0, 13 books, **no grades**, noisy OCR | `data/SOURCE.md` |
| D92 | Desktop | Electron shell with a native menu, print path and a data-location dialog | `desktop/` |
| D93 | Desktop | Windows x64 binary built (`PE32+`) and Linux x64 binary built (`ELF 64-bit`) | `file` output |
| D94 | Release | `desktop.yml` workflow builds both on a tag and attaches them to the release | run on tag v0.9.0 |
| D95 | Release | Demo live at drsamonline.github.io/abhilekh (Pages: main, /docs) | Pages API: built |
| D96 | Release | Release v0.9.0 carries both binaries as assets | 106 MB Linux, 115 MB Windows |
| D97 | Offline | Service worker split: network-first for the shell, cache-first for fonts | browser run |
| D98 | Access | Four roles — Admin, Quality Manager, Department Head, Viewer — with a local gate | 11 assertions + browser run |
| D99 | Access | Users with optional PIN, sign-in screen, signed-in name in the header | browser run |
| D100 | Access | Department-scoped editing for Department Heads, with a reason shown | 6 assertions + browser run |
| D101 | Quality | Every template driven to print-ready: **246 of 246 pass** | `tests/templates.test.js` in CI |
| D102 | Content | 3 templates used tokens that did not exist; fixed, and the tokens added | E2E suite |
| D103 | Language | NABH 6th Edition charter, consent and grievance translated into Hindi and Marathi | PDF render |
| D104 | Language | AYUSH 1st Edition charter, consent (incl. therapy consent) and grievance translated | PDF render |
| D105 | Language | Both Entry Level packs translated — **every pack now has a bilingual patient set** | coverage screen |
| D106 | Print | The header names the document's own standard, not the hospital profile | PDF render |
| D107 | Workflow | Create the whole set for a pack in one action, Core-only or all, idempotent | 8 assertions + browser run |
| D108 | Onboarding | Three-step first run: the hospital, who signs, the standard | 8 assertions + browser run |
| D109 | Onboarding | Home shows where setup stopped and offers to continue | browser run |
| D110 | Release | Binaries rebuilt at 0.9.5 — PE32+ and ELF, version confirmed inside both | `file`, package.json |
| D111 | Release | Tag `v0.9.5` built in CI and attached to the release | 101 MB Linux, 110 MB Windows |
| D112 | Language | Gujarati: Noto Sans Gujarati bundled (118 KB woff2), two new modes, 65 blocks translated | 9 assertions + PDF |
| D113 | Release | Tag `v0.9.6` built in CI and attached — Windows 110 MB, Linux 102 MB | release assets |
| D114 | Demo | Hosted copy limited to one document per category; the rest locked with a reason | 12 assertions + browser run |
| D115 | Licence | Signed offline licence (ECDSA P-256), Settings → Licence, `tools/make-licence.mjs` | 10 assertions + browser run |
| D116 | Licence | A valid licence opens everything; `REQUIRE_LICENCE` switches the desktop to demo-by-default | code |
| D117 | Release | Tag `v0.9.8` built in CI and attached — Windows 110 MB, Linux 102 MB, public key inside, no private key | release assets |
| D118 | Legal | PRIVACY, SECURITY, TERMS, DISCLAIMER, COMMERCIAL, LEGAL-INDEX — written from the code | audit scanner, 6 files detected |
| D119 | Release | Tag `v0.9.9` built in CI and attached — Windows 110 MB, Linux 102 MB | release assets |
| D120 | Language | Translation workbench: export a pack's blocks as a sheet, load it back, overrides win | 9 assertions + browser run |
| D121 | Audit | Full audit with fixes: duplicate functions, 5 unlabelled controls, missing provenance, stale README numbers | `audit/AUDIT-2026-12-03.md` |
| D122 | Release | Tag `v0.10.1` built in CI and attached — Windows 110 MB, Linux 102 MB | release assets |
| D123 | Demo | Sample hospital: five people, five departments, three committees, two licences, eight documents in mixed states | 11 assertions + browser run |
| D124 | Release | Tag `v0.10.2` built in CI and attached — Windows 110 MB, Linux 102 MB | release assets |
| D125 | Licence | Optional machine binding, with the machine's code shown in Settings → Licence | 7 assertions |
| D126 | Selling | `docs/SELLING.md` — pre-sale checklist, price shape, issue command, call order, failure answers | document |
| D127 | Licence | `REQUIRE_LICENCE = true` — a copy without a licence is the demo on every machine | code |
| D128 | Selling | Perpetual licence model in `COMMERCIAL.md` and `SELLING.md` | documents |
| D129 | Language | Homoeopathy pack fully translated into Hindi: **436 of 436 blocks** | PDF render, 3 pages, 0 overflow |
| D130 | Language | Homoeopathy pack in Marathi: 183 of 436 blocks (two batches) | coverage counter |
| D131 | Language | Homoeopathy pack **complete in Hindi and Marathi**: 436/436 each | PDF render, 3 pages, 0 overflow |
| D132 | Language | Homoeopathy pack **complete in all three languages**: 436/436 Hindi, Marathi, Gujarati | PDF render, 3 pages, 0 overflow |
| D133 | Language | NABH 6th Edition complete in Hindi: **223/223 blocks** (202 strings, 3 batches) | PDF render, 1 page, 0 overflow |
| D134 | Language | NABH 6th Edition complete in Marathi: **223/223 blocks** (202 strings, 3 batches) | PDF render, 1 page, 0 overflow |
| D135 | Language | NABH 6th Edition complete in Gujarati: **223/223** — pack now trilingual | PDF render, 1 page, 0 overflow |
| D136 | Language | NABH AYUSH 1st Edition complete in Hindi: **179/179** (160 strings, 2 batches) | PDF render, 1 page, 0 overflow |
| D137 | Language | NABH AYUSH 1st Edition complete in Marathi: **179/179** | coverage counter |
| D138 | Language | NABH AYUSH 1st Edition complete in Gujarati: **179/179** — pack now trilingual | PDF render, 1 page, 0 overflow |
| D139 | Language | NABH SHCO 3rd Edition complete in Hindi: **143/143** (134 strings, 2 batches) | PDF render, 2 pages, 0 overflow |
| D140 | Language | NABH SHCO 3rd Edition complete in Marathi: **143/143** | PDF render, 2 pages, 0 overflow |
| D141 | Language | NABH SHCO 3rd Edition complete in Gujarati: **143/143** — pack now trilingual | PDF render, 2 pages, 0 overflow |
| D142 | Language | **All six packs complete in Hindi, Marathi and Gujarati — 1,101 of 1,101 blocks each** | six PDF renders, 0 overflow |
| D143 | Release | Tag `v0.13.0` built in CI — translations verified inside the binary, `REQUIRE_LICENCE` on | release assets |
| D144 | Licence | `backup` command writes the key pair with instructions; `init` refuses to overwrite without `--force` | tested all three paths |
| D145 | Release | Tag `v0.13.1` built in CI — translations verified inside the Windows binary, 1,101 blocks per language | release assets |

---

## 2. Left

| ID | What | Why it is not done | Size | Blocks |
|---|---|---|---|---|
| L07 | Hindi for the remaining 201 templates | mechanism, font, charter, consent and LAMA done; the rest is not | L | — |
| L08 | Marathi for the remaining templates | the mode and three patient-facing documents are done | M | — |
| L13 | Register automation (incident → CAPA, training → effectiveness) | templates exist, wiring does not | M | — |
| L15 | Version diff view | not started | M | — |
| L19 | PDF/A and tagged PDF | browser limitation, needs a server or a WASM engine | L | — |
| L24 | CI running the suite | no workflow file | S | — |
| L25 | Release artifacts (EXE, APK) | house `app-builder` not run | M | — |
| L26 | Pages enabled | blocked: token lacks Pages permission | — | demo |

---

## 3. Enhancements

### 3.1 Content packs

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E01 | Pack schema v2: element codes **done**; the four-way category (Core/Commitment/Achievement/Excellence) still to add | gap analysis needs the categories | S | P0 |
| ~~E02~~ | ~~Core-first ordering~~ — **done in 0.4.0**, with a Core-only filter | — | — | — |
| E03 | Cross-standard mapping table (one document satisfies NABH HRM.4 and NCH Schedule III) | avoids writing the same SOP twice | L | P1 |
| E04 | Pack version and supersession dates surfaced in the UI | standards change under the user | S | P0 |
| E05 | "Standard retired" warning when authoring against a superseded pack | the 5th Edition closed in 2025 | S | P1 |
| E06 | Import a pack from a file | lets the owner add a standard without a code change | M | P1 |
| E07 | Pack linting in CI (`validatePack` on every pack) | a malformed pack currently fails at runtime | S | P0 |
| E08 | Department audit checklists for all 18 departments | only 2 exist | M | P1 |
| E09 | Blood bank, CSSD and medical gas documentation sets | standard requirements, none exist | M | P2 |
| E10 | Teaching-hospital set (faculty, postings, students, statistics) | only the staff list exists | L | P1 |

### 3.2 Clinical content

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E11~~ | ~~Repertorisation engine with grade weighting~~ — **done in 0.9.0m**; data must be pasted | — | — | — |
| ~~E12~~ | ~~A bundled public-domain repertory~~ — **done in 0.9.0n**: Boericke 1927, attributed; a source switch for a second repertory is still open | — | — | — |
| E13 | Remedy relationship graph beside the prescription | Boericke/Clarke/Hering already in the estate | M | P2 |
| E14 | Acute vs chronic case record variants | the acute record is shorter and currently shares one template | S | P1 |
| E15 | Follow-up that computes direction of cure from the previous entry | reduces a judgement to a prompt | M | P2 |
| E16 | Paediatric and geriatric consent variants with guardian fields | legal requirement in practice | S | P1 |
| ~~E17~~ | ~~MLC register and certificate~~ — **done in 0.7.0** | — | — | — |
| E18 | Birth and death registers (RBD Act) | statutory | M | P1 |
| E19 | Death summary and mortuary record | statutory | S | P1 |
| E20 | Prescription audit format with sampling rules | NABH MOM expects it | M | P2 |
| E21 | Homoeopathic formulary template | referenced by the pharmacy set, missing | M | P2 |

### 3.3 Document engine

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E22 | Nested lists and numbered clause auto-numbering | SOPs are written in clauses | M | P1 |
| E23 | Images inside the body with caption and max width | equipment photos, charts | M | P1 |
| E24 | Annexure blocks with A1, A2 labels and a cross-reference index | the brief's policy outline expects annexures | M | P1 |
| E25 | Auto table of contents with page numbers | documents over six pages need it | L | P2 |
| E26 | Widow/orphan control inside long paragraphs | print quality | S | P2 |
| E27 | Landscape page support for wide registers | registers exceed portrait width | M | P2 |
| ~~E28~~ | ~~Letterhead offset mode~~ — **done in 0.9.0b** | — | — | — |
| ~~E29~~ | ~~Controlled-copy watermark~~ — **done in 0.9.0b**, automatic until published | — | — | — |
| E30 | Page numbering styles per document type (`i, ii` for front matter) | minor conformance | S | P2 |
| ~~E31~~ | ~~Deterministic layout tests~~ — **done in 0.3.0** (`tests/layout-tests.js`, 55 templates) | — | — | — |
| E32 | Print stylesheet test at 100 % scale across browsers | fidelity differs | M | P2 |

### 3.4 Merge fields and automation

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E33~~ | ~~Repeater fields~~ — **done in 0.3.0** | — | — | — |
| ~~E34~~ | ~~Committee tokens~~ — **done in 0.3.0** | — | — | — |
| E35 | Computed fields (`{review_date}` = issue + 12 months when blank) | one less field to get wrong | S | P1 |
| E36 | Conditional blocks (show the paediatric section only for paediatric cases) | keeps records short | M | P2 |
| E37 | CSV import of the staff list into master settings | typing 60 people is the reason settings stay empty | M | P1 |
| E38 | Signature image per person, inserted into the block | typed names only today | M | P1 |
| E39 | Token browser with live values and a "missing" filter | discovery | S | P2 |

### 3.5 Records automation

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E40~~ | ~~Minutes → action-taken report roll-up~~ — **done in 0.9.0i** | — | — | — |
| E41 | Attendance sheet generated from committee membership | removes a manual list | S | P1 |
| E42 | Training attendance → effectiveness evaluation linkage | NABH HRM asks for the link | M | P2 |
| E43 | Incident register that opens a CAPA in one click | closes the loop the audit looks for | M | P1 |
| E44 | Licence register with `.ics` export — **done**; the on-screen countdown is not | email is impossible offline | S | P1 |
| E45 | Register totals (how many incidents this quarter) | registers are read for counts | M | P2 |
| ~~E46~~ | ~~Duplicate a document with a new serial~~ — **done in 0.9.0g** as New version | — | — | — |

### 3.6 Workflow

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E47~~ | ~~Full state machine~~ — **done in 0.8.0** | — | — | — |
| ~~E48~~ | ~~Role-gated transitions~~ — **done in 0.9.0** for publishing; other transitions are open to any local user | — | — | — |
| ~~E49~~ | ~~Version diff before approval, block by block~~ — **done in 0.9.0** | — | — | — |
| ~~E50~~ | ~~Supersession on publish and the 30-day grace~~ — **done in 0.9.0g** | — | — | — |
| E51 | Unlock request that writes an audit entry | documents will need edits | S | P2 |
| E52 | Bulk state change for a set | annual review of 90 documents | S | P2 |

### 3.7 Gap analysis and reporting

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E53 | Coverage per chapter: generated vs required | the core ask of a quality manager | M | P0 |
| E54 | Weighting by element category, Core first | matches how scoring works | S | P1 |
| E55 | Export the gap report as a PDF | it goes into the assessment file | M | P1 |
| E56 | Department-level gap view | heads own their sections | M | P2 |
| E57 | "Documents expiring in 90 days" board | review dates are the quiet failure | S | P1 |

### 3.8 Export and interchange

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E58 | Bulk ZIP with `index.csv` — **done for JSON; PDFs inside the archive still open** | a browser cannot write PDFs without the print dialog | S | P1 |
| E59 | Index sheet inside the ZIP listing every document and its status | an assessor needs a contents page | S | P2 |
| E60 | Export registers as CSV for analysis | people will want the data | S | P2 |
| ~~E61~~ | ~~Print a whole set in one job~~ — **done in 0.3.0** | — | — | — |
| E62 | Import a document from another hospital's backup as a template | reuse between units | M | P2 |

### 3.9 Language

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E63~~ | ~~Bundle Noto Sans Devanagari~~ — **done in 0.9.0e**, 141 KB woff2 | — | — | — |
| ~~E64~~ | ~~Hindi UI strings~~ — **done in 0.9.0f** for navigation and states; the rest of the chrome is English | — | — | — |
| ~~E65~~ | ~~Bilingual document layout~~ — **done in 0.9.0e** | — | — | — |
| E66 | Clinical glossary so terms are translated consistently | machine translation drifts; the charter was translated by hand-check | M | P1 |
| E67 | Marathi — **done in 0.9.0o** for three patient-facing documents; Gujarati not started | regional reality | M | P2 |

### 3.10 Storage, data and backup

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E68~~ | ~~Passphrase encryption at rest~~ — **done in 0.9.0d** | — | — | — |
| ~~E69~~ | ~~Auto-backup reminder~~ — **done in 0.9.0**, seven days or never | — | — | — |
| E70 | Quota detection with a clear message before a save fails | silent loss | S | P1 |
| ~~E71~~ | ~~Full-text search across documents~~ — **done in 0.9.0h**, no index needed at this size | — | — | — |
| E72 | Attachment store (scanned licences, certificates) | the licence register points at paper | M | P2 |
| E73 | Cross-device move — clash detection **done**; a signed bundle is not | two PCs will drift | S | P2 |
| E74 | Storage health panel (size used, last backup, record counts) | makes the risk visible | S | P2 |

### 3.11 Access and audit

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E75 | Per-user PIN with a lock screen | shared ward PCs are the norm | M | P1 |
| E76 | Role permissions per screen and per transition | roles exist in name only | M | P1 |
| E77 | Audit log export (CSV and PDF) | evidence for the assessor | S | P1 |
| E78 | Audit view filtered by document | "what happened to this SOP" | S | P2 |
| E79 | DPDP erasure workflow with a certificate of deletion | the brief asks for export and deletion on request | M | P2 |
| E80 | Explicit statement that audit and access control are tamper-evident, on screen | already in docs, not in the UI | S | P0 |

### 3.12 Interface and accessibility

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| E81 | Mobile-first editor (the current editor is desktop-shaped) | heads will edit on a phone | L | P1 |
| E82 | Undo/redo in the editor | contenteditable has none by default | M | P1 |
| E83 | Keyboard-only operation audit against WCAG 2.1 AA | the brief asks for AA | M | P1 |
| E84 | Screen-reader labels on table cells and controls | tables are the main content | M | P2 |
| E85 | Focus-visible styling and a skip link | keyboard users | S | P2 |
| E86 | Autosave indicator ("saved 3 s ago") | trust in the editor | S | P1 |
| E87 | Empty states with the next action on every screen | onboarding | S | P2 |
| E88 | Dark mode for night shift | real for ward staff | S | P2 |
| E89 | Onboarding wizard on first run | settings is a wall of fields | M | P1 |
| E90 | Recent and favourites on the home screen | speed | S | P2 |

### 3.13 Admin

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E91~~ | ~~No-code template editor with block insertion~~ — **done in 0.9.0k** | — | — | — |
| E92 | Token registry editor | adding a field needs a code change today | M | P1 |
| E93 | Brand kit: letterhead, fonts, colours per hospital | multi-site use | M | P2 |
| E94 | Template versioning and rollback — **reset to shipped exists**, a history does not | templates change too | S | P2 |
| E95 | Import/export a template set between installs | share with a peer institution | S | P2 |

### 3.14 Engineering and release

| ID | Enhancement | Why | Size | Pri |
|---|---|---|---|---|
| ~~E96~~ | ~~GitHub Actions~~ — **done in 0.3.0**, two jobs | — | — | — |
| E97 | Mutation testing automated in CI | proves the suite can fail | S | P1 |
| E98 | Performance test with 300 documents | unmeasured | M | P1 |
| E99 | Error boundary that logs to the audit chain instead of a console | failures are invisible to the user | S | P1 |
| E100 | SPDX header on every source file | house rule, partially done | S | P1 |
| E101 | Release artifacts (EXE, APK) via the house builder | distribution | M | P2 |
| E102 | Custom domain | branding | S | P2 |
| E103 | `AGENTS.md` so a future agent can act without re-reading everything | this repo is already large | S | P1 |

---

## 4. Counts

| Bucket | Items |
|---|---|
| Done | 145 |
| Left | 7 |
| Enhancements | 103 — 35 shipped, 5 partial, 63 open |
| Enhancements at P0 | 10 — 3 shipped |
| Enhancements at P1 | 46 — 2 shipped |
| Enhancements at P2 | 47 — 1 shipped |

Counts are machine-checked by `tools/state.py`, which writes `STATE.json` from the packs and this file.

## 5. The next five, in order

| Order | Item | Why first |
|---|---|---|
| 1 | L09 PDFs inside the ZIP | the archive carries JSON, not PDFs |
| 2 | L06 the remaining Homoeopathy templates | 38 of ~90 built |
| 3 | E48 role gate on transitions | the state machine exists, the approver does not |
| 4 | E11 repertorisation engine | the case record has the table and no engine |
| 5 | E47 full workflow states | draft and final are not the six states the brief asks for |
