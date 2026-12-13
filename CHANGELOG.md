# Changelog

## Unreleased — 2026-12-13

**A PDF without a browser, and the reason it is not a replacement for print.**

print-kit (`drsamonline/Print-kit`) takes markdown and lays it out with typst; the plan
said each consumer needs `Print.render(markdown, opts)` "in place of its own HTML-print
path, and nothing else". **That is not what abhilekh needs.** Two facts, both checked
before writing any code:

| The claim | What the code says |
|---|---|
| "in place of its own HTML-print path" | The print path is the product: `buildDocNodes` stacks English over Hindi, the `.page` CSS carries the letterhead, the controlled-copy watermark and the seal block, and `print-css.js` exists so `print-all.html` keeps its styles on `file://`. A markdown dialect cannot carry any of that |
| "nothing else" | The kit takes **markdown**; abhilekh holds blocks. Nothing in the repo is markdown, so a serialiser is the work |

So the adoption is the second output, not a swap:

- `tools/blocks-to-markdown.mjs` — all five block types (`h2`, `p`, `list`, `table`, `evidence`), tables padded and pipes escaped, evidence as a blockquote, `{{token}}` resolution injected rather than baked in, `lang=hi` falling back to English instead of printing a gap. **An unknown block type throws** rather than being dropped.
- `tools/print-pdf.mjs` — one document or `--all`, `--typ` for the intermediate, `--check` for the binary, and a sentence instead of a stack trace when print-kit or typst is missing.
- `tests/print-kit.test.mjs` — 23 assertions. All 246 templates across 6 packs serialise with **0 blocks lost**; the PDF cases render a real A4 through typst, twice, byte-identical, and skip with a reason when the binary is absent.

Measured: pack `nabh-6`, `--all` → 50 PDFs, 1 page each, 22–29 KB, `%PDF-1.7`.

## 0.13.1 — 2026-12-03

**The signing key can now be backed up, and cannot be replaced by accident.**

- `make-licence.mjs backup --out <dir>` writes `private.pem`, `public.jwk.json` and a README explaining what the key is for.
- `init` refuses to overwrite an existing key unless you pass `--force`, because replacing it would invalidate every licence already issued.

This closes the one gap left in the selling path: until now the key existed only inside the build sandbox.

## 0.13.0 — 2026-12-03

**All six packs are now complete in Hindi, Marathi and Gujarati. Every block, no gaps.**

| Pack | Blocks | Hindi | Marathi | Gujarati |
|---|---|---|---|---|
| Homoeopathy — NCH MES | 436 | 436 | 436 | 436 |
| NABH 6th Edition | 223 | 223 | 223 | 223 |
| NABH AYUSH 1st Edition | 179 | 179 | 179 | 179 |
| NABH SHCO 3rd Edition | 143 | 143 | 143 | 143 |
| NABH Entry Level 2nd Edition | 70 | 70 | 70 | 70 |
| AYUSH Entry Level 1st Edition | 50 | 50 | 50 | 50 |
| **Total** | **1,101** | **1,101** | **1,101** | **1,101** |

That is 3,303 translated blocks. The export gate's untranslated-block warning now has nothing to report in any pack.

Every pack was rendered and checked in a second language: one document from each, no overflow, correct script.

**How it was done:** every batch carried numbered markers, and each reply was matched back by number and verified sequential before a single line was written into a pack. 36 batches across six packs and three languages, with no alignment errors.

## 0.12.2 — 2026-12-03

**NABH SHCO 3rd Edition is complete in all three languages — 143 of 143 blocks in Hindi, Marathi and Gujarati.**

134 source strings in two marker-verified batches. Rendered and checked: the admission document holds two A4 pages in Gujarati with no overflow.

**Four of the six packs are now fully trilingual:** Homoeopathy (436 each), NABH 6th Edition (223 each), NABH AYUSH (179 each) and SHCO (143 each). That is 2,931 translated blocks.

## 0.12.1 — 2026-12-03

**NABH SHCO 3rd Edition is complete in Hindi and Marathi — 143 of 143 blocks in each.** Gujarati remains at 6.

134 source strings in two marker-verified batches. Rendered and checked: the admission document holds two A4 pages with Marathi under each English heading and no overflow.

## 0.12.0 — 2026-12-03

**NABH SHCO 3rd Edition is complete in Hindi — 143 of 143 blocks**, up from 6.

134 source strings in two marker-verified batches. SHCO is the standard for hospitals up to fifty sanctioned beds, which is most of small-town and rural India.

Rendered and checked: the admission document holds two A4 pages with Hindi under each English heading and no overflow.

A test that relied on the SHCO charter having untranslated blocks was rewritten against a fixture, because the gap it was testing no longer exists.

## 0.11.9 — 2026-12-03

**NABH AYUSH 1st Edition is complete in all three languages — 179 of 179 blocks in Hindi, Marathi and Gujarati.**

| Language | Blocks | of 179 |
|---|---|---|
| Hindi | 179 | 100% |
| Marathi | 179 | 100% |
| Gujarati | 179 | 100% |

160 source strings in two marker-verified batches. Rendered and checked: the scope document holds one A4 page in Gujarati with no overflow.

**Three of the six packs are now fully trilingual:** Homoeopathy (436 each), NABH 6th Edition (223 each) and NABH AYUSH (179 each). That is 2,514 translated blocks across three languages.

## 0.11.8 — 2026-12-03

**NABH AYUSH 1st Edition is now complete in Hindi and Marathi — 179 of 179 blocks in each.** Gujarati remains at 14.

160 source strings in two marker-verified batches, all accounted for before applying.

## 0.11.7 — 2026-12-03

**NABH AYUSH 1st Edition is complete in Hindi — 179 of 179 blocks**, up from 14.

160 source strings in two marker-verified batches. The AYUSH hospital pack now prints bilingually end to end: disciplines practised, admission, AYUSH assessment, referral, discharge, therapy protocols, therapy consent, contraindications, code blue, session safety, course plans, patient education, pharmacy, batch records and recall, ADR, infection control, cleaning, BMW, CSSD, quality manual, CAPA, audit, indicators, committees, fire, utilities, credentialing, therapist competency and supervision, training, appraisal, medical records and record audit.

Rendered and checked: the scope document holds one A4 page with Hindi under each English heading and no overflow.

Marathi and Gujarati for this pack follow.

## 0.11.6 — 2026-12-03

**NABH 6th Edition is complete in all three languages — 223 of 223 blocks in Hindi, Marathi and Gujarati.**

| Language | Blocks | of 223 |
|---|---|---|
| Hindi | 223 | 100% |
| Marathi | 223 | 100% |
| Gujarati | 223 | 100% |

202 source strings in three marker-verified batches. Rendered and checked: the scope document holds one A4 page in Gujarati with no overflow.

**Two of the six packs are now fully trilingual:** Homoeopathy (436 blocks each) and NABH 6th Edition (223 each). That is 1,977 translated blocks across three languages.

## 0.11.5 — 2026-12-03

**NABH 6th Edition is now complete in Hindi and Marathi — 223 of 223 blocks in each.** Gujarati remains at 12.

202 source strings in three marker-verified batches. Rendered and checked: the scope document holds one A4 page with Marathi under each English heading and no overflow.

## 0.11.4 — 2026-12-03

**NABH 6th Edition is complete in Hindi — 223 of 223 blocks**, up from 12.

202 source strings in three marker-verified batches. The pack that most allopathic hospitals are actually assessed against now prints bilingually end to end: scope of services, admission and assessment, referral, discharge, care protocols, code blue, blood transfusion, end-of-life care, pharmacy, high-risk medication, medication errors, patient rights, grievance, patient education, infection control, hand hygiene, CSSD, antibiotic stewardship, the quality manual, CAPA, RCA, clinical audit, indicators, sentinel events, committees, licences, fire and safety, utilities, security, medical staff files, HR files, staff health, rostering, medical records, record access and the monthly record audit.

Rendered and checked: the scope document holds one A4 page with Hindi under each English heading and no overflow.

Marathi and Gujarati for this pack follow.

## 0.11.3 — 2026-12-03

**The Homoeopathy pack is complete in all three languages.** 436 of 436 blocks in Hindi, Marathi and Gujarati.

| Language | Blocks | of 436 |
|---|---|---|
| Hindi | 436 | 100% |
| Marathi | 436 | 100% |
| Gujarati | 436 | 100% |

Gujarati was 372 source strings in five marker-verified batches, every string accounted for before anything was written into the pack.

Rendered and checked: the quality manual holds three A4 pages in Gujarati with no overflow, "1. હેતુ" under "1. Purpose", and the Gujarati font is bundled so it prints on a machine with no network.

## 0.11.2 — 2026-12-03

**The Homoeopathy pack is now complete in two languages.** 436 of 436 blocks in Hindi and 436 of 436 in Marathi, up from 17.

Five batches of about seventy-five strings each, every one carrying `[[n]]` markers so the reply could be matched back by number. All 374 source strings were accounted for before a single one was written into the pack.

Rendered and checked: the quality manual holds three A4 pages in Marathi with no overflow, and the Hindi text sits under its English heading exactly as intended.

Gujarati for this pack is next — 19 of 436 — then the other five packs.

## 0.11.1 — 2026-12-03

Marathi for the Homoeopathy pack, first two batches in.

- **183 of 436 blocks now carry Marathi**, up from 17. The quality manual, policy, document control, incident, CAPA, audit, case record, discharge, LAMA, referral, ADR, pharmacy and nursing records are done.
- The remaining 253 blocks — the college and statutory-licence half of the pack — are the next two batches.

Hindi remains complete at 436 of 436. Gujarati sits at 19 and follows Marathi.

## 0.11.0 — 2026-12-03

Decisions taken, and the first translation batch.

- **A licence is now required everywhere.** `REQUIRE_LICENCE` is `true`: a copy without a licence behaves as the demo — one document per category — on every machine, desktop included. Paste a licence into Settings → Licence and everything opens.
- **Perpetual licences.** `COMMERCIAL.md` and `docs/SELLING.md` now describe a one-time licence with no expiry, and optional annual support sold separately. A lapsed support contract means no new versions, not a locked application.
- **The Homoeopathy pack is now fully bilingual in Hindi — 436 of 436 blocks**, up from 19. Every policy, SOP, format, register, checklist and committee file in the NCH MES pack prints English with Hindi beneath, and the rendered quality manual holds three A4 pages with no overflow.

The translation was done in six batches of about sixty strings, each carrying numbered markers so the returned text could be matched back to its source by number rather than by position — the alignment bug that bit the Gujarati batch earlier cannot happen here.

Remaining: Marathi and Gujarati for this pack, and Hindi for the other five.

## 0.10.3 — 2026-12-03

Machine binding for licences, and a runbook for selling.

- **A licence can be tied to one computer.** Settings → Licence shows this machine's code; give it to the issuer and the licence only opens on that machine. Leave the field empty and the licence works anywhere, which is the better default — a hardware change then costs a support call rather than a sale.
- **`docs/SELLING.md`** — the day-of runbook: what to settle before the first invoice, a price shape, the exact command to issue a licence, what to say and what not to say on a call, and the four things most likely to go wrong with the answer to each.

The machine code is a fingerprint of user agent, platform, cores, memory, screen and timezone — not a hardware serial, which browsers do not expose. It survives a reboot and changes when the machine does.

## 0.10.2 — 2026-12-03

An empty app is hard to judge, so there is now sample data.

- **Settings → Data → Load sample data** fills a plausible hospital — name, five people, five departments, three committees with members, two licences — and writes eight documents, two of them already through review, so the screens show a real mix of states.
- **Remove sample documents** takes all eight away and leaves your own work alone. Everything the sample creates is flagged, so nothing is guessed at.
- A visitor to the hosted demo can see the app populated in one click.

Released: tag `v0.10.2` carries both desktop builds — Windows 110 MB, Linux 102 MB, both reading 0.10.2.

Two things fixed on the way: the Data tab now shows the sample block above the existing backup and passphrase panels rather than replacing them, and `saveSettings` in a test run no longer throws when there is no IndexedDB — `useMemoryStorage()` switches the same code path deliberately instead.

## 0.10.1 — 2026-12-03

An audit pass over the whole application, with the fixes. The report is in [`audit/AUDIT-2026-12-03.md`](audit/AUDIT-2026-12-03.md).

- **Two functions were declared twice** — `fmtDate` and `csvCell`, in the same scope, the later silently winning. Removed.
- **Five form controls had no accessible name** — the pack and category selects in the library, the standard select in coverage, and the two logo file inputs. Every one of the 40 controls on the main screens now has a name.
- **Packs carried no provenance** — a hospital could not tell from the app which edition it was writing against. `publisher`, `document` and `checked` are now on all six packs and shown above the library, with the line that nothing here reproduces their text.
- **README numbers were stale** — 387 assertions and 257 pages claimed; 420 and 260 actual.

Released: tag `v0.10.1` carries both desktop builds — Windows 110 MB, Linux 102 MB, both reading 0.10.1 with the licence key inside and no key material.

Checked and found sound: no XSS through document text, the audit chain detects an altered entry and a deleted one, backup and restore round-trip 19 documents, 19 documents created in 268 ms, every screen renders without a console error, no TODOs or leftover logging, no broken documentation links, no duplicate document codes or template ids in any pack.

## 0.10.0 — 2026-12-03

The policy text is not machine translated, and now there is a way to do it properly.

- **Settings → Translations** — pick a pack and a language, download a spreadsheet with every block, and load it back filled. Each row carries the pack, the template, the block number, the type, the English and whatever translation exists already.
- **A loaded translation wins** over the one built into the pack, everywhere that block appears.
- **Progress is honest**: the Homoeopathy pack shows 450 blocks, 19 translated in Hindi (4%), rather than a percentage that counts built-in text as user work.

Why a spreadsheet rather than a machine pass: machine translation is good enough for a patient leaflet and not good enough for a consent form or a disciplinary policy. A hospital can hand the sheet to its own staff or a translator, keep it as the record of who translated what, and load the result without touching the code.

The sheet survives the awkward cases — quoted commas and embedded quotes are round-tripped, empty rows are skipped, and a sheet missing the translation column is refused with a reason rather than silently doing nothing.

## 0.9.9 — 2026-12-03

The legal paperwork a sold product needs, written from the code rather than from a template.

- **`LEGAL-INDEX.md`** — what each document covers, the evidence for every factual claim, and the five questions a lawyer still has to settle.
- **`PRIVACY.md`** — what is stored and where, what leaves the machine (only what you export yourself), how to erase it, and the honest position that a hospital typing patient data into it is the Data Fiduciary, not the author.
- **`SECURITY.md`** — how to report, what is in scope, and what is out of scope by design: the licence is a commercial control, not a security boundary; roles are a local gate; encryption protects a stolen disk, not an unlocked tab.
- **`TERMS.md`** and **`DISCLAIMER.md`** — what the software is not: not an accreditation certificate, not a compliance guarantee, not medical advice; the translations are machine-made and the English is the version of record.
- **`COMMERCIAL.md`** — the dual licence: PolyForm Noncommercial for the public repository, a paid commercial licence for any hospital using it in its work, with the editions and what a buyer gets.
- **`NOTICE`** now states the dual licensing.

Released: tag `v0.9.9` carries both desktop builds — Windows 110 MB, Linux 102 MB, both reading 0.9.9, the licence public key inside and no key material.

Before writing the privacy page I checked the claim rather than assuming it: no `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` or `EventSource` in any shipped script, no third-party script tags, and the only external URLs in the code are links to this repository.

## 0.9.8 — 2026-12-02

Licences, so the app can be sold without a server.

- **Signed offline licence.** A licence is two lines — base64 payload, base64 signature — verified with ECDSA P-256 against a public key compiled into the build. Nothing is sent anywhere.
- **Settings → Licence** shows what is installed, accepts a pasted licence, and removes one.
- **`tools/make-licence.mjs`** — `init` creates the key pair and writes the public half into the app; `issue` signs a licence for a buyer; `verify` checks one.
- **A valid licence opens everything**; without one the demo rules apply, which on the hosted copy means one document per category.
- **`REQUIRE_LICENCE`** in the app is the switch for the day you start selling: flip it to true and a copy without a licence behaves as a demo everywhere, desktop included.

Three defects found while building it, all in the signing round trip:

| Symptom | Cause |
|---|---|
| Node verified, the browser refused | Node signed the base64 *text*; the app verifies the decoded payload *bytes* |
| DER versus raw signature | Node emits DER by default; WebCrypto wants r||s — fixed with `dsaEncoding: 'ieee-p1363'` |
| a valid licence still left the demo on | `demoActive` compared the edition string to the word "valid" |

Released: tag `v0.9.8` carries both desktop builds.

| Asset | Size | Verified |
|---|---|---|
| `abhilekh-windows-x64.zip` | 110 MB | `PE32+ executable (GUI) x86-64` |
| `abhilekh-linux-x64.zip` | 102 MB | `ELF 64-bit LSB pie executable x86-64` |

Both trees read 0.9.8, both carry `licence-pubkey.js`, and neither contains a private key or an issued licence.

## 0.9.7 — 2026-12-02

The hosted copy is now a demonstration, not the product.

- **One document per category is open** in the demo; the rest are locked. On the Homoeopathy pack that is 11 open and 79 locked, and the same rule applies to every pack.
- **A locked card says so** and explains where the full app is. Creating the whole set in the demo makes only the unlocked ones.
- **The desktop builds and any copy opened from disk are the full app** — nothing is locked there. The demo is chosen by hostname (`drsamonline.github.io`), and `?full=1` or `?demo=1` overrides it for testing.

This is a shop window, not a licence check: the packs still ship in full and anyone can read them. What it stops is a visitor mistaking the demo for the product.

## 0.9.6 — 2026-12-01

- **Gujarati**, in the patient-facing set of every pack. Noto Sans Gujarati bundled locally (59 KB regular, 60 KB bold, woff2), two new modes — bilingual English + Gujarati, and Gujarati only — and 65 blocks translated across all six packs: charter, consent, LAMA, patient leaflet, discharge instructions and grievance.
- The coverage screen counts Gujarati alongside Hindi and Marathi.

Seven modes of output: English, Hindi, Marathi and Gujarati, each alone or paired with English.

Released: tag `v0.9.6` carries both desktop builds.

| Asset | Size | Verified |
|---|---|---|
| `abhilekh-windows-x64.zip` | 110 MB | `PE32+ executable (GUI) x86-64` |
| `abhilekh-linux-x64.zip` | 102 MB | `ELF 64-bit LSB pie executable x86-64` |

Both trees carry `0.9.6` in `package.json` and in the app stamp, and both Gujarati font files are inside `app/fonts/`.

## 0.9.5 — released 2026-11-30

Both desktop binaries rebuilt at this version and attached to the tag.

| Asset | Size | Verified |
|---|---|---|
| `abhilekh-windows-x64.zip` | 110 MB | `PE32+ executable (GUI) x86-64` |
| `abhilekh-linux-x64.zip` | 101 MB | `ELF 64-bit LSB pie executable x86-64` |

`package.json` and the app stamp inside both trees read 0.9.5.


## 0.9.5 (build 2) — 2026-11-30

- **First run.** An empty install now opens on a three-step walkthrough: the hospital, who signs, the standard. Each field saves as you type, every step is skippable, and the home screen shows where you stopped and offers to continue.
- **Version stamp brought up to date** — it had been sitting at 0.9.1 while four releases went by, because the stamp test compared the app to `PAGES.json` and both had stopped moving. The test now also requires the changelog to carry the current version, which it did by accident.

## 0.9.5 — 2026-11-30

- **Create the whole set.** Starting from nothing, a hospital needs ninety documents, not ninety clicks. The library and the coverage screen now offer one action that creates a draft for every template in the pack — all of them or only the Core ones — and skips any that already exist, so running it twice does not duplicate the library. 17 documents for the AYUSH Entry Level pack took 0.7 s; a second run created none and skipped 17.

## 0.9.4 — 2026-11-30

- **Every pack now has a bilingual patient set.** AYUSH 1st Edition (charter, consent including therapy consent, grievance) and both Entry Level packs translated into Hindi and Marathi, joining Homoeopathy, SHCO and NABH 6.
- **The page header names the standard the document answers to**, not whatever was typed into the hospital profile. An AYUSH document had been printing "NCH Minimum Essential Standards".

| Pack | Hindi blocks | Marathi blocks |
|---|---|---|
| Homoeopathy (NCH MES) | 19 of 436 | 17 of 436 |
| SHCO | 6 of 143 | 6 of 143 |
| NABH 6th Edition | 12 of 223 | 12 of 223 |
| AYUSH 1st Edition | 14 of 179 | 14 of 179 |
| NABH Entry Level | 8 of 70 | 8 of 70 |
| AYUSH Entry Level | 6 of 50 | 6 of 50 |

What is translated is the patient-facing set — the documents a patient reads or signs. The policy text behind them is still English, and the export gate names every block that is not translated.

## 0.9.3 — 2026-11-30

- **NABH 6th Edition patient-facing documents in Hindi and Marathi** — the rights and responsibilities charter, the informed-consent policy and form, and the grievance procedure. These are the three a patient reads or signs.
- Translation coverage now: charter, consent and LAMA in Homoeopathy, SHCO and NABH 6; leaflet and discharge instructions in Homoeopathy.

## 0.9.2 — 2026-11-30

Every template now proves it can reach the printer.

- **Department-scoped editing** — a Department Head can change only documents belonging to their department, and is told why when they cannot. A document with no department stays open rather than being locked away from everyone.
- **`tests/templates.test.js`** — builds every template, replaces the sample text the way an editor would, and asks the export gate to pass it. **246 of 246 pass.** Wired into CI.
- **Three templates were using fields that did not exist** — `{issue_date_placeholder}`, `{department}`, `{grievance_officer_name}`, `{treating_practitioner}`. Fixed, and `department`, `grievance_officer` and `treating_practitioner` added as real tokens.
- **A committee template is now born pointing at the first committee**, instead of opening with three unresolved fields.

## 0.9.1 — 2026-11-30

The hosted build could get stuck on an old version, and the app had no idea who was using it.

- **Service worker split** — network-first for html, js and css; cache-first only for fonts and icons. The first version was cache-first for everything under a fixed cache name, so anyone who opened the site once kept that build for good. That is why the online demo looked like it had fewer options than the desktop app: it was an older build. The page now reloads itself when a new worker takes over.
- **Four roles** — Admin, Quality Manager, Department Head, Viewer. A Viewer cannot edit or open settings; a Department Head cannot publish. With no users added the app stays in single-user mode and asks nothing.
- **Users with optional PIN** — sign-in screen, name and role in the header, sign out, every change recorded against the name in the audit log.

### Honest limit

The role gate is local. It stops a viewer editing by accident and records who did what; it does not stop someone with the machine and the developer tools. Said so on the Users screen and in the README.

## 0.9.0 — 2026-11-30

(final build of the day)

- **Compare screen** — a block-level diff of this document against any earlier version of the same template, with metadata changes listed first. Approve with the changes in front of you.
- **Backup reminder** — the home screen asks for a backup after seven days, or immediately if a hospital has documents and has never exported one.
- **Build stamp guarded** — a test now asserts the version in the app, the page, `PAGES.json` and the changelog all agree. The stamp had been stuck at 0.2.0 since v0.2 and nobody noticed.
- **Print on letterhead** — the hospital logo and name drop out of the header and the body starts lower, for hospitals printing on pre-printed stationery. Offset is configurable.
- **Controlled-copy watermark** — printed on anything not yet published, and it clears itself the moment the document is published.
- **Document-number clashes** — importing a backup that shares a number with a document already here now says so and offers to renumber the incoming one.
- **10 more Homoeopathy templates** — training calendar, attendance and effectiveness, orientation, personal file, record retrieval, ICD coding, indicator sheet, quality calendar, BMW register, hospital statistics. 48 in that pack.
- **Passphrase encryption at rest** — optional, AES-256-GCM, key derived with PBKDF2 at 200,000 iterations, never leaving the browser. A lock screen appears on start; a wrong passphrase is refused with a clear message; there is no recovery, and the screen says so.
- **Hindi** — Noto Sans Devanagari bundled locally (141 KB, woff2, no CDN), a language setting (English / bilingual / Hindi only), per-block Hindi that prints beneath the English, and an export check that lists any block still untranslated. The patient rights charter is translated.
- **Hindi for the consent form and the LAMA record** — the two documents a patient is asked to sign, so the two where the language matters most.
- **Screen language switch** — navigation and document states in Hindi or English, kept separate from the document language.
- **New version** — a published or approved document can be duplicated into a fresh draft: text copied, version bumped, `supersedes` recorded, the original left alone. The interface had been telling people to duplicate with no way to do it.
- **30-day grace** — a superseded document still prints for thirty days, with a banner counting them down, then stops. Obsolete is immediate.
- **8 more Homoeopathy templates** — shift handover, intake and output, fall and pressure-ulcer risk, ward cleaning, pharmacy stock, procedure consent, mortuary handover, clinical posting log. 56 in that pack.
- **Full-text search** — across titles, document IDs, people, paragraphs, list items and table cells, from the home screen. It reports how many documents it looked at, so an empty result is not mistaken for an empty library.
- **Compile a register** — pick a document type and the app gathers the filled rows of one table from every document of that type into a new register, with the source document ID on each row. It picks the table people actually filled, not the widest one.
- **Compile actions** — the action-taken report the brief asks for, read out of the action tables already sitting in committee minutes. Columns are recognised by their headers, so it works for minutes written before this feature existed.
- **10 more Homoeopathy templates** — patient feedback survey, complaint reply letter, referral-in register, lecture schedule, student attendance, internal assessment, faculty leave, infection surveillance, drug recall, photography consent. 66 in that pack.
- **24 more Homoeopathy templates, reaching the 90-template target** — NCH compliance checklist, department inventory, annual submission file, PG research, publications, library, student leave; chronic case record, patient leaflet, discharge medication instructions, referral reply; prescription audit, narcotic register, temperature log; wound care, catheter care; mortality review, audit plan; statutory calendar, distribution list, obsolete archive; training needs, immunisation, equipment inventory.
- **Released.** Tag `v0.9.0` carries `abhilekh-windows-x64.zip` (115 MB) and `abhilekh-linux-x64.zip` (106 MB). The demo is live at drsamonline.github.io/abhilekh.
- **Desktop binaries** — Windows x64 and Linux x64, Electron 33, about 265 MB each. A native menu with Print, a data-location dialog, and external links opening in the real browser. The Windows build is assembled by unpacking the official Electron zip because electron-packager wants wine for exe metadata, and there is none.
- **Scoring now uses `repertory-kit.js`** — the estate's own repertorisation core, vendored, instead of a hand-rolled duplicate. One implementation, with `minGrade`, `mustHave`, `exclude` and per-remedy rubric breakdown available.
- **`tools/import-repertory.py`** — converts any CC0 book from `homoeopathic-materia-medica-repertory-json` into an app pack, recording whether the book carries grades.
- **Audited the JSON library and did not adopt it.** Kent 1897, Hering 1889 and Jahr 1847 have `grade: null` on every link — the OCR missed italics and bold — and the rubric text is noisy. A repertory without grades cannot rank. Recorded in `data/SOURCE.md` with the evidence.
- **Patient leaflet and discharge instructions translated** into Hindi and Marathi — the two sheets a patient actually takes home.
- **Translation coverage** on the Coverage screen: blocks translated per pack, counted rather than estimated. The Homoeopathy pack stands at 19 of 436 blocks in Hindi.
- **Marathi** — a fifth document language alongside English, Hindi and the two bilingual modes. The same Devanagari font serves it, and the patient rights charter, the consent form and the LAMA record are translated.
- **Boericke's Clinical Repertory bundled** — 5,415 rubrics and 1,461 remedies from the 1927 text, digitised from homeoint.org, compiled by Dr Momin and reused with attribution. 604 KB, loaded only when someone opens a repertorisation panel.
- **Repertory search** — by word and chapter, with the heading kept on every rubric because the source stores a two-level tree and "of death" alone would never be found.
- **Repertorisation** — the case record's repertorisation table now has an engine: paste rubrics from your own repertory as `rubric | REM 3, REM 2`, and it scores remedies by grade, reports how many rubrics each appears in, and writes the top three into the table. Rubric text comes from the bundled Boericke pack, or can be pasted from any other repertory.
- **Template editor** — under Settings → Templates: edit a document type's title, code, category, chapter, summary and every block; add, remove and reorder blocks; add a new type by duplicating one. Changes are stored as local overrides applied over the shipped pack, and Reset puts the shipped version back.

### Fixed

- Saving a template override looked up the shipped pack in a cache that is empty until something opens it, so an edit made before visiting the library was filed as a new type and never appeared. It now reads the packs as loaded.
- The build stamp had been stale for seven releases. Caught while reading a screenshot of the compare screen, not by the suite — the suite now checks it.

## 0.9.0 — 2026-11-30

The set prints in one job, and publishing needs an approver.

- **`print-all.html` in the archive** — every selected document, already paginated, with running headers, footers and page numbers. Open it, click Print, save the PDF. One job instead of ninety.
- **Stylesheet shipped as text** (`print-css.js`) with a drift test against `app.css`. `file://` blocks reading `cssRules`, so the first version of this file shipped unstyled; the test now makes that impossible to repeat.
- **Approver gate** — publishing requires a named Superintendent or Principal, set under Settings → Data → Acting as. Recorded in the audit log.
- **Audit actor** now comes from "acting as" rather than a hard-coded string.

### Fixed

- `print-all.html` was generated with no CSS at all when opened from `file://`, because the browser refuses `cssRules` for a local stylesheet. Caught by rendering the generated file, not by the unit suite.

## 0.8.0 — 2026-11-30

The approval workflow, and reminders that survive having no server.

- **Six states** — Draft, Under review, Approved, Published, Superseded, Obsolete, with the legal transitions only. An illegal move is refused, not silently applied.
- **Publishing supersedes** — publishing a new version of a template moves the previous published one to Superseded automatically, and records which document replaced it.
- **Export blocked** — superseded and obsolete documents cannot be printed, in the editor or in a bulk run. The bulk job skips them and says how many it skipped.
- **Editing locked at approval** — an approved document can no longer be edited, so the approval cannot be edited away. Duplicate to revise.
- **`.ics` reminders** — review dates and licence expiries as a calendar file, with a 30-day alarm on documents and a 90-day alarm on licences.
- Every transition writes an audit entry with the actor.

### Fixed

- An assertion of mine claimed an approved document should stay editable. It should not; the test was wrong, not the code, and it now asserts the lock.

## 0.7.0 — 2026-11-30

Coverage, and Homoeopathy depth.

- **Coverage screen** — per chapter: elements in the standard, how many are Core, templates available, documents written, documents finalised, and a coverage percentage. Works for the packs that publish chapter counts; the others say plainly that they do not have them.
- **Per-chapter counts** — NABH 6th Edition and AYUSH 1st Edition now carry their element and core counts. The NABH table sums to 638 against a stated 639; the pack records that discrepancy rather than quietly fixing it.
- **12 more Homoeopathy templates** — acute case record, medico-legal register and certificate, birth register, death summary and register, restraint record, consent for a minor, code blue register, ambulance record, POSH committee file, record retention, filing SOP, appraisal. 38 templates in that pack.
- **194 templates** across six standards, 205 A4 pages inspected.

### Fixed

- Nothing. Both suites green.

## 0.6.0 — 2026-11-29

The two Entry Level packs. All six standards in the register are now built.

- **NABH Entry Level 2nd Edition pack** — 19 templates, effective 1 January 2026, allopathic only, with the Core → Commitment → Excellence ladder stated in the pack note.
- **NABH AYUSH Entry Level 1st Edition pack** — 17 templates across its own eight chapters: AAC, COP, PRE, IC, CQI, ROM, FMS and **CPI**, which no other standard has.
- **182 templates** across six standards, 193 A4 pages inspected.
- The AYUSH Entry Level pack warns that a draft 2nd Edition was issued for consultation on 17 July 2026.

### Fixed

- Nothing. Both suites green.

## 0.5.0 — 2026-11-29

The AYUSH pack, and four standards in one build.

- **NABH AYUSH 1st Edition pack** — 41 templates, all ten chapters, 33 marked Core. Effective 1 August 2026 and uniform across all six AYUSH disciplines, so it replaces the system-wise books retired on 31 July 2026.
- **AYUSH-specific content** — therapy consent, session logs, therapy room cleaning, in-house preparation batch records, practitioner credentialing by state council registration, therapist competency sign-off.
- **146 templates** across four standards, 157 A4 pages inspected.

### Fixed

- Nothing. Both suites green on the first run.

## 0.4.0 — 2026-11-29

The NABH 6th Edition pack, and element codes on every document.

- **NABH 6th Edition pack** — 50 templates across all ten chapters (AAC, COP, MOM, PRE, IPC, PSQ, ROM, FMS, HRM, IMS), 37 of them marked Core.
- **Element codes** — each template carries the objective element codes it serves, shown in the library.
- **Core flag** — Core elements are marked, sorted first and filterable, because 105 of the 639 elements are assessed every time.
- **Pack schema v2** — `elements` and `core` are validated; a bad type fails the pack lint in CI.
- **105 templates** across three standards, 116 A4 pages inspected by the layout suite.

### Fixed

- Nothing. The suite and the layout pass were green on the first run.

## 0.3.0 — 2026-11-29

Second standard, repeaters, a whole-set export and browser layout tests.

- **SHCO 3rd Edition pack** — 29 templates across all ten chapters, for hospitals with 50 sanctioned beds or fewer.
- **Multi-pack library** — a standard selector; both packs ship in one build.
- **Repeaters** — `{{committee_members}}` and `{{staff_list}}` generate table rows from master settings, so the constitution order and the attendance sheet are never typed by hand.
- **Committee tokens** — `{committee_name}`, `{committee_chair}`, `{committee_secretary}`, plus a committee members editor in Settings.
- **Whole-set screen** — select documents, print them in one job, or export a ZIP with `index.csv` and one JSON per document.
- **Layout tests** — `tests/layout-tests.js` paginates all 55 templates in headless Chromium and inspects every page for clipped content, orphan headings, empty table headers and missing chrome.
- **CI** — two jobs: the assertion suite with pack lint, and the layout suite with Chrome installed.

### Fixed

- The Homoeopathy pack registered itself as a single pack, so once a second pack shipped the library silently showed only one. Caught by the new layout tests.

## 0.2.0 — 2026-11-29

Restructured to the drsamonline house shape and hardened.

- **Layout** — the app moved to `docs/play/`, with a landing page at `docs/index.html`. Pages source is now `/docs`.
- **One classic script** — the ES modules were merged into `docs/play/abhilekh.js` with a UMD wrapper, so the app now runs from `file://` as well as a Pages URL.
- **Vendored kits** — `web-kit.js` and `export-kit.js` taken from the estate instead of hand-rolled.
- **Tests** — `tests/self-tests.js`, 77 assertions, no framework. Mutation-tested three ways.
- **Failure cases** — storage unavailable falls back to memory mode with a visible warning; a corrupt backup is refused with a reason; records that are not documents are skipped and counted; the pack fetch reports its failure instead of rendering an empty library.
- **Validation no longer needs the DOM** — `collectMissing()` replaces the renderer in the export gate, so the gate can be tested in Node.
- **Docs** — architecture, standards register, decisions, roadmap, reuse inventory, user and admin guides.
- **Audit** — build log, test evidence and a first audit under `audit/`.

### Fixed

- Pagination measured against a detached node, collapsing every document to one overflowing page.
- Callbacks attached to stored objects made IndexedDB throw `DataCloneError`, losing every edit silently.

## 0.1.0 — 2026-11-28

First working build: master settings, 26-template Homoeopathy pack, block editor, A4 paginator, print preview, audit hash chain, backup and restore.
