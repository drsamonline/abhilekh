/* print-kit.test.js — the markdown path out of abhilekh.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Run: node tests/print-kit.test.js
 *
 * The serialiser cases need nothing. The PDF cases need print-kit and typst;
 * without them they are SKIPPED and said so, never counted as passed — the
 * same rule print-kit's own suite follows.
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { blocksToMarkdown, documentToMarkdown, inline } from "../tools/blocks-to-markdown.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const PACKS = path.join(ROOT, "desktop", "app", "packs");

let pass = 0, fail = 0, skip = 0;
const ok = (name, cond, detail) => {
  if (cond) { pass++; console.log("PASS  " + name); }
  else { fail++; console.log("FAIL  " + name + (detail ? "  — " + detail : "")); }
};
const skipped = (name, why) => { skip++; console.log("SKIP  " + name + "  — " + why); };
const eq = (name, got, want) =>
  ok(name, got === want, "got " + JSON.stringify(got) + " want " + JSON.stringify(want));
const throws = (name, fn) => {
  try { fn(); ok(name, false, "did not throw"); }
  catch (e) { ok(name, true); }
};

/* ---------------------------------------------------------------- the blocks */

eq("an h2 becomes a heading", blocksToMarkdown([{ type: "h2", text: "Scope" }]), "## Scope\n");
eq("a p becomes a paragraph", blocksToMarkdown([{ type: "p", text: "Admission is recorded." }]), "Admission is recorded.\n");
eq("a list becomes dashes", blocksToMarkdown([{ type: "list", items: ["one", "two"] }]), "- one\n- two\n");
eq("empty list items are dropped, not printed as blanks", blocksToMarkdown([{ type: "list", items: ["one", "", "  "] }]), "- one\n");
eq(
  "evidence becomes a blockquote with the lead-in the browser prints",
  blocksToMarkdown([{ type: "evidence", text: "Evidence: displayed scope, register." }]),
  "> **Evidence.** displayed scope, register.\n"
);
eq(
  "a table becomes a table",
  blocksToMarkdown([{ type: "table", cols: ["A", "B"], rows: [["1", "2"]] }]),
  "| A | B |\n| --- | --- |\n| 1 | 2 |\n"
);
eq(
  "a row shorter than the header is padded, not left ragged",
  blocksToMarkdown([{ type: "table", cols: ["A", "B", "C"], rows: [["1"]] }]),
  "| A | B | C |\n| --- | --- | --- |\n| 1 |  |  |\n"
);
eq(
  "a repeater table with no rows keeps its shape",
  blocksToMarkdown([{ type: "table", cols: ["Sr.", "Name"], rows: [] }]),
  "| Sr. | Name |\n| --- | --- |\n|   |   |\n"
);
eq(
  "a pipe in a cell is escaped, so the column count holds",
  blocksToMarkdown([{ type: "table", cols: ["A"], rows: [["x | y"]] }]).split("\n")[2],
  "| x \\| y |"
);
eq(
  "a newline inside a cell does not split the row",
  blocksToMarkdown([{ type: "table", cols: ["A"], rows: [["x\ny"]] }]).split("\n").length,
  4 // three table lines plus the trailing newline
);
eq("markdown metacharacters in text are escaped", inline("a *b* _c_ `d`"), "a \\*b\\* \\_c\\_ \\`d\\`");
throws("an unknown block type throws rather than vanishing", () =>
  blocksToMarkdown([{ type: "figure", src: "x" }])
);
eq("no blocks is an empty string, not a stray newline", blocksToMarkdown([]), "");

/* --------------------------------------------------------------- token pass */

eq(
  "a {{token}} is resolved when the caller supplies the map",
  blocksToMarkdown([{ type: "p", text: "{{hospital}} keeps this." }], {
    transform: (s) => s.replace("{{hospital}}", "Sarvam Clinic"),
  }),
  "Sarvam Clinic keeps this.\n"
);
eq(
  "an unresolved {{token}} stays visible",
  blocksToMarkdown([{ type: "p", text: "{{hospital}} keeps this." }]),
  "{{hospital}} keeps this.\n"
);

/* ------------------------------------------------------------- Hindi pass */

eq(
  "lang=hi picks text_hi where it exists",
  blocksToMarkdown([{ type: "h2", text: "Scope", text_hi: "दायरा" }], { lang: "hi" }),
  "## दायरा\n"
);
eq(
  "lang=hi falls back to English rather than printing a gap",
  blocksToMarkdown([{ type: "h2", text: "Scope" }], { lang: "hi" }),
  "## Scope\n"
);

/* ------------------------------------------------------------ whole document */

eq(
  "a document carries its title, code and body",
  documentToMarkdown({ title: "Policy", code: "AAC-01", category: "Policy", chapter: "AAC", blocks: [{ type: "p", text: "x" }] }),
  "# Policy\n\n_AAC-01 · Policy · Chapter AAC_\n\nx\n"
);

/* ------------------------------------------------------- every pack, every template */

const files = fs.readdirSync(PACKS).filter((f) => f.endsWith(".pack.js"));
let templates = 0, blocks = 0, packs = 0, lost = 0;
for (const f of files) {
  const src = fs.readFileSync(path.join(PACKS, f), "utf8");
  if (!src.includes("var PACK = ")) continue; // a dataset, not a standard pack
  const pk = require(path.join(PACKS, f));
  packs++;
  for (const t of pk.templates) {
    templates++;
    const md = documentToMarkdown(t);
    const want = (t.blocks || []).filter((b) => {
      if (b.type === "h2" || b.type === "p" || b.type === "evidence") return String(b.text || "").trim();
      if (b.type === "list") return (b.items || []).some((i) => String(i || "").trim());
      if (b.type === "table") return (b.cols || []).length;
      return false;
    }).length;
    blocks += (t.blocks || []).length;
    const headings = (md.match(/^## /gm) || []).length;
    const quotes = (md.match(/^> \*\*Evidence\.\*\* /gm) || []).length;
    const tables = (md.match(/^\| --- /gm) || []).length;
    const lists = (md.match(/^- /gm) || []).length;
    const paras = md.split("\n\n").filter((s) => s && !/^#|^_|^- |^\||^> /.test(s)).length;
    const rendered = headings + quotes + tables + (lists ? 1 : 0) + paras;
    if (!md.trim()) { lost++; ok("template " + t.id + " produced markdown", false, "empty"); continue; }
    if (rendered < want) { lost++; ok("template " + t.id + " kept every block", false, rendered + " < " + want); }
  }
}
ok(
  "every standard pack serialises (" + packs + " packs, " + templates + " templates, " + blocks + " blocks, " + lost + " lost)",
  lost === 0 && templates > 0
);

/* ----------------------------------------------------------------- the PDF */

const KIT = process.env.PRINT_KIT || path.join(ROOT, "..", "Print-kit", "print-kit.js");
const TYPST = process.env.PRINT_KIT_TYPST || path.join(ROOT, "bin", "typst");
const haveKit = fs.existsSync(KIT);
const Print = haveKit ? require(path.resolve(KIT)) : null;
const haveTypst = Print ? Print.check().ok : false;

if (!haveKit) skipped("a real PDF renders", "print-kit not found at " + KIT);
else if (!haveTypst) skipped("a real PDF renders", "typst not found (set PRINT_KIT_TYPST)");
else {
  const pk = require(path.join(PACKS, "nabh-6.pack.js"));
  const t = pk.templates[0];
  const md = documentToMarkdown(t);
  const { pdf } = Print.render(md, { size: "a4", title: t.title, header: pk.short });
  ok("a real PDF renders", pdf.slice(0, 5).toString() === "%PDF-", "not a PDF");
  ok("and it is more than a header", pdf.length > 5000, pdf.length + " bytes");
  ok("page count comes from typst, not a guess", Print.pageCount(md, { size: "a4" }) >= 1);
  const again = Print.render(md, { size: "a4", title: t.title, header: pk.short }).pdf;
  ok("the same document twice is the same bytes", Buffer.compare(pdf, again) === 0);
}

console.log("\n  " + pass + " passed, " + fail + " failed, " + skip + " skipped");
process.exit(fail ? 1 : 0);
