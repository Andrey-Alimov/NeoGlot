/* Polski: przypadki — zasady, tabela końcówek, trening, pułapki. */
{
const P = window.PL, SP = window.Speech;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const rand = a => a[Math.floor(Math.random() * a.length)];
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
const CASES = P.cases.map(c => c.k);
const CI = Object.fromEntries(P.cases.map(c => [c.k, c]));
const NOUN = Object.fromEntries(P.nouns.map(n => [n.w, n]));
const GKEYS = ['mp', 'ma', 'mi', 'f', 'n'];
const I = {
  play: '<svg class="i" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  stop: '<svg class="i" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  next: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>'
};
const say = t => SP.speak(t, { lang: 'pl' });

/* ---------- storage ---------- */
const KEY = 'neoenglish.pl.v1';
const fresh = () => ({ set: { cases: CASES.slice(), g: GKEYS.slice(), nb: 'both', mode: 'type', only: null }, stats: {}, tbl: { adj: 'nowy', noun: 'samochód', hide: false } });
const load = () => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || 'null');
    if (v && typeof v === 'object') { const f = fresh(); return { ...f, ...v, set: { ...f.set, ...(v.set || {}) }, tbl: { ...f.tbl, ...(v.tbl || {}) }, stats: v.stats || {} }; }
  } catch (e) {}
  return fresh();
};
let S = load();
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} };

/* ---------- grammar ---------- */
const AE = {
  y: { m: 'y', f: 'a', n: 'e', g: 'ego', d: 'emu', i: 'ym', fo: 'ej', fa: 'ą', p: 'e', pg: 'ych', pd: 'ym', pi: 'ymi' },
  i: { m: 'i', f: 'a', n: 'ie', g: 'iego', d: 'iemu', i: 'im', fo: 'iej', fa: 'ą', p: 'ie', pg: 'ich', pd: 'im', pi: 'imi' },
  s: { m: 'i', f: 'ia', n: 'ie', g: 'iego', d: 'iemu', i: 'im', fo: 'iej', fa: 'ią', p: 'ie', pg: 'ich', pd: 'im', pi: 'imi' }
};
function adjForm(name, c, nb, g) {
  const a = P.adj[name], e = AE[a.ty], st = a.st;
  if (nb === 'sg') {
    if (g === 'f') return st + { M: e.f, D: e.fo, C: e.fo, B: e.fa, N: e.fa, Ms: e.fo, W: e.f }[c];
    if (g === 'n') return st + { M: e.n, D: e.g, C: e.d, B: e.n, N: e.i, Ms: e.i, W: e.n }[c];
    return st + { M: e.m, D: e.g, C: e.d, B: g === 'mi' ? e.m : e.g, N: e.i, Ms: e.i, W: e.m }[c];
  }
  if (g === 'mp' && (c === 'M' || c === 'W')) return a.mp;
  return st + { M: e.p, D: e.pg, C: e.pd, B: g === 'mp' ? e.pg : e.p, N: e.pi, Ms: e.pg, W: e.p }[c];
}
const nounForms = (n, c, nb) => (nb === 'sg' ? n.sg : n.pl)[CASES.indexOf(c)].split('|');
const phrases = (adj, n, c, nb) => nounForms(n, c, nb).map(nf => adjForm(adj, c, nb, n.g) + ' ' + nf);
const prefixLen = (a, b) => { let i = 0; while (i < a.length && i < b.length && a[i] === b[i]) i++; return i; };
const hl = (form, base) => { const i = prefixLen(form, base); return esc(form.slice(0, i)) + (i < form.length ? `<b class="e">${esc(form.slice(i))}</b>` : ''); };
const hlPhrase = (adj, n, c, nb) => { const af = adjForm(adj, c, nb, n.g); return nounForms(n, c, nb).map(nf => hl(af, P.adj[adj].st) + ' ' + hl(nf, n.w)).join(' / '); };
const clean = s => s.toLowerCase().replace(/[.,!?;:"„”«»]/g, ' ').replace(/\s+/g, ' ').trim();
const flat = s => clean(s).replace(/ł/g, 'l').normalize('NFD').replace(/[̀-ͯ]/g, '');
const gg = g => g === 'f' ? 'f' : g === 'n' ? 'n' : 'm';
function nounEnd(c, nb, g) {
  const G = gg(g);
  if (nb === 'sg') {
    const t = {
      M: 'forma słownikowa',
      D: { m: g === 'mi' ? '-u lub -a (do zapamiętania)' : '-a', f: '-y / -i', n: '-a' },
      C: { m: '-owi (krótkie słowa: -u — kotu, bratu)', f: '-e ze zmianą spółgłoski / -y / -i', n: '-u' },
      B: { m: g === 'mi' ? '= mianownik' : '= dopełniacz', f: '-ę (żeńskie bez -a: bez zmian)', n: '= mianownik' },
      N: { m: '-em (po k, g: -iem)', f: '-ą', n: '-em (po k, g: -iem)' },
      Ms: { m: '-e ze zmianą spółgłoski / -u', f: '-e ze zmianą spółgłoski / -y / -i', n: '-e ze zmianą spółgłoski / -u' },
      W: { m: '-e ze zmianą spółgłoski / -u', f: '-o (żeńskie bez -a: -y / -i)', n: '= mianownik' }
    }[c];
    return typeof t === 'string' ? t : t[G];
  }
  return {
    M: g === 'mp' ? '-i / -y / -owie, często ze zmianą (studenci, koledzy)' : G === 'n' ? '-a' : '-y / -i / -e',
    D: { m: '-ów / -y / -i', f: 'zwykle bez końcówki (kobiet, książek) / -y / -i', n: 'bez końcówki (miast, okien) / -ń' }[G],
    C: '-om', B: g === 'mp' ? '= dopełniacz' : '= mianownik', N: '-ami', Ms: '-ach', W: '= mianownik'
  }[c];
}
function adjEnd(adj, c, nb, g) {
  const f = adjForm(adj, c, nb, g);
  if (nb === 'pl' && g === 'mp' && (c === 'M' || c === 'W')) return `${f} (forma męskoosobowa)`;
  return '-' + f.slice(P.adj[adj].st.length);
}

/* ---------- views (routed by app.js: #pl-zasady, #pl-koncowki, #pl-trening, #pl-pulapki) ---------- */
function render(view) {
  if (view === 'pl-zasady') renderRules();
  if (view === 'pl-koncowki') renderTable();
  if (view === 'pl-trening') { renderSet(); renderStats(); if (!R || !$('#pl-ex').innerHTML) newRound(); }
  if (view === 'pl-pulapki') renderTraps();
}

/* ---------- Zasady ---------- */
function renderRules() {
  $('#pl-cases').innerHTML = P.cases.map(c => `
    <div class="card case">
      <div class="ex-head" style="margin:0"><h3 style="margin:0">${esc(c.pl)}</h3><span class="badge" lang="be">${esc(c.by)}</span></div>
      <p class="note" style="margin:0"><b>${esc(c.q)}</b> · <span lang="be">${esc(c.bq)}</span></p>
      <ul class="expl" style="margin:4px 0">${c.use.map(u => `<li>${esc(u)}</li>`).join('')}</ul>
      <p class="note" style="margin:0">Typowe słowa: ${esc(c.words)}</p>
      <div class="scene" style="margin:4px 0 0;padding:10px 12px;align-items:center"><div style="flex:1"><p style="font-size:16px;margin:0">${esc(c.ex)}</p><span class="note" lang="be">${esc(c.bex)}</span></div><button class="btn ghost sm" type="button" data-say="${esc(c.ex)}" aria-label="Posłuchaj">${I.play}</button></div>
      <p style="margin:0;font-size:15px;color:var(--ink)">${esc(c.note)}</p>
      <div style="margin-top:auto"><button class="btn sm" type="button" data-train="${c.k}">Ćwicz: ${esc(c.pl.toLowerCase())}</button></div>
    </div>`).join('') + `
    <div class="whycard">
      <span class="note">Wskazówka</span>
      <q>Najpierw przymiotnik. Ma tylko kilkanaście końcówek i zawsze pokazuje przypadek.</q>
      <p style="margin:0;color:#d5dbe6">-y/-i · -a · -e · -ego · -emu · -ym/-im · -ej · -ą · -ych/-ich · -ymi/-imi</p>
      <div><a class="out" href="#pl-koncowki">Zobacz tabelę końcówek</a></div>
    </div>`;
}

/* ---------- Końcówki ---------- */
let rev = new Set();

/* Noun-endings table. Columns: męski / żeński / nijaki (singular) and liczba mnoga.
   Each cell holds groups { g: genders or 0 = the column's, x: note, t: [[label, test], ...] }.
   A test gets one form of a noun; nouns whose form passes become the examples of that ending. */
const COLS = [['męski', ['mp', 'ma', 'mi'], 'sg'], ['żeński', ['f'], 'sg'], ['nijaki', ['n'], 'sg'], ['l. mnoga', GKEYS, 'pl']];
const grp = (g, x, ...t) => ({ g, x, t });
const E = s => f => f.endsWith(s);
const ZERO = f => /[^aeiouyąę]$/.test(f) && !f.endsWith('ów');
const SAME = k => (f, n, nb) => nounForms(n, k, nb).includes(f);
const EM = f => f.endsWith('em') && !/[kg]iem$/.test(f), IEM = f => /[kg]iem$/.test(f);
const ENDS = {
  M: [[grp(0, 'stół', ['—', ZERO])], [grp(0, 0, ['-a', E('a')]), grp(0, 'noc', ['—', ZERO])], [grp(0, 0, ['-o', E('o')], ['-e', E('e')])],
    [grp(['mp'], 'm.-os.', ['-i', E('i')], ['-y', E('y')], ['-e', E('e')]), grp(['ma', 'mi', 'f'], 'reszta', ['-y', E('y')], ['-i', E('i')], ['-e', E('e')]), grp(['n'], 'n.', ['-a', E('a')])]],
  D: [[grp(['mp', 'ma'], 'osoby, zwierzęta', ['-a', E('a')]), grp(['mi'], 'rzeczy', ['-u', E('u')], ['-a', E('a')])], [grp(0, 0, ['-y', E('y')], ['-i', E('i')])], [grp(0, 0, ['-a', E('a')])],
    [grp(0, 0, ['-ów', E('ów')], ['-y', E('y')], ['-i', E('i')]), grp(0, 'kobiet, okien', ['—', ZERO])]],
  C: [[grp(0, 0, ['-owi', E('owi')]), grp(0, 'kotu', ['-u', E('u')])], [grp(0, 0, ['-e*', E('e')], ['-y', E('y')], ['-i', E('i')])], [grp(0, 0, ['-u', E('u')])], [grp(0, 0, ['-om', E('om')])]],
  B: [[grp(['mp', 'ma'], 'osoby, zwierzęta', ['= D', SAME('D')]), grp(['mi'], 'rzeczy', ['= M', SAME('M')])], [grp(0, 0, ['-ę', E('ę')]), grp(0, 'noc', ['—', ZERO])], [grp(0, 0, ['= M', SAME('M')])],
    [grp(['mp'], 'm.-os.', ['= D', SAME('D')]), grp(['ma', 'mi', 'f', 'n'], 'reszta', ['= M', SAME('M')])]],
  N: [[grp(0, 0, ['-em', EM], ['-iem', IEM])], [grp(0, 0, ['-ą', E('ą')])], [grp(0, 0, ['-em', EM], ['-iem', IEM])], [grp(0, 0, ['-ami', E('ami')])]],
  Ms: [[grp(0, 0, ['-e*', E('e')], ['-u', E('u')])], [grp(0, 0, ['-e*', E('e')], ['-y', E('y')], ['-i', E('i')])], [grp(0, 0, ['-e*', E('e')], ['-u', E('u')])], [grp(0, 0, ['-ach', E('ach')])]],
  W: [[grp(0, 0, ['-e*', E('e')], ['-u', E('u')])], [grp(0, 0, ['-o', E('o')]), grp(0, 'noc', ['-y', E('y')], ['-i', E('i')])], [grp(0, 0, ['= M', SAME('M')])], [grp(0, 0, ['= M', SAME('M')])]]
};
const CAT = { 'osoby, zwierzęta': 'osoby i zwierzęta', rzeczy: 'rzeczy', 'm.-os.': 'rodzaj męskoosobowy', reszta: 'pozostałe rodzaje', 'n.': 'rodzaj nijaki' };
const TOK = {};
CASES.forEach(c => ENDS[c].forEach((cell, ci) => cell.forEach((gr, gi) => gr.t.forEach(([label, test], ti) => {
  const id = `${c}|${ci}|${gi}|${ti}`, [colName, colG, nb] = COLS[ci], gs = gr.g || colG;
  const nouns = P.nouns.filter(n => gs.includes(n.g) && (nb === 'sg' || n.pl) && nounForms(n, c, nb).some(f => test(f, n, nb)));
  const who = nb === 'pl' ? (gr.g ? CAT[gr.x] : 'wszystkie rodzaje') : `rodzaj ${colName}` + (gr.g ? ` (${CAT[gr.x]})` : '');
  TOK[id] = { id, c, nb, label, test, nouns, who, ref: label[0] === '=' ? label.slice(-1) : null };
}))));
let F = null; // the ending picked in the noun-endings table: { id, i (example index), quiz }

const fitsFrame = (f, n, nb) => (f.nouns ? f.nouns.includes(n.w) : n.t.some(t => f.tags.includes(t))) && !(f.not || []).includes(n.w) && (nb === 'sg' || n.pl);
const adjsFor = (f, n) => (f.adj || n.adj).filter(a => P.adj[a] && !(f.noAdj || []).includes(a));
const canTrain = t => P.frames.some(f => f.c === t.c && (f.nb === 'both' || f.nb === t.nb) && t.nouns.some(n => fitsFrame(f, n, t.nb) && adjsFor(f, n).length));
const tokName = t => `${t.label} · ${CI[t.c].pl.toLowerCase()} · ${t.nb === 'sg' ? 'l. poj.' : 'l. mn.'}`;

function renderEndTab() {
  const btn = id => {
    const t = TOK[id];
    if (!t.nouns.length) return `<span class="lnk-off" title="Brak przykładu w słowniku kursu">${esc(t.label)}</span>`;
    return `<button type="button" class="lnk" data-end="${id}" aria-pressed="${!!F && F.id === id}" title="${esc(`${CI[t.c].pl}, ${t.who}: ${t.nouns.length} przykł.`)}">${esc(t.label)}</button>`;
  };
  $('#pl-endtab').innerHTML = `<thead><tr><th></th>${COLS.map(c => `<th>${c[0]}</th>`).join('')}</tr></thead><tbody>${CASES.map(c => `<tr><th${F && TOK[F.id].c === c ? ' class="hit-h"' : ''}>${esc(CI[c].pl)}</th>${ENDS[c].map((cell, ci) =>
    `<td>${cell.map((gr, gi) => gr.t.map((_, ti) => btn(`${c}|${ci}|${gi}|${ti}`)).join(' / ') + (gr.x ? ` <span class="note">(${esc(gr.x)})</span>` : '')).join(', ')}</td>`).join('')}</tr>`).join('')}</tbody>`;
}

function renderFocus(n) {
  const box = $('#pl-focus');
  box.hidden = !F;
  if (!F) { box.innerHTML = ''; return; }
  const t = TOK[F.id], forms = nounForms(n, t.c, t.nb), form = forms.find(f => t.test(f, n, t.nb)) || forms[0];
  const ex = t.ref
    ? `<b>${esc(n.w)}</b> → ${CI[t.c].pl.toLowerCase()} <b>${hl(form, n.w)}</b> = ${CI[t.ref].pl.toLowerCase()} <b>${hl(form, n.w)}</b>`
    : `<b>${esc(n.w)}</b> → <b>${hl(form, n.w)}</b>`;
  box.innerHTML = `
    <div class="focus-h"><p style="margin:0">Końcówka <b class="e">${esc(t.label)}</b> · ${esc(CI[t.c].pl)} · ${t.nb === 'sg' ? 'liczba pojedyncza' : 'liczba mnoga'} · ${esc(t.who)}</p>
      <button class="x" type="button" data-f="close" aria-label="Zamknij">×</button></div>
    <p>Przykład ${F.i + 1} z ${t.nouns.length}: ${ex}. ${F.quiz ? 'Powiedz formę na głos, potem kliknij zaznaczoną komórkę i sprawdź.' : 'Zaznaczone w tabeli poniżej i w tabeli przymiotników. Kliknij komórkę, żeby usłyszeć.'}</p>
    <div class="pills tight" style="margin-top:10px" aria-label="Rzeczowniki z tą końcówką">${t.nouns.map((x, j) => `<button type="button" data-f="n" data-i="${j}" aria-pressed="${j === F.i}">${esc(x.w)}</button>`).join('')}</div>
    <div class="acts" style="margin-top:10px">
      ${t.nouns.length > 1 ? `<button class="btn sm" type="button" data-f="next">Następny przykład ${I.next}</button>` : ''}
      <button class="btn ghost sm" type="button" data-f="quiz" aria-pressed="${F.quiz}">${F.quiz ? 'Pokaż formę' : 'Ukryj formę — sprawdź się'}</button>
      ${canTrain(t) ? `<button class="btn ghost sm" type="button" data-f="train">Trening tej końcówki</button>` : ''}
      <button class="btn ghost sm" type="button" data-f="list">Wszystkie końcówki ↓</button>
    </div>`;
}

function renderTable() {
  const t = S.tbl;
  if (!NOUN[t.noun]) t.noun = 'samochód';
  if (!P.adj[t.adj]) t.adj = 'nowy';
  const n = NOUN[t.noun], ft = F && TOK[F.id];
  $('#pl-adj').innerHTML = Object.keys(P.adj).sort((a, b) => a.localeCompare(b, 'pl')).map(a => `<option ${a === t.adj ? 'selected' : ''}>${esc(a)}</option>`).join('');
  $('#pl-noun').innerHTML = GKEYS.map(g => `<optgroup label="${esc(P.genders[g].t)}">${P.nouns.filter(x => x.g === g).map(x => `<option ${x.w === t.noun ? 'selected' : ''}>${esc(x.w)}</option>`).join('')}</optgroup>`).join('');
  $('#pl-hide').textContent = t.hide ? 'Pokaż wszystkie końcówki' : 'Ukryj końcówki — sprawdź się';
  $('#pl-hide').setAttribute('aria-pressed', t.hide);
  $('#pl-gnote').textContent = `${n.w} — rodzaj ${P.genders[n.g].t}. ${n.note || ''}`;
  const mark = (c, nb) => !ft || nb !== ft.nb ? '' : c === ft.c ? ' hit' : c === ft.ref ? ' hit2' : '';
  const cell = (c, nb) => {
    const k = c + nb;
    if ((t.hide || (F && F.quiz && mark(c, nb) === ' hit')) && !rev.has(k)) {
      const nf = nounForms(n, c, nb)[0];
      return `<span class="note">${esc(P.adj[t.adj].st)}… ${esc(nf.slice(0, Math.max(1, Math.min(prefixLen(nf, n.w), nf.length - 1))))}…</span>`;
    }
    return hlPhrase(t.adj, n, c, nb);
  };
  const hh = nb => ft && ft.nb === nb ? ' class="hit-h"' : '';
  $('#pl-decl').innerHTML = `<thead><tr><th>Przypadek</th><th${hh('sg')}>Liczba pojedyncza</th><th${hh('pl')}>Liczba mnoga</th></tr></thead><tbody>${P.cases.map(c => `
    <tr><th${ft && ft.c === c.k ? ' class="hit-h"' : ''}>${esc(c.pl)}<small><span lang="be">${esc(c.by)}</span> · ${esc(c.q)}</small></th>
    <td class="ph${mark(c.k, 'sg')}" tabindex="0" data-c="${c.k}" data-nb="sg">${cell(c.k, 'sg')}</td>
    <td class="ph${mark(c.k, 'pl')}" tabindex="0" data-c="${c.k}" data-nb="pl">${cell(c.k, 'pl')}</td></tr>`).join('')}</tbody>`;
  const cols = [['mp', 'sg', 'm. os.'], ['ma', 'sg', 'm. żyw.'], ['mi', 'sg', 'm. rzecz.'], ['f', 'sg', 'ż.'], ['n', 'sg', 'n.'], ['mp', 'pl', 'mn. m.-os.'], ['f', 'pl', 'mn. reszta']];
  const colHit = ([g, nb]) => ft && nb === ft.nb && (nb === 'sg' ? g === n.g : (g === 'mp') === (n.g === 'mp'));
  const st = P.adj[t.adj].st;
  $('#pl-adjnote').textContent = `Na przykładzie „${t.adj}”. Po k i g dochodzi -i- (wysoki → wysokiego, wysokie). Miękkie: tani → tania, tanią, taniego.`;
  $('#pl-adjtab').innerHTML = `<thead><tr><th></th>${cols.map(x => `<th${colHit(x) ? ' class="hit-h"' : ''}>${x[2]}</th>`).join('')}</tr></thead><tbody>${P.cases.map(c => `<tr><th${ft && ft.c === c.k ? ' class="hit-h"' : ''}>${esc(c.pl)}</th>${cols.map(x =>
    `<td${colHit(x) ? ` class="${mark(c.k, x[1]).trim()}"` : ''}>${hl(adjForm(t.adj, c.k, x[1], x[0]), st)}</td>`).join('')}</tr>`).join('')}</tbody>`;
  renderFocus(n);
  renderEndTab();
}
const smooth = () => matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth';
function showExample(i) {
  const t = TOK[F.id];
  F.i = (i + t.nouns.length) % t.nouns.length;
  S.tbl.noun = t.nouns[F.i].w; rev = new Set(); save(); renderTable();
}
function pickEnd(id) {
  const t = TOK[id];
  if (F && F.id === id) return showExample(F.i + 1);
  const cur = t.nouns.findIndex(n => n.w === S.tbl.noun);
  F = { id, i: 0, quiz: false };
  showExample(cur >= 0 ? cur : Math.floor(Math.random() * t.nouns.length));
  $('#pl-focus').scrollIntoView({ block: 'start', behavior: smooth() });
}
$('#pl-endtab').addEventListener('click', e => { const b = e.target.closest('[data-end]'); if (b) pickEnd(b.dataset.end); });
$('#pl-focus').addEventListener('click', e => {
  const b = e.target.closest('[data-f]'); if (!b || !F) return;
  const a = b.dataset.f, t = TOK[F.id];
  if (a === 'close') { F = null; rev = new Set(); renderTable(); }
  if (a === 'next') showExample(F.i + 1);
  if (a === 'n') showExample(+b.dataset.i);
  if (a === 'quiz') { F.quiz = !F.quiz; rev = new Set(); renderTable(); }
  if (a === 'list') $('#pl-endcard').scrollIntoView({ block: 'start', behavior: smooth() });
  if (a === 'train') { S.set.only = F.id; R = null; save(); location.hash = 'pl-trening'; }
  if (a !== 'close' && a !== 'list' && a !== 'train') $(`#pl-focus [data-f="${a}"]${a === 'n' ? `[data-i="${F.i}"]` : ''}`)?.focus({ preventScroll: true });
});
$('#pl-adj').addEventListener('change', e => { S.tbl.adj = e.target.value; rev = new Set(); save(); renderTable(); });
$('#pl-noun').addEventListener('change', e => {
  S.tbl.noun = e.target.value; rev = new Set(); save();
  if (F) { const j = TOK[F.id].nouns.findIndex(n => n.w === S.tbl.noun); if (j >= 0) F.i = j; else F = null; }
  renderTable();
});
$('#pl-hide').addEventListener('click', () => { S.tbl.hide = !S.tbl.hide; rev = new Set(); save(); renderTable(); });
const tapCell = td => {
  const c = td.dataset.c, nb = td.dataset.nb, n = NOUN[S.tbl.noun];
  rev.add(c + nb); renderTable();
  say(phrases(S.tbl.adj, n, c, nb)[0]);
};
$('#pl-decl').addEventListener('click', e => { const td = e.target.closest('td.ph'); if (td) tapCell(td); });
$('#pl-decl').addEventListener('keydown', e => { const td = e.target.closest('td.ph'); if (td && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); tapCell(td); } });

/* ---------- Trening ---------- */
let R = null;
const SETS = {
  cases: P.cases.map(c => [c.k, c.pl]),
  g: GKEYS.map(g => [g, P.genders[g].t]),
  nb: [['sg', 'pojedyncza'], ['pl', 'mnoga'], ['both', 'obie']],
  mode: [['type', 'Wpisz'], ['choice', 'Wybierz']]
};
const only = () => (S.set.only && TOK[S.set.only]) || null;
function renderSet() {
  const o = only(), row = $('#pl-only');
  row.hidden = !o;
  row.innerHTML = o ? `<span class="note">Końcówka</span><div class="only"><span class="badge">${esc(tokName(o))}</span><span class="note">${o.nouns.length} rzeczown. z tą końcówką · pozostałe ustawienia są wyłączone</span><button class="btn ghost sm" type="button" data-only="off">Wyłącz</button></div>` : '';
  $('#pl-set').classList.toggle('only', !!o);
  const on = (k, v) => Array.isArray(S.set[k]) ? S.set[k].includes(v) : S.set[k] === v;
  $$('#pl-set [data-k]').forEach(d => {
    const k = d.dataset.k;
    d.innerHTML = SETS[k].map(([v, t]) => `<button type="button" data-v="${v}" aria-pressed="${on(k, v)}">${esc(t)}</button>`).join('');
  });
}
$('#pl-set').addEventListener('click', e => {
  if (e.target.closest('[data-only]')) { S.set.only = null; save(); renderSet(); newRound(); return; }
  const b = e.target.closest('button[data-v]'); if (!b) return;
  S.set.only = null;
  const k = b.closest('[data-k]').dataset.k, v = b.dataset.v;
  if (Array.isArray(S.set[k])) {
    const has = S.set[k].includes(v);
    if (has && S.set[k].length === 1) return;
    S.set[k] = has ? S.set[k].filter(x => x !== v) : [...S.set[k], v];
  } else S.set[k] = v;
  save(); renderSet(); newRound();
});
function renderStats() {
  $('#pl-stats').innerHTML = P.cases.map(c => {
    const s = S.stats[c.k], p = s && s.n ? Math.round(s.ok / s.n * 100) : null;
    return `<div class="r"><span>${esc(c.pl)}</span><div class="track"><div class="fill" style="width:${p || 0}%"></div></div><b>${p == null ? '—' : p + '%'}</b></div>`;
  }).join('');
  $('#pl-voice').hidden = SP.hasPolishVoice();
}
const nbsNow = () => S.set.nb === 'both' ? ['sg', 'pl'] : [S.set.nb];
const caseOk = c => P.frames.some(f => f.c === c && (f.nb === 'both' || nbsNow().includes(f.nb)));
function pickCase(list) {
  const w = list.map(c => { const s = S.stats[c]; return 1.25 - (s && s.n ? s.ok / s.n : 0.5); });
  let r = Math.random() * w.reduce((a, b) => a + b, 0);
  for (let i = 0; i < list.length; i++) { r -= w[i]; if (r <= 0) return list[i]; }
  return list[list.length - 1];
}
const eligible = (f, nb, o) => P.nouns.filter(n => fitsFrame(f, n, nb) && (o ? o.nouns.includes(n) : S.set.g.includes(n.g)));
function makeItem() {
  const o = only(), nbs = o ? [o.nb] : nbsNow(), cases = o ? [o.c] : S.set.cases.filter(caseOk);
  if (!cases.length) return null;
  for (let k = 0; k < 80; k++) {
    const c = pickCase(cases);
    const fr = P.frames.filter(x => x.c === c && (x.nb === 'both' || nbs.includes(x.nb)));
    if (!fr.length) return null;
    const f = rand(fr);
    const nb = rand(f.nb === 'both' ? nbs : [f.nb]);
    const ns = eligible(f, nb, o); if (!ns.length) continue;
    const n = rand(ns), adjs = adjsFor(f, n);
    if (!adjs.length) continue;
    const adj = rand(adjs);
    const prev = R && R.cur;
    if (prev && prev.n === n && prev.c === c && k < 40) continue;
    return { c, nb, f, n, adj, answers: phrases(adj, n, c, nb) };
  }
  return null;
}
function newRound() { R = { i: 0, total: 12, score: 0, queue: [], per: {}, cur: null }; nextItem(); }
function nextItem() {
  SP.stopAll();
  if (R.i >= R.total) return renderSummary();
  const qi = R.queue.findIndex(q => q.at <= R.i);
  const it = qi >= 0 ? { ...R.queue.splice(qi, 1)[0].it, again: true } : makeItem();
  if (!it) {
    $('#pl-ex').innerHTML = `<div class="fb bad"><b>Brak ćwiczeń dla tego wyboru.</b>Mianownik i wołacz ćwiczymy głównie w liczbie mnogiej — dodaj „mnoga” albo inne przypadki i rodzaje.</div>`;
    return;
  }
  R.cur = it; R.checked = false; R.hint = false;
  renderItem();
}
const fmt = x => Number.isInteger(x) ? x : x.toFixed(1);
const fill = (it, html) => { const [pre, post] = it.f.s.split('___'); return esc(pre) + (pre ? html : cap(html)) + esc(post); };
function options(it) {
  const have = new Set(it.answers.map(clean)), out = [];
  const wrongG = adjForm(it.adj, it.c, it.nb, it.n.g === 'f' ? 'mi' : 'f') + ' ' + nounForms(it.n, it.c, it.nb)[0];
  if (!have.has(clean(wrongG))) { out.push(wrongG); have.add(clean(wrongG)); }
  const pool = [];
  ['sg', 'pl'].forEach(nb => CASES.forEach(c => phrases(it.adj, it.n, c, nb).forEach(p => pool.push({ p, same: nb === it.nb }))));
  const order = shuffle(pool.filter(x => x.same)).concat(shuffle(pool.filter(x => !x.same)));
  for (const x of order) { if (out.length >= 3) break; if (!have.has(clean(x.p))) { out.push(x.p); have.add(clean(x.p)); } }
  return shuffle([it.answers[0], ...out]);
}
function renderItem() {
  const it = R.cur, C = CI[it.c], [pre, post] = it.f.s.split('___');
  const nbT = it.nb === 'sg' ? 'liczba pojedyncza' : 'liczba mnoga';
  $('#pl-ex').innerHTML = `
    <div class="ex-head"><span class="badge info">${esc(C.pl)} · ${esc(C.q)}</span><span class="note">${R.i + 1} / ${R.total} · wynik ${fmt(R.score)}</span></div>
    <div class="prog"><i style="width:${R.i / R.total * 100}%"></i></div>
    <p class="say" id="pl-say">${esc(pre)}<span class="blank"></span>${esc(post)}</p>
    <p class="ctx"><b>${esc(it.adj)}</b> + <b>${esc(it.n.w)}</b> · ${esc(P.genders[it.n.g].t)} · ${nbT}${it.again ? ' · <span class="badge">powtórka</span>' : ''}</p>
    ${S.set.mode === 'type' ? `
      <label for="pl-in" style="margin-top:12px">Twoja odpowiedź <em>*</em></label>
      <input type="text" id="pl-in" lang="pl" autocomplete="off" autocapitalize="off" spellcheck="false" placeholder="przymiotnik + rzeczownik">
      <div class="kb" aria-label="Polskie litery">${[...'ąćęłńóśźż'].map(ch => `<button type="button" data-ch="${ch}">${ch}</button>`).join('')}</div>
      <div class="acts" id="pl-acts"><button class="btn" type="button" data-a="check">Sprawdź</button><button class="btn ghost" type="button" data-a="hint">Podpowiedź</button><button class="btn ghost need-mic" type="button" data-a="mic">${I.mic} Powiedz</button></div>`
    : `<div class="opts" id="pl-opts">${options(it).map(o => `<button class="opt" type="button" data-o="${esc(o)}">${esc(o)}</button>`).join('')}</div>`}
    <div class="fb" id="pl-fb" hidden></div>
    <div class="acts" id="pl-after" hidden><button class="btn ghost" type="button" data-a="say">${I.play} Posłuchaj</button><button class="btn push" type="button" data-a="next">${R.i + 1 >= R.total ? 'Wynik' : 'Dalej'} ${I.next}</button></div>`;
  const inp = $('#pl-in');
  if (inp) {
    inp.focus({ preventScroll: true });
    inp.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); R.checked ? next() : check(inp.value); } });
  }
}
function fbox(cls, html) { const f = $('#pl-fb'); f.hidden = false; f.className = 'fb' + (cls ? ' ' + cls : ''); f.innerHTML = html; }
function check(given, btn) {
  if (R.checked) return;
  const it = R.cur, v = clean(given || '');
  if (!v) { fbox('bad', 'Wpisz odpowiedź albo naciśnij „Podpowiedź”.'); return; }
  R.checked = true;
  const ok = it.answers.some(a => clean(a) === v);
  const almost = !ok && it.answers.some(a => flat(a) === flat(v));
  const pts = ok ? (R.hint ? 0.5 : 1) : almost ? 0.5 : 0;
  R.score += pts;
  const st = S.stats[it.c] || (S.stats[it.c] = { ok: 0, n: 0 }); st.ok += pts; st.n += 1; save();
  const pr = R.per[it.c] || (R.per[it.c] = { ok: 0, n: 0 }); pr.ok += pts; pr.n += 1;
  if (!ok && !it.again) R.queue.push({ at: R.i + 3, it });
  const html = hlPhrase(it.adj, it.n, it.c, it.nb);
  $('#pl-say').innerHTML = fill(it, `<span class="ans">${html}</span>`);
  if (btn) $$('#pl-opts .opt').forEach(b => { b.disabled = true; if (it.answers.some(a => clean(a) === clean(b.dataset.o))) b.classList.add('right'); else if (b === btn) b.classList.add('wrong'); });
  if ($('#pl-in')) { $('#pl-in').readOnly = true; $('#pl-acts').hidden = true; }
  const head = ok ? (R.hint ? 'Dobrze — z podpowiedzią.' : 'Dobrze!') : almost ? 'Prawie — popraw polskie litery.' : `Poprawnie: ${it.answers.join(' / ')}`;
  fbox(ok ? 'ok' : almost ? '' : 'bad', `<b>${esc(head)}</b>
    <ul class="expl" style="margin:6px 0 0">
      <li>Przymiotnik: <b>${esc(adjEnd(it.adj, it.c, it.nb, it.n.g))}</b> · rzeczownik: <b>${esc(nounEnd(it.c, it.nb, it.n.g))}</b></li>
      <li>${esc(it.f.why)}</li>
      <li><span lang="be">Па-беларуску: ${esc(it.f.by)}</span>${it.f.trap ? ' <span class="badge bad">pułapka</span>' : ''}</li>
      ${it.n.note ? `<li>${esc(it.n.note)}</li>` : ''}
    </ul>`);
  $('#pl-after').hidden = false; $('#pl-after [data-a=next]').focus({ preventScroll: true });
  renderStats();
}
function next() { R.i++; nextItem(); }
let listening = false;
$('#pl-ex').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b || !R || !R.cur) return;
  const inp = $('#pl-in');
  if (b.dataset.ch && inp && !inp.readOnly) {
    const s = inp.selectionStart ?? inp.value.length, en = inp.selectionEnd ?? s;
    inp.value = inp.value.slice(0, s) + b.dataset.ch + inp.value.slice(en);
    inp.focus(); inp.setSelectionRange(s + 1, s + 1); return;
  }
  if (b.dataset.o) return check(b.dataset.o, b);
  const a = b.dataset.a;
  if (a === 'check') check(inp ? inp.value : '');
  if (a === 'hint' && !R.checked) {
    R.hint = true;
    const it = R.cur, nf = nounForms(it.n, it.c, it.nb)[0];
    fbox('', `<b>Podpowiedź</b>${esc(P.adj[it.adj].st)}… ${esc(nf.slice(0, Math.max(1, Math.min(prefixLen(nf, it.n.w), nf.length - 1))))}… · przymiotnik: ${esc(adjEnd(it.adj, it.c, it.nb, it.n.g))}`);
  }
  if (a === 'say') say(R.cur.f.s.replace('___', R.cur.answers[0]));
  if (a === 'next') next();
  if (a === 'again') newRound();
  if (a === 'weak') { S.set.cases = [b.dataset.c]; S.set.only = null; save(); renderSet(); newRound(); }
  if (a === 'mic' && inp) {
    if (listening) { SP.stopListening(); return; }
    let said = '';
    const ok = SP.listen({
      lang: 'pl-PL',
      partial: t => { inp.value = (said + ' ' + t).trim(); },
      final: t => { said = (said + ' ' + t).trim(); inp.value = said; },
      error: () => {},
      end: reason => {
        listening = false;
        if (!b.isConnected) return;
        b.innerHTML = `${I.mic} Powiedz`; b.classList.remove('rec');
        if (reason !== 'left' && reason !== 'replaced' && inp.value.trim()) check(inp.value);
      }
    });
    if (ok) { listening = true; b.innerHTML = `${I.stop} Stop`; b.classList.add('rec'); }
  }
});
function renderSummary() {
  const pct = Math.round(R.score / R.total * 100);
  const rows = Object.entries(R.per).map(([c, s]) => [c, Math.round(s.ok / s.n * 100), s.n]).sort((a, b) => a[1] - b[1]);
  const weak = rows.length > 1 && rows[0][1] < 100 ? rows[0][0] : null;
  $('#pl-ex').innerHTML = `<div class="result"><span class="note">Wynik rundy</span><b class="pct">${pct}%</b>
    <p>${pct >= 90 ? 'Świetnie! Dodaj liczbę mnogą albo kolejne przypadki.' : pct >= 70 ? 'Dobrze. Jeszcze jedna runda utrwali końcówki.' : 'Wróć na chwilę do tabeli końcówek, potem spróbuj jeszcze raz.'}</p>
    <div class="bars" style="text-align:left;margin:16px 0">${rows.map(([c, p, n]) => `<div class="r"><span>${esc(CI[c].pl)} (${n})</span><div class="track"><div class="fill" style="width:${p}%"></div></div><b>${p}%</b></div>`).join('')}</div>
    <div class="acts"><button class="btn" type="button" data-a="again">Nowa runda</button>${weak ? `<button class="btn ghost" type="button" data-a="weak" data-c="${weak}">Ćwicz tylko: ${esc(CI[weak].pl.toLowerCase())}</button>` : ''}</div></div>`;
  renderStats();
}

/* ---------- Pułapki ---------- */
let trapAns = {}, trapOrder = P.traps.map(t => shuffle([t.ok, t.bad]));
function renderTraps() {
  const done = Object.keys(trapAns).length, good = Object.values(trapAns).filter(a => a.ok).length;
  $('#pl-trap-score').textContent = done ? `Dobrze: ${good} z ${done} · wszystkich ${P.traps.length}` : `${P.traps.length} zdań · wybierz poprawną wersję po polsku`;
  $('#pl-trap-list').innerHTML = P.traps.map((t, i) => {
    const a = trapAns[i];
    return `<div class="item" style="align-items:flex-start">
      <div class="t"><span class="note">Па-беларуску</span><b lang="be" style="display:block;font-size:17px">${esc(t.by)}</b>
        <div class="opts">${trapOrder[i].map(o => `<button class="opt ${a ? (o === t.ok ? 'right' : o === a.pick ? 'wrong' : '') : ''}" type="button" data-i="${i}" data-o="${esc(o)}" ${a ? 'disabled' : ''}>${esc(o)}</button>`).join('')}</div>
        ${a ? `<p style="margin:8px 0 0;font-size:15px">${esc(t.r)}</p>` : ''}</div>
      <button class="btn ghost sm" type="button" data-say="${esc(t.ok)}" aria-label="Posłuchaj">${I.play}</button></div>`;
  }).join('');
}
$('#pl-trap-list').addEventListener('click', e => {
  const b = e.target.closest('button[data-i]'); if (!b) return;
  const i = +b.dataset.i, t = P.traps[i];
  trapAns[i] = { pick: b.dataset.o, ok: b.dataset.o === t.ok };
  renderTraps(); say(t.ok);
});
$('#pl-trap-reset').addEventListener('click', () => { trapAns = {}; trapOrder = P.traps.map(t => shuffle([t.ok, t.bad])); renderTraps(); });

/* ---------- shared clicks ---------- */
$('#pl-course').addEventListener('click', e => {
  const s = e.target.closest('[data-say]'); if (s) { say(s.dataset.say); return; }
  const tr = e.target.closest('[data-train]');
  if (tr) {
    S.set.cases = [tr.dataset.train]; S.set.only = null; if (tr.dataset.train === 'M') S.set.nb = 'both';
    R = null; save();
    if (location.hash === '#pl-trening') { render('pl-trening'); window.scrollTo(0, 0); } else location.hash = 'pl-trening';
  }
});

window.PolishView = {
  render,
  reset: () => { S = fresh(); R = null; trapAns = {}; $('#pl-ex').innerHTML = ''; save(); }
};
}
