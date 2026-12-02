# Privacy

**Version 1.0 · effective 3 December 2026 · owner: Dr Sohil Momin**

This describes what the Abhilekh software does with data. It is a description of the code, not a claim of compliance with any law. Whether your use of it complies with the Digital Personal Data Protection Act, 2023 is a question for your institution and its counsel.

## The short version

The software makes no network calls. Your documents stay on the machine where you typed them.

## What is stored, and where

| What | Where | Who can read it |
|---|---|---|
| Hospital profile, people, departments, committees, licences | The browser's IndexedDB, or the desktop app's own data folder | Anyone with that user account on that machine |
| Documents, their versions and states | same | same |
| The audit log | same | same |
| Licence file you paste in | same | same |

Nothing is uploaded. There is no account, no sync, no telemetry, no crash reporting, no analytics, and no server of ours to receive anything.

## What leaves the machine

Only what you send yourself:

- **Backups** — Settings → Data → Download backup writes a JSON file to your downloads. Where it goes after that is your choice.
- **Printed documents** — printing or saving a PDF puts the file wherever you point the printer dialog.
- **Links you click** — the app links to its own repository; clicking opens your browser.

## Passphrase

If you set one (Settings → Data), records are encrypted with AES-256-GCM before they are written, with a key derived from your passphrase in the browser. The passphrase is never stored. Lose it and the data cannot be recovered by anyone, including us.

## Erasing

| To erase | Do this |
|---|---|
| One document | open it, delete it from the document screen |
| Everything | Settings → Data → Delete everything |
| Everything, including settings | clear site data for the app in your browser, or delete the desktop app's data folder (Help → Where is my data?) |

Uninstalling the desktop app deletes its data folder. Export a backup first if you want to keep it.

## If you handle patient data

The software can hold patient records if you type them in — a case record, a consent form, a medico-legal register. In that case **your hospital is the Data Fiduciary**, not the software's author. The obligations in Chapter II of the DPDP Act 2023 (general obligations of a Data Fiduciary under s.8, the rights of Data Principals under ss.11–14, and breach notification under s.33) fall on the institution that decides what is collected and why.

What the software does to help: keeps the data on the machine, encrypts it at rest if you set a passphrase, records who changed what in a hash-chained audit log, and exports everything on request.

What it cannot do: control who has physical access to that machine, or stop a colleague using your unlocked session.

## Children

The software is not directed at children and collects nothing from anyone.

## Contact

sohilmomin2000@gmail.com
