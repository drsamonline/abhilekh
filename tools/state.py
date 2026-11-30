#!/usr/bin/env python3
"""Write STATE.json from what is actually in the repo.

Counts come from the packs themselves, not from memory, so the file cannot
drift from the code. Run after any content or code change:

    python3 tools/state.py
"""
import json, pathlib, re, subprocess, datetime

root = pathlib.Path(__file__).resolve().parent.parent
packs_dir = root / "docs/play/packs"

packs = []
for f in sorted(packs_dir.glob("*.pack.js")):
    src = f.read_text()
    # only the standard packs carry `var PACK =`; the repertory pack is a dataset
    if "var PACK = " not in src:
        continue
    start = src.index("var PACK = ") + len("var PACK = ")
    end = src.index(";\n  if (typeof module")
    p = json.loads(src[start:end])
    blocks = sum(len(t["blocks"]) for t in p["templates"])
    packs.append({
        "id": p["id"],
        "name": p["name"],
        "standard": p["standard"],
        "effective": p["effective"],
        "templates": len(p["templates"]),
        "blocks": blocks,
        "core": sum(1 for t in p["templates"] if t.get("core")),
        "chapters": sorted({t["chapter"] for t in p["templates"]}),
        "has_chapter_stats": "chapterStats" in p,
        "elements": sum(v["elements"] for v in p.get("chapterStats", {}).values()) if "chapterStats" in p else None,
        "file": str(f.relative_to(root)),
    })

status = (root / "docs/STATUS.md").read_text()

def rows(section_header):
    try:
        body = status.split(section_header, 1)[1]
    except IndexError:
        return 0
    body = body.split("\n## ", 1)[0]
    return len([l for l in body.splitlines() if l.startswith("| ") and not l.startswith("| ID") and not l.startswith("| #") and not l.startswith("|---")])

def count_done():
    body = status.split("## 1. Done", 1)[1].split("\n## ", 1)[0]
    return len([l for l in body.splitlines() if re.match(r"^\| D\d+", l)])

def count_left():
    body = status.split("## 2. Left", 1)[1].split("\n## ", 1)[0]
    return len([l for l in body.splitlines() if re.match(r"^\| L\d+", l)])

def count_enh():
    body = status.split("## 3. Enhancements", 1)[1].split("\n## ", 1)[0]
    done = len(re.findall(r"~~E\d+~~", body))
    total = len(re.findall(r"^\| ~?~?E\d+", body, re.M))
    return total, done

total_enh, shipped_enh = count_enh()

try:
    tests = subprocess.run(["node", "tests/self-tests.js"], cwd=root, capture_output=True, text=True).stdout
    m = re.search(r"(\d+) passed, (\d+) failed", tests)
    assertions, failures = (int(m.group(1)), int(m.group(2))) if m else (None, None)
except Exception:
    assertions, failures = None, None

state = {
    "repo": "abhilekh",
    "version": (root / "PAGES.json").read_text().split('"version": "')[1].split('"')[0],
    "saved_at": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
    "demo": "https://drsamonline.github.io/abhilekh/",
    "pages_pending": "Pages must be set to branch main, folder /docs",
    "standards": packs,
    "totals": {
        "packs": len(packs),
        "templates": sum(p["templates"] for p in packs),
        "blocks": sum(p["blocks"] for p in packs),
        "core_templates": sum(p["core"] for p in packs),
    },
    "work": {
        "done_items": count_done(),
        "left_items": count_left(),
        "enhancements_total": total_enh,
        "enhancements_shipped": shipped_enh,
        "enhancements_open": total_enh - shipped_enh,
    },
    "tests": {"assertions": assertions, "failed": failures, "suite": "tests/self-tests.js",
              "layout": "tests/layout-tests.js"},
    "not_built": [
        "version diff before approval",
        "auto-backup reminder",
        "passphrase encryption at rest",
        "Hindi and bilingual output",
        "repertorisation engine",
        "30-day grace on superseded downloads",
        "release artifacts (EXE, APK)",
    ],
}

(root / "STATE.json").write_text(json.dumps(state, indent=2, ensure_ascii=False) + "\n")
print(json.dumps({k: state[k] for k in ("version", "totals", "work", "tests")}, indent=2))
