# Admin guide

## What lives where

```
docs/play/packs/*.json     the standards, as data
docs/play/abhilekh.js      the application
docs/play/app.css          screen and print styles
tests/self-tests.js        the assertions
```

## Adding a standard

Create `docs/play/packs/<id>.json`:

```json
{
  "id": "nabh-6",
  "name": "NABH — Hospitals, 6th Edition",
  "standard": "NABH Accreditation Standards for Hospitals, 6th Edition",
  "effective": "1 January 2025",
  "note": "Requirement summaries in our own words.",
  "categories": ["Policy", "SOP", "Form", "Register"],
  "templates": [
    {
      "id": "quality-manual",
      "code": "QM",
      "title": "Quality Manual",
      "category": "Manual",
      "chapter": "ROM",
      "summary": "One line an assessor would recognise.",
      "blocks": [
        { "type": "h2", "text": "1. Purpose" },
        { "type": "p", "text": "…", "exemplar": true },
        { "type": "table", "cols": ["A", "B"], "rows": [["", ""]] },
        { "type": "evidence", "text": "Evidence: what the assessor asks to see." }
      ]
    }
  ]
}
```

Block types: `h2`, `p`, `list` (with `items`), `table` (with `cols` and `rows`), `evidence`.

Then point `loadPack()` at it and run `node tests/self-tests.js` — `validatePack()` will reject a missing id, a duplicate template id, an unknown block type or a table with no columns.

**Do not paste the standard's text into a pack.** Codes and our own summaries only. See `DECISIONS.md` D4.

## Changing the page layout

The header and footer are built in `paintChrome()`; the page geometry is in `app.css` under `.page`. If you change the page height, change `--body` height to match: 297 mm minus the top and bottom margins.

## Changing the rules

The export gate is `validate()`. Every check returns `{ok, label}` and the label is what the user reads, so write it as an instruction, not a code.

## Adding a merge field

1. Add the value to `buildTokenMap()`.
2. Add the name to the right group in `TOKEN_GROUPS` so it appears in the Insert menu.
3. Add an assertion to `tests/self-tests.js` that it resolves, and one that it reports missing when unset.

## Releasing

1. `node tests/self-tests.js` — must print 76 or more, zero failed.
2. Break something on purpose and confirm the suite goes red. Restore.
3. Bump the version in `docs/play/index.html` (`#ver`) and in `CHANGELOG.md`.
4. Append one line to `PROGRESS.log`.
5. Commit, push, and check the Pages demo actually loads.
