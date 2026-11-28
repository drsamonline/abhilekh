// Merge fields — tokens resolve from master settings at render time.

export const ROLES = [
  { id: 'superintendent', label: 'Superintendent' },
  { id: 'deputy_superintendent', label: 'Deputy Superintendent' },
  { id: 'principal', label: 'Principal' },
  { id: 'vice_principal', label: 'Vice-Principal' },
  { id: 'medical_officer', label: 'Medical Officer' },
  { id: 'nursing_supt', label: 'Nursing Superintendent' },
  { id: 'quality_manager', label: 'Quality Manager' },
  { id: 'chief_pharmacist', label: 'Chief Pharmacist' },
  { id: 'mrd_incharge', label: 'MRD In-charge' },
  { id: 'hr_incharge', label: 'HR In-charge' }
];

export const TOKEN_GROUPS = [
  {
    group: 'Hospital',
    tokens: ['hospital_name', 'hospital_short_name', 'hospital_address', 'hospital_phone', 'hospital_email', 'hospital_registration_no', 'accreditation_no']
  },
  {
    group: 'Named posts',
    tokens: ['superintendent_name', 'superintendent_desig', 'deputy_superintendent_name', 'principal_name', 'nursing_supt_name', 'quality_manager_name', 'chief_pharmacist_name']
  },
  {
    group: 'Document control',
    tokens: ['document_id', 'document_title', 'version', 'issue_date', 'review_date', 'effective_date', 'document_owner', 'prepared_by', 'reviewed_by', 'approved_by']
  },
  { group: 'Other', tokens: ['today'] }
];

const TOKEN_RE = /\{([a-z0-9_]+)\}/gi;

function fmtDate(v) {
  if (!v) return '';
  const d = new Date(v);
  if (isNaN(d)) return v;
  const dd = String(d.getDate()).padStart(2, '0');
  const mm = String(d.getMonth() + 1).padStart(2, '0');
  return `${dd}/${mm}/${d.getFullYear()}`;
}

export function personByRole(settings, role) {
  return (settings.people || []).find(p => p.role === role) || null;
}

export function buildTokenMap(settings, doc) {
  const h = settings.hospital || {};
  const m = doc && doc.meta ? doc.meta : {};
  const person = role => personByRole(settings, role);
  const nm = role => (person(role) || {}).name || '';
  const ds = role => (person(role) || {}).designation || '';

  return {
    hospital_name: h.name || '',
    hospital_short_name: h.shortName || h.name || '',
    hospital_address: h.address || '',
    hospital_phone: h.phone || '',
    hospital_email: h.email || '',
    hospital_registration_no: h.regNo || '',
    accreditation_no: h.accNo || '',
    superintendent_name: nm('superintendent'),
    superintendent_desig: ds('superintendent'),
    deputy_superintendent_name: nm('deputy_superintendent'),
    principal_name: nm('principal'),
    nursing_supt_name: nm('nursing_supt'),
    quality_manager_name: nm('quality_manager'),
    chief_pharmacist_name: nm('chief_pharmacist'),
    document_id: m.document_id || '',
    document_title: m.document_title || (doc ? doc.title : ''),
    version: m.version || '',
    issue_date: fmtDate(m.issue_date),
    review_date: fmtDate(m.review_date),
    effective_date: fmtDate(m.effective_date),
    document_owner: m.document_owner || '',
    prepared_by: m.prepared_by || '',
    reviewed_by: m.reviewed_by || '',
    approved_by: m.approved_by || '',
    today: fmtDate(new Date().toISOString().slice(0, 10))
  };
}

// Returns { text, missing: [tokenNames] }
export function resolve(text, map) {
  const missing = [];
  const out = String(text == null ? '' : text).replace(TOKEN_RE, (full, name) => {
    const key = name.toLowerCase();
    if (!(key in map)) { missing.push(key); return full; }
    const val = map[key];
    if (val === '' || val == null) { missing.push(key); return full; }
    return val;
  });
  return { text: out, missing: [...new Set(missing)] };
}

export function findTokens(text) {
  const out = [];
  String(text || '').replace(TOKEN_RE, (f, n) => { out.push(n.toLowerCase()); return f; });
  return [...new Set(out)];
}

export function insertTokenAtCursor(el, token) {
  const sel = window.getSelection();
  if (!sel || !sel.rangeCount) { el.textContent += `{${token}}`; return; }
  const range = sel.getRangeAt(0);
  if (!el.contains(range.commonAncestorContainer)) { el.textContent += `{${token}}`; return; }
  range.deleteContents();
  const node = document.createTextNode(`{${token}}`);
  range.insertNode(node);
  range.setStartAfter(node); range.collapse(true);
  sel.removeAllRanges(); sel.addRange(range);
}
