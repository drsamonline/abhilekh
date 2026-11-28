# Reuse inventory

What was taken from the rest of the estate, and what is queued.

## Taken

| From | What | Where it landed |
|---|---|---|
| `app-paperwork` | `docs/play/web-kit.js` — the shared offline-first runtime (storage, i18n, csv, theme, a11y, pwa, seo, ui) | vendored unchanged |
| `app-paperwork` | `docs/play/export-kit.js` — bytes and files off the device, including a ZIP writer | vendored unchanged |
| `app-paperwork`, `app-mail-merge`, `app-minutes` | the house shape: `docs/play/`, `tests/self-tests.js`, `PAGES.json`, `PROGRESS.log`, BUILD-PROMPT contract | this repository's structure |
| `app-paperwork` | the no-framework test harness: `section / ok / eq`, printed counts, mutation testing | `tests/self-tests.js` |
| `app-paperwork` | `LICENSE` — PolyForm Noncommercial 1.0.0 | repository root |
| `forge` | audit and state conventions (`AUDIT/`, `PROGRESS.log`, registry files) | `audit/`, `PROGRESS.log` |
| `audit` | dated markdown logs per build (`log/YYYY-MM/YYYY-MM-DD-topic.md`) | `audit/BUILD-LOG.md` |

## Queued

| From | What | For |
|---|---|---|
| `Repertorium-Publicum` | 74,480 rubrics, 735,460 graded remedy links, case builder, grade-weighted repertorisation | the repertorisation block in the OPD case record |
| `boericke-repertory` | Boericke 1927 repertory as searchable data | an alternative repertory source |
| `remedy-relationship-explorer` | Boericke 1927, Clarke 1900, Hering 1879 relationship graph | remedy relationships beside the prescription |
| `app-mail-merge` | `merge-core.js` — a real CSV reader and column-bound templating | importing staff lists from a spreadsheet into master settings |
| `app-minutes` | `minutes-core.js` — agenda, decisions, action items | committee minutes that feed the action-taken report |
| `NIDHI` | record vault patterns: folders, tags, `[[links]]`, offline search | cross-referencing documents to objective elements |
| `app-doc-diff` | diffing | the version-diff view before approval |

## Deliberately not reused

- Anything that requires a server, an account or a model.
- `The_Browser`, `NEO`, `Hellgate` and the other engines and games — nothing here needs them.

## Licence note

All reused code is by the same author under the same licence (PolyForm Noncommercial 1.0.0), so vendoring is a copy, not a relicence. Where data comes from public-domain sources, `data/SOURCE.md` records the edition and the fetch date.
