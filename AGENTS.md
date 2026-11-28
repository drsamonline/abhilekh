# AGENTS.md

Map, not a manual. Read the file that matches the job.

## The three rules that override defaults

1. **Offline-first.** No server, no account, no telemetry, no CDN, no network call at runtime. The pack arrives by `<script>` tag; there is no `fetch` anywhere.
2. **Never ship the standard's own text.** Codes, categories and our own summaries only. See `data/SOURCE.md` and `docs/DECISIONS.md` D4.
3. **A change is not done until `node tests/self-tests.js` prints zero failed** — and if you touched the export gate, the chain or the tokens, break it on purpose once and confirm the suite goes red.

## Where things are

| Job | Read |
|---|---|
| Understand the build | `docs/ARCHITECTURE.md` |
| Change a screen or the paginator | `docs/play/abhilekh.js` (sections are commented) |
| Add or edit a standard | `docs/ADMIN-GUIDE.md`, then `docs/play/packs/` |
| Know which edition is current | `docs/STANDARDS.md` |
| Know why something is the way it is | `docs/DECISIONS.md` |
| Know what is next | `docs/ROADMAP.md`, `docs/STATUS.md` |
| Reuse from the estate | `docs/REUSE.md` |
| What was tested, and how | `audit/TEST-EVIDENCE.md` |

## Traps already hit

| Trap | What happens |
|---|---|
| Attaching a function to a stored object | IndexedDB throws `DataCloneError`, the save fails silently, edits are lost |
| Measuring layout against a detached node | pagination collapses to one page |
| `fetch()` for the pack | works on Pages, fails on `file://` — the app must open by double-click |
| Editing `docs/play/abhilekh.js` by hand | it is generated from nothing — it *is* the source; edit it directly and run the suite |

## Reporting

Use the house shape: APP / REPO / DEMO / TESTS / BUILT / NOT BUILT / MUST-NOT / NEEDS / NEXT. Append one line to `PROGRESS.log`. Never write "done" for something unproven.
