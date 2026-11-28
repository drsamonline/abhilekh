# User guide

## First run

Open **Settings → Hospital** and fill the identity block. Name, short name and registration number appear on every page header and in document IDs.

Then **Settings → People**. Add everyone who signs a document and give each one a role. The roles that fill tokens are Superintendent, Deputy Superintendent, Principal, Nursing Superintendent, Quality Manager and Chief Pharmacist. Two people can hold the same role only if you intend the first match to win — one role, one person.

Departments, committees and licences come next. Committees are worth the effort: the committee file template pulls the chairperson and secretary from here.

## Creating a document

**Library** → choose a template → **Use**.

The document arrives with its identifier already numbered (for example `MHMCH-QM-001`), today's date as the issue date and a review date twelve months out.

## Writing it

Click any line to edit. Section headings are editable too.

Insert a merge field by clicking into a line and choosing from the **Insert** menus. `{hospital_name}` and the person tokens resolve at render time, so a change of superintendent updates every document that has not been finalised.

Orange blocks are exemplar text. Editing one clears the marker. Any marker left standing blocks export.

Tables: use **+ row**, **− row** and **+ column**. Column headings are editable.

## Finalising

**Finalise** runs the checks:

- hospital name set
- document ID, version and dates complete
- prepared, reviewed and approved by named
- every merge field resolves
- no exemplar text left
- the document has content

All six must pass. The document then locks and moves to preview.

## Printing

**Preview** shows true A4 pages. **Print / Save PDF** opens the browser dialog.

Choose A4, margins **None**, and switch off the browser's own headers and footers — otherwise they double up with the document's.

Chrome and Edge give the cleanest output. Firefox is close.

## Backup

**Settings → Data → Download backup** writes one JSON file with settings, documents and the audit log.

Restore with **Restore from file**. Choose replace or merge when prompted. Merge keeps existing documents and adds the rest.

Do this weekly. Clearing the browser's site data deletes everything, and there is no server to recover from.

## Audit

**Settings → Data → Verify chain** recomputes the hash chain. If an entry was altered or removed, the check names the date it broke.
