#!/usr/bin/env python3
"""check-sw.py — every file the app can load is cached, in all three copies of the worker.

    python3 tools/check-sw.py

The app ships its worker in three places (`desktop/app`, `desktop/stage/app`, `docs/play`), and
each copy has its own list shape: one uses `ASSETS`, the others split the shell across `SHELL`,
`PACKS` and `FIXED`. A check that reads one name would pass a copy that caches nothing.

What it found the first time it ran: `repertory-kit.js`, `packs/repertory-boericke.pack.js`, the
two manifest icons and `licence-pubkey.js` were loadable and uncached in every copy — so the
repertory engine and the licence check would have failed offline, in an app whose whole promise is
that it opens with no network.

Exit 0 every copy caches every file it can load, 1 it does not.
"""
from __future__ import annotations

import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
COPIES = ["desktop/app", "desktop/stage/app", "docs/play"]
LISTS = ["ASSETS", "SHELL", "PACKS", "FIXED"]
SUFFIXES = {".js", ".css", ".woff2", ".svg", ".png", ".webmanifest"}


def listed(source: str) -> set[str]:
    out: set[str] = set()
    for name in LISTS:
        m = re.search(r"const " + name + r" = \[(.*?)\];", source, re.S)
        if not m:
            continue
        for hit in re.findall(r'"([^"]*)"|\'([^\']*)\'', m.group(1)):
            value = hit[0] or hit[1]
            out.add(value.replace("./", "", 1))
    return out


def walk(directory: Path) -> list[str]:
    out = []
    for path in directory.rglob("*"):
        if not path.is_file() or ".git" in path.parts:
            continue
        if path.name == "sw.js" or path.suffix not in SUFFIXES:
            continue
        out.append(str(path.relative_to(directory)).replace("\\", "/"))
    return sorted(out)


def main() -> int:
    failures = 0
    for copy in COPIES:
        directory = ROOT / copy
        worker = directory / "sw.js"
        if not worker.is_file():
            print(f"  FAIL  {copy}: no sw.js")
            failures += 1
            continue
        have = listed(worker.read_text(encoding="utf-8"))
        files = walk(directory)
        missing = [f for f in files if f not in have]
        absent = [p for p in have if p and not p.endswith("/") and not (directory / p).exists()]
        if missing or absent:
            failures += 1
            print(f"  FAIL  {copy}: {len(missing)} loadable and uncached, {len(absent)} cached and absent")
            for f in missing[:10]:
                print(f"          {f} — the app fails offline without it")
            for f in absent[:10]:
                print(f"          {f} — cached, and there is no such file")
        else:
            print(f"  ok    {copy}: {len(files)} file(s) loadable, all cached")
    print(f"\n{'every copy caches what it can load' if not failures else str(failures) + ' copy/copies out of step'}")
    return 0 if not failures else 1


if __name__ == "__main__":
    sys.exit(main())
