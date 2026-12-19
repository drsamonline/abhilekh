/* test-node.js — the entry point a checker looks for.
 *
 * The suite lives in `tests/self-tests.js`, which is where it belongs; this file exists because
 * every tool in the fleet — CI, gate-kit's claims check — runs `node test-node.js` by convention,
 * and a repository whose suite is somewhere else reads as a repository with no suite.
 *
 *   node test-node.js
 */
"use strict";
require("./tests/self-tests.js");
