# Changelog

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
