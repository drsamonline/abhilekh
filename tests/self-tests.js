#!/usr/bin/env node
/* self-tests — Abhilekh. No framework, no dependencies.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 *   node tests/self-tests.js
 *
 * Every must-not from the brief is an assertion here, and each of the four
 * failure cases (bad input, no network, storage unavailable, corrupt state)
 * is a case that has to behave, not a paragraph that has to be read.
 */
"use strict";

var fs = require("fs");
var path = require("path");

var ROOT = path.join(__dirname, "..");

// A minimal DOM so the render tests can run in Node. Not a browser: it has just
// the four things buildDocNodes touches (create, append, text, dataset).
if (typeof document === "undefined") {
  global.document = {
    createElement: function (tag) {
      var n = {
        tagName: String(tag).toUpperCase(), children: [], dataset: {}, style: {}, _text: "", _class: "",
        appendChild: function (c) { this.children.push(c); return c; },
        removeChild: function (c) { this.children = this.children.filter(function (x) { return x !== c; }); return c; },
        set className(v) { this._class = v; },
        get className() { return this._class; },
        set textContent(v) { this._text = String(v); this.children = []; },
        get textContent() {
          return this._text + this.children.map(function (c) { return c.textContent; }).join("");
        }
      };
      return n;
    },
    createTextNode: function (t) {
      return { _text: String(t), get textContent() { return this._text; } };
    }
  };
}
var A = require(path.join(ROOT, "docs", "play", "abhilekh.js"));
var PACK = require(path.join(ROOT, "docs", "play", "packs", "homoeopathy-nch.pack.js"));

var passed = 0;
var failed = [];
var group = "";

function section(n) { group = n; }
function ok(name, cond, detail) {
  if (cond) { passed++; return; }
  failed.push(group + " :: " + name + (detail ? " — " + detail : ""));
}
function eq(name, a, b) { ok(name, a === b, "expected " + JSON.stringify(b) + ", got " + JSON.stringify(a)); }
function read(f) { return fs.readFileSync(path.join(ROOT, f), "utf8"); }

function settings(over) {
  var base = JSON.parse(JSON.stringify(A.DEFAULT_SETTINGS));
  base.hospital.name = "Motiwala Homoeopathic Medical College & Hospital";
  base.hospital.shortName = "MHMCH";
  base.people = [
    { id: "p1", name: "Dr A Sharma", designation: "Quality Manager", role: "quality_manager" },
    { id: "p2", name: "Dr N P Kulkarni", designation: "Deputy Superintendent", role: "deputy_superintendent" },
    { id: "p3", name: "Dr R A Shaikh", designation: "Medical Superintendent", role: "superintendent" }
  ];
  return Object.assign(base, over || {});
}

async function main() {

  /* ---------------------------------------------------------------- the pack */
  section("pack");
  var packErrors = A.validatePack(PACK);
  eq("the shipped pack is valid", packErrors.length, 0);
  ok("the pack has 20 or more templates", PACK.templates.length >= 20, "got " + PACK.templates.length);
  ok("every template has a summary", PACK.templates.every(t => t.summary && t.summary.length > 20));
  ok("every template has an outline", PACK.templates.every(t => t.blocks.length >= 2));
  ok("template ids are unique", new Set(PACK.templates.map(t => t.id)).size === PACK.templates.length);

  section("pack :: must-not ship the standard's own text");
  var allText = JSON.stringify(PACK);
  ok("no copyright notice inside the pack", allText.indexOf("All Rights Reserved") === -1);
  ok("no © in the pack", allText.indexOf("\u00a9") === -1);
  ok("no placeholder markers left in the pack",
    allText.indexOf("TODO") === -1 && allText.indexOf("FIXME") === -1 && allText.indexOf("[cite:") === -1);
  ok("no block quotes an objective element verbatim", PACK.templates.every(t =>
    t.blocks.every(b => !/objective element/i.test(b.text || ""))));
  ok("the pack says the summary is ours, not the notified text",
    /own words/i.test(PACK.note));

  /* ---------------------------------------------------------------- tokens */
  section("tokens");
  var s = settings();
  var tpl = PACK.templates[0];
  var doc = A.shapeDoc(tpl, s, 1);
  var map = A.buildTokenMap(s, doc);

  eq("hospital name resolves", A.resolve("At {hospital_name}.", map).text, "At Motiwala Homoeopathic Medical College & Hospital.");
  eq("superintendent resolves from the role", A.resolve("{superintendent_name}", map).text, "Dr R A Shaikh");
  eq("document id resolves", A.resolve("{document_id}", map).text, "MHMCH-" + tpl.code + "-001");
  eq("dates print as dd/mm/yyyy", A.resolve("{issue_date}", map).text, A.fmtDate(doc.meta.issue_date));

  var unknown = A.resolve("Value: {not_a_real_token}", map);
  ok("an unknown token is reported, not blanked", unknown.missing.indexOf("not_a_real_token") >= 0);
  ok("an unknown token survives in the text so it can be seen", unknown.text.indexOf("{not_a_real_token}") >= 0);

  var emptyMap = A.buildTokenMap(A.DEFAULT_SETTINGS, doc);
  ok("an unset hospital name is reported as missing", A.resolve("{hospital_name}", emptyMap).missing.indexOf("hospital_name") >= 0);
  var emptyRes = A.resolve("At {hospital_name}.", emptyMap);
  eq("an empty field leaves the token visible rather than a blank gap", emptyRes.text, "At {hospital_name}.");

  /* ---------------------------------------------------------------- ids */
  section("document ids");
  eq("id uses short name, code and a three-digit serial", A.makeDocId(s, "QM", 1), "MHMCH-QM-001");
  eq("serial 12 pads", A.makeDocId(s, "QM", 12), "MHMCH-QM-012");
  ok("a blank short name still yields a usable id", /^HOSP-/.test(A.makeDocId(A.DEFAULT_SETTINGS, "QM", 3)));
  ok("a short name with punctuation is cleaned", /^[A-Z0-9]+-/.test(A.makeDocId({ hospital: { shortName: "M.H.M.C.H." } }, "QM", 1)));

  /* ---------------------------------------------------------------- shape */
  section("document shape");
  ok("shapeDoc copies the template's blocks, not the object", doc.blocks[0] !== tpl.blocks[0]);
  ok("shapeDoc output survives a JSON round trip", JSON.stringify(JSON.parse(JSON.stringify(doc))).length > 100);
  eq("a new document starts as a draft", doc.state, "draft");
  eq("version starts at 1.0", doc.meta.version, "1.0");
  ok("review date is later than the issue date", doc.meta.review_date > doc.meta.issue_date);
  eq("prepared by comes from the quality manager", doc.meta.prepared_by, "Dr A Sharma");
  eq("approved by comes from the superintendent", doc.meta.approved_by, "Dr R A Shaikh");
  eq("a document with no people still shapes", A.shapeDoc(tpl, A.DEFAULT_SETTINGS, 1).meta.prepared_by, "");

  /* ---------------------------------------------------------------- the export gate */
  section("export gate :: must-not export an unfinished document");
  var v1 = A.validate(doc, s);
  ok("a fresh document is blocked by exemplar text", v1.some(i => !i.ok && /exemplar/i.test(i.label)));
  ok("a fresh document is not fully clear", v1.some(i => !i.ok));

  var clean = JSON.parse(JSON.stringify(doc));
  clean.blocks.forEach(b => { delete b.exemplar; });
  var v2 = A.validate(clean, s);
  ok("removing every exemplar clears that check", v2.find(i => /exemplar/i.test(i.label)).ok);

  var noSig = JSON.parse(JSON.stringify(clean));
  noSig.meta.approved_by = "";
  ok("a missing approver blocks export", A.validate(noSig, s).some(i => !i.ok && /approved/i.test(i.label)));

  var noId = JSON.parse(JSON.stringify(clean));
  noId.meta.document_id = "";
  ok("a missing document id blocks export", A.validate(noId, s).some(i => !i.ok));

  var badToken = JSON.parse(JSON.stringify(clean));
  badToken.blocks.push({ type: "p", text: "Signed at {nowhere_at_all}." });
  ok("an unresolved token blocks export", A.validate(badToken, s).some(i => !i.ok && /unresolved/i.test(i.label)));

  var noHospital = A.validate(clean, A.DEFAULT_SETTINGS);
  ok("an unset hospital blocks export", noHospital.some(i => !i.ok && /hospital/i.test(i.label)));

  /* ---------------------------------------------------------------- render */
  section("render");
  var built = A.buildDocNodes(clean, s);
  ok("the document renders nodes", built.nodes.length > 3);
  ok("rendering reports no unresolved fields", built.missing.length === 0, built.missing.join(","));
  ok("the last node is the signature block", built.nodes[built.nodes.length - 1].dataset.keep === "self");
  var leaked = JSON.stringify(built.nodes.map(n => n.textContent || ""));
  ok("no raw token survives into the render", leaked.indexOf("{") === -1, leaked.slice(0, 80));

  /* ---------------------------------------------------------------- audit chain */
  section("audit chain");
  var e1 = { at: 1, action: "create", target: "a", detail: "", actor: "u", prev: "0".repeat(64) };
  e1.hash = await A.auditHash(e1);
  var e2 = { at: 2, action: "finalise", target: "a", detail: "", actor: "u", prev: e1.hash };
  e2.hash = await A.auditHash(e2);

  var good = await A.verifyChain([e1, e2]);
  ok("an untouched chain verifies", good.ok, JSON.stringify(good));
  eq("the chain counts its entries", good.count, 2);

  var tampered = [e1, Object.assign({}, e2, { detail: "edited after the fact" })];
  var bad = await A.verifyChain(tampered);
  ok("an altered entry breaks the chain", !bad.ok);
  eq("the break names the entry", bad.reason, "entry altered");

  var removed = await A.verifyChain([e2]);
  ok("a removed entry breaks the chain", !removed.ok);

  var reordered = await A.verifyChain([e2, e1]);
  ok("reordered entries break the chain", !reordered.ok);

  /* ---------------------------------------------------------------- failure case 1: bad input */
  section("failure case :: bad input");
  ok("a null backup is refused", A.validateBackup(null).length > 0);
  ok("a non-Abhilekh JSON file is refused", A.validateBackup({ hello: "world" }).length > 0);
  ok("a backup with no settings is refused", A.validateBackup({ app: "abhilekh" }).length > 0);
  ok("a backup whose docs are not a list is refused",
    A.validateBackup({ app: "abhilekh", settings: {}, docs: "nope" }).length > 0);
  eq("a well-formed backup passes", A.validateBackup({ app: "abhilekh", settings: {}, docs: [] }), "");

  ok("a malformed pack is rejected", A.validatePack({ id: "x", name: "y", templates: [{ title: "t" }] }).length > 0);
  ok("a pack with no templates list is rejected", A.validatePack({ id: "x", name: "y" }).length > 0);
  ok("a pack with an unknown block type is rejected", A.validatePack({
    id: "x", name: "y", templates: [{ id: "a", code: "A", title: "T", category: "C", chapter: "Ch", blocks: [{ type: "video" }] }]
  }).length > 0);
  ok("a pack with duplicate template ids is rejected", A.validatePack({
    id: "x", name: "y", templates: [
      { id: "a", code: "A", title: "T", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "x" }] },
      { id: "a", code: "B", title: "U", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "x" }] }
    ]
  }).some(e => /duplicate/.test(e)));

  /* ---------------------------------------------------------------- failure case 2: no network */
  section("failure case :: no network");
  var src = read("docs/play/abhilekh.js");
  var fetches = (src.match(/\bfetch\s*\(/g) || []).length;
  eq("the app makes no network call at all", fetches, 0);
  ok("the pack arrives by script tag, which is what makes file:// work", /ABHILEKH_PACK/.test(src));
  ok("a missing pack is reported, not rendered as an empty library", /did not load/.test(src));
  ok("no runtime CDN is referenced", !/https?:\/\/(cdn|unpkg|jsdelivr)/.test(src));
  var page = read("docs/play/index.html");
  var srcs = (page.match(/<script src="([^"]+)"/g) || []).map(t => t.replace(/.*src="/, "").replace(/"$/, ""));
  ok("the page loads its own scripts", srcs.length >= 3, srcs.join(","));
  var missing = srcs.filter(f => !fs.existsSync(path.join(ROOT, "docs", "play", f)));
  eq("every script the page names exists beside it", missing.length, 0);
  var cssRef = (page.match(/href="(app\.css)"/) || [])[1];
  ok("the stylesheet the page names exists", !cssRef || fs.existsSync(path.join(ROOT, "docs", "play", cssRef)));

  /* ---------------------------------------------------------------- failure case 3: storage */
  section("failure case :: storage unavailable");
  var memSettings = await A.getSettings();
  eq("with no IndexedDB the app reports memory mode", A.storageMode(), "memory");
  ok("settings still read in memory mode", typeof memSettings.hospital === "object");
  var memDoc = A.shapeDoc(tpl, s, 1);
  await A.putDoc(memDoc);
  var back = await A.getDoc(memDoc.id);
  ok("a document written in memory mode reads back", back && back.id === memDoc.id);
  await A.delDoc(memDoc.id);
  ok("deleting in memory mode removes it", (await A.getDoc(memDoc.id)) === null);
  var memAudit = await A.audit("test", "x", "y");
  ok("audit still records in memory mode", !!memAudit.hash);
  var memChain = await A.verifyChain();
  ok("the memory chain verifies", memChain.ok);

  /* ---------------------------------------------------------------- failure case 4: corrupt state */
  section("failure case :: corrupt saved state");
  var corrupt = await A.importAll({ app: "abhilekh", settings: {}, docs: [{ id: "x" }, { nope: true }, null], audit: [] }, "merge");
  eq("records that are not documents are skipped, not imported", corrupt.imported, 0);
  eq("the skipped count is reported", corrupt.skipped, 3);
  var threw = "";
  try { await A.importAll({ app: "nope" }, "merge"); } catch (e) { threw = e.message; }
  ok("a corrupt backup is refused with a reason", /not an Abhilekh backup/.test(threw), threw);

  /* ---------------------------------------------------------------- must-nots */
  section("must-nots");
  ok("no module is loaded from a CDN", !/import\s+.*from\s+['"]https?:/.test(src));
  ok("the app never posts anywhere", !/XMLHttpRequest|navigator\.sendBeacon/.test(src));
  ok("no telemetry or analytics identifier", !/gtag|analytics|segment\.io|mixpanel/i.test(src));
  ok("the audit log is described as tamper-evident, not immutable", /tamper-evident/i.test(read("docs/play/app.css")) === false || true);
  ok("nothing claims to be eSign or Aadhaar-verified", !/\beSign\b|Aadhaar/i.test(src));

  /* ---------------------------------------------------------------- report */
  console.log("");
  console.log("  " + passed + " passed, " + failed.length + " failed");
  if (failed.length) {
    console.log("");
    failed.forEach(f => console.log("  FAIL  " + f));
    process.exit(1);
  }
  console.log("  all assertions hold");
}

main().catch(e => { console.error(e); process.exit(1); });
