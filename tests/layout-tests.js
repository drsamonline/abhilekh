#!/usr/bin/env node
/* layout-tests — the paginator, in a real browser.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 *   node tests/layout-tests.js
 *
 * Every template in every pack is paginated and the resulting pages are
 * inspected. These are the failures that print silently wrong and are only
 * found on paper otherwise: clipped content, a heading alone at the foot of a
 * page, a table header with no rows, a missing running header or footer.
 */
"use strict";

var path = require("path");
var puppeteer = require("puppeteer-core");

var ROOT = path.join(__dirname, "..");
var APP = "file://" + path.join(ROOT, "docs", "play", "index.html");

var passed = 0;
var failed = [];
function ok(name, cond, detail) {
  if (cond) { passed++; return; }
  failed.push(name + (detail ? " — " + detail : ""));
}

(async () => {
  var browser = await puppeteer.launch({
    executablePath: process.env.PUPPETEER_EXECUTABLE_PATH || "/usr/local/bin/chromium",
    args: ["--no-sandbox", "--disable-dev-shm-usage"]
  });
  var page = await browser.newPage();
  var pageErrors = [];
  page.on("pageerror", function (e) { pageErrors.push(e.message); });
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto(APP, { waitUntil: "load" });
  await page.waitForFunction(function () { return !!(window.A && window.ABHILEKH_PACKS); }, { timeout: 15000 });

  var report = await page.evaluate(function () {
    var A = window.A;
    var settings = JSON.parse(JSON.stringify(A.DEFAULT_SETTINGS));
    settings.hospital.name = "Motiwala Homoeopathic Medical College & Hospital";
    settings.hospital.shortName = "MHMCH";
    settings.hospital.accNo = "NCH-MES-2026-118";
    settings.hospital.standardLabel = "NCH Minimum Essential Standards";
    settings.people = [
      { id: "p1", name: "Dr A Sharma", designation: "Quality Manager", role: "quality_manager" },
      { id: "p2", name: "Dr N P Kulkarni", designation: "Deputy Superintendent", role: "deputy_superintendent" },
      { id: "p3", name: "Dr R A Shaikh", designation: "Medical Superintendent", role: "superintendent" }
    ];
    settings.committees = [{ id: "c1", name: "Quality and Safety Committee", chair: "Dr R A Shaikh", secretary: "Dr A Sharma",
      members: [{ name: "Dr R A Shaikh", designation: "Medical Superintendent", role: "Chairperson" },
                { name: "Dr A Sharma", designation: "Quality Manager", role: "Member secretary" }] }];

    var root = document.getElementById("printroot");
    var out = [];

    window.ABHILEKH_PACKS.forEach(function (pack) {
      pack.templates.forEach(function (t) {
        var doc = A.shapeDoc(t, settings, 1, pack.id);
        if (t.id === "committee-file") doc.meta.committee = "Quality and Safety Committee";
        window.__abhilekh_ctx = { doc: doc, settings: settings };
        var nodes = A.buildDocNodes(doc, settings).nodes;
        var pages = A.paginate(nodes, root);

        var r = { pack: pack.id, id: t.id, title: t.title, pages: pages.length, problems: [] };
        if (!pages.length) r.problems.push("no pages");

        pages.forEach(function (pg, i) {
          var body = pg.querySelector(".pg-body");
          if (body.scrollHeight > body.clientHeight + 1) r.problems.push("page " + (i + 1) + " clipped by " + (body.scrollHeight - body.clientHeight) + "px");
          var hd = pg.querySelector(".pg-hd").textContent.trim();
          var ft = pg.querySelector(".pg-ft").textContent.trim();
          if (!hd) r.problems.push("page " + (i + 1) + " has no header");
          if (!/Page \d+ of \d+/.test(ft)) r.problems.push("page " + (i + 1) + " has no page number");
          if (!/Issued/.test(ft)) r.problems.push("page " + (i + 1) + " has no footer dates");

          var last = body.lastElementChild;
          if (i < pages.length - 1 && last && last.tagName === "H2") r.problems.push("page " + (i + 1) + " ends on a heading");

          var tables = body.querySelectorAll("table");
          Array.prototype.forEach.call(tables, function (tb) {
            var headRows = tb.tHead ? tb.tHead.rows.length : 0;
            if (tb.rows.length === headRows) r.problems.push("page " + (i + 1) + " has a table header with no rows");
          });
        });

        var sig = pages[pages.length - 1].querySelector(".sigblock");
        if (!sig) r.problems.push("signature block missing");

        out.push(r);
      });
    });
    root.innerHTML = "";
    return out;
  });

  await browser.close();

  ok("the page loads without script errors", pageErrors.length === 0, pageErrors.join(" | "));
  ok("every template paginated", report.length > 0, "got " + report.length);

  report.forEach(function (r) {
    ok("[" + r.pack + "] " + r.id + " — " + r.title, r.problems.length === 0, r.problems.join("; "));
  });

  var totalPages = report.reduce(function (n, r) { return n + r.pages; }, 0);
  console.log("");
  console.log("  " + report.length + " templates, " + totalPages + " A4 pages inspected");
  console.log("  " + passed + " passed, " + failed.length + " failed");
  if (failed.length) {
    console.log("");
    failed.forEach(function (f) { console.log("  FAIL  " + f); });
    process.exit(1);
  }
  console.log("  every page holds its content and its chrome");
})().catch(function (e) { console.error(e); process.exit(1); });
