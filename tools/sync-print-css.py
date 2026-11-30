#!/usr/bin/env python3
"""Regenerate docs/play/print-css.js from docs/play/app.css.

The generated print-all.html needs the stylesheet as text, because on file://
a browser will not let a page read its own stylesheet's cssRules.

    python3 tools/sync-print-css.py
"""
import json, pathlib

root = pathlib.Path(__file__).resolve().parent.parent
css = (root / "docs/play/app.css").read_text()
out = root / "docs/play/print-css.js"

header = '''/* print-css.js — the stylesheet as a string, for the generated print-all file.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * Why this exists: on file:// a stylesheet's cssRules cannot be read (the browser
 * treats the file as cross-origin), so a generated print-all.html would ship with
 * no styles at all. This file carries the same CSS as text. tools/sync-print-css.py
 * regenerates it from app.css, and the test suite fails if the two drift.
 */
'''

body = '''(function (root) {
  var CSS = %s;
  if (typeof module !== "undefined" && module.exports) module.exports = CSS;
  if (root) root.ABHILEKH_CSS = CSS;
})(typeof self !== "undefined" ? self : null);
''' % json.dumps(css)

out.write_text(header + body)
print("wrote", out, len(css), "bytes of css")
