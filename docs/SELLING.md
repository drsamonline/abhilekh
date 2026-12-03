# Selling Abhilekh

**Version 1.0 · 3 December 2026**

A runbook, not a pitch. What to do on the day you sell the first copy.

## The key comes first

Run this before you sell anything, and store the result somewhere offline:

```bash
node tools/make-licence.mjs backup --out ~/abhilekh-keys
```

`private.pem` signs every licence you issue. Lose it and you cannot issue another licence that your shipped build will accept; leak it and anyone can issue one. Keep it in a password manager or on an encrypted stick — never in the repository, never in shared cloud storage.

`init` now refuses to overwrite an existing key unless you pass `--force`, because replacing it silently would invalidate every licence already sold.

## Before the first invoice

| # | Task | Where |
|---|---|---|
| 1 | Have a lawyer read `TERMS.md`, `COMMERCIAL.md` and the open questions in `LEGAL-INDEX.md` | — |
| 2 | Decide your price. Suggested shape below | — |
| 3 | Set `REQUIRE_LICENCE = true` in `docs/play/abhilekh.js` and rebuild, so a copy without a licence is a demo on every machine | one line |
| 4 | Run `node tools/make-licence.mjs init` **once**, keep `licence-keys/private.pem` offline, commit only the public key | `licence-keys/` is gitignored |
| 5 | Keep the demo live at `drsamonline.github.io/abhilekh/` — it already limits itself to one document per category | done |

## Price shape

| Edition | Who | Shape |
|---|---|---|
| `trial` | a hospital evaluating | free, 30 days, all documents, no machine binding |
| `standard` | one hospital | **one-time, perpetual**, per installation, no expiry date |
| `multi` | a trust with several units | one-time, per unit, with a discount above three |
| support | optional | annual, covers updates and email support; the software keeps working if it lapses |

A perpetual licence has no `--expires` on it. Sell support separately, and let a lapsed support contract mean no new versions rather than a locked app — that is the difference between a customer renewing and a customer feeling held to ransom.

The documents are the product. The software is the delivery mechanism. Price the hours a hospital saves writing an accreditation file, not the download.

## Issuing a licence

```bash
node tools/make-licence.mjs issue \
  --to "Motiwala Trust" \
  --edition standard \
  --hospital "Motiwala Homoeopathic Medical College & Hospital" \
  --seats 3 \
  --expires 2027-12-31 \
  --machine "C99D-BFB7-8C73-2127"      # optional; the buyer's code from Settings → Licence
node tools/make-licence.mjs verify licences/motiwala-trust-standard.licence
```

Email the two-line file. The buyer pastes it into **Settings → Licence**. Nothing is phoned home; the app works with no internet.

Leave `--machine` out unless the buyer asks. A machine-bound licence breaks when they change a computer, and that support call costs more than the protection is worth.

## What to say, and what not to

| Say | Do not say |
|---|---|
| "246 documents across six standards, written in our own words, with the evidence each one needs" | "NABH approved" — nobody approved anything |
| "it runs offline; your data never leaves your computer" | "it is secure" — say what it does and let them judge |
| "the licence is a file, no server, no activation call" | "it cannot be copied" — it can be unpacked |
| "Hindi, Marathi and Gujarati for the patient-facing documents" | "fully translated" — the policy text is English until they translate it |
| "you can translate the policy text yourselves with the sheet" | — |

## The first call, in order

| Step | Why |
|---|---|
| 1 | Open the demo, click **Load sample data** in Settings → Data | they see a filled hospital, not an empty grid |
| 2 | Open one document, change a line, finalise it, print the preview | the printer is the product |
| 3 | Show the coverage screen for their standard | the gap list is what they are buying |
| 4 | Show the audit log after those three actions | this is what a surveyor asks about |
| 5 | Only then talk about price | |

## After the sale

| Task | Where |
|---|---|
| Keep a copy of every issued licence | `licences/` (gitignored — back it up elsewhere) |
| Note the machine code and expiry against the buyer | your own records |
| Send the release zip for their platform at each new version | releases page |
| Ask what they could not do | that is the next feature |

## What will go wrong

| Likely problem | Answer |
|---|---|
| "It says the licence is not signed by the key this build trusts" | they installed a licence issued with a different key pair — check which `init` produced the public key in that build |
| "The app opened as a demo after we paid" | the licence file was pasted incompletely, or the machine code does not match |
| "Our Marathi consent form reads oddly" | it was machine translated — have their staff correct it and load the sheet |
| "The surveyor wants the NABH wording exactly" | they must type or paste it; the app deliberately does not ship copyrighted text |
