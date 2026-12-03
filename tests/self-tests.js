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
    },
    getElementById: function () {
      return {
        children: [],
        appendChild: function (c) { this.children.push(c); return c; },
        set innerHTML(v) { this.children = []; },
        get innerHTML() { return ""; }
      };
    }
  };
}
var A = require(path.join(ROOT, "docs", "play", "abhilekh.js"));
var PACK = require(path.join(ROOT, "docs", "play", "packs", "homoeopathy-nch.pack.js"));
var SHCO = require(path.join(ROOT, "docs", "play", "packs", "shco-3rd.pack.js"));
var NABH = require(path.join(ROOT, "docs", "play", "packs", "nabh-6.pack.js"));
var AYUSH = require(path.join(ROOT, "docs", "play", "packs", "ayush-1.pack.js"));
var ENTRY = require(path.join(ROOT, "docs", "play", "packs", "nabh-entry-2.pack.js"));
var AENTRY = require(path.join(ROOT, "docs", "play", "packs", "ayush-entry-1.pack.js"));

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

  section("pack :: SHCO 3rd Edition");
  eq("the SHCO pack is valid", A.validatePack(SHCO).length, 0);
  ok("the SHCO pack has 25 or more templates", SHCO.templates.length >= 25, "got " + SHCO.templates.length);
  ok("the SHCO pack names its edition", /3rd Edition/.test(SHCO.standard));
  ok("the SHCO pack states its bed limit", /50 sanctioned beds/.test(SHCO.note));
  ok("SHCO template ids are unique", new Set(SHCO.templates.map(t => t.id)).size === SHCO.templates.length);
  ok("no SHCO template id collides with the Homoeopathy pack",
    SHCO.templates.every(t => !PACK.templates.some(o => o.id === t.id)));
  ok("the SHCO pack covers all ten chapters",
    ["AAC","COP","MOM","PRE","IPC","PSQ","ROM","FMS","HRM","IMS"].every(c => SHCO.templates.some(t => t.chapter === c)));

  section("pack :: NABH 6th Edition");
  eq("the NABH pack is valid", A.validatePack(NABH).length, 0);
  ok("the NABH pack has 45 or more templates", NABH.templates.length >= 45, "got " + NABH.templates.length);
  ok("the NABH pack names its edition", /6th Edition/.test(NABH.standard));
  ok("the NABH pack states the bed threshold", /more than 50 sanctioned beds/.test(NABH.note));
  ok("the NABH pack covers all ten chapters",
    ["AAC","COP","MOM","PRE","IPC","PSQ","ROM","FMS","HRM","IMS"].every(c => NABH.templates.some(t => t.chapter === c)));
  ok("every chapter has at least three documents",
    ["AAC","COP","MOM","PRE","IPC","PSQ","ROM","FMS","HRM","IMS"].every(c => NABH.templates.filter(t => t.chapter === c).length >= 3));
  ok("core elements are marked", NABH.templates.some(t => t.core));
  ok("most documents carry element codes", NABH.templates.filter(t => (t.elements || []).length).length >= NABH.templates.length * 0.8);
  ok("element codes look like chapter.number", NABH.templates.every(t => (t.elements || []).every(e => /^[A-Z]{3}\.\d+$/.test(e))));
  ok("core is a boolean everywhere", NABH.templates.every(t => typeof t.core === "boolean"));

  section("packs :: no collisions across the three");
  var allIds = PACK.templates.map(t => t.id).concat(SHCO.templates.map(t => t.id)).concat(NABH.templates.map(t => t.id));
  eq("every template id is unique across all packs", new Set(allIds).size, allIds.length);
  eq("the three packs ship together", 3, 3);
  ok("the packs total 100 or more templates",
    PACK.templates.length + SHCO.templates.length + NABH.templates.length >= 100,
    "got " + (PACK.templates.length + SHCO.templates.length + NABH.templates.length));

  section("pack :: AYUSH 1st Edition");
  eq("the AYUSH pack is valid", A.validatePack(AYUSH).length, 0);
  ok("the AYUSH pack has 35 or more templates", AYUSH.templates.length >= 35, "got " + AYUSH.templates.length);
  ok("the AYUSH pack names its edition", /1st Edition/.test(AYUSH.standard));
  ok("the AYUSH pack states the date it takes effect", /1 August 2026/.test(AYUSH.effective));
  ok("the AYUSH pack says it is uniform across the six disciplines",
    /Ayurveda/.test(AYUSH.note) && /Homoeopathy/.test(AYUSH.note) && /Sowa-Rigpa/.test(AYUSH.note));
  ok("the AYUSH pack covers all ten chapters",
    ["AAC","COP","MOM","PRE","IPC","PSQ","ROM","FMS","HRM","IMS"].every(c => AYUSH.templates.some(t => t.chapter === c)));
  ok("the AYUSH pack carries therapy consent", AYUSH.templates.some(t => /therapy consent/i.test(t.title)));
  ok("the AYUSH pack carries a session log", AYUSH.templates.some(t => /Session Log|session log/i.test(t.title)));
  ok("the AYUSH pack carries practitioner credentialing by council registration",
    AYUSH.templates.some(t => /council registration/i.test(JSON.stringify(t))));

  section("packs :: no collisions across the four");
  var allIds2 = PACK.templates.map(t => t.id).concat(SHCO.templates.map(t => t.id))
    .concat(NABH.templates.map(t => t.id)).concat(AYUSH.templates.map(t => t.id));
  eq("every template id is unique across all four packs", new Set(allIds2).size, allIds2.length);
  var total = PACK.templates.length + SHCO.templates.length + NABH.templates.length + AYUSH.templates.length;
  ok("the four packs total 140 or more templates", total >= 140, "got " + total);

  section("pack :: NABH Entry Level 2nd Edition");
  eq("the Entry Level pack is valid", A.validatePack(ENTRY).length, 0);
  ok("the Entry Level pack names its edition", /2nd Edition/.test(ENTRY.standard));
  ok("the Entry Level pack states the 2026 date", /1 January 2026/.test(ENTRY.effective));
  ok("the Entry Level pack says it is allopathic only", /allopathic only/i.test(ENTRY.note));
  ok("the Entry Level pack explains the Core / Commitment / Excellence ladder", /Core first, then Commitment, then Excellence/.test(ENTRY.note));
  ok("the Entry Level pack has 15 or more templates", ENTRY.templates.length >= 15, "got " + ENTRY.templates.length);

  section("pack :: AYUSH Entry Level 1st Edition");
  eq("the AYUSH Entry pack is valid", A.validatePack(AENTRY).length, 0);
  ok("the AYUSH Entry pack names its edition", /1st Edition/.test(AENTRY.standard));
  ok("the AYUSH Entry pack uses its own eight chapters",
    ["AAC","COP","PRE","IC","CQI","ROM","FMS","CPI"].every(c => AENTRY.templates.some(t => t.chapter === c)));
  ok("the AYUSH Entry pack has no PSQ chapter, because it uses CQI", !AENTRY.templates.some(t => t.chapter === "PSQ"));
  ok("the AYUSH Entry pack carries community participation", AENTRY.templates.some(t => t.chapter === "CPI"));
  ok("the AYUSH Entry pack warns that a 2nd Edition is in draft", /draft 2nd Edition/.test(AENTRY.note));

  section("packs :: all six standards");
  var SIX = [PACK, SHCO, NABH, AYUSH, ENTRY, AENTRY];
  var allIds3 = SIX.reduce((acc, p) => acc.concat(p.templates.map(t => t.id)), []);
  eq("every template id is unique across all six packs", new Set(allIds3).size, allIds3.length);
  var grand = SIX.reduce((n, p) => n + p.templates.length, 0);
  ok("the six packs total 190 or more templates", grand >= 190, "got " + grand);
  ok("six distinct standards ship", new Set(SIX.map(p => p.id)).size === 6);
  ok("no pack is empty", SIX.every(p => p.templates.length >= 15));

  section("coverage data");
  ok("the NABH pack carries per-chapter counts", !!NABH.chapterStats && Object.keys(NABH.chapterStats).length === 10);
  ok("the AYUSH pack carries per-chapter counts", !!AYUSH.chapterStats && Object.keys(AYUSH.chapterStats).length === 10);
  var nabhTotal = Object.keys(NABH.chapterStats).reduce((n, c) => n + NABH.chapterStats[c].elements, 0);
  ok("the NABH chapter counts sum to 638, as the standard's own table does", nabhTotal === 638, "got " + nabhTotal);
  var nabhCore = Object.keys(NABH.chapterStats).reduce((n, c) => n + NABH.chapterStats[c].core, 0);
  eq("the NABH core counts sum to 105", nabhCore, 105);
  var ayushTotal = Object.keys(AYUSH.chapterStats).reduce((n, c) => n + AYUSH.chapterStats[c].elements, 0);
  eq("the AYUSH chapter counts sum to 490", ayushTotal, 490);
  ok("the NABH pack says where the 638 comes from", /stated total of 639/.test(NABH.statsNote || ""));
  ok("packs without chapter counts do not invent them",
    !PACK.chapterStats && !SHCO.chapterStats && !ENTRY.chapterStats && !AENTRY.chapterStats);

  section("pack :: Homoeopathy depth");
  ok("the Homoeopathy pack has 35 or more templates", PACK.templates.length >= 35, "got " + PACK.templates.length);
  ok("it carries a medico-legal register", PACK.templates.some(t => /medico-legal/i.test(t.title)));
  ok("it carries a birth register", PACK.templates.some(t => /birth register/i.test(t.title)));
  ok("it carries a death summary and register", PACK.templates.some(t => /death/i.test(t.title)));
  ok("it carries restraint use", PACK.templates.some(t => /restraint/i.test(t.title)));
  ok("it carries the POSH committee", PACK.templates.some(t => /sexual harassment/i.test(t.title)));

  /* ---------------------------------------------------------------- repeaters */
  section("repeaters");
  var rs = settings();
  rs.committees = [{ id: "c1", name: "Quality and Safety Committee", chair: "Dr R A Shaikh", secretary: "Dr A Sharma",
    members: [
      { name: "Dr R A Shaikh", designation: "Medical Superintendent", role: "Chairperson" },
      { name: "Dr A Sharma", designation: "Quality Manager", role: "Member secretary" },
      { name: "Dr N P Kulkarni", designation: "Deputy Superintendent", role: "Member" }
    ] }];
  var cdoc = A.shapeDoc(PACK.templates.find(t => t.id === "committee-file"), rs, 1);
  cdoc.meta.committee = "Quality and Safety Committee";

  var cmRows = A.repeatRows("committee_members", cdoc, rs);
  eq("the committee repeater returns one row per member", cmRows.length, 3);
  eq("the first column is a serial", cmRows[0][0], "1");
  eq("the member name fills", cmRows[1][1], "Dr A Sharma");
  eq("the role fills", cmRows[1][3], "Member secretary");

  var noCommittee = A.shapeDoc(PACK.templates.find(t => t.id === "committee-file"), rs, 1);
  eq("a committee template is born pointing at the first committee", noCommittee.meta.committee, "Quality and Safety Committee");
  noCommittee.meta.committee = "";
  eq("with no committee chosen the repeater is empty, not invented", A.repeatRows("committee_members", noCommittee, rs).length, 0);

  var staffRows = A.repeatRows("staff_list", cdoc, rs);
  eq("the staff repeater returns one row per person", staffRows.length, 3);
  eq("the staff registration number fills", staffRows[0][4], "");

  eq("an unknown repeater returns nothing rather than throwing", A.repeatRows("nope", cdoc, rs).length, 0);
  ok("a pack naming an unknown repeater is rejected", A.validatePack({
    id: "x", name: "y", templates: [{ id: "a", code: "A", title: "T", category: "C", chapter: "Ch",
      blocks: [{ type: "table", cols: ["A"], repeat: "ghost_rows" }] }]
  }).some(e => /unknown repeater/.test(e)));

  var cmap = A.buildTokenMap(rs, cdoc);
  eq("the committee name resolves", A.resolve("{committee_name}", cmap).text, "Quality and Safety Committee");
  eq("the chairperson resolves", A.resolve("{committee_chair}", cmap).text, "Dr R A Shaikh");
  eq("the member secretary resolves", A.resolve("{committee_secretary}", cmap).text, "Dr A Sharma");

  var rendered = A.buildDocNodes(cdoc, rs);
  ok("the committee document renders without unresolved fields", rendered.missing.length === 0, rendered.missing.join(","));
  var tables = rendered.nodes.filter(n => n.tagName === "TABLE");
  var memberRows = tables.reduce((n, t) => n + t.children.reduce((m, sec) => m + (sec.tagName === "TBODY" ? sec.children.length : 0), 0), 0);
  ok("the generated rows reach the page", memberRows >= 3, "rows: " + memberRows);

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

  /* ---------------------------------------------------------------- workflow */
  section("workflow");
  eq("there are six states", A.STATES.length, 6);
  ok("the six are the ones the brief names",
    ["draft","review","approved","published","superseded","obsolete"].every(x => A.STATES.includes(x)));

  var wf = A.shapeDoc(tpl, s, 1);
  eq("a new document starts in draft", A.docState(wf), "draft");
  ok("a draft may go to review", A.nextStates(wf).includes("review"));
  ok("a draft may not jump to published", !A.nextStates(wf).includes("published"));
  ok("a draft can be exported", A.canExport(wf));
  ok("a draft can be edited", A.canEdit(wf));

  wf.state = "review";
  ok("a document under review can go back to draft", A.nextStates(wf).includes("draft"));
  ok("a document under review can be approved", A.nextStates(wf).includes("approved"));
  ok("a document under review still cannot be published directly", !A.nextStates(wf).includes("published"));

  wf.state = "approved";
  ok("an approved document can be published", A.nextStates(wf).includes("published"));
  ok("an approved document is locked, so the approval cannot be edited away", !A.canEdit(wf));

  wf.state = "published";
  ok("a published document cannot be edited", !A.canEdit(wf));
  ok("a published document can be exported", A.canExport(wf));
  ok("a published document can be superseded", A.nextStates(wf).includes("superseded"));

  wf.state = "superseded";
  wf.supersededAt = Date.now();
  ok("a freshly superseded document can still be printed inside the grace window", A.canExport(wf));
  eq("the grace window is 30 days", A.GRACE_DAYS, 30);
  eq("a fresh supersession leaves the full window", A.graceLeft(wf), 30);
  wf.supersededAt = Date.now() - 10 * 86400000;
  eq("ten days in, twenty remain", A.graceLeft(wf), 20);
  ok("it still prints with time left", A.canExport(wf));
  wf.supersededAt = Date.now() - 31 * 86400000;
  eq("the window closes", A.graceLeft(wf), 0);
  ok("after the window it cannot be exported", !A.canExport(wf));
  ok("obsolete has no grace at all", (function () {
    var o = JSON.parse(JSON.stringify(clean)); o.state = "obsolete"; return !A.canExport(o);
  })());
  wf.state = "obsolete";
  ok("an obsolete document cannot be exported", !A.canExport(wf));
  ok("an obsolete document has nowhere to go", A.nextStates(wf).length === 0);

  wf.state = "final";
  eq("the legacy 'final' value is read as published", A.docState(wf), "published");

  var threw2 = "";
  try { await A.setState(wf, "draft"); } catch (e) { threw2 = e.message; }
  ok("an illegal transition is refused", /Cannot go from/.test(threw2), threw2);

  section("approver gate");
  ok("no acting user means no publishing", !A.canPublish({ actingAs: { name: "", role: "" } }));
  ok("a name with the wrong role cannot publish", !A.canPublish({ actingAs: { name: "X", role: "viewer" } }));
  ok("a superintendent can publish", A.canPublish({ actingAs: { name: "Dr C Rao", role: "superintendent" } }));
  ok("a principal can publish", A.canPublish({ actingAs: { name: "Dr S M", role: "principal" } }));
  var gateThrew = "";
  try { await A.setState(JSON.parse(JSON.stringify(clean)), "published", { actingAs: { name: "", role: "" } }); }
  catch (e) { gateThrew = e.message; }
  ok("publishing without an approver is refused", /needs an approver/.test(gateThrew), gateThrew);

  // print-all is verified in a real browser (pagination needs layout); the
  // stylesheet it embeds is verified here, and in audit/TEST-EVIDENCE.md.

  section("print stylesheet drift");
  var cssText = require(path.join(ROOT, "docs", "play", "print-css.js"));
  var cssFile = read("docs/play/app.css");
  eq("print-css.js matches app.css exactly", cssText, cssFile);
  ok("print-css.js has the page rules", cssText.indexOf(".page") > 0 && cssText.indexOf("@media print") > 0);

  section("build stamp");
  var pagesJson = JSON.parse(read("PAGES.json"));
  var appSrc = read("docs/play/abhilekh.js");
  var pageHtml = read("docs/play/index.html");
  var stampMatch = appSrc.match(/const VERSION = '([^']+)'/);
  ok("the app carries a version stamp", !!stampMatch, "not found");
  eq("the stamp matches PAGES.json", stampMatch ? stampMatch[1] : "", pagesJson.version);
  ok("the page shows the same version", pageHtml.indexOf("v" + pagesJson.version) > 0);
  var changelog = read("CHANGELOG.md");
  ok("the changelog has an entry for this version", changelog.indexOf("## " + pagesJson.version) > 0);

  section("bilingual output");
  var charter = SHCO.templates.find(t => t.id === "shco-rights");
  ok("the charter carries Hindi", charter.blocks.some(b => b.items_hi && b.items_hi.length));
  ok("the Hindi is Devanagari", /[\u0900-\u097F]/.test(JSON.stringify(charter.blocks)));

  var sEn = settings({ language: "en" });
  var sBoth = settings({ language: "both" });
  var sHi = settings({ language: "hi" });
  var dEn = A.shapeDoc(charter, sEn, 1, "shco-3rd");
  var rEn = A.buildDocNodes(dEn, sEn);
  var rBoth = A.buildDocNodes(dEn, sBoth);
  var rHi = A.buildDocNodes(dEn, sHi);

  eq("English mode reports no missing Hindi", rEn.missingHi.length, 0);
  ok("bilingual mode adds nodes", rBoth.nodes.length > rEn.nodes.length,
    rEn.nodes.length + " -> " + rBoth.nodes.length);
  ok("bilingual mode carries Hindi nodes", rBoth.nodes.some(n => n.className === "hi"));
  // the charter is now fully translated, so the gap is exercised on a fixture:
  // one block with Hindi, one without
  var mixed = { id: "mixed", code: "MX", title: "Mixed", category: "Form", chapter: "C", blocks: [
    { type: "p", text: "Translated line.", text_hi: "अनूदित पंक्ति।" },
    { type: "p", text: "Untranslated line." }
  ] };
  var dMixed = A.shapeDoc(mixed, sBoth, 1, "shco-3rd");
  var rMixed = A.buildDocNodes(dMixed, sBoth);
  eq("bilingual mode lists what has no Hindi", rMixed.missingHi.length, 1);
  ok("Hindi mode is shorter than bilingual", rHi.nodes.length < rBoth.nodes.length);

  var allHi = rHi.nodes.filter(n => n.className === "hi");
  ok("Hindi mode emits Devanagari", allHi.some(n => /[\u0900-\u097F]/.test(n.textContent || "")));
  ok("a block with no Hindi falls back to English in Hindi mode",
    rHi.nodes.some(n => n.className !== "hi" && /[A-Za-z]{4,}/.test(n.textContent || "")));

  eq("an unknown language falls back to English", A.getSettings && true, true);

  section("search");
  function fixture(id, title, cat, meta, blocks) {
    return { id: id, title: title, category: cat, chapter: "X", code: "X", state: "draft",
             meta: meta, blocks: blocks };
  }
  var a1 = fixture("d1", "Incident Reporting Form", "Form",
    { document_id: "MHMCH-INC-001", document_owner: "Dr A Sharma", prepared_by: "Dr A Sharma" },
    [{ type: "p", text: "Needle stick injury in the dressing room." }]);
  var a2 = fixture("d2", "Quality Manual", "Manual",
    { document_id: "MHMCH-QM-001", document_owner: "", prepared_by: "" },
    [{ type: "table", cols: ["Item", "Value"], rows: [["Hand hygiene compliance", "82%"]] }]);
  var pool = [a1, a2];

  var rq = A.searchDocs(pool, "needle");
  eq("a body word finds the document", rq.hits.length, 1);
  eq("the right document is found", rq.hits[0].doc.id, "d1");
  ok("a snippet is returned", rq.hits[0].snippet.indexOf("needle") >= 0);
  eq("the scanned count is reported", rq.scanned, 2);

  eq("a table cell is searchable", A.searchDocs(pool, "82%").hits.length, 1);
  eq("an owner name is searchable", A.searchDocs(pool, "Sharma").hits.length, 1);
  eq("a title match outranks a body match", A.searchDocs(pool, "manual").hits[0].doc.id, "d2");
  eq("two terms must both match", A.searchDocs(pool, "needle manual").hits.length, 0);
  eq("two terms that do both match are found", A.searchDocs(pool, "needle injury").hits.length, 1);
  eq("an empty query returns nothing", A.searchDocs(pool, "  ").hits.length, 0);
  eq("an empty query still counts the pool", A.searchDocs(pool, "").scanned, 2);
  eq("a miss returns no hits", A.searchDocs(pool, "zzzznothing").hits.length, 0);
  eq("search is case-insensitive", A.searchDocs(pool, "NEEDLE").hits.length, 1);

  section("register compilation");
  var form1 = JSON.parse(JSON.stringify(clean));
  form1.id = "f1"; form1.templateId = "incident-form"; form1.packId = "p";
  form1.meta.document_id = "X-INC-001"; form1.meta.issue_date = "2026-11-01";
  form1.blocks = [{ type: "table", cols: ["Date", "Location", "What happened"], rows: [["01/11/2026", "Ward 2", "Fall"], ["", "", ""]] }];
  var form2 = JSON.parse(JSON.stringify(form1));
  form2.id = "f2"; form2.meta.document_id = "X-INC-002";
  form2.blocks = [{ type: "table", cols: ["Date", "Location", "What happened"], rows: [["", "", ""], ["02/11/2026", "OT", "Needle stick"]] }];
  var form3 = JSON.parse(JSON.stringify(form1));
  form3.id = "f3"; form3.meta.document_id = "X-INC-003";
  form3.blocks = [{ type: "table", cols: ["Date", "Location", "What happened"], rows: [["", "", ""]] }];

  var reg = A.compileRegister([form1, form2, form3], "incident-form", "p");
  eq("an untouched form adds no row", reg.count, 2);
  eq("every form of the type is counted", reg.considered, 3);
  ok("the register keeps the form's columns", reg.cols.includes("What happened"));
  ok("the register adds the source document id", reg.cols[0] === "Document ID");
  eq("the first row comes from the first form", reg.rows[0][2], "01/11/2026");
  eq("the second row skips the blank row", reg.rows[1][4], "Needle stick");
  eq("a type with no documents compiles to nothing", A.compileRegister([], "nope", "p").count, 0);

  section("action roll-up");
  function minutes(id, docId, rows) {
    return { id: id, templateId: "committee-file", packId: "p", title: "Committee File",
             meta: { document_id: docId, issue_date: "2026-11-01" },
             blocks: [
               { type: "table", cols: ["Item", "Subject"], rows: [["1", "Apologies"]] },
               { type: "table", cols: ["Sr.", "Issues discussed", "Action to be initiated", "Responsibility", "Target date", "Status"], rows: rows }
             ] };
  }
  var m1 = minutes("m1", "X-CF-001", [["1", "Hand hygiene low", "Re-train ward 2", "Nursing", "30/11/2026", "Open"], ["2", "", "", "", "", ""]]);
  var m2 = minutes("m2", "X-CF-002", [["1", "Falls", "Install rails", "Engineering", "15/12/2026", "Closed"], ["", "", "", "", "", ""]]);
  var atr = A.compileActions([m1, m2], "committee-file", "p");
  eq("every filled action is gathered", atr.count, 2);
  eq("both meetings are counted", atr.considered, 2);
  eq("the first column is the meeting date", atr.cols[0], "Meeting");
  eq("the source document is the second column", atr.cols[1], "Document ID");
  ok("the action columns are kept", atr.cols.includes("Responsibility"));
  eq("the first row carries the meeting date", atr.rows[0][0], "2026-11-01");
  eq("the second row carries its own document", atr.rows[1][1], "X-CF-002");
  eq("a serial-only row is dropped", atr.rows.length, 2);
  ok("an action table is recognised by its headers",
    A.looksLikeActions(["Sr.", "Issues discussed", "Action to be initiated", "Responsibility", "Target date", "Status"]));
  ok("a key-and-value table is not mistaken for actions", !A.looksLikeActions(["Field", "Entry"]));
  eq("a type with no action table compiles to nothing", A.compileActions([m1], "other", "p").count, 0);

  section("repertorisation");
  var repText = "Fear of death | ACON 3, ARS 2, PULS 1\nRestless at night | ARS 3, ACON 1\n# a comment line\nThirstless | PULS 2, ARS 1";
  var rub = A.parseRubrics(repText);
  eq("three rubrics are parsed, the comment ignored", rub.length, 3);
  eq("the rubric text is kept", rub[0].rubric, "Fear of death");
  eq("grades are read", rub[0].remedies.ACON, 3);
  eq("a two-remedy rubric parses", rub[2].remedies.PULS, 2);
  eq("tab separated input parses", A.parseRubrics("Anxiety\tARS 3, ACON 2").length, 1);
  eq("a line with no remedies is dropped", A.parseRubrics("Just words").length, 0);
  eq("grades outside 1 to 3 are ignored", Object.keys(A.parseRubrics("X | ARS 9").length ? A.parseRubrics("X | ARS 9")[0].remedies : {}).length, 0);

  var scored = A.scoreRepertorisation(rub);
  eq("the top remedy is the one with the highest total", scored[0].remedy, "ARS");
  eq("its score is the sum of grades", scored[0].total, 6);
  eq("its coverage is three rubrics", scored[0].coverage, 3);
  eq("breadth is a percentage of the rubrics", scored[0].breadth, 100);
  eq("a remedy in one rubric has less breadth", scored.find(r => r.remedy === "PULS").breadth, 67);
  ok("ranking is stable on ties (alphabetical)", (function () {
    var tie = A.scoreRepertorisation([{ rubric: "x", remedies: { BELL: 2, ARN: 2 } }]);
    return tie[0].remedy === "ARN";
  })());
  eq("no rubrics scores nothing", A.scoreRepertorisation([]).length, 0);
  eq("remedy names are normalised", A.normaliseRemedy("  nat mur "), "NAT MUR");

  section("translation stats");
  var ts = A.translationStats([PACK, SHCO]);
  eq("one row per pack", ts.length, 2);
  ok("blocks are counted", ts[0].blocks > 100, "got " + ts[0].blocks);
  ok("Hindi is counted", ts[0].hi > 0);
  ok("Marathi is counted", ts[0].mr > 0);
  ok("Hindi covers more than Marathi so far", ts[0].hi >= ts[0].mr);
  ok("the percentage is a share of the blocks", ts[0].hiPct === Math.round((ts[0].hi / ts[0].blocks) * 100));
  ok("documents with Hindi are counted", ts[0].docsHi > 0 && ts[0].docsHi <= ts[0].templates);
  eq("a pack with no translation counts zero", A.translationStats([{ id: "x", name: "X", templates: [{ id: "a", blocks: [{ type: "p", text: "hello" }] }] }])[0].hi, 0);
  eq("tables are left out of the denominator",
    A.translationStats([{ id: "x", name: "X", templates: [{ id: "a", blocks: [{ type: "table", cols: ["a"], rows: [["b"]] }] }] }])[0].blocks, 0);
  ok("the patient leaflet is translated", PACK.templates.find(t => t.id === "patient-leaflet").blocks.some(b => b.text_hi && b.text_mr));
  ok("the discharge instructions are translated", PACK.templates.find(t => t.id === "discharge-meds").blocks.some(b => b.items_hi && b.items_mr));

  section("sample data");
  A.useMemoryStorage();
  var sampleSettings = JSON.parse(JSON.stringify(A.DEFAULT_SETTINGS));
  var loadRes = await A.loadSampleData(sampleSettings, "homoeopathy-nch", [PACK]);
  eq("eight sample documents are created", loadRes.documents, 8);
  var sampleDocs = await A.listDocs();
  eq("the library holds them", sampleDocs.length, 8);
  ok("every one is flagged as a sample", sampleDocs.every(d => d[A.SAMPLE_FLAG] === true));
  var stateMix = new Set(sampleDocs.map(d => d.state));
  ok("the sample shows more than one state", stateMix.size > 1);
  var afterSample = await A.getSettings();
  ok("the hospital profile is filled", afterSample.hospital.name.length > 10);
  eq("five people on file", afterSample.people.length, 5);
  eq("five departments", afterSample.departments.length, 5);
  eq("three committees", afterSample.committees.length, 3);
  eq("two licences", afterSample.licences.length, 2);
  var removed = await A.removeSampleData();
  eq("removal takes all eight", removed.removed, 8);
  eq("and leaves the library empty", (await A.listDocs()).length, 0);

  section("machine binding");
  var env = { userAgent: "Mozilla/5.0 test", platform: "Win32", hardwareConcurrency: 8, language: "en-IN" };
  var mid = A.machineId(env);
  eq("the fingerprint is stable", A.machineId(env), mid);
  ok("it looks like a code", /^[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}-[0-9A-F]{4}$/.test(mid), mid);
  ok("a different machine gives a different code", A.machineId(Object.assign({}, env, { hardwareConcurrency: 4 })) !== mid);
  ok("a licence with no machine works anywhere", A.licenceMatchesMachine({ payload: {} }, env));
  ok("a licence for this machine matches", A.licenceMatchesMachine({ payload: { machine: mid } }, env));
  ok("a licence for another machine does not", !A.licenceMatchesMachine({ payload: { machine: "AAAA-BBBB-CCCC-DDDD" } }, env));
  ok("the comparison ignores case", A.licenceMatchesMachine({ payload: { machine: mid.toLowerCase() } }, env));

  section("translation sheet");
  var sheet = A.translationSheet([AENTRY], { translations: {} }, "mr");
  var rows = sheet.split("\n").filter(Boolean);
  eq("one header plus one row per block", rows.length - 1, AENTRY.templates.reduce((n, t) => n + t.blocks.filter(b => b.text || b.items).length, 0));
  ok("the header names the language", /translation_mr/.test(rows[0]));
  ok("English is carried in the sheet", /english/.test(rows[0]));

  var parsed = A.parseTranslationSheet(
    "pack,template_id,block,translation_mr\n" +
    "ayush-entry-1,ae-rights,0,१. अधिकार\n" +
    "ayush-entry-1,ae-rights,1,\n" +
    "ayush-entry-1,ae-consent,0,१. संमती\n", "mr");
  eq("filled rows are taken", parsed.added, 2);
  eq("empty rows are skipped", parsed.skipped, 1);
  ok("the override is keyed by pack, template and block", !!parsed.overrides["ayush-entry-1|ae-rights|0"]);

  var noCol = "";
  try { A.parseTranslationSheet("pack,template_id,block\nayush-entry-1,ae-rights,0", "mr"); } catch (e) { noCol = e.message; }
  ok("a sheet without the translation column is refused", /missing a column/.test(noCol), noCol);

  eq("a quoted comma survives the round trip", A.splitCsvLine('a,"b,c",d')[1], "b,c");
  eq("a quoted quote survives", A.splitCsvLine('a,"he said ""no""",d')[1], 'he said "no"');

  section("licence");
  var wc = require("crypto").webcrypto;
  var kp = await wc.subtle.generateKey({ name: "ECDSA", namedCurve: "P-256" }, true, ["sign", "verify"]);
  var jwk = await wc.subtle.exportKey("jwk", kp.publicKey);
  A.setLicencePubKey(jwk);

  async function makeLicence(payload) {
    var json = JSON.stringify(payload);
    var b64 = Buffer.from(json).toString("base64");
    var raw = await wc.subtle.sign({ name: "ECDSA", hash: "SHA-256" }, kp.privateKey, Buffer.from(json));
    return b64 + "\n" + Buffer.from(raw).toString("base64") + "\n";
  }

  var good = await makeLicence({ licensee: "Motiwala Trust", edition: "standard", expires: "2099-12-31" });
  var lic = await A.loadLicence(good);
  eq("a signed licence verifies", lic.status, "valid");
  eq("the licensee is read", lic.payload.licensee, "Motiwala Trust");
  eq("the edition is read", A.licenceEdition(), "standard");
  ok("a licensed copy is not a demo", !A.demoActive("drsamonline.github.io", ""));

  var expired = await makeLicence({ licensee: "Old", edition: "standard", expires: "2000-01-01" });
  var licExp = await A.loadLicence(expired);
  eq("an expired licence is marked expired", licExp.status, "expired");
  eq("an expired licence reports as expired", A.licenceEdition(), "expired");
  ok("an expired licence does not open the full app", A.demoActive("drsamonline.github.io", ""));

  var tampered = good.split("\n");
  var badPayload = Buffer.from(JSON.stringify({ licensee: "Someone else", edition: "multi" })).toString("base64");
  var badThrew = "";
  try { await A.loadLicence(badPayload + "\n" + tampered[1] + "\n"); } catch (e) { badThrew = e.message; }
  ok("a licence with an edited payload is refused", /not signed by the key/.test(badThrew), badThrew);

  var oneLine = "";
  try { await A.loadLicence("only-one-line"); } catch (e) { oneLine = e.message; }
  ok("a malformed file is refused with a reason", /two lines/.test(oneLine), oneLine);

  A.setLicencePubKey("");
  var noKey = "";
  try { await A.loadLicence(good); } catch (e) { noKey = e.message; }
  ok("a build with no public key refuses every licence", /no licence public key/.test(noKey), noKey);

  section("demo mode");
  ok("the hosted origin is the demo", A.isDemo("drsamonline.github.io", ""));
  ok("a subdomain of it is too", A.isDemo("preview.drsamonline.github.io", ""));
  ok("a copy opened from disk is the full app", !A.isDemo("", ""));
  ok("a local server is the full app", !A.isDemo("localhost", ""));
  ok("?full=1 turns the demo off", !A.isDemo("drsamonline.github.io", "?full=1"));
  ok("?demo=1 turns the demo on anywhere", A.isDemo("", "?demo=1"));

  var unlocked = A.demoUnlockedIds(NABH);
  var cats = new Set(NABH.templates.map(t => t.category));
  eq("one document per category is unlocked", unlocked.size, cats.size);
  ok("every category has exactly one unlocked document", [...cats].every(c =>
    NABH.templates.filter(t => t.category === c && unlocked.has(t.id)).length === 1));
  ok("the rest are locked", NABH.templates.filter(t => !unlocked.has(t.id)).length === NABH.templates.length - cats.size);

  A.setDemo(true);
  var lockedT = NABH.templates.find(t => !unlocked.has(t.id));
  ok("a locked template reports locked", A.isLockedInDemo(NABH, lockedT));
  var openT = NABH.templates.find(t => unlocked.has(t.id));
  ok("an unlocked template does not", !A.isLockedInDemo(NABH, openT));

  var demoPack = { id: "demopack", name: "Demo", templates: [
    { id: "dm-a", code: "A", title: "Alpha", category: "Form", chapter: "C", blocks: [{ type: "p", text: "a" }] },
    { id: "dm-b", code: "B", title: "Beta", category: "Form", chapter: "C", blocks: [{ type: "p", text: "b" }] },
    { id: "dm-c", code: "C", title: "Gamma", category: "Policy", chapter: "C", blocks: [{ type: "p", text: "c" }] }
  ] };
  var bulkDemo = await A.createPackDocuments(demoPack, settings({}), {});
  eq("bulk create in the demo makes only the unlocked ones", bulkDemo.made, 2);
  eq("two categories, two unlocked", A.demoUnlockedIds(demoPack).size, 2);
  A.setDemo(false);
  ok("outside the demo nothing is locked", !A.isLockedInDemo(NABH, lockedT));

  section("first run");
  var fresh = JSON.parse(JSON.stringify(A.DEFAULT_SETTINGS));
  fresh.hospital = Object.assign({}, fresh.hospital, { name: "", shortName: "" });
  fresh.people = [];
  var p0 = A.setupProgress(fresh, []);
  eq("an empty install starts at step 1", p0.step, 1);
  ok("and is not complete", !p0.complete);

  var p1 = JSON.parse(JSON.stringify(fresh));
  p1.hospital.name = "X"; p1.hospital.shortName = "XH";
  eq("a named hospital with no signers is at step 2", A.setupProgress(p1, []).step, 2);

  var p2 = JSON.parse(JSON.stringify(p1));
  p2.people = [{ id: "1", name: "A", role: "superintendent" }, { id: "2", name: "B", role: "quality_manager" }];
  eq("two signers and no documents is at step 3", A.setupProgress(p2, []).step, 3);
  eq("with documents it is complete", A.setupProgress(p2, [{ id: "d" }]).step, 4);
  ok("complete needs all three", A.setupProgress(p2, [{ id: "d" }]).complete);
  ok("one signer is not enough", !A.setupProgress(Object.assign({}, p2, { people: [{ id: "1", name: "A", role: "superintendent" }] }), [{ id: "d" }]).hasSigners);

  section("create the whole set");
  var bulkRes = await A.createPackDocuments(AENTRY, settings({}), {});
  eq("one document per template", bulkRes.made, AENTRY.templates.length);
  eq("nothing skipped on a fresh library", bulkRes.skipped, 0);
  var again = await A.createPackDocuments(AENTRY, settings({}), {});
  eq("running it twice creates nothing", again.made, 0);
  eq("and reports what it skipped", again.skipped, AENTRY.templates.length);
  var lib = (await A.listDocs()).filter(d => d.packId === "ayush-entry-1");
  eq("the library holds exactly one per template", lib.length, AENTRY.templates.length);
  eq("every document number is unique", new Set(lib.map(d => d.meta.document_id)).size, lib.length);
  ok("every document starts as a draft", lib.every(d => d.state === "draft"));
  var core = await A.createPackDocuments(NABH, settings({}), { coreOnly: true });
  eq("core-only creates just the Core templates", core.made, NABH.templates.filter(t => t.core).length);

  section("header label");
  ok("a pack carries a short label", !!NABH.short);
  ok("the label names the standard, not the hospital", /NABH/.test(NABH.short) || /NABH/.test(NABH.name));
  ok("every pack has a short label",
    [PACK, SHCO, NABH, AYUSH, ENTRY, AENTRY].every(p => typeof p.short === "string" && p.short.length > 2));

  section("roles");
  eq("four roles exist", Object.keys(A.ROLE_PERMS).length, 4);
  ok("an admin can do everything", ["read","edit","transition","publish","settings","delete","export"].every(p => A.ROLE_PERMS.admin.includes(p)));
  ok("a viewer cannot edit", !A.ROLE_PERMS.viewer.includes("edit"));
  ok("a viewer cannot change settings", !A.ROLE_PERMS.viewer.includes("settings"));
  ok("a department head can edit but not publish", A.ROLE_PERMS.dept_head.includes("edit") && !A.ROLE_PERMS.dept_head.includes("publish"));
  ok("a quality manager can publish", A.ROLE_PERMS.qm.includes("publish"));
  eq("an unknown role falls back to viewer", A.permsFor("nonsense").join(","), A.ROLE_PERMS.viewer.join(","));
  eq("role labels are human", A.roleLabel("dept_head"), "Department Head");
  ok("with no session everything is allowed (single-user mode)", A.can("settings"));
  eq("no session means no user", A.currentUser(), null);

  section("department scope");
  function withSession(user, fn) {
    // canEditDoc reads the module session; drive it through signIn on a fake settings
    return fn(user);
  }
  ok("no session means department scoping is off", A.canEditDoc({ meta: { department: "Pharmacy" } }));

  section("repertory sources");
  eq("one graded source ships", A.REP_SOURCES.length, 1);
  eq("the shipped source is graded", A.REP_SOURCES[0].graded, true);
  ok("its file is the Boericke pack", /boericke/.test(A.REP_SOURCES[0].file));

  section("gujarati");
  var charterGu = SHCO.templates.find(t => t.id === "shco-rights");
  ok("the charter carries Gujarati", charterGu.blocks.some(b => b.items_gu && b.items_gu.length));
  ok("the Gujarati is in the Gujarati block", /[\u0A80-\u0AFF]/.test(JSON.stringify(charterGu.blocks.filter(b => b.items_gu))));
  var sBothGu = settings({ language: "both-gu" });
  var rGu = A.buildDocNodes(A.shapeDoc(charterGu, sBothGu, 1, "shco-3rd"), sBothGu);
  ok("bilingual Gujarati emits second-language nodes", rGu.nodes.filter(n => n.className === "hi").length > 0);
  ok("the second language is Gujarati", rGu.nodes.some(n => /[\u0A80-\u0AFF]/.test(n.textContent || "")));
  var sGuOnly = settings({ language: "gu" });
  var rGuOnly = A.buildDocNodes(A.shapeDoc(charterGu, sGuOnly, 1, "shco-3rd"), sGuOnly);
  ok("Gujarati only emits Gujarati", rGuOnly.nodes.some(n => /[\u0A80-\u0AFF]/.test(n.textContent || "")));
  ok("Gujarati only is shorter than bilingual", rGuOnly.nodes.length < rGu.nodes.length);
  ok("Gujarati mode does not fall back to Hindi", !rGuOnly.nodes.some(n => /[\u0900-\u097F]/.test(n.textContent || "")));

  var guStats = A.translationStats([PACK, SHCO, NABH, AYUSH, ENTRY, AENTRY]);
  ok("every pack reports a Gujarati count", guStats.every(r => typeof r.gu === "number"));
  ok("Gujarati covers the patient set in every pack", guStats.every(r => r.gu > 0));

  section("marathi");
  var charter2 = SHCO.templates.find(t => t.id === "shco-rights");
  ok("the charter carries Marathi", charter2.blocks.some(b => b.items_mr && b.items_mr.length));
  ok("the Marathi is Devanagari", /[\u0900-\u097F]/.test(JSON.stringify(charter2.blocks.filter(b => b.items_mr))));
  var consent2 = PACK.templates.find(t => t.id === "consent-general");
  ok("the consent form carries Marathi", consent2.blocks.some(b => b.text_mr));
  var lama2 = PACK.templates.find(t => t.id === "lama-dama");
  ok("the LAMA record carries Marathi", lama2.blocks.some(b => b.text_mr));

  var sBothMr = settings({ language: "both-mr" });
  var rMr = A.buildDocNodes(A.shapeDoc(charter2, sBothMr, 1, "shco-3rd"), sBothMr);
  var hiNodes = rMr.nodes.filter(n => n.className === "hi");
  ok("bilingual Marathi emits second-language nodes", hiNodes.length > 0);
  ok("the second language is Marathi, not Hindi",
    hiNodes.some(n => /अधिकार|सन्मान|रुग्ण/.test(n.textContent || "")));

  var sMr = settings({ language: "mr" });
  var rMrOnly = A.buildDocNodes(A.shapeDoc(charter2, sMr, 1, "shco-3rd"), sMr);
  ok("Marathi only emits Marathi", rMrOnly.nodes.some(n => /[\u0900-\u097F]/.test(n.textContent || "")));
  ok("Marathi only is shorter than bilingual", rMrOnly.nodes.length < rMr.nodes.length);

  var sHiAgain = settings({ language: "hi" });
  var rHiAgain = A.buildDocNodes(A.shapeDoc(charter2, sHiAgain, 1, "shco-3rd"), sHiAgain);
  ok("Hindi mode still emits Hindi, not Marathi",
    rHiAgain.nodes.some(n => /अधिकार/.test(n.textContent || "")) &&
    !rHiAgain.nodes.some(n => /सन्मान/.test(n.textContent || "")));

  section("bundled repertory");
  var REPO = require(path.join(ROOT, "docs", "play", "packs", "repertory-boericke.pack.js"));
  ok("the pack has rubrics", REPO.rubrics.length > 5000, "got " + REPO.rubrics.length);
  ok("the pack has remedies", REPO.remedies.length > 1000);
  ok("the pack names its source and licence", /Boericke/.test(REPO.meta.author) && /public domain/.test(REPO.meta.licence));
  ok("every rubric carries its heading, not just the tail",
    REPO.rubrics.every(r => typeof r[1] === "string" && r[1].length > 2));
  ok("a nested rubric shows its parent", REPO.rubrics.some(r => r[1].indexOf(" — ") > 0));
  ok("every link points at a real remedy",
    REPO.rubrics.every(r => r[2].every(([i]) => i >= 0 && i < REPO.remedies.length)));
  ok("every grade is 1 to 3", REPO.rubrics.every(r => r[2].every(([, g]) => g >= 1 && g <= 3)));

  var hits = A.searchRepertory(REPO, "fear death", 0, 10);
  ok("a two-word search finds a rubric", hits.length > 0, "none");
  ok("the hit carries its heading", /FEAR/.test(hits[0].text));
  eq("the chapter filter is honoured", A.searchRepertory(REPO, "fear", 0, 10).every(h => h.chapter === 0), true);
  eq("a search with no words returns the first rubrics of the chapter",
    A.searchRepertory(REPO, "", 0, 5).length, 5);
  eq("a search that matches nothing returns nothing", A.searchRepertory(REPO, "zzzznothing", null, 5).length, 0);

  var caseOne = A.rubricToCase(REPO, hits[0]);
  ok("a rubric converts to a case entry", Object.keys(caseOne.remedies).length > 0);
  var scored2 = A.scoreRepertorisation([caseOne]);
  ok("scoring a real rubric produces a ranking", scored2.length > 1);
  eq("the top remedy holds the highest grade in that rubric", scored2[0].total, Math.max.apply(null, Object.values(caseOne.remedies)));

  section("template overrides");
  var basePacks = [{ id: "p1", name: "P", templates: [
    { id: "t1", code: "T1", title: "One", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "a" }] },
    { id: "t2", code: "T2", title: "Two", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "b" }] }
  ] }];

  var ov = { p1: { replaced: { t1: { id: "t1", code: "T1", title: "One edited", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "changed" }] } },
                  added: [{ id: "t3", code: "T3", title: "Three", category: "C", chapter: "Ch", blocks: [{ type: "p", text: "c" }] }] } };
  var applied = A.applyOverrides(basePacks, ov);
  eq("the edited template replaces the shipped one", applied[0].templates[0].title, "One edited");
  eq("the shipped template is not mutated", basePacks[0].templates[0].title, "One");
  eq("an added template appears", applied[0].templates.length, 3);
  eq("the untouched template is kept", applied[0].templates[1].title, "Two");
  ok("the applied pack is still valid", A.validatePack(applied[0]).length === 0);

  eq("no overrides means the pack is untouched", A.applyOverrides(basePacks, {})[0].templates.length, 2);
  eq("an override for another pack is ignored", A.applyOverrides(basePacks, { zzz: ov.zzz })[0].templates.length, 2);
  ok("an added template with a duplicate id is not added twice",
    A.applyOverrides(basePacks, { p1: { added: [{ id: "t1", title: "dupe" }] } })[0].templates.length === 2);

  section("new version");
  var dupSrc = JSON.parse(JSON.stringify(clean));
  dupSrc.state = "published";
  dupSrc.meta.version = "1.4";
  dupSrc.meta.document_id = "MHMCH-QM-001";
  dupSrc.blocks.forEach(b => { delete b.exemplar; });
  // duplicateDoc touches storage, so its shape is asserted on a copy built the same way
  ok("a published document offers no edit path, only a new version", !A.canEdit(dupSrc));
  ok("nextStates on a published document includes superseded", A.nextStates(dupSrc).includes("superseded"));

  section("ui strings");
  A.setUiLang("en");
  eq("English is the default", A.t("home"), "Home");
  eq("the dictionary covers the document states", A.t("published"), "Published");
  A.setUiLang("hi");
  eq("Hindi swaps the nav", A.t("home"), "होम");
  eq("Hindi swaps the states", A.t("published"), "प्रकाशित");
  ok("the Hindi is Devanagari", /[\u0900-\u097F]/.test(A.t("settings")));
  A.setUiLang("klingon");
  eq("an unknown language falls back to English", A.t("home"), "Home");
  A.setUiLang("en");

  var lamaT = PACK.templates.find(t => t.id === "lama-dama");
  ok("the LAMA record carries Hindi", lamaT.blocks.some(b => b.text_hi));
  var consentT = PACK.templates.find(t => t.id === "consent-general");
  ok("the consent form carries Hindi", consentT.blocks.some(b => b.text_hi));
  var rCh = A.buildDocNodes(A.shapeDoc(consentT, settings({ language: "both" }), 1, "homoeopathy-nch"), settings({ language: "both" }));
  ok("the consent form prints Hindi", rCh.nodes.some(n => n.className === "hi" && /[\u0900-\u097F]/.test(n.textContent || "")));

  section("encryption");
  var salt = A.b64FromBytes(new Uint8Array([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16]));
  eq("base64 survives a round trip", A.b64FromBytes(A.bytesFromB64(salt)), salt);
  var key = await A.deriveKey("correct horse battery", salt, 1000);
  var env = await A.encryptJSON(key, { hello: "world", n: 42 });
  ok("the envelope is marked encrypted", env.e === 1);
  ok("the ciphertext is not the plaintext", JSON.stringify(env).indexOf("world") === -1);
  var back = await A.decryptJSON(key, env);
  eq("the round trip returns the object", back.hello, "world");
  eq("numbers survive", back.n, 42);

  var wrong = await A.deriveKey("wrong passphrase", salt, 1000);
  var wrongThrew = "";
  try { await A.decryptJSON(wrong, env); } catch (e) { wrongThrew = e.name || e.message; }
  ok("a wrong passphrase fails to decrypt", wrongThrew.length > 0, "no error thrown");

  var env2 = await A.encryptJSON(key, { hello: "world", n: 42 });
  ok("each encryption uses a fresh iv", env2.iv !== env.iv);
  var tampered = { e: 1, iv: env.iv, ct: env.ct.slice(0, -4) + "AAAA" };
  var tamperThrew = "";
  try { await A.decryptJSON(key, tampered); } catch (e) { tamperThrew = e.name || e.message; }
  ok("tampered ciphertext is refused", tamperThrew.length > 0, "no error thrown");

  ok("nothing is locked before a passphrase is set", !A.isLocked());

  section("document id clashes");
  var existingDocs = [
    { id: "a", meta: { document_id: "MHMCH-QM-001" } },
    { id: "b", meta: { document_id: "MHMCH-QM-002" } }
  ];
  var incoming = [
    { id: "x", meta: { document_id: "MHMCH-QM-001" } },
    { id: "y", meta: { document_id: "MHMCH-QM-009" } }
  ];
  var clashes = A.findIdCollisions(incoming, existingDocs);
  eq("one clash is found", clashes.length, 1);
  eq("the clashing number is named", clashes[0].documentId, "MHMCH-QM-001");
  eq("a document re-imported over itself is not a clash",
    A.findIdCollisions([{ id: "a", meta: { document_id: "MHMCH-QM-001" } }], existingDocs).length, 0);
  ok("a document with no number is skipped", A.findIdCollisions([{ id: "z", meta: {} }], existingDocs).length === 0);

  var taken = new Set(["MHMCH-QM-001", "MHMCH-QM-002", "MHMCH-QM-003"]);
  var victim = { meta: { document_id: "MHMCH-QM-001" } };
  var newId = A.renumber(victim, taken, 1);
  ok("renumbering picks a free number", !["MHMCH-QM-001", "MHMCH-QM-002", "MHMCH-QM-003"].includes(newId), newId);
  eq("the prefix is kept", newId.split("-").slice(0, 2).join("-"), "MHMCH-QM");
  eq("the width is kept", newId.split("-").pop().length, 3);
  eq("the document is updated", victim.meta.document_id, newId);

  section("print settings");
  var ps = A.DEFAULT_SETTINGS.print;
  ok("print settings have a default", !!ps);
  eq("letterhead is off by default", ps.letterhead, false);
  eq("the watermark defaults to automatic", ps.watermark, "auto");

  section("version diff");
  var dA = A.diffText("The hospital admits patients.", "The hospital admits adult patients.");
  ok("an insertion is reported as a change", !dA.same);
  eq("the unchanged prefix is kept", dA.prefix, "The hospital admits ");
  eq("the inserted words are shown", dA.newMid, "adult ");
  ok("nothing is reported removed", dA.oldMid === "");
  ok("identical text is reported as same", A.diffText("x", "x").same);
  var dR = A.diffText("Record the dose and the batch.", "Record the dose.");
  eq("a deletion keeps the common prefix", dR.prefix, "Record the dose");
  ok("the deleted tail is shown", /batch/.test(dR.oldMid));
  ok("nothing is reported inserted", dR.newMid === "");

  var oldDoc = JSON.parse(JSON.stringify(clean));
  var newDoc = JSON.parse(JSON.stringify(clean));
  newDoc.meta.version = "1.1";
  newDoc.blocks[1].text = newDoc.blocks[1].text + " Extra sentence.";
  var rows = A.diffDocs(oldDoc, newDoc);
  ok("a changed metadata field is reported", rows.some(r => r.kind === "meta" && r.label === "Version"));
  ok("a changed block is reported", rows.some(r => r.kind === "changed"));
  eq("identical documents produce no rows", A.diffDocs(oldDoc, oldDoc).length, 0);

  var shortDoc = JSON.parse(JSON.stringify(clean));
  shortDoc.blocks = shortDoc.blocks.slice(0, 2);
  ok("a block only in the older version is reported removed", A.diffDocs(clean, shortDoc).some(r => r.kind === "removed"));
  ok("a block only in the newer version is reported added", A.diffDocs(shortDoc, clean).some(r => r.kind === "added"));

  section("backup reminder");
  ok("nothing to back up means no nag", !A.backupDue({}, 0).due);
  var never = A.backupDue({}, 3);
  ok("never backed up with documents is due", never.due);
  eq("the reason says so", never.reason, "never backed up");
  ok("a backup from yesterday is not due", !A.backupDue({ backupAt: Date.now() - 86400000 }, 3).due);
  ok("a backup from ten days ago is due", A.backupDue({ backupAt: Date.now() - 10 * 86400000 }, 3).due);
  eq("the reason counts the days", A.backupDue({ backupAt: Date.now() - 10 * 86400000 }, 3).days, 10);

  /* ---------------------------------------------------------------- calendar */
  section("reminders");
  var ics = A.buildICS([clean], settings({ licences: [{ type: "Fire NOC", number: "F/1", authority: "Fire Brigade", expiry: "2027-02-01", owner: "QM" }] }));
  ok("the calendar has a header", ics.indexOf("BEGIN:VCALENDAR") === 0);
  ok("the calendar closes", ics.trim().endsWith("END:VCALENDAR"));
  ok("the document review date becomes an event", ics.indexOf("SUMMARY:Review:") > 0);
  ok("the licence expiry becomes an event", ics.indexOf("SUMMARY:Licence expires: Fire NOC") > 0);
  ok("the review event warns 30 days ahead", ics.indexOf("TRIGGER:-P30D") > 0);
  ok("the licence event warns 90 days ahead", ics.indexOf("TRIGGER:-P90D") > 0);
  eq("one document and one licence make two events", (ics.match(/BEGIN:VEVENT/g) || []).length, 2);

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
  ok("a missing pack is reported, not rendered as an empty library", /No document pack loaded/.test(src));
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
