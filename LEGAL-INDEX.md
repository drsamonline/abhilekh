# Legal index

**Version 1.0 · 3 December 2026**

| File | Covers | State |
|---|---|---|
| [`LICENSE`](LICENSE) | PolyForm Noncommercial 1.0.0 — the public licence | as published |
| [`COMMERCIAL.md`](COMMERCIAL.md) | the paid licence, editions, what a buyer gets | draft |
| [`TERMS.md`](TERMS.md) | the deal for using the software | draft |
| [`PRIVACY.md`](PRIVACY.md) | what is stored, where, how to erase it | draft, describes the code |
| [`SECURITY.md`](SECURITY.md) | reporting a vulnerability, and what is out of scope by design | draft |
| [`DISCLAIMER.md`](DISCLAIMER.md) | documents, clinical content, translations, warranty | draft |
| [`NOTICE`](NOTICE) | third-party and public-domain attribution | as published |

## What is asserted, and the evidence for it

| Claim | Evidence |
|---|---|
| The software makes no network calls | no `fetch`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` or `EventSource` in any shipped script; the only external URLs in the code are links to this repository |
| No analytics, telemetry or crash reporting | no such code; no third-party script tags |
| Data is stored on the device only | IndexedDB in the browser, a data folder in the desktop build |
| Encryption at rest when a passphrase is set | AES-256-GCM with a key derived by PBKDF2, in `abhilekh.js` |
| The audit trail is tamper-evident | SHA-256 hash chain, verified by `verifyChain()` and covered by tests |
| The repertory is public domain | Boericke, *Clinical Repertory*, 1927; provenance in `data/SOURCE.md` |

## Open questions for a lawyer

1. Whether the PolyForm Noncommercial / commercial dual licence is the right structure for an Indian hospital market, or whether a single commercial EULA is cleaner.
2. Whether a hospital is a Data Fiduciary for documents it types into an offline tool, and what notice it must give its own staff (DPDP Act 2023, s.8).
3. Whether a machine-translated consent form is acceptable as a record of consent, and what review it needs.
4. What the invoice, GST treatment and refund terms should say.
5. Whether the medical disclaimer is sufficient for a repertory of historical materia medica sold as part of a commercial product.

None of these documents is legal advice, and none has been reviewed by an advocate.
