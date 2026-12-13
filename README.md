# Abhilekh

<!-- visual:start -->
<p align="center">
  <img src="assets/readme/card.svg" alt="abhilekh: Offline, print-ready accreditation documents for Indian hospitals - NABH 6th Edition, SHCO, AYUSH and NCH MES. Runs in the browser. No server." width="100%">
</p>
<!-- visual:end -->

Offline, print-ready accreditation documents for Indian hospitals. One classic script, no build step, no server, no account. Your data stays on the machine you type it on.

**Demo:** https://drsamonline.github.io/abhilekh/ — one document per category, the rest locked. The desktop builds are the full app. · **Downloads:** [releases](https://github.com/drsamonline/abhilekh/releases/tag/v0.10.2) · **App:** `docs/play/index.html`

## What it does

1. **Master settings** — hospital identity, the people who sign, departments, committees, licences. Fill once; every document after that is pre-filled.
2. **Library** — templates with their real structure, working table columns and exemplar text marked so it cannot be shipped by accident.
3. **Author, view, edit, finalise** — block editor with merge fields, true A4 print preview, and a gate that blocks export until the document is complete.
4. **Print or save PDF** — A4 with running header, footer, page X of Y, signature and seal block.
5. **A PDF with no browser at all** — `tools/print-pdf.mjs` serialises the same pack to markdown and lays it out through [print-kit](https://github.com/drsamonline/Print-kit) with typst. The browser path stays the product; this is the deterministic one.

## Status

Full tables — done, left, and 103 enhancements with size and priority — in [`docs/STATUS.md`](docs/STATUS.md).

| Part | State |
|---|---|
| NCH MES pack (Homoeopathy) | 26 templates, working |
| Master settings, editor, print | working |
| Audit hash chain, backup and restore | working |
| NABH 6th Edition pack | 50 templates, working |
| SHCO 3rd Edition pack | 29 templates, working |
| AYUSH 1st Edition pack | 41 templates, working |
| NABH Entry Level 2nd Edition | 19 templates, working |
| Coverage screen | per-chapter element counts for NABH 6 and AYUSH |
| Approval workflow | six states, supersession, export blocking |
| Reminders | `.ics` calendar for review dates and licences |
| Archive | `print-all.html` — the whole set in one print job |
| Compare | block-level diff against any earlier version |
| Search | full text across documents, including table cells |
| Registers | compile one from the filled rows of a document type |
| Bulk create | the whole set for a pack in one action |
| First run | three steps from empty install to first printed document |
| Sample data | one click fills a plausible hospital and eight documents, one click removes them |
| Repertorisation | Boericke 1927 bundled (5,415 rubrics), `repertory-kit` scoring, search |
| Action reports | gather actions out of committee minutes by header |
| Admin | template editor with local overrides and reset |
| Access | four roles, users with optional PIN, sign-in, audit actor |
| Licence | signed offline licence file, verified with a key in the build |
| Print options | letterhead offset, controlled-copy watermark |
| Import safety | document-number clash detection with renumbering |
| Encryption | optional passphrase, AES-256-GCM at rest |
| Language | English / Hindi / Marathi / Gujarati, each alone or paired with English; a workbench to translate the policy text by sheet |
| AYUSH Entry Level 1st Edition | 17 templates, working |
| Bulk ZIP by chapter | **not built** |
| Hindi / bilingual output | **not built** |
| Real eSign, email | **will not be built** — needs a server; see `docs/DECISIONS.md` |

Tests: `node tests/self-tests.js` — 438 assertions, mutation-tested three ways. `node tests/layout-tests.js` — 246 templates, 260 A4 pages. `node tests/templates.test.js` — all 246 taken to print-ready inspected in Chromium. `node tests/print-kit.test.mjs` — 23 assertions: the five block types to markdown, and all 246 templates across 6 packs serialised with 0 blocks lost (the PDF cases need print-kit and typst, and skip with a reason without them). All run on every push.

### The PDF without a browser

```sh
node tools/print-pdf.mjs --check                       # is print-kit and typst there?
node tools/print-pdf.mjs --pack nabh-6 --template aac-scope -o scope.pdf
node tools/print-pdf.mjs --pack nabh-6 --all --outdir out/   # 50 documents, one command
node tools/print-pdf.mjs --pack nabh-6 --template aac-scope --typ   # the .typ source
```

Needs `drsamonline/Print-kit` cloned beside this repo (or `PRINT_KIT=/path/to/print-kit.js`) and a typst binary (`PRINT_KIT_TYPST=/path/to/typst`). It is not a replacement for `window.print()`: the letterhead, the controlled-copy watermark, the seal block and the Hindi-under-English stacking are HTML the markdown dialect does not carry. What it gives you is the same document as a byte-identical PDF, made on a machine with no browser — for handing over, archiving, or a build.

## Layout

```
docs/index.html            landing page
docs/play/index.html       the app
docs/play/abhilekh.js      the whole application, one classic script
docs/play/web-kit.js       vendored shared runtime
docs/play/export-kit.js    vendored file exporter
docs/play/packs/*.json     standard packs
tests/self-tests.js        assertions, no framework
docs/*.md                  architecture, standards, decisions, guides
audit/*.md                 build log, test evidence, audits
data/SOURCE.md             where the content comes from and its licence
PROGRESS.log               one line per build
STATE.json                 machine-generated snapshot: packs, counts, tests
tools/state.py             regenerates STATE.json from the repo
```

## Run it

**Desktop:** download `abhilekh-windows-x64.zip` or `abhilekh-linux-x64.zip` from the releases page, unzip, run. No install, no network.

**Browser:** open `docs/play/index.html`, or use the hosted page.

Open `docs/play/index.html` directly — it works from `file://`. Or serve the folder:

```bash
python3 -m http.server 8000
# http://localhost:8000/docs/play/
```

GitHub Pages must be set to **branch `main`, folder `/docs`**.

## House rules this follows

Offline-first; single file where possible; every must-not is a test assertion; the four failure cases (bad input, no network, storage unavailable, corrupt state) all ship; nothing is fabricated; India is the default audience; PolyForm Noncommercial 1.0.0 with SPDX headers.

## Honest limits

- Role-based access is enforced by the interface, not the machine.
- A passphrase encrypts the data at rest, but an unlocked tab is readable; it protects a stolen disk, not a shared screen.
- The audit log is tamper-evident, not tamper-proof.
- Print output is sharp and searchable but not PDF/A.
- The bundled repertory is Boericke 1927, public domain, digitised from homeoint.org and compiled by Dr Momin; the attribution sits in `data/SOURCE.md`.
- Every pack's patient-facing set is translated into Hindi, Marathi and Gujarati: rights charter, consent and grievance in all six, plus LAMA, the patient leaflet and discharge instructions in the Homoeopathy pack. Internal policy text is still English, and the export gate lists what is not translated. Everything else falls back to English and the export gate lists it.
- One machine is the source of truth; move data with the backup file.

## Legal

[`LEGAL-INDEX.md`](LEGAL-INDEX.md) — licence, terms, privacy, security, disclaimer, and what a lawyer still has to settle. [`docs/SELLING.md`](docs/SELLING.md) — the runbook for selling the first copy.

## Licence

PolyForm Noncommercial 1.0.0. © 2026 Dr Sohil Momin. Not legal advice, and not a substitute for the published standards.

---

## Support

**Sponsor:** [GitHub Sponsors](https://github.com/sponsors/drsamonline) · [Ko-fi](https://ko-fi.com/matneo) · [PayPal](https://paypal.me/drsohilmomin?locale.x=en_GB&country.x=IN) · [books](https://www.amazon.com/stores/author/B08ZT331LY/allbooks) · UPI `drsohilboi@ybl` — free, offline, no account

Nothing is gated behind it: no accounts, no tracking.