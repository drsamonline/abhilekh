import { renderHome, renderSettings, renderLibrary, renderDoc, renderPreviewView } from './views.js';
import { getSettings } from './store.js';

const app = document.getElementById('app');

const VERSION = 'v0.1.0';
const verEl = document.getElementById('ver');
if (verEl) verEl.textContent = `${VERSION} · ${new Date().toISOString().slice(0, 10)}`;

function setNav(name) {
  document.querySelectorAll('.tabs a').forEach(a => a.classList.toggle('active', a.dataset.nav === name));
}

async function route() {
  const hash = location.hash.replace(/^#/, '') || '/';
  const parts = hash.split('/').filter(Boolean);
  app.innerHTML = '';

  try {
    if (parts[0] === 'settings') { setNav('settings'); await renderSettings(app); }
    else if (parts[0] === 'library') { setNav('library'); await renderLibrary(app); }
    else if (parts[0] === 'doc' && parts[1]) { setNav(''); await renderDoc(app, parts[1]); }
    else if (parts[0] === 'preview' && parts[1]) { setNav(''); await renderPreviewView(app, parts[1]); }
    else { setNav('home'); await renderHome(app); }
  } catch (e) {
    console.error(e);
    app.innerHTML = `<div class="card"><h2>Something went wrong</h2><p class="small">${e.message}</p></div>`;
  }
  window.scrollTo(0, 0);
}

window.addEventListener('hashchange', route);
route();

// first-run seeding of the hospital name from nothing is left to the user.

// make Ctrl+P work from the preview screen, not just the Print button
window.addEventListener('beforeprint', () => {
  const root = document.getElementById('printroot');
  if (root && !root.children.length && window.__printDoc && window.__printSettings) {
    import('./doc.js').then(m => m.preparePrint(window.__printDoc, window.__printSettings));
  }
});

if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => {});
  });
}
