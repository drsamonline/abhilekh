/* Abhilekh — desktop shell.
 * SPDX-License-Identifier: PolyForm-Noncommercial-1.0.0
 * (c) 2026 Dr Sohil Momin
 *
 * The app is a static page. This wraps it in a window, keeps it offline, and
 * gives it a print path that behaves the same on Windows and Linux.
 */
const { app, BrowserWindow, Menu, shell, dialog } = require('electron');
const path = require('path');

let win = null;

function createWindow() {
  win = new BrowserWindow({
    width: 1280,
    height: 900,
    minWidth: 900,
    minHeight: 600,
    backgroundColor: '#f6f8f8',
    title: 'Abhilekh',
    webPreferences: {
      contextIsolation: true,
      nodeIntegration: false,
      sandbox: true,
      spellcheck: false
    }
  });

  win.loadFile(path.join(__dirname, 'app', 'index.html'));

  // anything that tries to leave the app opens in the real browser
  win.webContents.setWindowOpenHandler(({ url }) => {
    if (/^https?:/.test(url)) shell.openExternal(url);
    return { action: 'deny' };
  });
  win.webContents.on('will-navigate', (e, url) => {
    if (!url.startsWith('file://')) { e.preventDefault(); shell.openExternal(url); }
  });
}

function menu() {
  const isMac = process.platform === 'darwin';
  return Menu.buildFromTemplate([
    ...(isMac ? [{ role: 'appMenu' }] : []),
    {
      label: 'File',
      submenu: [
        { label: 'Print / Save PDF…', accelerator: 'CmdOrCtrl+P', click: () => win && win.webContents.print({ silent: false, printBackground: true }) },
        { type: 'separator' },
        isMac ? { role: 'close' } : { role: 'quit' }
      ]
    },
    { role: 'editMenu' },
    {
      label: 'View',
      submenu: [
        { role: 'reload' },
        { role: 'forceReload' },
        { type: 'separator' },
        { role: 'resetZoom' },
        { role: 'zoomIn' },
        { role: 'zoomOut' },
        { type: 'separator' },
        { role: 'togglefullscreen' },
        { role: 'toggleDevTools' }
      ]
    },
    {
      label: 'Help',
      submenu: [
        { label: 'Where is my data?', click: () => dialog.showMessageBox(win, {
            type: 'info',
            title: 'Where is my data?',
            message: 'Your documents live inside this application, in a folder on this computer:',
            detail: app.getPath('userData') + '\n\nTo move to another machine, use Settings → Data → Download backup, then restore that file there. Uninstalling the app deletes this folder.'
          }) },
        { label: 'About Abhilekh', click: () => dialog.showMessageBox(win, {
            type: 'info', title: 'About',
            message: 'Abhilekh ' + app.getVersion(),
            detail: 'Offline, print-ready accreditation documents.\nNo server, no account, no telemetry.\n\nPolyForm Noncommercial 1.0.0.'
          }) }
      ]
    }
  ]);
}

app.whenReady().then(() => {
  Menu.setApplicationMenu(menu());
  createWindow();
  app.on('activate', () => { if (BrowserWindow.getAllWindows().length === 0) createWindow(); });
});

app.on('window-all-closed', () => { if (process.platform !== 'darwin') app.quit(); });
