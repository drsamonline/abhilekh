#!/usr/bin/env node
/* print-pdf.mjs — an abhilekh document as a PDF, through print-kit, no browser.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * The browser print path is the product: the `.page` markup carries the
 * letterhead, the controlled-copy watermark, the signature block and the Hindi
 * stacking. This is the second output — a deterministic PDF made from the same
 * pack, offline, with no browser and no Electron. It is what you use to hand a
 * document to somebody who will open it, not print it.
 *
 *   node tools/print-pdf.mjs --check
 *   node tools/print-pdf.mjs --pack nabh-6 --template nabh-6-01 -o out.pdf
 *   node tools/print-pdf.mjs --pack nabh-6 --all --outdir out/
 *   node tools/print-pdf.mjs --pack nabh-6 --template x --typ
 *
 * Needs print-kit beside this repo (or PRINT_KIT=/path/to/print-kit.js) and a
 * typst binary for it to find (PRINT_KIT_TYPST, bin/typst, or PATH).
 */
import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { documentToMarkdown, blocksToMarkdown } from "./blocks-to-markdown.mjs";

const require = createRequire(import.meta.url);
const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, "..");
const PACKS = path.join(ROOT, "desktop", "app", "packs");

function arg(name, dflt) {
  const i = process.argv.indexOf("--" + name);
  if (i === -1) return dflt;
  const v = process.argv[i + 1];
  return v && !v.startsWith("--") ? v : true;
}
const has = (n) => process.argv.includes("--" + n);

function kit() {
  const p = process.env.PRINT_KIT || path.join(ROOT, "..", "Print-kit", "print-kit.js");
  if (!fs.existsSync(p)) {
    throw new Error(
      "print-kit not found at " + p + ". Clone drsamonline/Print-kit beside this repo, or set PRINT_KIT=/path/to/print-kit.js"
    );
  }
  return require(path.resolve(p));
}

function loadPack(id) {
  const file = path.join(PACKS, id + ".pack.js");
  if (!fs.existsSync(file)) {
    const have = fs
      .readdirSync(PACKS)
      .filter((f) => f.endsWith(".pack.js"))
      .map((f) => f.replace(/\.pack\.js$/, ""));
    throw new Error("no pack \"" + id + "\" in desktop/app/packs — have: " + have.join(", "));
  }
  // These files are UMD-ish: module.exports carries the pack object.
  const pk = require(file);
  if (!pk || !Array.isArray(pk.templates)) throw new Error(file + " is a dataset, not a standard pack");
  return pk;
}

function settings() {
  const p = arg("settings", null);
  if (!p) return {};
  const raw = JSON.parse(fs.readFileSync(String(p), "utf8"));
  const flat = {};
  const walk = (o, pre) => {
    for (const [k, v] of Object.entries(o || {})) {
      const key = pre ? pre + "." + k : k;
      if (v && typeof v === "object" && !Array.isArray(v)) walk(v, key);
      else if (!Array.isArray(v)) flat[key] = v == null ? "" : String(v);
    }
  };
  walk(raw, "");
  return flat;
}

/** {{token}} → the settings value. Unknown tokens stay visible on purpose. */
function transform(tokens) {
  return (s) =>
    String(s).replace(/\{\{\s*([\w.]+)\s*\}\}/g, (m, k) =>
      Object.prototype.hasOwnProperty.call(tokens, k) ? tokens[k] : m
    );
}

function main() {
  if (has("check")) {
    const Print = kit();
    const r = Print.check();
    console.log(JSON.stringify({ kit: Print.VERSION, ...r }, null, 2));
    return r.ok ? 0 : 1;
  }
  const packId = arg("pack", null);
  if (!packId) throw new Error("--pack <id> is required (try --check, or one of: " + fs.readdirSync(PACKS).filter((f) => f.endsWith(".pack.js")).join(", ") + ")");
  const pk = loadPack(String(packId));
  const tokens = settings();
  const tr = transform(tokens);
  const lang = arg("lang", "en") === "hi" ? "hi" : "en";

  const only = arg("template", null);
  const all = has("all");
  if (!only && !all) throw new Error("choose --template <id> or --all");
  const tpls = all ? pk.templates : pk.templates.filter((t) => t.id === only || t.code === only);
  if (!tpls.length) {
    throw new Error("no template \"" + only + "\" in pack " + packId + " (" + pk.templates.length + " templates)");
  }

  const Print = kit();
  const opts = {
    size: String(arg("size", "a4")),
    margin: String(arg("margin", "20mm")),
    title: all ? pk.name : tpls[0].title,
    header: String(arg("header", pk.short || pk.name)),
    lang: lang === "hi" ? "hi" : undefined,
  };

  const outdir = arg("outdir", null);
  // -o is a single dash, which arg() does not read.
  const oi = process.argv.indexOf("-o");
  const out = (oi !== -1 && process.argv[oi + 1] && !process.argv[oi + 1].startsWith("-") ? process.argv[oi + 1] : null) || arg("out", null);
  if (all && !outdir) throw new Error("--all writes many files: give --outdir <dir>");
  if (!all && !out && !has("typ")) throw new Error("give -o <file.pdf> (or --typ to print the .typ)");
  if (outdir) fs.mkdirSync(String(outdir), { recursive: true });

  const written = [];
  for (const t of tpls) {
    const md = documentToMarkdown(t, { lang, transform: tr });
    if (has("typ")) {
      process.stdout.write(Print.document(md, opts));
      continue;
    }
    const { pdf } = Print.render(md, opts);
    const name = all
      ? path.join(String(outdir), (t.code || t.id) + ".pdf")
      : String(out);
    fs.writeFileSync(name, pdf);
    written.push({ file: name, bytes: pdf.length, pages: Print.pageCount(md, opts), template: t.id });
  }
  if (!has("typ")) {
    for (const w of written) console.log(w.file + "  " + w.pages + " page(s), " + w.bytes + " bytes  (" + w.template + ")");
  }
  return 0;
}

try {
  process.exit(main());
} catch (e) {
  console.error("print-pdf: " + (e && e.message ? e.message : String(e)));
  process.exit(2);
}
