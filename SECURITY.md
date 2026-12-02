# Security

**Version 1.0 · effective 3 December 2026**

## Reporting a vulnerability

Email **sohilmomin2000@gmail.com** with the version (shown in the app footer), what you did, and what happened. Please do not open a public issue for a security problem.

There is no bug bounty. There is an acknowledgement, and a fix if the report holds up.

## What the software is

An offline application. It makes no network calls, has no server, and stores everything on the machine it runs on. That removes a whole class of problems — there is no backend to breach, no API key to leak, no session to hijack — and leaves a different set.

## In scope

| Area | Why it matters |
|---|---|
| The licence check being bypassed to obtain a paid edition | it is a commercial control, and it is known to be bypassable — see below |
| A passphrase-protected store being readable without the passphrase | encryption at rest is a stated feature |
| The audit hash chain accepting an altered entry | the trail is meant to be tamper-evident |
| An imported backup file causing code execution or data loss | backups are JSON and are parsed |
| Cross-site scripting through a document field | fields are rendered into the DOM |

## Out of scope, by design

| Claim | Reality |
|---|---|
| "The licence cannot be cracked" | an Electron app can be unpacked and the check removed. The licence is a commercial control, not a security boundary. |
| "Encryption protects an unlocked machine" | it protects a stolen disk or a copied profile. An open, unlocked tab is readable. |
| "Roles stop a determined user" | the role gate is local. It stops a viewer editing by accident and records who did what. It does not stop someone with the machine and the developer tools. |

These are stated in the README as well, so nobody buys the software expecting otherwise.

## What we will do

Acknowledge within seven days. Tell you what we found. Fix what is ours to fix, and say plainly when something is a limit of the design rather than a bug.
