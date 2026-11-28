// UI views
import { getSettings, saveSettings, listDocs, getDoc, putDoc, delDoc, uid, audit, auditLog, verifyAudit, exportAll, importAll, DEFAULT_SETTINGS } from './store.js';
import { ROLES, TOKEN_GROUPS, insertTokenAtCursor, buildTokenMap, resolve } from './tokens.js';
import { renderPreview, printDoc, preparePrint, buildDocNodes, fmtDate } from './doc.js';

export function h(tag, props, ...kids) {
  const n = document.createElement(tag);
  if (props) for (const [k, v] of Object.entries(props)) {
    if (v == null || v === false) continue;
    if (k === 'class') n.className = v;
    else if (k === 'html') n.innerHTML = v;
    else if (k.startsWith('on')) n.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'style') n.setAttribute('style', v);
    else n.setAttribute(k, v);
  }
  kids.flat().forEach(c => { if (c == null || c === false) return; n.appendChild(typeof c === 'string' ? document.createTextNode(c) : c); });
  return n;
}

export function toast(msg) {
  const t = document.getElementById('toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(t._t);
  t._t = setTimeout(() => t.classList.remove('show'), 2400);
}

let PACK = null;
let settingsSaver = async () => {};
let refreshChecks = () => {};
export async function loadPack() {
  if (PACK) return PACK;
  const r = await fetch('packs/homoeopathy-nch.json');
  PACK = await r.json();
  return PACK;
}

const STATE_LABEL = { draft: 'Draft', final: 'Finalised' };

// ------------------------------------------------------------------ home
export async function renderHome(main) {
  const [settings, docs] = await Promise.all([getSettings(), listDocs()]);
  const ready = !!settings.hospital.name;
  main.innerHTML = '';

  main.appendChild(h('div', { class: 'row between', style: 'margin-bottom:16px' }, [
    h('div', {}, h('h1', {}, 'Abhilekh'), h('p', { class: 'small', style: 'margin:0' }, 'Accreditation documents, written once and reused.'))
  ]));

  if (!ready) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('h2', {}, 'Start with master settings'),
      h('p', {}, 'Fill in the hospital profile, the people who sign documents, departments, committees and licences once. Every document after that arrives pre-filled.'),
      h('a', { class: 'btn primary', href: '#/settings' }, 'Open master settings')
    ));
  }

  const draft = docs.filter(d => d.state !== 'final');
  const final = docs.filter(d => d.state === 'final');

  const stats = h('div', { class: 'grid', style: 'margin-bottom:16px' });
  [[docs.length, 'Documents'], [draft.length, 'In draft'], [final.length, 'Finalised'], [settings.people.length, 'People on file']]
    .forEach(([n, l]) => stats.appendChild(h('div', { class: 'card tight' },
      h('div', { style: 'font-size:1.7rem;font-weight:700;line-height:1.1' }, String(n)),
      h('div', { class: 'small' }, l))));
  main.appendChild(stats);

  // licences expiring
  const soon = (settings.licences || []).filter(l => {
    if (!l.expiry) return false;
    const d = (new Date(l.expiry) - Date.now()) / 86400000;
    return d < 90;
  });
  if (soon.length) {
    main.appendChild(h('div', { class: 'card' },
      h('h2', {}, 'Licences needing attention'),
      ...soon.map(l => h('div', { class: 'check bad' },
        h('span', { class: 'dot bad' }, '!'),
        h('div', {}, h('strong', {}, l.type || 'Licence'), ` — ${l.number || ''} · expires ${fmtDate(l.expiry)}`)))));
  }

  main.appendChild(h('div', { class: 'row between', style: 'margin:20px 0 10px' },
    h('h2', { style: 'margin:0' }, 'Recent documents'),
    h('a', { class: 'btn', href: '#/library' }, 'New from library')));

  if (!docs.length) {
    main.appendChild(h('div', { class: 'card empty' },
      h('h3', {}, 'No documents yet'),
      h('p', {}, 'Pick a template from the library. It arrives with its full structure and marked exemplar text.'),
      h('a', { class: 'btn primary', href: '#/library' }, 'Open the library')));
  } else {
    const list = h('div', { class: 'stack' });
    docs.slice(0, 12).forEach(d => list.appendChild(docRow(d)));
    main.appendChild(list);
  }
}

function docRow(d) {
  const pill = h('span', { class: `pill ${d.state === 'final' ? 'final' : 'draft'}` }, STATE_LABEL[d.state] || 'Draft');
  return h('a', { class: 'card tight row between', href: `#/doc/${d.id}`, style: 'text-decoration:none;color:inherit;margin:0' },
    h('div', { style: 'min-width:0' },
      h('div', { style: 'font-weight:600' }, d.title),
      h('div', { class: 'small' }, `${d.meta.document_id || 'no ID'} · updated ${new Date(d.updatedAt).toLocaleDateString('en-IN')}`)),
    pill);
}

// ------------------------------------------------------------------ settings
export async function renderSettings(main) {
  const s = await getSettings();
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Master settings'));
  main.appendChild(h('p', { class: 'small' }, 'Fill once. Every document, signature block and register pulls from here.'));

  const tabs = h('div', { class: 'filters' });
  const body = h('div');
  const sections = ['Hospital', 'People', 'Departments', 'Committees', 'Licences', 'Data'];
  let active = 'Hospital';
  const draw = () => {
    tabs.innerHTML = '';
    sections.forEach(x => tabs.appendChild(h('button', {
      class: `btn sm ${x === active ? 'primary' : ''}`,
      onclick: () => { active = x; draw(); }
    }, x)));
    body.innerHTML = '';
    body.appendChild(SECTION_DRAW[active](s));
  };
  draw();
  main.appendChild(tabs);
  main.appendChild(body);

  settingsSaver = async () => { await saveSettings(s); };
  window.__settingsDraft = s;
}

const SECTION_DRAW = {
  Hospital(s) {
    const f = h('div', { class: 'card' });
    const field = (label, key, type = 'text', ph = '') => {
      const inp = h('input', { type, value: s.hospital[key] || '', placeholder: ph });
      inp.addEventListener('input', () => { s.hospital[key] = inp.value; settingsSaver(); });
      return h('label', { class: 'field' }, h('span', {}, label), inp);
    };
    f.appendChild(h('h2', {}, 'Hospital identity'));
    f.appendChild(field('Hospital name (as printed on documents)', 'name', 'text', 'e.g. Motiwala Homoeopathic Medical College & Hospital'));
    f.appendChild(field('Short name', 'shortName', 'text', 'Used in document IDs'));
    const addr = h('textarea', { placeholder: 'Full postal address' });
    addr.value = s.hospital.address || '';
    addr.addEventListener('input', () => { s.hospital.address = addr.value; settingsSaver(); });
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Address'), addr));
    const grid = h('div', { class: 'grid' });
    grid.appendChild(field('Phone', 'phone'));
    grid.appendChild(field('Email', 'email', 'email'));
    grid.appendChild(field('Website', 'website'));
    grid.appendChild(field('Registration number', 'regNo'));
    grid.appendChild(field('Accreditation number', 'accNo'));
    grid.appendChild(field('Accreditation valid to', 'accValidTo', 'date'));
    grid.appendChild(field('Sanctioned beds', 'beds', 'number'));
    f.appendChild(grid);
    f.appendChild(h('label', { class: 'field' }, h('span', {}, 'Accrediting body label'),
      (() => {
        const sel = h('select');
        ['NCH Minimum Essential Standards', 'NABH', 'NABH AYUSH', 'NABH SHCO', 'NABH Entry Level'].forEach(o => {
          const opt = h('option', { value: o }, o); if (s.hospital.standardLabel === o) opt.selected = true; sel.appendChild(opt);
        });
        sel.addEventListener('change', () => { s.hospital.standardLabel = sel.value; settingsSaver(); });
        return sel;
      })()));

    f.appendChild(h('h2', { style: 'margin-top:20px' }, 'Logos'));
    f.appendChild(h('p', { class: 'small' }, 'PNG or JPG. The hospital logo sits top-left, the accreditation logo top-right, both capped at 1.5 cm in print.'));
    const logos = h('div', { class: 'grid' });
    [['logo', 'Hospital logo'], ['accLogo', 'Accreditation logo']].forEach(([k, label]) => {
      const box = h('div', { class: 'card tight' });
      box.appendChild(h('div', { class: 'small', style: 'margin-bottom:6px' }, label));
      if (s.hospital[k]) box.appendChild(h('img', { src: s.hospital[k], style: 'max-height:60px;max-width:100%;display:block;margin-bottom:8px' }));
      const inp = h('input', { type: 'file', accept: 'image/*' });
      inp.addEventListener('change', () => {
        const file = inp.files[0]; if (!file) return;
        const fr = new FileReader();
        fr.onload = () => { s.hospital[k] = fr.result; settingsSaver(); renderSettings(document.getElementById('app')); };
        fr.readAsDataURL(file);
      });
      box.appendChild(inp);
      if (s.hospital[k]) box.appendChild(h('button', { class: 'btn sm ghost', onclick: () => { s.hospital[k] = ''; settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove'));
      logos.appendChild(box);
    });
    f.appendChild(logos);
    return f;
  },

  People(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'People'));
    card.appendChild(h('p', { class: 'small' }, 'Everyone who signs or appears in a document. The role field is what makes {superintendent_name} and the signature block fill themselves.'));
    const list = h('div', { class: 'stack' });
    (s.people || []).forEach((p, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: p[key] || '' });
        inp.addEventListener('input', () => { p[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      const roleSel = h('select');
      [h('option', { value: '' }, '— no fixed role —')]
        .concat(ROLES.map(r => h('option', { value: r.id }, r.label)))
        .forEach(o => roleSel.appendChild(o));
      roleSel.value = p.role || '';
      roleSel.addEventListener('change', () => { p.role = roleSel.value; settingsSaver(); });
      g.appendChild(mk('Name', 'name'));
      g.appendChild(mk('Designation', 'designation'));
      g.appendChild(h('label', { class: 'field', style: 'margin:0' }, h('span', {}, 'Role token'), roleSel));
      g.appendChild(mk('Department', 'dept'));
      g.appendChild(mk('Council registration no.', 'regNo'));
      g.appendChild(mk('Qualification', 'qualification'));
      row.appendChild(g);
      row.appendChild(h('div', { class: 'row', style: 'margin-top:8px' },
        h('button', { class: 'btn sm danger', onclick: () => { s.people.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove')));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', {
      class: 'btn primary', style: 'margin-top:10px',
      onclick: () => { s.people.push({ id: uid(), name: '', designation: '', role: '', dept: '', regNo: '', qualification: '' }); settingsSaver(); renderSettings(document.getElementById('app')); }
    }, '+ Add person'));
    return card;
  },

  Departments(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Departments'));
    const list = h('div', { class: 'stack' });
    (s.departments || []).forEach((d, i) => {
      const row = h('div', { class: 'row', style: 'gap:8px' });
      const mk = (key, ph) => {
        const inp = h('input', { type: 'text', value: d[key] || '', placeholder: ph, style: 'flex:1;min-width:120px' });
        inp.addEventListener('input', () => { d[key] = inp.value; settingsSaver(); });
        return inp;
      };
      row.appendChild(mk('name', 'Department name'));
      row.appendChild(mk('head', 'Head'));
      row.appendChild(mk('location', 'Location'));
      row.appendChild(h('button', { class: 'btn sm danger', onclick: () => { s.departments.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, '×'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:10px', onclick: () => { s.departments.push({ id: uid(), name: '', head: '', location: '' }); settingsSaver(); renderSettings(document.getElementById('app')); } }, '+ Add department'));
    return card;
  },

  Committees(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Committees'));
    card.appendChild(h('p', { class: 'small' }, 'Each committee gets its own file: terms of reference, constitution, minutes, action taken and attendance.'));
    const list = h('div', { class: 'stack' });
    (s.committees || []).forEach((c, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: c[key] || '' });
        inp.addEventListener('input', () => { c[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      g.appendChild(mk('Committee', 'name'));
      g.appendChild(mk('Chairperson', 'chair'));
      g.appendChild(mk('Member secretary', 'secretary'));
      g.appendChild(mk('Meeting frequency', 'frequency'));
      row.appendChild(g);
      row.appendChild(h('button', { class: 'btn sm danger', style: 'margin-top:8px', onclick: () => { s.committees.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', {
      class: 'btn primary', style: 'margin-top:10px',
      onclick: () => {
        s.committees.push({ id: uid(), name: '', chair: '', secretary: '', frequency: 'Monthly' });
        settingsSaver(); renderSettings(document.getElementById('app'));
      }
    }, '+ Add committee'));
    card.appendChild(h('p', { class: 'small', style: 'margin-top:12px' }, 'Mandatory set to consider: P&T, Infection Control, Quality and Safety, Medical Audit, Mortality, Grievance, Ethics, Safety, Blood Transfusion, Prevention of Sexual Harassment.'));
    return card;
  },

  Licences(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Statutory licences'));
    const list = h('div', { class: 'stack' });
    (s.licences || []).forEach((l, i) => {
      const row = h('div', { class: 'card tight' });
      const g = h('div', { class: 'grid' });
      const mk = (label, key, type = 'text') => {
        const inp = h('input', { type, value: l[key] || '' });
        inp.addEventListener('input', () => { l[key] = inp.value; settingsSaver(); });
        return h('label', { class: 'field', style: 'margin:0' }, h('span', {}, label), inp);
      };
      g.appendChild(mk('Licence', 'type'));
      g.appendChild(mk('Number', 'number'));
      g.appendChild(mk('Issuing authority', 'authority'));
      g.appendChild(mk('Expiry', 'expiry', 'date'));
      g.appendChild(mk('Renewal owner', 'owner'));
      row.appendChild(g);
      row.appendChild(h('button', { class: 'btn sm danger', style: 'margin-top:8px', onclick: () => { s.licences.splice(i, 1); settingsSaver(); renderSettings(document.getElementById('app')); } }, 'Remove'));
      list.appendChild(row);
    });
    card.appendChild(list);
    card.appendChild(h('button', { class: 'btn primary', style: 'margin-top:10px', onclick: () => { s.licences.push({ id: uid(), type: '', number: '', authority: '', expiry: '', owner: '' }); settingsSaver(); renderSettings(document.getElementById('app')); } }, '+ Add licence'));
    return card;
  },

  Data(s) {
    const card = h('div', { class: 'card' });
    card.appendChild(h('h2', {}, 'Backup, restore, audit'));
    card.appendChild(h('p', { class: 'small' }, 'Everything lives in this browser on this device. Clearing site data deletes it. Export a backup regularly and keep it somewhere safe.'));
    card.appendChild(h('div', { class: 'row', style: 'margin-bottom:14px' },
      h('button', {
        class: 'btn primary',
        onclick: async () => {
          const data = await exportAll();
          const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
          const a = h('a', { href: URL.createObjectURL(blob), download: `abhilekh-backup-${new Date().toISOString().slice(0, 10)}.json` });
          document.body.appendChild(a); a.click(); a.remove();
          toast('Backup downloaded');
        }
      }, 'Download backup'),
      h('label', { class: 'btn' }, 'Restore from file',
        (() => {
          const inp = h('input', { type: 'file', accept: '.json,application/json', style: 'display:none' });
          inp.addEventListener('change', async () => {
            const f = inp.files[0]; if (!f) return;
            try {
              const payload = JSON.parse(await f.text());
              const ok = confirm('Replace everything on this device with the backup? Cancel merges instead.');
              const n = await importAll(payload, ok ? 'replace' : 'merge');
              toast(`Restored ${n} documents`);
              renderSettings(document.getElementById('app'));
            } catch (e) { alert('Could not restore: ' + e.message); }
          });
          return inp;
        })())));

    const auditBox = h('div');
    auditBox.appendChild(h('h3', {}, 'Audit trail'));
    auditBox.appendChild(h('p', { class: 'small' }, 'Every action is written into a hash chain. If any entry is altered, the chain breaks and this check fails.'));
    const out = h('div', { class: 'small', style: 'margin-bottom:8px' }, 'Not checked yet.');
    auditBox.appendChild(out);
    auditBox.appendChild(h('button', {
      class: 'btn sm',
      onclick: async () => {
        const r = await verifyAudit();
        out.textContent = r.ok ? `Chain intact — ${r.count} entries verified.` : `Chain broken at entry dated ${new Date(r.at).toLocaleString('en-IN')} (${r.reason}).`;
        out.style.color = r.ok ? 'var(--ok)' : 'var(--warn)';
      }
    }, 'Verify chain'));
    card.appendChild(auditBox);

    card.appendChild(h('div', { style: 'margin-top:20px;padding-top:16px;border-top:1px solid var(--line)' },
      h('h3', { style: 'color:var(--warn)' }, 'Delete all data'),
      h('p', { class: 'small' }, 'Removes every document, setting and audit entry on this device. This cannot be undone.'),
      h('button', {
        class: 'btn danger',
        onclick: async () => {
          if (!confirm('Delete everything on this device? Export a backup first if you are unsure.')) return;
          const docs = await listDocs();
          for (const d of docs) await delDoc(d.id);
          await saveSettings(JSON.parse(JSON.stringify(DEFAULT_SETTINGS)));
          toast('All data deleted');
          location.hash = '#/';
        }
      }, 'Delete everything')));
    return card;
  }
};

// ------------------------------------------------------------------ library
export async function renderLibrary(main) {
  const [pack, docs] = await Promise.all([loadPack(), listDocs()]);
  const made = new Set(docs.map(d => d.templateId));
  main.innerHTML = '';
  main.appendChild(h('h1', {}, 'Library'));
  main.appendChild(h('p', { class: 'small' }, `${pack.name} — ${pack.standard}. Requirement summaries are in our own words; buy the regulation for the notified text.`));

  const filters = h('div', { class: 'filters' });
  const search = h('input', { type: 'text', placeholder: 'Search documents…', style: 'flex:1;min-width:180px' });
  const catSel = h('select');
  catSel.appendChild(h('option', { value: '' }, 'All categories'));
  [...new Set(pack.templates.map(t => t.category))].forEach(c => catSel.appendChild(h('option', { value: c }, c)));
  filters.appendChild(search);
  filters.appendChild(catSel);
  main.appendChild(filters);

  const grid = h('div', { class: 'grid' });
  main.appendChild(grid);

  const draw = () => {
    const q = search.value.toLowerCase();
    grid.innerHTML = '';
    const list = pack.templates.filter(t =>
      (!catSel.value || t.category === catSel.value) &&
      (!q || (t.title + ' ' + t.summary + ' ' + t.code).toLowerCase().includes(q)));
    if (!list.length) { grid.appendChild(h('div', { class: 'empty' }, h('p', {}, 'Nothing matches that search.'))); return; }
    list.forEach(t => {
      const card = h('div', { class: 'tpl' });
      card.appendChild(h('div', { class: 'row between' }, [
        h('h4', {}, t.title),
        made.has(t.id) ? h('span', { class: 'pill final' }, 'Created') : null
      ]));
      card.appendChild(h('p', {}, t.summary || ''));
      card.appendChild(h('div', { class: 'meta' },
        h('span', { class: 'pill' }, t.category),
        h('span', { class: 'small' }, t.chapter),
        h('div', { class: 'spacer' }),
        h('button', { class: 'btn sm primary', onclick: () => createFromTemplate(t) }, 'Use')));
      grid.appendChild(card);
    });
  };
  search.addEventListener('input', draw);
  catSel.addEventListener('change', draw);
  draw();
}

async function createFromTemplate(t) {
  const s = await getSettings();
  const docs = await listDocs();
  const n = docs.filter(d => d.templateId === t.id).length + 1;
  const short = (s.hospital.shortName || 'HOSP').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 6) || 'HOSP';
  const today = new Date().toISOString().slice(0, 10);
  const review = new Date(Date.now() + 365 * 86400000).toISOString().slice(0, 10);

  const doc = {
    id: uid(),
    packId: 'homoeopathy-nch',
    templateId: t.id,
    title: t.title,
    code: t.code,
    category: t.category,
    chapter: t.chapter,
    state: 'draft',
    createdAt: Date.now(),
    updatedAt: Date.now(),
    meta: {
      document_id: `${short}-${t.code}-${String(n).padStart(3, '0')}`,
      version: '1.0',
      issue_date: today,
      review_date: review,
      effective_date: today,
      document_owner: (s.people.find(p => p.role === 'quality_manager') || {}).name || '',
      prepared_by: (s.people.find(p => p.role === 'quality_manager') || {}).name || '',
      prepared_desig: (s.people.find(p => p.role === 'quality_manager') || {}).designation || '',
      reviewed_by: (s.people.find(p => p.role === 'deputy_superintendent') || {}).name || '',
      reviewed_desig: (s.people.find(p => p.role === 'deputy_superintendent') || {}).designation || '',
      approved_by: (s.people.find(p => p.role === 'superintendent') || {}).name || '',
      approved_desig: (s.people.find(p => p.role === 'superintendent') || {}).designation || '',
      supersedes: ''
    },
    blocks: t.blocks.map(b => JSON.parse(JSON.stringify(b)))
  };
  await putDoc(doc);
  await audit('create', doc.id, doc.title);
  location.hash = `#/doc/${doc.id}`;
}

// ------------------------------------------------------------------ document editor
export async function renderDoc(main, id) {
  const [doc, s] = await Promise.all([getDoc(id), getSettings()]);
  if (!doc) { main.innerHTML = '<div class="card empty"><h3>Document not found</h3></div>'; return; }

  main.innerHTML = '';
  const save = debounce(async () => { await putDoc(doc); }, 400);

  const head = h('div', { class: 'row between', style: 'margin-bottom:12px' });
  head.appendChild(h('div', {},
    h('h1', { style: 'margin:0;font-size:1.25rem' }, doc.title),
    h('div', { class: 'small' }, `${doc.meta.document_id} · v${doc.meta.version} · ${doc.category}`)));
  head.appendChild(h('div', { class: 'row' },
    h('a', { class: 'btn sm', href: '#/' }, 'Home'),
    h('a', { class: 'btn sm', href: `#/preview/${doc.id}` }, 'Preview'),
    h('button', { class: 'btn sm primary', onclick: () => openFinalise(doc, s) }, 'Finalise')));
  main.appendChild(head);

  const grid = h('div', { class: 'editor-grid' });
  const left = h('div');
  const right = h('div');
  grid.appendChild(left);
  grid.appendChild(right);
  main.appendChild(grid);

  // ---- blocks
  const blocksCard = h('div', { class: 'card' });
  blocksCard.appendChild(h('h2', {}, 'Content'));
  blocksCard.appendChild(h('p', { class: 'small' }, 'Click any line to edit. Marked exemplar text must be replaced or deleted before the document can be finalised.'));
  const tokenBar = h('div', { class: 'filters', style: 'margin-bottom:10px' });
  tokenBar.appendChild(h('span', { class: 'small', style: 'align-self:center' }, 'Insert:'));
  TOKEN_GROUPS.forEach(g => tokenBar.appendChild(h('select', {
    onchange: (e) => {
      const sel = e.target;
      if (!sel.value) return;
      const focused = document.activeElement;
      const target = focused && focused.classList && focused.classList.contains('block') ? focused : lastFocused;
      if (target) { insertTokenAtCursor(target, sel.value); target.dispatchEvent(new Event('input', { bubbles: true })); }
      else toast('Click into a line first, then choose a field');
      sel.value = '';
    }
  }, h('option', { value: '' }, g.group), ...g.tokens.map(t => h('option', { value: t }, t)))));
  blocksCard.appendChild(tokenBar);

  let lastFocused = null;
  const blocksWrap = h('div', { class: 'blocks editing' });

  const drawBlocks = () => {
    blocksWrap.innerHTML = '';
    doc.blocks.forEach((b, i) => {
      if (b.type === 'table') { blocksWrap.appendChild(tableBlock(b, i)); return; }
      const editable = b.type === 'p' || b.type === 'h2' || b.type === 'evidence';
      const div = h('div', {
        class: 'block' + (b.exemplar ? ' exemplar' : ''),
        'data-type': b.type,
        contenteditable: editable ? 'true' : 'false',
        spellcheck: 'true'
      });
      div.textContent = b.type === 'list' ? (b.items || []).join('\n') : (b.text || '');
      if (b.type === 'list') div.style.whiteSpace = 'pre-wrap';
      if (editable) {
        div.addEventListener('focus', () => { lastFocused = div; });
        div.addEventListener('input', () => {
          if (b.type === 'list') b.items = div.innerText.split('\n').filter(x => x.trim() !== '');
          else b.text = div.innerText;
          if (b.exemplar) { b.exemplar = false; div.classList.remove('exemplar'); }
          save();
        });
      }
      blocksWrap.appendChild(div);
    });
  };

  const tableBlock = (b, i) => {
    const wrap = h('div', { style: 'margin-bottom:14px' });
    const t = h('table', { class: 'tbl' });
    const thead = h('thead');
    const hr = h('tr');
    (b.cols || []).forEach((c, ci) => {
      const th = h('th', { contenteditable: 'true' }, c);
      th.addEventListener('input', () => { b.cols[ci] = th.innerText; save(); });
      hr.appendChild(th);
    });
    thead.appendChild(hr);
    t.appendChild(thead);
    const tb = h('tbody');
    (b.rows || []).forEach((row, ri) => {
      const tr = h('tr');
      (b.cols || []).forEach((_, ci) => {
        const td = h('td', { contenteditable: 'true' }, row[ci] || '');
        td.addEventListener('input', () => { b.rows[ri][ci] = td.innerText; save(); });
        tr.appendChild(td);
      });
      tb.appendChild(tr);
    });
    t.appendChild(tb);
    wrap.appendChild(t);
    wrap.appendChild(h('div', { class: 'tbl-ctl' },
      h('button', { class: 'btn sm', onclick: () => { b.rows.push(new Array((b.cols || []).length).fill('')); drawBlocks(); save(); } }, '+ row'),
      h('button', { class: 'btn sm', onclick: () => { if (b.rows.length) b.rows.pop(); drawBlocks(); save(); } }, '− row'),
      h('button', { class: 'btn sm', onclick: () => { b.cols.push('Column'); b.rows.forEach(r => r.push('')); drawBlocks(); save(); } }, '+ column')));
    return wrap;
  };

  drawBlocks();
  blocksCard.appendChild(blocksWrap);
  left.appendChild(blocksCard);

  // ---- metadata
  const metaCard = h('div', { class: 'card' });
  metaCard.appendChild(h('h2', {}, 'Document control'));
  const fields = [
    ['document_id', 'Document ID', 'text'],
    ['version', 'Version', 'text'],
    ['issue_date', 'Issue date', 'date'],
    ['review_date', 'Review date', 'date'],
    ['effective_date', 'Effective date', 'date'],
    ['document_owner', 'Document owner', 'text'],
    ['supersedes', 'Supersedes', 'text']
  ];
  fields.forEach(([k, label, type]) => {
    const inp = h('input', { type, value: doc.meta[k] || '' });
    inp.addEventListener('input', () => { doc.meta[k] = inp.value; save(); });
    metaCard.appendChild(h('label', { class: 'field' }, h('span', {}, label), inp));
  });

  metaCard.appendChild(h('h2', { style: 'margin-top:18px' }, 'Signatures'));
  [['prepared', 'Prepared by'], ['reviewed', 'Reviewed by'], ['approved', 'Approved by']].forEach(([k, label]) => {
    const g = h('div', { class: 'grid', style: 'grid-template-columns:1fr 1fr' });
    [['_by', 'Name'], ['_desig', 'Designation']].forEach(([suf, ph]) => {
      const inp = h('input', { type: 'text', value: doc.meta[k + suf] || '', placeholder: ph });
      inp.addEventListener('input', () => { doc.meta[k + suf] = inp.value; save(); });
      g.appendChild(inp);
    });
    metaCard.appendChild(h('div', { style: 'margin-bottom:12px' }, h('span', { class: 'small', style: 'font-weight:600' }, label), g));
  });
  right.appendChild(metaCard);

  // ---- checks
  const checkCard = h('div', { class: 'card' });
  checkCard.appendChild(h('h2', {}, 'Before export'));
  const checkList = h('div');
  checkCard.appendChild(checkList);
  right.appendChild(checkCard);

  const drawChecks = () => {
    const issues = validate(doc, s);
    checkList.innerHTML = '';
    issues.forEach(c => checkList.appendChild(h('div', { class: 'check' + (c.ok ? '' : ' bad') },
      h('span', { class: `dot ${c.ok ? 'ok' : 'bad'}` }, c.ok ? '✓' : '!'),
      h('div', {}, c.label))));
  };
  refreshChecks = drawChecks;
  drawChecks();
  window.__currentDoc = doc;
}

export function validate(doc, s) {
  const out = [];
  const m = doc.meta || {};
  const map = buildTokenMap(s, doc);

  out.push({ ok: !!s.hospital.name, label: 'Hospital name set in master settings' });
  out.push({ ok: !!(m.document_id && m.version && m.issue_date && m.review_date), label: 'Document ID, version and dates complete' });
  out.push({ ok: !!(m.prepared_by && m.reviewed_by && m.approved_by), label: 'Prepared, reviewed and approved by named' });

  const { missing } = buildDocNodes(doc, s);
  out.push({ ok: missing.length === 0, label: missing.length ? `Unresolved fields: ${missing.slice(0, 4).join(', ')}${missing.length > 4 ? '…' : ''}` : 'All merge fields resolve' });

  const exemplars = (doc.blocks || []).filter(b => b.exemplar).length;
  out.push({ ok: exemplars === 0, label: exemplars ? `${exemplars} exemplar block${exemplars > 1 ? 's' : ''} still marked` : 'Exemplar text replaced' });

  const hasContent = (doc.blocks || []).some(b => (b.text && b.text.trim()) || (b.items && b.items.length) || (b.type === 'table'));
  out.push({ ok: hasContent, label: 'Document has content' });

  return out;
}

function openFinalise(doc, s) {
  const issues = validate(doc, s);
  const bad = issues.filter(i => !i.ok);
  if (bad.length) {
    alert('Not ready to finalise:\n\n' + bad.map(b => '• ' + b.label).join('\n'));
    return;
  }
  if (!confirm('Finalise this document? It will be marked final and locked for editing.')) return;
  doc.state = 'final';
  doc.finalisedAt = Date.now();
  putDoc(doc).then(() => audit('finalise', doc.id, doc.title));
  toast('Finalised');
  location.hash = `#/preview/${doc.id}`;
}

// ------------------------------------------------------------------ preview
export async function renderPreviewView(main, id) {
  const [doc, s] = await Promise.all([getDoc(id), getSettings()]);
  if (!doc) { main.innerHTML = '<div class="card empty"><h3>Document not found</h3></div>'; return; }

  main.innerHTML = '';
  const issues = validate(doc, s);
  const bad = issues.filter(i => !i.ok);

  const head = h('div', { class: 'row between', style: 'margin-bottom:12px' },
    h('div', {},
      h('h1', { style: 'margin:0;font-size:1.2rem' }, 'Print preview'),
      h('div', { class: 'small' }, doc.title)),
    h('div', { class: 'row' },
      h('a', { class: 'btn sm', href: `#/doc/${doc.id}` }, 'Back to editor'),
      h('button', { class: 'btn sm primary', onclick: () => { if (bad.length) { alert('Fix these first:\n\n' + bad.map(b => '• ' + b.label).join('\n')); return; } printDoc(doc, s); } }, 'Print / Save PDF')));
  main.appendChild(head);

  if (bad.length) {
    main.appendChild(h('div', { class: 'card', style: 'border-color:#e7c7a8;background:#fffaf4' },
      h('strong', {}, 'Export is blocked until these are fixed'),
      ...bad.map(b => h('div', { class: 'check bad' }, h('span', { class: 'dot bad' }, '!'), h('div', {}, b.label))),
      h('a', { class: 'btn sm', href: `#/doc/${doc.id}`, style: 'margin-top:8px' }, 'Open the editor')));
  }

  window.__printDoc = doc;
  window.__printSettings = s;
  const host = h('div');
  main.appendChild(host);
  const { pages } = renderPreview(host, doc, s);
  main.appendChild(h('p', { class: 'small', style: 'margin-top:10px' }, `${pages} A4 page${pages > 1 ? 's' : ''}. In the print dialog choose A4, margins None, and turn off headers and footers so the page chrome does not double up.`));
}

export function debounce(fn, ms) {
  let t;
  return (...a) => { clearTimeout(t); t = setTimeout(() => fn(...a), ms); };
}
