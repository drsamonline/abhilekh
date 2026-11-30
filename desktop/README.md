# Desktop builds

The app is a static page. This wraps it in Electron so it can be handed to someone
as a file rather than a folder and a browser.

| | |
|---|---|
| Windows | `Abhilekh-win32-x64/Abhilekh.exe` — no install, unzip and run |
| Linux | `Abhilekh-linux-x64/Abhilekh` — no install, unzip and run |
| Size | about 265 MB each, which is Chromium |

## Building

```bash
mkdir -p .electron-cache && cd .electron-cache
V=33.4.11
for p in linux-x64 win32-x64; do
  curl -sSLO "https://github.com/electron/electron/releases/download/v$V/electron-v$V-$p.zip"
done
cd ../desktop && npm install --no-audit --no-fund --ignore-scripts
ELECTRON_VERSION=33.4.11 ELECTRON_ZIP_DIR=../.electron-cache bash build.sh
```

Or push a tag: `.github/workflows/desktop.yml` builds both and attaches them to the
release.

## Two things to know

**The Windows build has no exe metadata.** Stamping version, copyright and icon uses
`rcedit`, which needs wine, and CI has no wine. The binary runs; its file properties
say "Electron". Build on Windows if that matters.

**Data location.** Documents live in Electron's per-user data folder, shown under
Help → Where is my data?. Uninstalling deletes it. Back up from Settings → Data.

## Not verified

The Linux binary was built here but not executed — this sandbox has no GTK3 and no
display. The Windows binary was not executed either. Both were checked for format
(`PE32+` and `ELF 64-bit`) and for the app tree inside `resources/app`.
