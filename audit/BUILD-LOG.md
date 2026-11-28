# Build log

One entry per build. Newest last.

## 2026-11-28 — v0.1.0

First working build, pushed to `drsamonline/abhilekh`.

Built: master settings (hospital, people with role tokens, departments, committees, licences), a 26-template Homoeopathy pack against NCH MES 2024, a block editor with merge-field insertion, a hand-written A4 paginator, print preview, a SHA-256 audit chain, backup and restore, PWA manifest and service worker.

Defects found and fixed during the same build:

- Pagination measured against a detached DOM node, so every document collapsed to one overflowing page. Fixed by paginating into the offscreen print root.
- Callbacks attached to the objects being stored made IndexedDB throw `DataCloneError`. Saves failed silently and edits were lost on reload. Fixed by moving callbacks out of the stored objects and JSON-cloning at the storage boundary.
- Table headers could be orphaned at the foot of a page. Fixed by carrying the whole table — and the heading above it — forward when not even one row fits.
- A heading could be stranded as the last element on a page. Fixed with a cleanup pass after pagination.

Not built: NABH, SHCO and AYUSH packs; Hindi; bulk ZIP; repertorisation engine.

## 2026-11-29 — v0.2.0

Surveyed the estate before writing more code, and adopted the house shape instead of continuing on the original layout.

Read: `app-paperwork`, `app-mail-merge`, `app-minutes`, `forge`, `audit`, `NIDHI`, `Repertorium-Publicum`, `boericke-repertory`, `remedy-relationship-explorer`.

Adopted:

- `docs/play/` layout with a landing page at `docs/index.html`; Pages source moves from `/` to `/docs`.
- One classic script (`abhilekh.js`, UMD) instead of ES modules, so the page opens from `file://`.
- `web-kit.js` and `export-kit.js` vendored from `app-paperwork` rather than hand-rolled.
- The no-framework test harness, `PAGES.json`, `PROGRESS.log`, `CHANGELOG.md`, `NOTICE`, and the PolyForm licence.
- The four failure cases as behaviour: bad input, no network, storage unavailable, corrupt state.
- `validate()` no longer needs the DOM (`collectMissing()`), so the export gate is testable in Node.

Evidence: `audit/TEST-EVIDENCE.md` — 76 assertions, three mutations, one browser run.

Not built, and named in `docs/ROADMAP.md`: NABH 6th, SHCO 3rd, AYUSH 1st Edition packs; repertorisation kit; committee automation; bulk ZIP; Hindi.
