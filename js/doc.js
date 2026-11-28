// Document rendering, A4 pagination and print preview.
import { resolve, buildTokenMap } from './tokens.js';

const MM = 96 / 25.4;

export function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (isNaN(d)) return v;
  return `${String(d.getDate()).padStart(2, '0')}/${String(d.getMonth() + 1).padStart(2, '0')}/${d.getFullYear()}`;
}

function el(tag, cls, text) {
  const n = document.createElement(tag);
  if (cls) n.className = cls;
  if (text != null) n.textContent = text;
  return n;
}

// ---------- build the document body as a flat list of nodes ----------
export function buildDocNodes(doc, settings) {
  const map = buildTokenMap(settings, doc);
  const missing = new Set();
  const nodes = [];

  const tx = (s) => {
    const r = resolve(s, map);
    r.missing.forEach(m => missing.add(m));
    return r.text;
  };

  for (const b of doc.blocks || []) {
    if (b.type === 'h2') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      const h = el('h2', '', t);
      h.dataset.keep = 'next';
      nodes.push(h);
    } else if (b.type === 'p') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      nodes.push(el('p', '', t));
    } else if (b.type === 'list') {
      const items = (b.items || []).map(i => tx(i)).filter(i => i.trim());
      if (!items.length) continue;
      const ul = el('ul');
      items.forEach(i => ul.appendChild(el('li', '', i)));
      nodes.push(ul);
    } else if (b.type === 'evidence') {
      const t = tx(b.text);
      if (!t.trim()) continue;
      const d = el('div', 'ev');
      const s = el('strong', '', 'Evidence. ');
      d.appendChild(s);
      d.appendChild(document.createTextNode(t.replace(/^Evidence:\s*/i, '')));
      nodes.push(d);
    } else if (b.type === 'table') {
      const cols = b.cols || [];
      if (!cols.length) continue;
      const t = document.createElement('table');
      const thead = document.createElement('thead');
      const hr = document.createElement('tr');
      cols.forEach(c => hr.appendChild(el('th', '', tx(c))));
      thead.appendChild(hr);
      t.appendChild(thead);
      const tb = document.createElement('tbody');
      (b.rows || []).forEach(row => {
        const tr = document.createElement('tr');
        cols.forEach((_, i) => tr.appendChild(el('td', '', tx((row && row[i]) || ''))));
        tb.appendChild(tr);
      });
      if (!(b.rows || []).length) {
        const tr = document.createElement('tr');
        cols.forEach(() => tr.appendChild(el('td', '', '')));
        tb.appendChild(tr);
      }
      t.appendChild(tb);
      nodes.push(t);
    }
  }

  nodes.push(buildSignatureBlock(doc, settings, tx));
  return { nodes, missing: [...missing] };
}

function buildSignatureBlock(doc, settings, tx) {
  const wrap = el('div', 'sigblock');
  const m = doc.meta || {};
  const t = document.createElement('table');
  const thead = document.createElement('thead');
  const hr = document.createElement('tr');
  ['Prepared by', 'Reviewed by', 'Approved by'].forEach(h => hr.appendChild(el('th', '', h)));
  thead.appendChild(hr);
  t.appendChild(thead);

  const roles = [
    { label: 'Prepared by', name: m.prepared_by, desig: m.prepared_desig, date: m.prepared_on },
    { label: 'Reviewed by', name: m.reviewed_by, desig: m.reviewed_desig, date: m.reviewed_on },
    { label: 'Approved by', name: m.approved_by, desig: m.approved_desig, date: m.approved_on }
  ];

  const tb = document.createElement('tbody');
  const rowName = document.createElement('tr');
  const rowDesig = document.createElement('tr');
  const rowSig = document.createElement('tr');
  const rowDate = document.createElement('tr');
  roles.forEach(r => {
    rowName.appendChild(el('td', '', tx(r.name || '') || '\u00a0'));
    rowDesig.appendChild(el('td', '', tx(r.desig || '') || '\u00a0'));
    const sd = el('td', '', '');
    sd.style.height = '14mm';
    rowSig.appendChild(sd);
    rowDate.appendChild(el('td', '', r.date ? fmtDate(r.date) : '\u00a0'));
  });
  tb.appendChild(rowName);
  tb.appendChild(rowDesig);
  tb.appendChild(rowSig);
  tb.appendChild(rowDate);
  t.appendChild(tb);
  wrap.appendChild(t);

  const seal = el('div', 'seal', 'Hospital Seal / Stamp');
  wrap.appendChild(seal);
  wrap.dataset.keep = 'self';
  return wrap;
}

// ---------- pagination ----------
function makePage(root) {
  const page = el('div', 'page');
  const hd = el('div', 'pg-hd');
  hd.innerHTML = '<div class="l"></div><div class="c"></div><div class="r"></div>';
  const body = el('div', 'pg-body');
  const ft = el('div', 'pg-ft');
  ft.innerHTML = '<div class="l"></div><div class="c"></div><div class="r"></div>';
  page.appendChild(hd);
  page.appendChild(body);
  page.appendChild(ft);
  root.appendChild(page);
  return { page, hd, body, ft };
}

function overflow(cur) {
  return cur.body.scrollHeight > cur.body.clientHeight + 1;
}

export function paginate(nodes, root) {
  root.innerHTML = '';
  let cur = makePage(root);

  const newPage = () => { cur = makePage(root); };

  const appendAtomic = (node) => {
    cur.body.appendChild(node);
    if (overflow(cur)) {
      cur.body.removeChild(node);
      if (cur.body.childNodes.length > 0) newPage();
      cur.body.appendChild(node);
    }
  };

  const appendTable = (table) => {
    const head = table.tHead ? table.tHead.cloneNode(true) : null;
    const bodyRows = [...table.tBodies[0].rows];
    const headRows = () => (t.tHead ? 1 : 0);
    let t = null;

    const startTable = () => {
      t = document.createElement('table');
      if (head) t.appendChild(head.cloneNode(true));
      cur.body.appendChild(t);
    };
    startTable();

    for (const row of bodyRows) {
      t.appendChild(row);
      if (!overflow(cur)) continue;
      t.removeChild(row);

      if (t.rows.length > headRows()) {
        newPage();
        startTable();
        t.appendChild(row);
        continue;
      }

      // nothing but the header fits here — carry the whole table forward
      t.remove();
      const prev = cur.body.lastElementChild;
      if (cur.body.childNodes.length === 0) {
        startTable();
        t.appendChild(row);
        continue;
      }
      newPage();
      if (prev && prev.dataset && prev.dataset.keep === 'next' && prev.tagName === 'H2') {
        prev.remove();
        cur.body.appendChild(prev);
      }
      startTable();
      t.appendChild(row);
    }
    if (t && t.rows.length === headRows()) t.remove();
  };

  let i = 0;
  while (i < nodes.length) {
    const n = nodes[i];
    if (n.tagName === 'TABLE') { appendTable(n); i++; continue; }
    if (n.dataset && n.dataset.keep === 'next' && i + 1 < nodes.length && nodes[i + 1].tagName !== 'TABLE') {
      cur.body.appendChild(n);
      cur.body.appendChild(nodes[i + 1]);
      if (overflow(cur)) {
        cur.body.removeChild(nodes[i + 1]);
        cur.body.removeChild(n);
        if (cur.body.childNodes.length > 0) newPage();
        cur.body.appendChild(n);
        cur.body.appendChild(nodes[i + 1]);
      }
      i += 2;
      continue;
    }
    appendAtomic(n);
    i++;
  }

  // cleanup: never leave a heading as the last thing on a page
  const pages = [...root.querySelectorAll('.page')];
  for (let i = 0; i < pages.length - 1; i++) {
    const body = pages[i].querySelector('.pg-body');
    const nextBody = pages[i + 1].querySelector('.pg-body');
    let guard = 0;
    while (guard++ < 4) {
      const last = body.lastElementChild;
      if (!last || last.tagName !== 'H2') break;
      if (!nextBody.firstElementChild) break;
      body.removeChild(last);
      nextBody.insertBefore(last, nextBody.firstElementChild);
    }
  }
  pages.forEach((p, idx) => paintChrome(p, idx + 1, pages.length));
  return pages;
}

function paintChrome(page, n, total) {
  const doc = page.__doc;
  const hd = page.querySelector('.pg-hd');
  const ft = page.querySelector('.pg-ft');
  const d = window.__abhilekh_ctx;
  if (!d) return;
  const { settings, doc: docu } = d;
  const h = settings.hospital || {};
  const m = docu.meta || {};

  const left = hd.querySelector('.l');
  const centre = hd.querySelector('.c');
  const right = hd.querySelector('.r');

  if (h.logo) {
    const img = document.createElement('img');
    img.src = h.logo; img.alt = '';
    left.appendChild(img);
  }
  const nm = el('div', 'hname', h.name || '[Hospital name not set]');
  left.appendChild(nm);

  centre.appendChild(el('div', 'htitle', docu.title || ''));
  centre.appendChild(el('div', 'hid', m.document_id || ''));

  if (h.accLogo) {
    const img = document.createElement('img');
    img.src = h.accLogo; img.alt = '';
    right.appendChild(img);
  }
  right.appendChild(el('div', 'hacc', h.accNo ? `Accredited by ${h.standardLabel || 'NABH'}\n${h.accNo}` : (h.standardLabel || '')));

  ft.querySelector('.l').textContent = `${m.document_id || ''}  ·  v${m.version || '1.0'}`;
  ft.querySelector('.c').textContent = `Page ${n} of ${total}`;
  ft.querySelector('.r').textContent = `Issued ${fmtDate(m.issue_date)}  ·  Review ${fmtDate(m.review_date)}`;
}

export function renderPreview(container, doc, settings) {
  window.__abhilekh_ctx = { doc, settings };
  const { nodes, missing } = buildDocNodes(doc, settings);
  // paginate into the offscreen print root so layout is measured, then move
  const root = document.getElementById('printroot');
  paginate(nodes, root);

  const scaler = el('div');
  scaler.style.transformOrigin = 'top left';
  while (root.firstChild) scaler.appendChild(root.firstChild);

  const wrap = el('div', 'pv-wrap');
  wrap.appendChild(scaler);
  container.innerHTML = '';
  container.appendChild(wrap);

  const fit = () => {
    const avail = wrap.clientWidth - 20;
    const s = Math.min(1, avail / (210 * MM));
    scaler.style.transform = `scale(${s})`;
    scaler.style.height = (scaler.scrollHeight * s) + 'px';
    scaler.style.width = (210 * MM) + 'px';
    wrap.style.minHeight = (scaler.scrollHeight * s + 30) + 'px';
  };
  requestAnimationFrame(fit);
  window.addEventListener('resize', fit, { passive: true });

  return { missing, pages: scaler.querySelectorAll('.page').length };
}

export function preparePrint(doc, settings) {
  window.__abhilekh_ctx = { doc, settings };
  const root = document.getElementById('printroot');
  const { nodes } = buildDocNodes(doc, settings);
  paginate(nodes, root);
  return root;
}

export function printDoc(doc, settings) {
  preparePrint(doc, settings);
  window.print();
  setTimeout(() => { document.getElementById('printroot').innerHTML = ''; }, 1500);
}
