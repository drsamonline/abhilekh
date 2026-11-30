#!/usr/bin/env bash
# Build the desktop binaries from the web app.
#
#   ELECTRON_ZIP_DIR  folder holding electron-v<ver>-<platform>-<arch>.zip
#   ELECTRON_VERSION  must match those zips
#   OUT_DIR           where the binaries land (default ../dist)
#
# The web app is copied into a staging folder with only main.js, a minimal
# package.json and the app itself, so the shipped tree carries no build tooling.
set -euo pipefail
cd "$(dirname "$0")"

VER="${ELECTRON_VERSION:-33.4.11}"
ZIPS="${ELECTRON_ZIP_DIR:-../.electron-cache}"
OUT="${OUT_DIR:-../dist}"

rm -rf stage && mkdir -p stage/app
cp main.js stage/
cp -r ../docs/play/. stage/app/
cp ../NOTICE stage/NOTICE.txt 2>/dev/null || true
cp ../LICENSE stage/LICENSE.txt 2>/dev/null || true
node -e '
const p = require("./package.json");
const out = { name: p.name, productName: p.productName, version: p.version,
              description: p.description, main: p.main, author: p.author, license: p.license };
require("fs").writeFileSync("stage/package.json", JSON.stringify(out, null, 2) + "\n");
'
mkdir -p "$OUT"

echo "== linux-x64 =="
npx electron-packager stage Abhilekh \
  --platform linux --arch x64 \
  --electron-version "$VER" \
  --electron-zip-dir "$ZIPS" \
  --out "$OUT" --overwrite \
  --app-copyright "Dr Sohil Momin" \
  --app-version "$(node -p "require('./package.json').version")"

echo "== win32-x64 =="
# electron-packager insists on rcedit for Windows and rcedit needs wine. Unpacking
# the official zip and renaming the launcher gives the same tree without it; the
# exe keeps Electron's default file properties.
TARGET="$OUT/Abhilekh-win32-x64"
rm -rf "$TARGET"; mkdir -p "$TARGET"
unzip -q "$ZIPS/electron-v$VER-win32-x64.zip" -d "$TARGET"
mv "$TARGET/electron.exe" "$TARGET/Abhilekh.exe"
mkdir -p "$TARGET/resources/app"
cp -r stage/. "$TARGET/resources/app/"

echo "built into $OUT"
