#!/usr/bin/env node
/* templates.test.js — every template, taken all the way to "ready to print".
 *
 * For each template in each pack: build a document, replace the exemplar text the
 * way an editor would, and ask the export gate whether it would let it through.
 * A template that cannot pass its own gate is a content defect, not a user error.
 *
 *   node tests/templates.test.js
 */
"use strict";
const fs = require("fs");
const path = require("path");
const ROOT = path.join(__dirname, "..");
const A = require(path.join(ROOT, "docs", "play", "abhilekh.js"));

const settings = JSON.parse(JSON.stringify(A.DEFAULT_SETTINGS));
settings.hospital = Object.assign(settings.hospital, {
  name: "Motiwala Homoeopathic Medical College & Hospital", shortName: "MHMCH",
  address: "Malegaon, Nashik", phone: "02554 123456", email: "office@example.org",
  regNo: "MH/CE/2024/001", accNo: "NCH-MES-2026-118", standardLabel: "NCH MES 2024"
});
settings.people = [
  { id: "p1", name: "Dr A Sharma", designation: "Quality Manager", role: "quality_manager" },
  { id: "p2", name: "Dr B Patil", designation: "Deputy Superintendent", role: "deputy_superintendent" },
  { id: "p3", name: "Dr C Rao", designation: "Medical Superintendent", role: "superintendent" }
];
settings.departments = [{ id: "d1", name: "Pharmacy" }];
settings.committees = [{ id: "c1", name: "Quality and Safety Committee", chair: "Dr C Rao", secretary: "Dr A Sharma", frequency: "Monthly", members: [{ name: "Dr C Rao", designation: "MS", role: "Chairperson" }] }];

const files = fs.readdirSync(path.join(ROOT, "docs", "play", "packs"))
  .filter(f => f.endsWith(".pack.js"))
  .filter(f => fs.readFileSync(path.join(ROOT, "docs", "play", "packs", f), "utf8").includes("var PACK = "));

let pass = 0, fail = 0, blocks = 0;
const failures = [];

for (const file of files) {
  const pack = require(path.join(ROOT, "docs", "play", "packs", file));
  for (const t of pack.templates) {
    blocks += t.blocks.length;
    const doc = A.shapeDoc(t, settings, 1, pack.id);
    // fields a person fills on the first screen
    if (!doc.meta.department) doc.meta.department = "Pharmacy";
    // an editor replaces the sample text; the placeholder marker goes with it
    doc.blocks.forEach(b => {
      delete b.exemplar;
      if (b.type === "evidence" && !String(b.text || "").trim()) b.text = "Evidence recorded.";
      if (b.type === "p" && !String(b.text || "").trim()) b.text = "Written.";
      if (b.type === "h2" && !String(b.text || "").trim()) b.text = "Section";
    });
    const issues = A.validate(doc, settings);
    const bad = issues.filter(i => !i.ok);
    if (bad.length) { fail++; failures.push({ pack: pack.id, id: t.id, title: t.title, why: bad.map(b => b.label) }); }
    else pass++;
  }
}

console.log("\n  templates taken to print-ready: " + pass + " passed, " + fail + " failed");
console.log("  blocks examined: " + blocks + "\n");
failures.slice(0, 25).forEach(f => console.log("  FAIL " + f.pack + "/" + f.id + " (" + f.title + ")\n       " + f.why.join("\n       ")));
if (failures.length > 25) console.log("  … " + (failures.length - 25) + " more");
process.exit(fail ? 1 : 0);
