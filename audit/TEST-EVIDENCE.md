# Test evidence

Every number here was produced by running the command shown, on 2026-11-29.

## Suite

```
$ node tests/self-tests.js
77 passed, 0 failed
  all assertions hold
```

## Mutation testing

Three deliberate breaks, each restored immediately after. A suite that cannot go red is documentation, not a test.

| Mutation | What was changed | Result |
|---|---|---|
| `gate` | the exemplar count in `validate()` forced to 0 | **red** — 73 passed, 2 failed: *"a fresh document is blocked by exemplar text"* |
| `chain` | the altered-entry check removed from `verifyChain()` | **red** — 73 passed, 2 failed: *"an altered entry breaks the chain"* |
| `token` | an empty merge field returns `''` instead of leaving the token visible | **red** — 76 passed, 1 failed: *"an empty field leaves the token visible rather than a blank gap"* |

The third mutation initially passed. That was a real gap in the suite, not a false alarm: nothing asserted that an unset field stays visible in the document rather than leaving a silent blank. The assertion was added, and the mutation then failed as it should.

## file:// check

The app has to open by double-click on a hospital PC with no server, so this is a release condition, not a nicety.

| Check | Result |
|---|---|
| `file:///…/docs/play/index.html` in headless Chromium, no special flags | home renders, 26 templates in the library, 0 console errors |

The pack is delivered by a `<script>` tag rather than `fetch()`, because `fetch()` is blocked on `file://`. That is also why the suite now asserts **zero** network calls.

## Browser checks

Headless Chromium against `python3 -m http.server`, at `docs/play/`.

| Check | Result |
|---|---|
| Console errors on load, library, editor, preview, settings | 0 |
| A4 page geometry | 794 × 1123 px per page |
| `page.pdf()` on the OPC case record | 2 pages, headers on both, no orphan table header, no stranded section heading |
| Editing an exemplar block clears its marker | 9 → 8 |
| Adding a table row | 10 → 11 rows |
| Edit survives a reload | yes |
| Audit chain verification from the UI | intact |
| Horizontal overflow at 360 × 800 | 0 px on home, library, settings |

## What is not covered

- No automated test drives the print dialog or the saved PDF's page count outside the two checks above.
- Touch behaviour is checked at a phone viewport with touch events enabled, not on a physical device.
- IndexedDB is exercised through the memory fallback in Node; the real IndexedDB path is only covered by the browser run.
