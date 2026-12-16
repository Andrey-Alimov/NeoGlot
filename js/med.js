/* NeoGlot · Medical English — body diagram, anatomy atlas, wound care and facts pages. */
{
const M = window.MED, SP = window.Speech;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const say = t => SP.speak(t);
const PLAY = '<svg class="i" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>';
const playBtn = (text, label = 'Listen') => `<button class="btn ghost sm" type="button" data-say="${esc(text)}" aria-label="${esc(label)}">${PLAY}</button>`;
const PT = Object.fromEntries(M.body.points.map(p => [p.id, p]));

/* ---------- body diagram (also used by the Anatomy finder exercise in app.js) ---------- */
// The figure faces the viewer, so the patient's right side is on the left.
function svg({ layer = 'body', pick = false, sel = null, parts = null, clickParts = false, marks = {}, labels = {} } = {}) {
  const pts = layer ? M.body.points.filter(p => p.layer === layer) : [];
  const part = (k, inner) => `<g class="part${parts && parts.has(k) ? ' on' : ''}" data-part="${k}"${clickParts ? ` tabindex="0" role="button" aria-pressed="${!!(parts && parts.has(k))}" aria-label="${esc(k)}"` : ''}>${inner}</g>`;
  const lbl = (p, t) => `<text class="lbl" x="${Math.min(150, Math.max(50, p.x))}" y="${p.y - 13}">${esc(t)}</text>`;
  return `<svg class="body${clickParts ? ' parts' : ''}" viewBox="0 0 200 420" role="img" aria-label="Human body, front view">
    <line class="mid" x1="100" y1="2" x2="100" y2="418"/>
    <g class="fig">
      ${part('head', '<ellipse cx="100" cy="38" rx="22" ry="27"/><rect x="90" y="58" width="20" height="28" rx="4"/>')}
      ${part('trunk', '<path d="M64 90 Q100 80 136 90 Q142 120 134 150 Q130 180 136 232 L64 232 Q70 180 66 150 Q58 120 64 90 Z"/>')}
      ${part('arm-r', '<path class="limb" d="M62 97 L48 160 L41 222"/><ellipse cx="39" cy="240" rx="8.5" ry="13"/>')}
      ${part('arm-l', '<path class="limb" d="M138 97 L152 160 L159 222"/><ellipse cx="161" cy="240" rx="8.5" ry="13"/>')}
      ${part('leg-r', '<path class="limb leg" d="M82 226 L80 310 L80 392"/><ellipse cx="72" cy="404" rx="14" ry="7"/>')}
      ${part('leg-l', '<path class="limb leg" d="M118 226 L120 310 L120 392"/><ellipse cx="128" cy="404" rx="14" ry="7"/>')}
    </g>
    <text class="side" x="6" y="14">R</text><text class="side" x="194" y="14" text-anchor="end">L</text>
    ${pts.map((p, i) => `<g class="pt${p.id === sel ? ' sel' : ''}${marks[p.id] ? ' ' + marks[p.id] : ''}" data-pt="${p.id}" transform="translate(${p.x} ${p.y})" tabindex="0" role="button" aria-label="${pick ? `Point ${i + 1}` : esc(p.term)}"><circle class="halo" r="10"/><circle class="dot" r="5"/></g>`).join('')}
    ${Object.entries(labels).map(([id, t]) => lbl(PT[id], t)).join('')}
  </svg>`;
}
// Keyboard: Enter/Space on a focused point or part acts as a click.
document.addEventListener('keydown', e => {
  if (e.key !== 'Enter' && e.key !== ' ') return;
  const g = e.target.closest?.('svg.body [data-pt], svg.body.parts [data-part]');
  if (g) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});
window.MedBody = { svg, point: id => PT[id] };

/* ---------- Anatomy atlas ---------- */
let layer = 'body', cur = 'femur', dirAns = {};
function renderAtlas() {
  $('#md-layers').innerHTML = M.body.layers.map(l => `<button type="button" data-l="${l.k}" aria-pressed="${l.k === layer}">${esc(l.t)}</button>`).join('');
  if (PT[cur].layer !== layer) cur = M.body.points.find(p => p.layer === layer).id;
  $('#md-body').innerHTML = svg({ layer, sel: cur, labels: { [cur]: PT[cur].term } });
  const p = PT[cur];
  $('#md-detail').innerHTML = `
    <div class="term-h"><h2>${esc(p.term)}</h2>${playBtn(p.term, 'Listen to the word')}</div>
    <p class="note" style="margin:2px 0 0">Say it: ${esc(p.pron)}</p>
    <dl class="dl">
      <dt>Everyday word</dt><dd>${esc(p.lay)}</dd>
      <dt>Adjective</dt><dd>${esc(p.adj)}</dd>
      <dt>Where</dt><dd>${esc(p.note)}</dd>
    </dl>
    <div class="scene" style="align-items:center;margin:0"><div style="flex:1"><span class="note">Example</span><p style="font-size:16px">${esc(p.ex)}</p></div>${playBtn(p.ex)}</div>
    <div class="pills tight" style="margin-top:14px" aria-label="All terms">${M.body.points.filter(x => x.layer === layer).map(x => `<button type="button" data-pt="${x.id}" aria-pressed="${x.id === cur}">${esc(x.term)}</button>`).join('')}</div>
    <div class="acts"><a class="btn sm" href="#med-ex-4">Test yourself: Anatomy finder</a></div>`;
}
function renderDirs() {
  $('#md-dirs').innerHTML = M.directions.map(d => `<div class="item"><div class="t"><b>${esc(d.a)} ↔ ${esc(d.b)}</b><small>${esc(d.d)}</small></div><span class="note" style="flex:1 1 220px">${esc(d.ex)}</span>${playBtn(`${d.a}, ${d.b}. ${d.ex}`)}</div>`).join('');
  const n = Object.keys(dirAns).length, ok = Object.values(dirAns).filter(Boolean).length;
  $('#md-dq-score').textContent = n ? `${ok} of ${n} correct · ${M.dirQuiz.length} questions` : `${M.dirQuiz.length} questions`;
  $('#md-dq').innerHTML = M.dirQuiz.map((q, k) => {
    const a = dirAns[k];
    return `<div class="q"><p>${esc(q.s.replace('___', a == null ? '___' : q.o[q.a]))}</p><div class="opts" style="margin-top:6px">${q.o.map((o, j) =>
      `<button class="opt ${a == null ? '' : j === q.a ? 'right' : a === false && j !== q.a ? 'wrong' : ''}" type="button" data-q="${k}" data-j="${j}" ${a == null ? '' : 'disabled'}>${esc(o)}</button>`).join('')}</div></div>`;
  }).join('');
}
function renderLay() {
  $('#md-lay').innerHTML = `<thead><tr><th>Patients say</th><th>In your notes</th><th></th></tr></thead><tbody>${M.lay.map(([l, m]) => `<tr><td>${esc(l)}</td><td><b>${esc(m)}</b></td><td style="text-align:right">${playBtn(`${l} — ${m}`)}</td></tr>`).join('')}</tbody>`;
}
$('#md-layers').addEventListener('click', e => { const b = e.target.closest('[data-l]'); if (b) { layer = b.dataset.l; renderAtlas(); } });
$('#v-med-anatomy').addEventListener('click', e => {
  const p = e.target.closest('[data-pt]');
  if (p && (p.closest('#md-body') || p.closest('#md-detail'))) { cur = p.dataset.pt; renderAtlas(); say(PT[cur].term); return; }
  const q = e.target.closest('#md-dq [data-q]');
  if (q) { const k = +q.dataset.q; dirAns[k] = +q.dataset.j === M.dirQuiz[k].a; renderDirs(); return; }
});
$('#md-dq-reset').addEventListener('click', () => { dirAns = {}; renderDirs(); });

/* ---------- Wound care ---------- */
let cls = 'depth', seq = [], seqOrder = [], seqMiss = 0, burnt = new Set();
const D = M.wounds.describe;
function renderTypes() {
  $('#wd-types').innerHTML = M.wounds.types.map(w => `<div class="card wtype">
    <div class="ex-head" style="margin:0"><h3 style="margin:0">${esc(w.t)}</h3>${w.lay !== w.t.toLowerCase() ? `<span class="badge info">${esc(w.lay)}</span>` : ''}</div>
    <p style="margin:0">${esc(w.d)}</p>
    <p class="note" style="margin:0"><b>Typical cause:</b> ${esc(w.c)}</p>
    <p class="note" style="margin:0"><b>First steps:</b> ${esc(w.h)}</p>
    <div style="margin-top:auto">${playBtn(`${w.t}. ${w.d}`)}</div></div>`).join('');
}
function renderClass() {
  $('#wd-tabs').innerHTML = M.wounds.classes.map(c => `<button type="button" data-k="${c.k}" aria-pressed="${c.k === cls}">${esc(c.t)}</button>`).join('');
  const c = M.wounds.classes.find(x => x.k === cls);
  $('#wd-class').innerHTML = `<div class="scroll"><table class="tbl wide"><thead><tr>${c.cols.map(h => `<th>${esc(h)}</th>`).join('')}</tr></thead><tbody>${c.rows.map(r => `<tr>${r.map((v, i) => i === 0 ? `<th>${esc(v)}</th>` : `<td>${esc(v)}</td>`).join('')}</tr>`).join('')}</tbody></table></div>${c.foot ? `<p class="note" style="margin-top:8px">${esc(c.foot)}</p>` : ''}`;
}
function newSeq() { seq = []; seqMiss = 0; seqOrder = shuffle(M.wounds.steps.map((s, i) => i)); renderSeq(); }
function renderSeq() {
  const S = M.wounds.steps, done = seq.length === S.length;
  $('#wd-done').innerHTML = seq.map((i, n) => `<li><b>${n + 1}</b><span style="color:var(--ink)">${esc(S[i])}</span></li>`).join('') || '<li><span>Click the first step below.</span></li>';
  $('#wd-left').innerHTML = seqOrder.filter(i => !seq.includes(i)).map(i => `<button class="opt" type="button" data-i="${i}">${esc(S[i])}</button>`).join('');
  $('#wd-seq-msg').innerHTML = done ? `<div class="fb ${seqMiss ? '' : 'ok'}"><b>${seqMiss ? `Done — with ${seqMiss} ${seqMiss === 1 ? 'mistake' : 'mistakes'}.` : 'Perfect order.'}</b>Now say the steps out loud, using “first”, “then”, “after that” and “finally”.</div>` : seqMiss ? `<p class="note">${seqMiss} ${seqMiss === 1 ? 'mistake' : 'mistakes'} so far.</p>` : '';
  $('#wd-seq-say').hidden = !done;
}
function renderNines() {
  const N = M.wounds.nines, tot = N.filter(n => burnt.has(n.k)).reduce((a, n) => a + n.p, 0);
  $('#wd-nines').innerHTML = N.map(n => `<label class="check"><input type="checkbox" data-k="${n.k}" ${burnt.has(n.k) ? 'checked' : ''}><span style="flex:1">${esc(n.t)}</span><b>${n.p}%</b></label>`).join('');
  const parts = new Set([...burnt].map(k => k === 'back' ? 'trunk' : k));
  $('#wd-nbody').innerHTML = svg({ layer: null, parts, clickParts: true });
  $('#wd-tbsa').textContent = tot + '%';
  $('#wd-tbsa-s').textContent = tot ? `Estimated burn area: about ${tot}% of the total body surface area (TBSA).${tot > 15 ? ' In adults, burns over about 15% usually need fluids through a drip and a burns unit.' : ''}` : 'Tick the burnt areas, or click the body.';
}
function describe() {
  const v = id => $('#' + id).value, pick = (list, k) => list.find(x => x[0] === k) || ['', ''];
  const len = +v('wd-len') || 0, wid = +v('wd-wid') || 0, pain = +v('wd-pain');
  const type = pick(D.type, v('wd-type')), side = v('wd-side'), asp = pick(D.aspect, v('wd-aspect')), site = pick(D.site, v('wd-site'));
  const edges = pick(D.edges, v('wd-edges')), bed = pick(D.bed, v('wd-bed')), ex = pick(D.exudate, v('wd-exu')), skin = pick(D.skin, v('wd-skin'));
  const size = len && wid ? `${len} × ${wid} cm ` : len ? `${len} cm ` : '';
  const where = `${asp[0] ? `the ${asp[0]} aspect of ` : ''}the ${side ? side + ' ' : ''}${site[0]}`;
  const note = [`${size ? size : ''}${type[0]} on ${where}.`.replace(/^./, c => c.toUpperCase()),
    `${edges[0].charAt(0).toUpperCase() + edges[0].slice(1)} edges.`,
    bed[0] !== 'not visible' ? `Wound bed: ${bed[0]}.` : 'Wound bed not visible.',
    ex[0] === 'no' ? 'No exudate.' : `${ex[0].charAt(0).toUpperCase() + ex[0].slice(1)} exudate.`,
    `Surrounding skin: ${skin[0]}.`, `Pain ${pain}/10.`].join(' ');
  const lwhere = `${asp[1] ? `the ${asp[1]} of ` : ''}your ${side ? side + ' ' : ''}${site[1]}`;
  const lsize = len ? ` about ${len} ${len === 1 ? 'centimetre' : 'centimetres'} long` : '';
  const plain = [`You have ${type[1]}${lsize} on ${lwhere}.`, edges[1], bed[1], ex[1], skin[1], `You rated the pain ${pain} out of 10.`].filter(Boolean).join(' ');
  $('#wd-note').textContent = note; $('#wd-plain').textContent = plain;
  $('#wd-pain-v').textContent = pain + '/10';
}
function renderDescribe() {
  const opt = (list, val) => list.map(([k, l]) => `<option value="${esc(k)}" ${k === val ? 'selected' : ''}>${esc(k || '—')}</option>`).join('');
  const f = $('#wd-form');
  if (!f.dataset.ready) {
    $('#wd-type').innerHTML = opt(D.type, 'laceration'); $('#wd-side').innerHTML = opt(D.side, 'right'); $('#wd-aspect').innerHTML = opt(D.aspect, 'anterior');
    $('#wd-site').innerHTML = opt(D.site, 'forearm'); $('#wd-edges').innerHTML = opt(D.edges, 'irregular'); $('#wd-bed').innerHTML = opt(D.bed, 'not visible');
    $('#wd-exu').innerHTML = opt(D.exudate, 'low serous'); $('#wd-skin').innerHTML = opt(D.skin, 'intact and healthy');
    f.dataset.ready = '1';
  }
  describe();
}
$('#wd-tabs').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { cls = b.dataset.k; renderClass(); } });
$('#wd-left').addEventListener('click', e => {
  const b = e.target.closest('[data-i]'); if (!b) return;
  const i = +b.dataset.i;
  if (i === seq.length) { seq.push(i); renderSeq(); }
  else { seqMiss++; b.classList.add('wrong'); setTimeout(() => b.isConnected && b.classList.remove('wrong'), 600); $('#wd-seq-msg').innerHTML = `<p class="note">Not yet — ${seqMiss} ${seqMiss === 1 ? 'mistake' : 'mistakes'} so far.</p>`; }
});
$('#wd-seq-new').addEventListener('click', newSeq);
$('#wd-seq-say').addEventListener('click', () => say(M.wounds.steps.map((s, n) => (n === 0 ? 'First, ' : n === M.wounds.steps.length - 1 ? 'Finally, ' : 'Then, ') + s.charAt(0).toLowerCase() + s.slice(1))));
$('#wd-nines').addEventListener('change', e => { const k = e.target.dataset.k; if (!k) return; e.target.checked ? burnt.add(k) : burnt.delete(k); renderNines(); });
$('#wd-nbody').addEventListener('click', e => { const g = e.target.closest('[data-part]'); if (!g) return; const k = g.dataset.part; burnt.has(k) ? burnt.delete(k) : burnt.add(k); renderNines(); $(`#wd-nbody [data-part="${k}"]`)?.focus(); });
$('#wd-nines-clear').addEventListener('click', () => { burnt = new Set(); renderNines(); });
$('#wd-form').addEventListener('input', describe);
$('#wd-form').addEventListener('change', describe);

/* ---------- Did you know? ---------- */
let topic = 'All', hot = null;
const TOPICS = ['All', ...new Set(M.facts.map(f => f.t))];
function renderFacts() {
  $('#fa-filter').innerHTML = TOPICS.map(t => `<button type="button" data-t="${t}" aria-pressed="${t === topic}">${t}${t === 'All' ? '' : ` (${M.facts.filter(f => f.t === t).length})`}</button>`).join('');
  $('#fa-list').innerHTML = M.facts.map((f, i) => ({ f, i })).filter(x => topic === 'All' || x.f.t === topic).map(({ f, i }) => `<div class="card fact${i === hot ? ' hot' : ''}" id="fa-${i}">
    <span class="note">${esc(f.t)}</span><h3>${esc(f.h)}</h3><p>${esc(f.f)}</p><div>${playBtn(`${f.h}. ${f.f}`)}</div></div>`).join('');
}
$('#fa-filter').addEventListener('click', e => { const b = e.target.closest('[data-t]'); if (b) { topic = b.dataset.t; hot = null; renderFacts(); } });
$('#fa-random').addEventListener('click', () => {
  const pool = M.facts.map((f, i) => i).filter(i => (topic === 'All' || M.facts[i].t === topic) && i !== hot);
  hot = pool[Math.floor(Math.random() * pool.length)]; renderFacts();
  const el = $('#fa-' + hot); el.scrollIntoView({ block: 'center', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  say(`${M.facts[hot].h}. ${M.facts[hot].f}`);
});

/* ---------- shared ---------- */
$('#med-course').addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); return; }
  const f = e.target.closest('[data-say-from]'); if (f) say($('#' + f.dataset.sayFrom).textContent);
});

window.MedView = {
  render(view) {
    if (view === 'med-anatomy') { renderAtlas(); renderDirs(); renderLay(); }
    if (view === 'med-wounds') { renderTypes(); renderClass(); if (!seqOrder.length) newSeq(); else renderSeq(); renderNines(); renderDescribe(); }
    if (view === 'med-facts') renderFacts();
  },
  reset() { dirAns = {}; burnt = new Set(); seqOrder = []; hot = null; },
  factOfDay() { const d = new Date(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5); return M.facts[n % M.facts.length]; }
};
}
