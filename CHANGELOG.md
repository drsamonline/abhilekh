# Changelog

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
