/* blocks-to-markdown.mjs — an abhilekh document, as markdown.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Why this exists: print-kit (drsamonline/Print-kit) takes markdown and lays it
 * out with typst, which is the only PDF path in the fleet that is deterministic
 * off a browser. abhilekh's own print path is the `.page` HTML the browser
 * prints, and that stays — it carries the letterhead, the watermark, the
 * signature block and the bilingual stacking that a markdown dialect cannot
 * express. What this adds is the *other* output: the same blocks, as markdown,
 * for an offline PDF that does not need a browser at all.
 *
 * The mapping is deliberately total. `BLOCK_TYPES` in abhilekh.js lists five
 * block types and this file handles five; a sixth throws rather than being
 * dropped, because a document that silently loses a section is worse than one
 * that refuses to render.
 */

/** Escape the characters that would change the structure of the markdown. */
export function inline(text) {
  return String(text == null ? "" : text)
    .replace(/\\/g, "\\\\")
    .replace(/([`*_[\]<>])/g, "\\$1")
    .replace(/\|/g, "\\|")
    .replace(/\r\n?/g, "\n")
    .trim();
}

/** One table cell: pipes escaped, newlines flattened (a cell is one line). */
function cell(v) {
  return String(v == null ? "" : v).replace(/\r?\n/g, " ").replace(/\|/g, "\\|").trim();
}

function table(block) {
  const cols = block.cols || [];
  if (!cols.length) throw new Error("table block with no columns");
  const rows = block.rows || [];
  const out = [];
  out.push("| " + cols.map(cell).join(" | ") + " |");
  out.push("| " + cols.map(() => "---").join(" | ") + " |");
  if (!rows.length) {
    // A repeater table (committee members, staff list) has no rows until a
    // settings file supplies them. One empty row keeps the shape visible
    // instead of printing a heading with nothing under it.
    out.push("| " + cols.map(() => " ").join(" | ") + " |");
  } else {
    for (const r of rows) {
      const cells = Array.isArray(r) ? r : [];
      const padded = cols.map((_, i) => cell(cells[i]));
      out.push("| " + padded.join(" | ") + " |");
    }
  }
  return out.join("\n");
}

/**
 * Serialise a document's blocks to markdown.
 *
 * @param {Array<{type:string}>} blocks
 * @param {{lang?:'en'|'hi', transform?:(s:string)=>string}} [opts]
 *   `transform` runs over every string before it is escaped — that is where a
 *   caller substitutes {{hospital}} tokens. It is injected rather than done
 *   here so this module stays a pure function of the blocks.
 * @returns {string} markdown, ending in a newline, or "" for no blocks
 */
export function blocksToMarkdown(blocks, opts = {}) {
  const lang = opts.lang === "hi" ? "hi" : "en";
  const tr = typeof opts.transform === "function" ? opts.transform : (s) => s;
  const txt = (v) => (v == null ? "" : tr(String(v)));
  const pick = (b, key) => {
    if (lang === "hi") {
      const alt = b[key + "_hi"] || b[key + "_mr"];
      if (alt && String(alt).trim()) return alt;
    }
    return b[key];
  };

  const parts = [];
  for (const b of blocks || []) {
    if (!b || !b.type) throw new Error("block with no type");
    if (b.type === "h2") {
      const t = inline(txt(pick(b, "text")));
      if (t) parts.push("## " + t);
    } else if (b.type === "p") {
      const t = inline(txt(pick(b, "text")));
      if (t) parts.push(t);
    } else if (b.type === "list") {
      const raw = pick(b, "items");
      const items = (Array.isArray(raw) ? raw : [])
        .map((i) => inline(txt(i)))
        .filter(Boolean);
      if (items.length) parts.push(items.map((i) => "- " + i).join("\n"));
    } else if (b.type === "evidence") {
      // The browser prints a bold lead-in; a blockquote is the markdown for it.
      const t = inline(txt(pick(b, "text"))).replace(/^Evidence:\s*/i, "");
      if (t) parts.push("> **Evidence.** " + t);
    } else if (b.type === "table") {
      const cols = (b.cols || []).map((c) => txt(c));
      const rows = Array.isArray(b.rows)
        ? b.rows.map((r) => (Array.isArray(r) ? r.map((c) => txt(c)) : r))
        : [];
      parts.push(table({ cols, rows }));
    } else {
      throw new Error('unknown block type "' + b.type + '" — add it here before printing');
    }
  }
  return parts.length ? parts.join("\n\n") + "\n" : "";
}

/**
 * A whole document (one template instance) as markdown: the title, then the
 * code and the standard it answers to, then the body.
 */
export function documentToMarkdown(doc, opts = {}) {
  const head = [];
  const title = (doc && doc.title) || (doc && doc.code) || "Document";
  head.push("# " + inline(title));
  const meta = [];
  if (doc && doc.code) meta.push(inline(doc.code));
  if (doc && doc.category) meta.push(inline(doc.category));
  if (doc && doc.chapter) meta.push("Chapter " + inline(doc.chapter));
  // print-kit's emphasis is *…*; an underscore is literal there, and it printed
  // as one until this was checked in a rendered PDF.
  if (meta.length) head.push("*" + meta.join(" · ") + "*");
  if (doc && doc.summary) head.push(inline(doc.summary));
  const body = blocksToMarkdown(doc && doc.blocks, opts);
  return head.join("\n\n") + (body ? "\n\n" + body : "\n");
}
