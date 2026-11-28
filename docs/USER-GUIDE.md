# User guide

## First run

Open the app. **Settings → Hospital** first: name, short name, address, registration and accreditation numbers. The short name is what goes into document IDs, so keep it short and stable — `MHMCH`, not `MOTIWALA HOMOEOPATHIC MEDICAL COLLEGE AND HOSPITAL`.

Then **Settings → People**. Add everyone who signs a document and give each one a role. Only these roles fill tokens: Superintendent, Deputy Superintendent, Principal, Nursing Superintendent, Quality Manager, Chief Pharmacist. One person per role — the first match wins.

Departments, committees and licences follow. Committees are worth the effort: the committee file template reads the chairperson and secretary from here.

## Creating a document

**Library** → choose a template → **Use**.

It arrives numbered (`MHMCH-QM-001`), dated today, with a review date twelve months out and the signature block already filled from the people you entered.

## Writing it

Click any line to edit. Section headings are editable too.

Put the cursor in a line, then choose a field from the **Insert** menus. `{hospital_name}` and the person tokens resolve when the page renders, so a change of superintendent updates every document that has not been finalised.

Orange blocks are exemplar text. Editing one clears the marker. Any marker left standing blocks export — that is the point of it.

Tables: **+ row**, **− row**, **+ column**. Column headings are editable.

## Finalising

**Finalise** runs six checks:

- hospital name set
- document ID, version and dates complete
- prepared, reviewed and approved by named
- every merge field resolves
- no exemplar text left
- the document has content

All six must pass. The document then locks.

## Printing

**Preview** shows true A4. **Print / Save PDF** opens the browser dialog: choose A4, margins **None**, and switch off the browser's own headers and footers, or they double up with the document's.

Chrome and Edge give the cleanest output. Firefox is close.

## Backup

**Settings → Data → Download backup** writes one JSON file with settings, documents and the audit log. Restore with **Restore from file**; choose replace or merge when prompted.

Do it weekly. Clearing the browser's site data deletes everything and there is no server to recover from.

## When the app says it is not saving

A private window, a storage-blocked browser or a full disk puts the app into memory mode. It still works, but the work disappears when the tab closes. Export a backup before you close it, or open a normal window.
