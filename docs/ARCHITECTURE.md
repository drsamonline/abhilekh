# Architecture

One page, one script, one store.

## The shape

```
docs/play/index.html   markup and the four script tags
docs/play/abhilekh.js  the whole application
docs/play/web-kit.js   vendored shared runtime (window.Loom)
docs/play/export-kit.js vendored file exporter (window.Export)
docs/play/packs/*.json the standards as data
```

`abhilekh.js` is a UMD module: in the browser it hangs itself on `window.A`; in Node it exports the pure parts so the tests can call them. Nothing touches the DOM until `A.boot()` runs, which is what makes it testable outside a browser.

## Inside abhilekh.js

| Section | What it owns |
|---|---|
| tokens | merge fields, role resolution, `resolve()`, `collectMissing()` |
| storage | IndexedDB with a memory fallback, settings, documents, audit chain, backup |
| render | `buildDocNodes()` turns a document into plain DOM nodes |
| paginate | splits those nodes into A4 pages, table by table, row by row |
| views | the five screens |
| ids & packs | `makeDocId()`, `shapeDoc()`, `validatePack()` |
| boot | router, print hook, service worker |

## Why a hand-written paginator

CSS paged media would be the obvious answer, but no shipping browser implements `@page` margin boxes, so running headers and `Page X of Y` do not exist without either a polyfill or a real layout engine. A polyfill is a dependency and a runtime risk on the one device that matters — a hospital PC with no internet.

The paginator is about 120 lines:

1. Pages are real elements, 210 × 297 mm, with a fixed 257 mm body.
2. Blocks are appended one at a time and the body is asked whether it overflowed.
3. A heading is appended together with the block after it, so a heading never sits alone at the foot.
4. A table is appended row by row; the `<thead>` is cloned onto each new page. If not even the first row fits, the whole table — and the heading above it — moves to the next page.
5. A final pass walks the pages and moves any heading that ended up last onto the next page.

Print then works because `@page { size: A4; margin: 0 }` and each page element is exactly A4: the browser has nothing left to decide.

## Storage

IndexedDB, three stores: `kv` (settings), `docs`, `audit`.

If IndexedDB is missing or blocked, every call falls back to an in-memory copy and `storageMode()` returns `memory`. The home screen says so in a banner. The app never reports a failed save as saved.

Records that fail `isDoc()` — no id, no blocks, no meta — are skipped on import and counted, not silently dropped.

## Audit

Each entry stores `{at, action, target, detail, actor, prev, hash}` where `hash = sha256(canonical(entry without hash))` and `prev` is the previous entry's hash. Verification walks the chain and fails on a broken link or an altered payload. It is tamper-evident. It cannot be tamper-proof in a browser, and the interface says so.

## What is deliberately absent

No framework, no bundler, no CSS preprocessor, no CDN, no fonts to download, no analytics, no service to call. There is no `fetch` anywhere: the standard pack arrives as a script tag, which is what makes `file://` work.
