{
/* English B1 and the five Medical English courses share this engine (dashboard, practice shell, exercise types).
   useTrack() swaps the active data set and its saved progress. */
const SP = window.Speech;
const MC = window.MedCourse;
const TRACKS = { en: { data: window.COURSE, key: 'neoenglish.v1' }, ...Object.fromEntries(Object.entries(MC.tracks).map(([k, data]) => [k, { data, key: `neoglot.${k}.v1` }])) };
let track = 'en', C = TRACKS.en.data, EX = C.exercises;
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const pad = n => String(n).padStart(2, '0');
const dkey = d => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
const today = () => dkey(new Date());
const addDays = (n) => { const d = new Date(); d.setDate(d.getDate() + n); return dkey(d); };
const listJoin = a => a.length < 2 ? a.join('') : a.slice(0, -1).join(', ') + ' and ' + a[a.length - 1];

const I = {
  play: '<svg class="i" viewBox="0 0 24 24"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/></svg>',
  slow: '<svg class="i" viewBox="0 0 24 24"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg>',
  mic: '<svg class="i" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',
  stop: '<svg class="i" viewBox="0 0 24 24"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>',
  next: '<svg class="i" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  redo: '<svg class="i" viewBox="0 0 24 24"><path d="M3 12a9 9 0 1 0 3-6.7L3 8"/><path d="M3 3v5h5"/></svg>',
  spark: '<svg class="i" viewBox="0 0 24 24"><path d="M12 3l2.2 6.8L21 12l-6.8 2.2L12 21l-2.2-6.8L3 12l6.8-2.2z"/></svg>'
};

/* ---------- storage (this browser only) ---------- */
const fresh = () => ({ results: {}, activity: {}, why: { picks: [], goal: '' }, can: {}, srs: {}, fcReviews: 0, routine: { min: 20, off: [] }, diag: {}, plan: { focus: 'balanced', min: '20', note: '' }, session: null, last: 1, voice: 0, nb: {} });
const load = () => { try { const v = JSON.parse(localStorage.getItem(TRACKS[track].key) || 'null'); return v && typeof v === 'object' ? Object.assign(fresh(), v) : fresh(); } catch (e) { return fresh(); } };
let S = load();
const save = () => { try { localStorage.setItem(TRACKS[track].key, JSON.stringify(S)); } catch (e) {} };
function useTrack(t) { if (t === track || !TRACKS[t]) return; track = t; C = TRACKS[t].data; EX = C.exercises; S = load(); }
const isMed = c => c.startsWith('med-');
const exHash = id => `#${isMed(track) ? track + '-' : ''}ex-${id}`;
const act = (n = 1) => { const k = today(); S.activity[k] = (S.activity[k] || 0) + n; save(); };
const streak = () => { const d = new Date(); if (!S.activity[dkey(d)]) d.setDate(d.getDate() - 1); let n = 0; while (S.activity[dkey(d)]) { n++; d.setDate(d.getDate() - 1); } return n; };

/* ---------- comparing what was said / typed with the target ---------- */
const NUM = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];
const CON = { "i'm": 'i am', "i've": 'i have', "i'll": 'i will', "i'd": 'i would', "you're": 'you are', "we're": 'we are', "they're": 'they are', "it's": 'it is', "that's": 'that is', "what's": 'what is', "there's": 'there is', "he's": 'he is', "she's": 'she is', "don't": 'do not', "doesn't": 'does not', "didn't": 'did not', "isn't": 'is not', "aren't": 'are not', "wasn't": 'was not', "haven't": 'have not', "hasn't": 'has not', "can't": 'can not', cannot: 'can not', "won't": 'will not', "let's": 'let us' };
const VAR = { center: 'centre', color: 'colour', favorite: 'favourite', okay: 'ok', hemorrhage: 'haemorrhage', edema: 'oedema', anesthetic: 'anaesthetic', hematoma: 'haematoma', anemia: 'anaemia', esophagus: 'oesophagus', diarrhea: 'diarrhoea', pediatric: 'paediatric', orthopedic: 'orthopaedic', cecum: 'caecum', nevus: 'naevus', fiber: 'fibre', fibers: 'fibres' };
const norm = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[’‘`´]/g, "'")
  .replace(/[^a-z0-9' ]+/g, ' ').split(/\s+/).filter(Boolean)
  .flatMap(w => { w = w.replace(/^'+|'+$/g, ''); if (/^\d+$/.test(w) && +w < NUM.length) w = NUM[+w]; w = VAR[w] || w; return (CON[w] || w).split(' '); })
  .filter(Boolean);
const lev = (a, b) => { let p = Array.from({ length: b.length + 1 }, (_, j) => j); for (let i = 1; i <= a.length; i++) { const c = [i]; for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)); p = c; } return p[b.length]; };
function compare(target, said, strict) {
  const disp = target.split(/\s+/), tw = [], own = [];
  disp.forEach((d, i) => norm(d).forEach(w => { tw.push(w); own.push(i); }));
  const sw = norm(said), n = tw.length, m = sw.length;
  const eq = (a, b) => a === b || (!strict && a.length > 3 && lev(a, b) <= 1);
  const L = Array.from({ length: n + 1 }, () => new Array(m + 1).fill(0));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) L[i][j] = eq(tw[i], sw[j]) ? L[i + 1][j + 1] + 1 : Math.max(L[i + 1][j], L[i][j + 1]);
  const hit = new Array(n).fill(false);
  for (let i = 0, j = 0; i < n && j < m;) { if (eq(tw[i], sw[j])) { hit[i] = true; i++; j++; } else if (L[i + 1][j] >= L[i][j + 1]) i++; else j++; }
  const ok = disp.map(() => true); hit.forEach((h, k) => { if (!h) ok[own[k]] = false; });
  const got = hit.filter(Boolean).length;
  const pct = n ? Math.round(got / (strict ? Math.max(n, m) : n) * 100) : 0;
  return { pct, html: disp.map((d, i) => `<span class="${ok[i] ? 'w-ok' : 'w-miss'}">${esc(d)}</span>`).join(' '), missed: disp.filter((d, i) => !ok[i]) };
}

/* ---------- voice helpers ---------- */
const micClass = () => document.body.classList.toggle('nomic', !SP.canListen());
const ERR = { 'no-speech': 'We didn’t hear anything. Try again a little louder.', 'audio-capture': 'No microphone was found.', 'not-allowed': 'Microphone access is blocked. Allow it in the browser’s address bar, or type instead.', not_granted: 'Microphone access was declined. You can type instead.', network: 'Speech recognition needs an internet connection.' };
function recorder(btn, o) {
  let on = false; const idle = btn.innerHTML;
  btn.addEventListener('click', () => {
    if (on) { SP.stopListening(); return; }
    SP.stopSpeaking();
    const ok = SP.listen({
      long: o.long,
      partial: t => btn.isConnected && o.partial?.(t),
      final: t => btn.isConnected && o.final?.(t),
      error: code => btn.isConnected && ERR[code] && o.error?.(ERR[code]),
      end: reason => {
        on = false;
        if (!btn.isConnected) return;
        btn.innerHTML = idle; btn.classList.remove('rec');
        if (reason !== 'left' && reason !== 'replaced' && reason !== 'error') o.done?.();
      }
    });
    if (ok) { on = true; o.start?.(); btn.innerHTML = `${I.stop} Stop`; btn.classList.add('rec'); S.voice = (S.voice || 0) + 1; save(); }
    else o.error?.('Voice input isn’t available here. You can type or rate yourself instead.');
  });
}
const say = (text, slow) => { SP.speak(text, { slow }); };
function fb(el, cls, html) { el.hidden = false; el.className = 'fb' + (cls ? ' ' + cls : ''); el.innerHTML = html; }

/* ---------- courses + router ---------- */
const VIEWS = ['home', 'practice', 'why-english', 'how-to-learn', 'pl-zasady', 'pl-koncowki', 'pl-trening', 'pl-pulapki'];
const MEDFOOT = 'Prototype for learning English. Medical content and drawings are simplified for teaching and are not clinical guidance — follow your local protocols. Dictionary links go to the Cambridge Dictionary, videos to TED-Ed. Voice recognition works in Chrome and Edge.';
const COURSES = {
  en: { home: 'home', lang: 'en', ava: 'EN', label: 'Learner · English B1', reset: 'Reset progress', confirm: 'Click again to reset', title: 'NeoGlot · English B1',
    foot: 'Prototype. Texts, names and dialogues are sample content written for practice. Voice recognition works in Chrome and Edge.' },
  ...Object.fromEntries(MC.ORDER.map(k => ['med-' + k, { home: `med-${k}-home`, lang: 'en', ava: k === 'pro' ? 'PRO' : k.toUpperCase(), label: `Learner · Medical English ${MC.LEVELS[k].level}`, reset: 'Reset progress', confirm: 'Click again to reset',
    title: `NeoGlot · Medical English ${MC.LEVELS[k].level}`, foot: MEDFOOT }])),
  pl: { home: 'pl-zasady', lang: 'pl', ava: 'PL', label: 'Uczeń · polski', reset: 'Resetuj postępy', confirm: 'Kliknij ponownie', title: 'NeoGlot · Polski: przypadki',
    foot: 'Prototyp. Zdania i tłumaczenia na białoruski przygotowano do ćwiczeń. Rozpoznawanie mowy działa w Chrome i Edge.' }
};
const UIKEY = 'neoglot.ui.v1';
const UI = (() => {
  const d = { course: 'med-a1', ...Object.fromEntries(Object.entries(COURSES).map(([k, v]) => [k, v.home])) };
  try { const v = JSON.parse(localStorage.getItem(UIKEY) || 'null'); if (v && v.course === 'med') v.course = 'med-b1'; // the single B1–B2 course of earlier versions
    if (v && COURSES[v.course]) return { ...d, ...v }; } catch (e) {}
  return d;
})();
let course = null, armed = 0;
function setCourse(c) {
  if (course === c) return;
  course = c; const K = COURSES[c];
  document.documentElement.lang = K.lang;
  document.title = K.title;
  $('#course').value = c;
  $('#ava').textContent = K.ava;
  $('#me-label').textContent = K.label;
  $('#reset').textContent = K.reset; armed = 0;
  $('#foot').textContent = K.foot;
  $('#logo').href = '#' + K.home;
  $$('.tabs a').forEach(a => {
    const med = a.dataset.c === 'med';
    a.hidden = med ? !isMed(c) || (a.dataset.v === 'med-wounds' && !MC.LEVELS[c.slice(4)].lab) : a.dataset.c !== c;
    if (med && isMed(c)) a.href = '#' + a.dataset.v.replace('med-', c + '-');
  });
}
$('#course').addEventListener('change', e => { const c = e.target.value; location.hash = '#' + (UI[c] || COURSES[c].home); });
let pending = null;
/* Addresses: home, practice, ex-3 (English) · med-a1-home, med-a1-notebook, med-a1-unit-2, med-a1-ex-3 (medical) · pl-zasady (Polish).
   A section's data-view holds its key: the hash for English and Polish, med-<page> for every medical level. */
const OLD = { polski: 'pl-zasady', 'med-home': 'med-b1-home', 'med-practice': 'med-b1-practice', 'med-anatomy': 'med-b1-words', 'med-wounds': 'med-b1-wounds', 'med-facts': 'med-b1-facts' };
function route() {
  SP.stopAll();
  let h = decodeURIComponent(location.hash.slice(1));
  const old = OLD[h] || (/^med-ex-\d+$/.test(h) ? 'med-b1-practice' : '');
  if (old) { h = old; history.replaceState(null, '', '#' + h); }
  if (!h) h = UI[UI.course] || COURSES[UI.course].home;
  let c, view, n = null, m;
  if ((m = /^(med-(?:a1|a2|b1|b2|pro))-(home|notebook|practice|words|wounds|facts|unit-(\d+)|ex-(\d+))$/.exec(h))) {
    c = m[1]; n = +(m[3] || m[4]) || null; view = 'med-' + (m[3] ? 'notebook' : m[4] ? 'practice' : m[2]);
    if (view === 'med-wounds' && !MC.LEVELS[c.slice(4)].lab) view = 'med-home';
  } else {
    if ((m = /^ex-(\d+)$/.exec(h))) { n = +m[1]; h = 'practice'; }
    if (!VIEWS.includes(h)) h = 'home';
    view = h; c = h.startsWith('pl-') ? 'pl' : 'en';
  }
  if (c !== 'pl') useTrack(c);
  setCourse(c);
  UI.course = c; UI[c] = isMed(c) ? view.replace('med-', c + '-') : view;
  try { localStorage.setItem(UIKEY, JSON.stringify(UI)); } catch (e) {}
  $$('[data-view]').forEach(s => { s.hidden = !s.dataset.view.split(' ').includes(view); });
  $$('.tabs a').forEach(a => a.dataset.v === view ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
  if (isMed(c)) MC.use({ S, save, act, lv: c.slice(4) });
  if (view === 'home' || view === 'med-home') renderHome();
  if (view === 'practice' || view === 'med-practice') openEx(Math.min(Math.max(n || S.last || 1, 1), EX.length));
  if (view === 'why-english') renderWhy();
  if (view === 'how-to-learn') renderHow();
  if (isMed(c)) { MC.render(view, n); window.MedView?.render(view); }
  if (c === 'pl') window.PolishView?.render(view);
  if (pending === 'fc' && view === 'how-to-learn') { pending = null; requestAnimationFrame(() => $('#fc').closest('.card').scrollIntoView({ block: 'start' })); }
  else window.scrollTo(0, 0);
}
document.addEventListener('click', e => {
  const a = e.target.closest('[data-go]'); if (!a) return;
  e.preventDefault();
  const g = a.dataset.go;
  if (/^\d+$/.test(g)) location.hash = exHash(+g);
  else if (g === 'fc') { pending = 'fc'; if (location.hash === '#how-to-learn') route(); else location.hash = '#how-to-learn'; }
  else location.hash = '#' + g;
});

/* ---------- dashboard ---------- */
const FOCUS = { balanced: [1, 4, 6, 8, 2, 10, 5, 7, 3, 9], speaking: [2, 1, 10, 9, 6, 3, 8, 4, 5, 7], listening: [2, 3, 4, 1, 10, 7, 8, 5, 6, 9], words: [7, 8, 5, 6, 9, 4, 3, 1, 2, 10] };
const COUNT = { 10: 2, 20: 4, 30: 6, 45: 9 };
let filter = 'all';
function whySentence(w) {
  const picks = C.whyPicks.filter(p => w.picks.includes(p.id)).map(p => p.s);
  const goal = (w.goal || '').trim().replace(/^to\s+/i, '').replace(/[.!]+$/, '');
  if (!picks.length && !goal) return '';
  return [picks.length ? `I’m learning English so that I can ${listJoin(picks)}.` : '', goal ? `In six months I want to ${goal}.` : ''].filter(Boolean).join(' ');
}
function renderHome() {
  $('#f-focus').value = S.plan.focus; $('#f-min').value = S.plan.min; $('#f-note').value = S.plan.note || ''; $('#f-date').value = today();
  $('#home-sub').textContent = C.dash.sub; $('#f-note').placeholder = C.dash.note;
  $('#nb-home').hidden = !isMed(track); if (isMed(track)) MC.home($('#nb-home')); else $('#nb-home').innerHTML = '';
  if (C.whyPicks) {
    const w = whySentence(S.why);
    $('#why-home').innerHTML = w
      ? `<div class="why-strip"><p>“${esc(w)}”</p><a class="out" href="#why-english">Edit my why</a></div>`
      : `<div class="why-strip"><p>You haven’t written down why you’re learning yet. It takes a minute, and it makes the hard days easier.</p><a class="out" href="#why-english">Find your why</a></div>`;
  } else {
    const u = MC.factOfDay(C.course);
    $('#why-home').innerHTML = `<div class="why-strip"><p><b>Did you know?</b> ${esc(u.fact[0])}</p><a class="out" href="#${track}-facts">More facts</a></div>`;
  }
  const done = EX.filter(e => S.results[e.id]).length;
  const best = EX.map(e => S.results[e.id]?.best).filter(v => v != null);
  let week = 0; for (let i = 0; i < 7; i++) week += S.activity[addDays(-i)] || 0;
  $('#stats').innerHTML = [
    [`${done}/${EX.length}`, 'exercises completed'],
    [best.length ? Math.round(best.reduce((a, b) => a + b, 0) / best.length) + '%' : '—', 'average best score'],
    [streak(), streak() === 1 ? 'day streak' : 'days in a row'],
    [week, 'tasks this week']
  ].map(([b, s]) => `<div class="card stat"><b>${esc(b)}</b><span>${esc(s)}</span></div>`).join('');
  renderUnits();
}
function renderUnits() {
  const rows = EX.filter(e => filter === 'all' || (filter === 'done') === !!S.results[e.id]);
  $('#units').innerHTML = rows.map(e => {
    const r = S.results[e.id];
    const st = !r ? ['Open', ''] : r.best >= 80 ? ['Done', 'ok'] : ['Practise again', 'info'];
    return `<div class="item"><span class="n">${e.id}</span><div class="t"><b>${esc(e.name)} — ${esc(e.title)}</b><small>${esc(e.skill)} · about ${e.mins} min</small></div><span class="sc">${r ? r.best + '%' : ''}</span><span class="badge ${st[1]}">${st[0]}</span><a class="btn sm" href="${exHash(e.id)}">${r ? 'Retry' : 'Start'}</a></div>`;
  }).join('') || `<div class="item"><span class="t note">Nothing here yet.</span></div>`;
}
$('#filter').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  filter = b.dataset.f; $$('#filter button').forEach(x => x.setAttribute('aria-pressed', x === b)); renderUnits();
});
$('#plan').addEventListener('submit', e => {
  e.preventDefault();
  const focus = $('#f-focus').value, min = $('#f-min').value, note = $('#f-note').value.trim();
  S.plan = { focus, min, note };
  const order = (C.focus || FOCUS)[focus];
  const weak = order.filter(id => !S.results[id] || S.results[id].best < 80);
  const pick = [...weak, ...order.filter(id => !weak.includes(id))].slice(0, COUNT[min]);
  const ids = order.filter(id => pick.includes(id));
  S.session = { ids, start: Date.now(), date: $('#f-date').value || today(), note };
  save(); location.hash = exHash(ids[0]);
});
let ioMode = null;
$('#b-export').addEventListener('click', () => {
  ioMode = 'export'; $('#io').hidden = false; $('#io-label').textContent = 'Your progress — copy it and keep it somewhere safe';
  $('#io-text').value = JSON.stringify(S); $('#io-go').textContent = 'Copy'; $('#io-msg').textContent = '';
});
$('#b-import').addEventListener('click', () => {
  ioMode = 'import'; $('#io').hidden = false; $('#io-label').textContent = 'Paste progress you exported earlier';
  $('#io-text').value = ''; $('#io-go').textContent = 'Import'; $('#io-msg').textContent = ''; $('#io-text').focus();
});
$('#io-go').addEventListener('click', () => {
  const t = $('#io-text').value, msg = $('#io-msg');
  if (ioMode === 'export') {
    const p = navigator.clipboard?.writeText(t);
    if (p) p.then(() => { msg.textContent = 'Copied.'; }, () => { $('#io-text').select(); msg.textContent = 'Press Ctrl+C to copy.'; });
    else { $('#io-text').select(); msg.textContent = 'Press Ctrl+C to copy.'; }
    return;
  }
  try { const v = JSON.parse(t); if (!v || typeof v !== 'object' || !v.results) throw 0; S = Object.assign(fresh(), v); save(); renderHome(); msg.textContent = 'Imported.'; }
  catch (err) { msg.textContent = 'That doesn’t look like exported progress.'; }
});
$('#io-close').addEventListener('click', () => { $('#io').hidden = true; });
$('#reset').addEventListener('click', () => {
  const b = $('#reset');
  if (Date.now() - armed < 4000) {
    if (course === 'pl') window.PolishView?.reset(); else { S = fresh(); save(); if (isMed(course)) window.MedView?.reset(); }
    armed = 0; b.textContent = COURSES[course].reset; route(); return;
  }
  armed = Date.now(); b.textContent = COURSES[course].confirm;
  setTimeout(() => { if (armed && Date.now() - armed >= 4000) b.textContent = COURSES[course].reset; }, 4100);
});

/* ---------- practice shell ---------- */
const nextId = id => {
  const s = S.session; const i = s ? s.ids.indexOf(id) : -1;
  if (i >= 0 && i < s.ids.length - 1) return s.ids[i + 1];
  return id % EX.length + 1;
};
function renderSteps(n) {
  $('#steps').innerHTML = EX.map(e => `<a href="${exHash(e.id)}" class="${S.results[e.id]?.best >= 80 ? 'done' : ''}" ${e.id === n ? 'aria-current="step"' : ''} title="${esc(e.name)}">${e.id}</a>`).join('');
}
function renderSession(n) {
  const s = S.session, el = $('#session');
  if (!s) { el.hidden = true; return; }
  const fin = id => (S.results[id]?.at || 0) > s.start;
  const d = s.ids.filter(fin).length;
  el.hidden = false;
  el.innerHTML = `<h3>Your session</h3>${s.note ? `<p>Goal: ${esc(s.note)}</p>` : ''}
    <ul class="queue">${s.ids.map(id => `<li><a href="${exHash(id)}" class="${id === n ? 'now' : ''} ${fin(id) ? 'done' : ''}"><span class="dot ${fin(id) ? 'on' : ''}"></span>${esc(EX[id - 1].name)}</a></li>`).join('')}</ul>
    <p class="note" style="margin-top:8px">${d === s.ids.length ? 'Session complete — well done. Plan another one on the dashboard.' : `${d} of ${s.ids.length} done`}</p>`;
}
function renderVoice() {
  const l = SP.canListen(), s = SP.canSpeak();
  $('#voice').innerHTML = `<h3>Voice</h3>
    <p><span class="dot ${l ? 'on' : ''}" style="display:inline-block;margin-right:8px"></span>Microphone: ${esc(l ? SP.mode() : 'not available')}</p>
    <p><span class="dot ${s ? 'on' : ''}" style="display:inline-block;margin-right:8px"></span>Audio: ${esc(s ? SP.voiceName() : 'not available')}</p>
    ${l ? '' : `<p class="note" style="margin-top:8px">${SP.host ? 'Speaking works in Chrome and in the Claude desktop app. Until then, type or rate yourself.' : 'Open this page in Chrome or Edge to speak. Until then, type or rate yourself.'}</p>`}`;
}
function openEx(n) {
  const e0 = EX[n - 1], ex = e0.make ? { ...e0, ...e0.make() } : e0; S.last = n; save(); // make(): new random items each time
  renderSteps(n); renderSession(n); renderVoice();
  const r = S.results[ex.id];
  $('#about').innerHTML = `<h3>Why it works</h3><p>${esc(ex.why)}</p><p class="note" style="margin-top:10px">${esc(ex.skill)} · about ${ex.mins} min${r ? ` · best ${r.best}%` : ''}</p>`;
  $('#ex').innerHTML = `<div class="ex-head"><span class="badge info">${esc(ex.id + ' · ' + ex.name)}</span><span class="note" id="ex-count"></span></div>
    <h2>${esc(ex.title)}</h2><p class="lead">${esc(ex.task)}</p><div class="prog"><i id="ex-bar"></i></div><div id="ex-body"></div><div id="ex-result"></div>`;
  const body = $('#ex-body');
  const api = {
    progress(i, t) { $('#ex-count').textContent = `${Math.min(i + 1, t)} of ${t}`; $('#ex-bar').style.width = (i / t * 100) + '%'; },
    finish(score, total, keep) {
      const pct = Math.round(score / total * 100), prev = S.results[ex.id];
      S.results[ex.id] = { best: Math.max(prev?.best || 0, pct), last: pct, tries: (prev?.tries || 0) + 1, at: Date.now() };
      act(); save();
      $('#ex-bar').style.width = '100%'; $('#ex-count').textContent = 'Finished';
      if (!keep) body.innerHTML = '';
      const nx = nextId(ex.id);
      const msg = pct >= 90 ? 'Excellent work.' : pct >= 70 ? 'Good. One more round tomorrow will make it stick.' : 'Worth another try tomorrow — repeating after a break is how memory works.';
      $('#ex-result').innerHTML = `<div class="result" ${keep ? 'style="border-top:1px solid var(--line);margin-top:20px"' : ''}><span class="note">Your score</span><b class="pct">${pct}%</b><p>${msg}${prev ? ` Best so far: ${S.results[ex.id].best}%.` : ''}</p>
        <div class="acts"><button class="btn ghost" type="button" id="ex-retry">${I.redo} Try again</button><a class="btn" href="${exHash(nx)}">Next: ${esc(EX[nx - 1].name)} ${I.next}</a></div></div>`;
      $('#ex-retry').addEventListener('click', () => { SP.stopAll(); openEx(ex.id); });
      renderSteps(ex.id); renderSession(ex.id);
      if (keep) $('#ex-result').scrollIntoView({ block: 'nearest' });
    }
  };
  R[ex.kind](body, ex, api);
}
function stepper(el, items, api, draw) {
  let i = 0, score = 0;
  const go = () => {
    if (!el.isConnected) return;
    SP.stopAll();
    if (i >= items.length) return api.finish(score, items.length);
    api.progress(i, items.length);
    draw(items[i], i, pts => { score += pts; }, () => { i++; go(); });
  };
  go();
}
const nextBtn = (i, n, label = 'Next') => `<button class="btn push" type="button" data-a="next">${i === n - 1 ? 'Finish' : label} ${I.next}</button>`;

/* ---------- the ten exercises ---------- */
const R = {};

R.shadow = (el, ex, api) => stepper(el, ex.items, api, (it, i, award, next) => {
  let heard = '', best = 0;
  el.innerHTML = `
    <p class="say" id="sh-say">${esc(it.text)}</p>
    <p class="note" style="margin:0">${esc(it.tip)}</p>
    <div class="acts">
      <button class="btn ghost" type="button" data-a="play">${I.play} Listen</button>
      <button class="btn ghost" type="button" data-a="slow">${I.slow} Slowly</button>
      <button class="btn need-mic" type="button" data-a="rec">${I.mic} Record</button>
    </div>
    <div class="heard need-mic"><span class="note">What we heard</span><p id="sh-heard">—</p></div>
    <div class="fb no-mic"><b>No microphone here</b>Say the sentence out loud twice, then rate yourself honestly.
      <div class="acts" style="margin-top:10px">${[['Clear', 1], ['Almost', 0.6], ['Hard', 0.3]].map(([t, v]) => `<button class="btn ghost sm" type="button" data-self="${v}" aria-pressed="false">${t}</button>`).join('')}</div></div>
    <div class="fb" id="sh-fb" hidden></div>
    <div class="acts">${nextBtn(i, ex.items.length, 'Next sentence')}</div>`;
  const out = $('#sh-heard', el), f = $('#sh-fb', el);
  $('[data-a=play]', el).onclick = () => say(it.text);
  $('[data-a=slow]', el).onclick = () => say(it.text, true);
  recorder($('[data-a=rec]', el), {
    start: () => { heard = ''; out.textContent = 'Listening…'; f.hidden = true; },
    partial: t => { out.textContent = (heard + ' ' + t).trim() || 'Listening…'; },
    final: t => { heard = (heard + ' ' + t).trim(); out.textContent = heard; },
    error: m => fb(f, 'bad', esc(m)),
    done: () => {
      if (!heard) { if (f.hidden) fb(f, 'bad', 'We didn’t catch anything. Check your microphone and try again.'); return; }
      const r = compare(it.text, heard);
      $('#sh-say', el).innerHTML = r.html;
      best = Math.max(best, r.pct / 100);
      if (r.pct >= 85) fb(f, 'ok', `<b>${r.pct}% — very clear.</b>Now say it once more without looking.`);
      else if (r.pct >= 60) fb(f, '', `<b>${r.pct}% — almost.</b>Listen again and focus on: ${esc(r.missed.join(', '))}`);
      else fb(f, 'bad', `<b>${r.pct}% — let’s slow down.</b>Press Slowly, then record again, phrase by phrase.`);
    }
  });
  $$('[data-self]', el).forEach(b => b.onclick = () => { best = +b.dataset.self; $$('[data-self]', el).forEach(x => { x.setAttribute('aria-pressed', x === b); x.classList.toggle('ghost', x !== b); }); });
  $('[data-a=next]', el).onclick = () => { award(best); next(); };
});

R.pairs = (el, ex, api) => stepper(el, shuffle(ex.items), api, (it, i, award, next) => {
  const k = Math.random() < 0.5 ? 0 : 1, word = it.pair[k];
  let answered = false;
  el.innerHTML = `
    <div class="acts" style="margin-top:0"><button class="btn" type="button" data-a="play">${I.play} Play the word</button><button class="btn ghost" type="button" data-a="slow">${I.slow} Slowly</button></div>
    <div class="opts big-opts">${it.pair.map((w, j) => `<button class="opt" type="button" data-j="${j}">${esc(w)}<small>${esc(it.ipa[j])}</small></button>`).join('')}</div>
    <div class="fb" id="mp-fb" hidden></div>
    <div class="acts" id="mp-say" hidden>
      <button class="btn ghost" type="button" data-a="both">${I.play} Hear both</button>
      <button class="btn ghost need-mic" type="button" data-a="rec">${I.mic} Now you say “${esc(word)}”</button>
      <span class="note" id="mp-heard"></span>
    </div>
    <div class="acts"><button class="btn push" type="button" data-a="next" disabled>${i === ex.items.length - 1 ? 'Finish' : 'Next pair'} ${I.next}</button></div>`;
  const f = $('#mp-fb', el), h = $('#mp-heard', el);
  $('[data-a=play]', el).onclick = () => say(word);
  $('[data-a=slow]', el).onclick = () => say(word, true);
  $('[data-a=both]', el).onclick = () => SP.speak(it.pair, { slow: true });
  if (i > 0) say(word);
  $$('.opt', el).forEach(b => b.onclick = () => {
    if (answered) return; answered = true;
    const j = +b.dataset.j, right = j === k;
    $$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.j === k) x.classList.add('right'); });
    if (!right) b.classList.add('wrong');
    award(right ? 1 : 0);
    fb(f, right ? 'ok' : 'bad', `<b>${right ? 'Right' : 'It was'} — “${esc(word)}”.</b>${esc(it.tip)}`);
    $('#mp-say', el).hidden = false; $('[data-a=next]', el).disabled = false;
  });
  let heard = '';
  recorder($('[data-a=rec]', el), {
    start: () => { heard = ''; h.textContent = 'Listening…'; },
    partial: t => { h.textContent = t; },
    final: t => { heard += ' ' + t; },
    error: m => { h.textContent = m; },
    done: () => {
      const w = norm(heard);
      if (!w.length) { h.textContent = 'Nothing heard — try again.'; return; }
      h.textContent = w.includes(word) ? `We heard “${heard.trim()}” — spot on.` : `We heard “${heard.trim()}”. Try again: ${it.tip}`;
    }
  });
  $('[data-a=next]', el).onclick = next;
});

R.dictate = (el, ex, api) => stepper(el, ex.items, api, (it, i, award, next) => {
  let plays = 0;
  el.innerHTML = `
    <div class="acts" style="margin-top:0"><button class="btn" type="button" data-a="play">${I.play} Play</button><button class="btn ghost" type="button" data-a="slow">${I.slow} Slowly</button><span class="note" id="dc-n">${i === 0 ? 'Press Play to start' : ''}</span></div>
    <label for="dc-in" style="margin-top:16px">Your sentence <em>*</em></label>
    <textarea id="dc-in" style="min-height:70px" placeholder="Type what you hear" autocomplete="off" spellcheck="false"></textarea>
    <div id="dc-ans" hidden><span class="note">Correct sentence</span><p class="say" id="dc-say" style="margin-top:2px"></p></div>
    <div class="fb" id="dc-fb" hidden></div>
    <div class="acts"><button class="btn" type="button" data-a="check">Check</button><button class="btn push" type="button" data-a="next" hidden>${i === ex.items.length - 1 ? 'Finish' : 'Next sentence'} ${I.next}</button></div>`;
  const inp = $('#dc-in', el), f = $('#dc-fb', el);
  const play = slow => { plays++; $('#dc-n', el).textContent = `Played ${plays}×`; say(it.text, slow); };
  $('[data-a=play]', el).onclick = () => play(false);
  $('[data-a=slow]', el).onclick = () => play(true);
  if (i > 0) play(false);
  const check = () => {
    const v = inp.value.trim();
    if (!v) { fb(f, 'bad', 'Type what you heard first.'); return; }
    const r = compare(it.text, v, true);
    $('#dc-say', el).innerHTML = r.html; $('#dc-ans', el).hidden = false;
    award(r.pct >= 95 ? 1 : r.pct / 100);
    if (r.pct >= 95) fb(f, 'ok', `<b>Perfect.</b>Every word in place.`);
    else fb(f, r.pct >= 70 ? '' : 'bad', `<b>${r.pct}% of words correct.</b>Missed or misspelt: ${esc(r.missed.join(', ') || 'extra words in your version')}`);
    inp.readOnly = true; $('[data-a=check]', el).hidden = true; $('[data-a=next]', el).hidden = false; $('[data-a=next]', el).focus();
  };
  $('[data-a=check]', el).onclick = check;
  inp.addEventListener('keydown', e => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); if (!inp.readOnly) check(); else next(); } });
  $('[data-a=next]', el).onclick = next;
  inp.focus({ preventScroll: true });
});

R.read = (el, ex, api) => {
  api.progress(0, 1);
  const para = p => esc(p).replace(/\{([^}]+)\}/g, (_, w) => `<button type="button" class="gl">${w}</button>`);
  const picked = {};
  // ex.audio: a listening task — the transcript stays hidden until the answers are checked.
  el.innerHTML = `
    <div class="acts" style="margin-top:0"><button class="btn ${ex.audio ? '' : 'ghost'}" type="button" data-a="listen">${I.play} ${ex.audio ? 'Play the recording' : 'Listen to the text'}</button><button class="btn ghost" type="button" data-a="slow">${I.slow} Slowly</button><button class="btn ghost" type="button" data-a="stop" hidden>${I.stop} Stop</button>
      ${ex.audio ? `<button class="btn ghost push" type="button" data-a="script">Show transcript</button>` : ''}</div>
    ${ex.audio ? `<p class="note" style="margin:10px 0 0">${esc(ex.byline)}</p>` : ''}
    <div class="article" id="rd-text" style="margin-top:16px" ${ex.audio ? 'hidden' : ''}><div class="byline">${esc(ex.byline)}</div>${ex.text.map(p => `<p>${para(p)}</p>`).join('')}</div>
    <div class="fb" id="gl-fb" hidden></div>
    <h3 style="margin-top:22px">Questions</h3>
    <div>${ex.questions.map((q, k) => `<div class="q" data-k="${k}"><p>${k + 1}. ${esc(q.q)}</p><div class="opts">${q.opts.map((o, j) => `<button class="opt" type="button" data-j="${j}" aria-pressed="false">${esc(o)}</button>`).join('')}</div></div>`).join('')}</div>
    <div class="acts"><button class="btn" type="button" data-a="check">Check answers</button><span class="note" id="rd-left"></span></div>`;
  const listen = slow => {
    $('[data-a=stop]', el).hidden = false;
    SP.speak(ex.text.map(p => p.replace(/[{}]/g, '')), { slow }).then(() => { if (el.isConnected) $('[data-a=stop]', el).hidden = true; });
  };
  $('[data-a=listen]', el).onclick = () => listen(false);
  $('[data-a=slow]', el).onclick = () => listen(true);
  const script = $('[data-a=script]', el);
  const showText = () => { $('#rd-text', el).hidden = false; if (script) script.hidden = true; };
  if (script) script.onclick = () => {
    if (Object.keys(picked).length < ex.questions.length && !script.dataset.sure) { script.dataset.sure = '1'; script.textContent = 'It gives the answers away — click again'; return; }
    showText();
  };
  $('[data-a=stop]', el).onclick = () => { SP.stopSpeaking(); $('[data-a=stop]', el).hidden = true; };
  $$('.gl', el).forEach(b => b.onclick = () => fb($('#gl-fb', el), '', `<b>${esc(b.textContent)}</b>${esc(ex.gloss[b.textContent] || '')}`));
  $$('.q', el).forEach(q => q.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    picked[q.dataset.k] = +b.dataset.j;
    $$('.opt', q).forEach(x => x.setAttribute('aria-pressed', x === b));
  }));
  $('[data-a=check]', el).onclick = () => {
    const left = ex.questions.length - Object.keys(picked).length;
    if (left) { $('#rd-left', el).textContent = `Answer all questions first — ${left} left.`; return; }
    let score = 0;
    $$('.q', el).forEach(q => {
      const k = +q.dataset.k, a = ex.questions[k].a;
      if (picked[k] === a) score++;
      $$('.opt', q).forEach(x => { x.disabled = true; const j = +x.dataset.j; if (j === a) x.classList.add('right'); else if (j === picked[k]) x.classList.add('wrong'); });
    });
    $('[data-a=check]', el).hidden = true; $('#rd-left', el).textContent = '';
    showText();
    api.finish(score, ex.questions.length, true);
  };
};

R.gap = (el, ex, api) => {
  api.progress(0, 1);
  const sel = k => `<select data-k="${k}" aria-label="Gap ${k + 1}"><option value="">(${k + 1})</option>${shuffle(ex.gaps[k].opts.map((o, j) => ({ o, j }))).map(x => `<option value="${x.j}">${esc(x.o)}</option>`).join('')}</select>`;
  const html = esc(ex.text).replace(/\[(\d+)\]/g, (_, k) => sel(+k)).split('\n\n').map(p => `<p>${p}</p>`).join('');
  el.innerHTML = `<div class="gap-text">${html}</div>
    <div class="acts"><button class="btn" type="button" data-a="check">Check</button><span class="note" id="gp-left"></span></div>
    <ol class="expl" id="gp-expl" hidden></ol>`;
  $('[data-a=check]', el).onclick = () => {
    const sels = $$('select', el), left = sels.filter(s => s.value === '').length;
    if (left) { $('#gp-left', el).textContent = `Fill every gap first — ${left} left.`; return; }
    let score = 0;
    $('#gp-expl', el).innerHTML = sels.map(s => {
      const g = ex.gaps[+s.dataset.k], ok = +s.value === g.a;
      if (ok) score++;
      s.classList.add(ok ? 'right' : 'wrong'); s.disabled = true;
      return `<li><b style="color:var(${ok ? '--ok' : '--bad'})">${esc(g.opts[g.a])}</b>${ok ? '' : ` (you chose “${esc(g.opts[+s.value])}”)`} — ${esc(g.why)}</li>`;
    }).join('');
    $('#gp-expl', el).hidden = false; $('[data-a=check]', el).hidden = true; $('#gp-left', el).textContent = '';
    api.finish(score, ex.gaps.length, true);
  };
};

R.order = (el, ex, api) => stepper(el, ex.items, api, (it, i, award, next) => {
  const toks = shuffle([...it.answer, ...it.extra]).map((t, id) => ({ t, id }));
  let built = [], tries = 0, done = false;
  el.innerHTML = `
    <p class="ctx">${esc(it.ctx)}</p>
    <div class="zone" id="wo-zone" aria-label="Your sentence"></div>
    <div class="toks" id="wo-bank">${toks.map(x => `<button class="tok" type="button" data-id="${x.id}">${esc(x.t)}</button>`).join('')}</div>
    <div class="fb" id="wo-fb" hidden></div>
    <div class="acts">
      <button class="btn" type="button" data-a="check">Check</button>
      <button class="btn ghost" type="button" data-a="clear">Clear</button>
      <button class="btn ghost" type="button" data-a="hint">Hint</button>
      <button class="btn ghost" type="button" data-a="play" hidden>${I.play} Listen</button>
      ${nextBtn(i, ex.items.length).replace('data-a="next"', 'data-a="next" hidden')}
    </div>`;
  const zone = $('#wo-zone', el), f = $('#wo-fb', el);
  const draw = () => {
    zone.innerHTML = built.map(id => `<button class="tok" type="button" data-id="${id}">${esc(toks[id].t)}</button>`).join('');
    $$('#wo-bank .tok', el).forEach(b => b.classList.toggle('used', built.includes(+b.dataset.id)));
  };
  $('#wo-bank', el).addEventListener('click', e => { const b = e.target.closest('.tok'); if (!b || done || built.includes(+b.dataset.id)) return; built.push(+b.dataset.id); f.hidden = true; draw(); });
  zone.addEventListener('click', e => { const b = e.target.closest('.tok'); if (!b || done) return; built = built.filter(id => id !== +b.dataset.id); draw(); });
  $('[data-a=clear]', el).onclick = () => { if (!done) { built = []; draw(); } };
  $('[data-a=hint]', el).onclick = () => {
    if (done) return;
    let k = 0; while (k < built.length && toks[built[k]].t === it.answer[k]) k++;
    if (k >= it.answer.length) return;
    built = built.slice(0, k);
    const id = toks.find(x => x.t === it.answer[k] && !built.includes(x.id))?.id;
    if (id != null) built.push(id);
    tries = Math.max(tries, 1); draw();
    fb(f, '', `<b>Hint used.</b>The next word is “${esc(it.answer[k])}”.`);
  };
  const finishItem = (pts, ok) => {
    done = true; award(pts);
    if (ok) $$('.tok', zone).forEach(b => b.classList.add('right'));
    ['check', 'clear', 'hint'].forEach(a => { $(`[data-a=${a}]`, el).hidden = true; });
    $('[data-a=play]', el).hidden = false; $('[data-a=next]', el).hidden = false;
  };
  $('[data-a=check]', el).onclick = () => {
    if (!built.length) { fb(f, 'bad', 'Tap the words to build the sentence first.'); return; }
    tries++;
    const s = built.map(id => toks[id].t).join(' ');
    if (s === it.answer.join(' ')) { fb(f, 'ok', `<b>Correct.</b>${esc(it.why)}`); finishItem(tries === 1 ? 1 : tries === 2 ? 0.5 : 0.25, true); }
    else if (tries >= 3) { fb(f, 'bad', `<b>${esc(it.answer.join(' '))}</b>${esc(it.why)}`); finishItem(0, false); }
    else {
      const extraUsed = built.some(id => it.extra.includes(toks[id].t));
      fb(f, 'bad', `<b>Not quite — try again.</b>${extraUsed ? 'One of your words isn’t needed in this sentence.' : 'Check where the verb and the question word go.'}`);
    }
  };
  $('[data-a=play]', el).onclick = () => say(it.answer.join(' '));
  $('[data-a=next]', el).onclick = next;
});

R.match = (el, ex, api) => {
  const n = ex.pairs.length, L = shuffle(ex.pairs.map((p, k) => ({ ...p, k }))), Rr = shuffle(ex.pairs.map((p, k) => ({ ...p, k })));
  let sel = { l: null, r: null }, matched = 0, miss = 0;
  api.progress(0, n);
  el.innerHTML = `<div class="match">
      <div class="col" data-side="l">${L.map(p => `<button class="opt" type="button" data-k="${p.k}"><b>${esc(p.w)}</b></button>`).join('')}</div>
      <div class="col" data-side="r">${Rr.map(p => `<button class="opt" type="button" data-k="${p.k}">${esc(p.d)}</button>`).join('')}</div>
    </div>
    <p class="note" id="m-st" style="margin-top:12px">0 of ${n} matched · 0 mistakes</p>
    <ul class="expl" id="m-ex"></ul>`;
  const status = () => { $('#m-st', el).textContent = `${matched} of ${n} matched · ${miss} ${miss === 1 ? 'mistake' : 'mistakes'}`; };
  $$('.col', el).forEach(col => col.addEventListener('click', e => {
    const b = e.target.closest('.opt'); if (!b || b.disabled) return;
    const side = col.dataset.side;
    $$('.opt', col).forEach(x => x.classList.toggle('sel', x === b));
    sel[side] = b;
    if (!sel.l || !sel.r) return;
    const a = sel.l, c = sel.r; sel = { l: null, r: null };
    a.classList.remove('sel'); c.classList.remove('sel');
    if (a.dataset.k === c.dataset.k) {
      [a, c].forEach(x => { x.classList.add('right'); x.disabled = true; });
      matched++; api.progress(matched, n);
      const p = ex.pairs[+a.dataset.k];
      $('#m-ex', el).insertAdjacentHTML('beforeend', `<li><b>${esc(p.w)}</b> — “${esc(p.ex)}”</li>`);
      say(p.ex);
      status();
      if (matched === n) api.finish(Math.max(0, n - miss * 0.5), n, true);
    } else {
      miss++; status();
      [a, c].forEach(x => x.classList.add('flash'));
      setTimeout(() => [a, c].forEach(x => x.classList.remove('flash')), 600);
    }
  }));
};

R.choice = (el, ex, api) => stepper(el, shuffle(ex.items), api, (it, i, award, next) => {
  // ex.fixed keeps the options in their order (e.g. Fact / Myth); a statement without ___ has no gap.
  const order = ex.fixed ? it.opts.map((o, j) => j) : shuffle(it.opts.map((o, j) => j)), gap = '<span id="ff-gap" style="border-bottom:2px solid var(--muted);padding:0 24px"></span>';
  el.innerHTML = `
    <p class="say">${esc(it.s).replace('___', gap)}</p>
    <div class="opts">${order.map(j => `<button class="opt" type="button" data-j="${j}">${esc(it.opts[j])}</button>`).join('')}</div>
    <div class="fb" id="ff-fb" hidden></div>
    <div class="acts"><button class="btn ghost" type="button" data-a="play" hidden>${I.play} Listen</button>${nextBtn(i, ex.items.length).replace('data-a="next"', 'data-a="next" hidden')}</div>`;
  $$('.opt', el).forEach(b => b.onclick = () => {
    const j = +b.dataset.j, ok = j === it.a;
    $$('.opt', el).forEach(x => { x.disabled = true; if (+x.dataset.j === it.a) x.classList.add('right'); });
    if (!ok) b.classList.add('wrong');
    const g = $('#ff-gap', el); if (g) { g.textContent = it.opts[it.a]; g.style.cssText = 'color:var(--ok)'; }
    award(ok ? 1 : 0);
    fb($('#ff-fb', el), ok ? 'ok' : 'bad', `<b>${ok ? 'Right.' : esc(ex.wrong || 'That’s the trap.')}</b>${esc(it.note)}`);
    $('[data-a=play]', el).hidden = false; $('[data-a=next]', el).hidden = false;
  });
  $('[data-a=play]', el).onclick = () => say(it.s.replace('___', it.opts[it.a]));
  $('[data-a=next]', el).onclick = next;
});

R.spot = (el, ex, api) => stepper(el, ex.items, api, (it, i, award, next) => {
  const words = it.s.split(' ');
  let tries = 0, done = false;
  el.innerHTML = `
    <div class="toks" style="margin-top:4px">${words.map((w, k) => `<button class="tok" type="button" data-k="${k}" style="font-size:19px">${esc(w)}</button>`).join('')}</div>
    <div class="fb" id="sp-fb" hidden></div>
    <div class="acts"><button class="btn ghost" type="button" data-a="play" hidden>${I.play} Listen to the correct sentence</button>${nextBtn(i, ex.items.length).replace('data-a="next"', 'data-a="next" hidden')}</div>`;
  const f = $('#sp-fb', el);
  const end = (ok, pts) => {
    done = true; award(pts);
    $$('.tok', el).forEach(b => { b.disabled = true; if (it.bad.includes(+b.dataset.k)) b.classList.add(ok ? 'right' : 'wrong'); });
    fb(f, ok ? 'ok' : 'bad', `<b>${esc(it.fix)}</b>${esc(it.why)}`);
    $('[data-a=play]', el).hidden = false; $('[data-a=next]', el).hidden = false;
  };
  $$('.tok', el).forEach(b => b.onclick = () => {
    if (done) return;
    if (it.bad.includes(+b.dataset.k)) return end(true, tries === 0 ? 1 : 0.5);
    tries++; b.classList.add('wrong'); b.disabled = true;
    if (tries >= 2) end(false, 0); else fb(f, '', 'Not that one — look again.');
  });
  $('[data-a=play]', el).onclick = () => say(it.fix.replace(/\s*\(.*?\)/, '').replace('…', '.'));
  $('[data-a=next]', el).onclick = next;
});

R.role = (el, ex, api) => stepper(el, ex.items, api, (it, i, award, next) => {
  let base = '', said = '', pts = 0;
  el.innerHTML = `
    <p style="margin:0 0 8px"><b>${esc(it.place)}</b></p>
    <div class="scene"><span class="ava">${esc(it.ini)}</span><div style="flex:1"><span class="note">${esc(it.who)}</span><p>“${esc(it.line)}”</p></div><button class="btn ghost sm" type="button" data-a="play" aria-label="Play">${I.play}</button></div>
    <p style="margin:0 0 4px"><b>Your task:</b> ${esc(it.task)}</p>
    <div class="chips" id="rp-chips">${it.targets.map((t, k) => `<span data-k="${k}">${esc(t.label)}</span>`).join('')}</div>
    <label for="rp-in">Your answer <em>*</em></label>
    <textarea id="rp-in" placeholder="Press Speak and answer out loud — or type here"></textarea>
    <div class="acts">
      <button class="btn need-mic" type="button" data-a="rec">${I.mic} Speak</button>
      <button class="btn ghost" type="button" data-a="check">Get feedback</button>
      <button class="btn ghost" type="button" data-a="ai" ${SP.ask() ? '' : 'hidden'}>${I.spark} Ask Claude for corrections</button>
      <button class="btn ghost" type="button" data-a="model">${I.play} Model answer</button>
    </div>
    <div class="fb" id="rp-fb" hidden></div>
    <div class="fb ai" id="rp-ai" hidden></div>
    <div class="fb" id="rp-model" hidden></div>
    <div class="acts">${nextBtn(i, ex.items.length, 'Next situation')}</div>`;
  const ta = $('#rp-in', el), f = $('#rp-fb', el);
  const hits = t => { const s = t.toLowerCase().replace(/[’‘]/g, "'"); return it.targets.map(x => new RegExp(x.re).test(s)); };
  const live = () => { const h = hits(ta.value); $$('#rp-chips span', el).forEach((c, k) => c.classList.toggle('hit', h[k])); };
  const check = () => {
    const t = ta.value.trim();
    if (!t) { fb(f, 'bad', 'Say or type your answer first.'); return; }
    const h = hits(t), got = h.filter(Boolean).length, words = norm(t).length;
    pts = Math.max(pts, got / h.length * 0.8 + Math.min(words / 20, 1) * 0.2);
    const miss = it.targets.filter((x, k) => !h[k]).map(x => x.label);
    const tip = words < 12 ? `Try a longer answer — at ${C.level}, aim for two or three full sentences.` : miss.length ? `Try adding: ${miss.join('; ')}.` : 'You covered everything. Now say it again, faster and without pauses.';
    fb(f, got === h.length && words >= 12 ? 'ok' : '', `<b>${got} of ${h.length} key phrases · ${words} words</b>${esc(tip)}`);
    live();
  };
  ta.addEventListener('input', live);
  $('[data-a=play]', el).onclick = () => say(it.line);
  if (i > 0) say(it.line);
  recorder($('[data-a=rec]', el), {
    long: true,
    start: () => { base = ta.value.trim() ? ta.value.trim() + ' ' : ''; said = ''; },
    partial: t => { ta.value = (base + said + ' ' + t).replace(/\s+/g, ' ').trim(); live(); },
    final: t => { said = (said + ' ' + t).trim(); ta.value = (base + said).trim(); live(); },
    error: m => fb(f, 'bad', esc(m)),
    done: () => { if (ta.value.trim()) check(); }
  });
  $('[data-a=check]', el).onclick = check;
  $('[data-a=model]', el).onclick = () => { fb($('#rp-model', el), '', `<b>Model answer</b>${esc(it.model)}`); say(it.model); };
  $('[data-a=ai]', el).onclick = () => {
    const ask = SP.ask(), t = ta.value.trim(), out = $('#rp-ai', el), b = $('[data-a=ai]', el);
    if (!ask) return;
    if (!t) { fb(f, 'bad', 'Say or type your answer first.'); return; }
    b.disabled = true; out.hidden = false; out.className = 'fb ai'; out.textContent = 'Thinking…';
    const prompt = `You are ${C.ai.teacher}. The learner is ${C.ai.learner}.
Situation: ${it.place}. The other person said: "${it.line}"
Task: ${it.task}
Learner's answer (may come from speech recognition, so ignore punctuation): """${t}"""
Reply in plain text without markdown, under 130 words:
1) One sentence on how well they completed the task.
2) Up to three corrections, each on its own line as: You said: … → Better: … (a few words why).
3) "Try this:" followed by a natural improved version of their answer at ${C.level} level.`;
    ask(prompt, { onText: ({ text }) => { if (out.isConnected) out.textContent = text; } })
      .then(r => { if (out.isConnected) out.textContent = r.text; })
      .catch(e => { if (!out.isConnected) return; out.textContent = e?.code === 'rate_limited' ? 'Too many requests — try again in a minute.' : 'Couldn’t get feedback right now.'; if (e?.code === 'not_granted') b.hidden = true; })
      .finally(() => { b.disabled = false; });
  };
  $('[data-a=next]', el).onclick = () => { if (!pts && ta.value.trim()) check(); award(pts); next(); };
});

/* Picture finder: click the named part in the picture of its notebook topic (js/med/course.js draws it). */
R.label = (el, ex, api) => stepper(el, ex.items, api, ({ u, w }, i, award, next) => {
  let tries = 0, done = false;
  const marks = {}, labels = {}, word = id => u.words.find(x => x.part === id);
  const draw = () => { $('#lb-body', el).innerHTML = MC.figure(u, { pick: !done, marks, labels, on: done ? w.part : null }); };
  el.innerHTML = `
    <p class="say" style="margin-bottom:2px">Find: <b>${esc(w.term)}</b></p>
    <p class="note" style="margin:0">/${esc(w.ipa)}/ · topic: ${esc(u.t)}</p>
    <div class="find-pic" data-col="${u.colour}" id="lb-body"></div>
    <div class="fb" id="lb-fb" hidden></div>
    <div class="acts"><button class="btn ghost" type="button" data-a="play">${I.play} Listen</button>${nextBtn(i, ex.items.length).replace('data-a="next"', 'data-a="next" hidden')}</div>`;
  const f = $('#lb-fb', el);
  const end = pts => {
    done = true; award(pts); marks[w.part] = 'right'; labels[w.part] = w.term; draw();
    fb(f, pts ? 'ok' : 'bad', `<b>${pts === 1 ? 'Right' : pts ? 'Found it' : 'Here it is'} — ${esc(w.term)}.</b>${esc(w.def)}`);
    say(w.term); $('[data-a=next]', el).hidden = false; $('[data-a=next]', el).focus({ preventScroll: true });
  };
  $('#lb-body', el).addEventListener('click', e => {
    const g = e.target.closest('[data-pt]'); if (!g || done) return;
    const id = g.dataset.pt;
    if (id === w.part) return end(tries === 0 ? 1 : 0.5);
    if (marks[id]) return;
    tries++; marks[id] = 'wrong'; labels[id] = word(id).term; draw();
    if (tries >= 2) return end(0);
    fb(f, '', `<b>That’s “${esc(word(id).term)}”.</b>Try again.`);
  });
  draw();
  $('[data-a=play]', el).onclick = () => say(w.term);
  $('[data-a=next]', el).onclick = next;
});

/* ---------- Why English ---------- */
let draft = null; const boosts = new Set();
function updWhyCard() { $('#why-card').textContent = whySentence(draft) || 'Pick a reason on the left to build your sentence.'; }
function renderWhy() {
  draft = { picks: [...S.why.picks], goal: S.why.goal || '' };
  $('#why-picks').innerHTML = C.whyPicks.map(p => `<button type="button" data-id="${p.id}" aria-pressed="${draft.picks.includes(p.id)}">${esc(p.t)}</button>`).join('');
  $('#why-goal').value = draft.goal; $('#why-msg').textContent = '';
  updWhyCard();
  $('#boosts').innerHTML = C.boosts.map(b => `<button type="button" data-id="${b.id}" aria-pressed="${boosts.has(b.id)}">${esc(b.t)}</button>`).join('');
  calc();
  $('#can').innerHTML = C.can.map((c, k) => `<label class="check"><input type="checkbox" data-k="${k}" ${S.can[k] ? 'checked' : ''}><span><span class="badge ${c.lv === 'B2' ? 'info' : 'ok'}" style="margin-right:8px">${c.lv}</span>${esc(c.t)}</span></label>`).join('');
  canMeter();
  $('#myths').innerHTML = C.myths.map(m => `<details><summary>${esc(m.m)}</summary><p>${esc(m.f)}</p></details>`).join('');
  renderCal(); renderMiles();
}
$('#why-picks').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.dataset.id, on = !draft.picks.includes(id);
  draft.picks = on ? [...draft.picks, id] : draft.picks.filter(x => x !== id);
  b.setAttribute('aria-pressed', on); updWhyCard(); $('#why-msg').textContent = '';
});
$('#why-goal').addEventListener('input', e => { draft.goal = e.target.value; updWhyCard(); $('#why-msg').textContent = ''; });
$('#why-save').addEventListener('click', () => {
  S.why = { picks: [...draft.picks], goal: draft.goal.trim() }; save();
  $('#why-msg').textContent = whySentence(S.why) ? 'Saved — it’s on your dashboard now.' : 'Pick at least one reason first.';
  renderMiles();
});
const HOURS = 180;
const SCEN = [['10 min, 5 days a week', 50], ['20 min, 5 days a week', 100], ['45 min, 6 days a week', 270]];
const months = weekly => HOURS * 60 / weekly / 4.345;
const fmtM = m => m < 1 ? 'under a month' : m < 24 ? `about ${Math.round(m)} ${Math.round(m) === 1 ? 'month' : 'months'}` : `about ${(m / 12).toFixed(1)} years`;
function weeklyMin() {
  const m = +$('#r-min').value, d = +$('#r-days').value;
  let w = m * d;
  C.boosts.forEach(b => { if (boosts.has(b.id)) w += b.min ? b.min * d : b.week; });
  return w;
}
function calc() {
  const m = +$('#r-min').value, d = +$('#r-days').value, w = weeklyMin(), mo = months(w);
  $('#r-min-v').textContent = m + ' min'; $('#r-days-v').textContent = d + (d === 1 ? ' day' : ' days');
  $('#eta').textContent = fmtM(mo);
  const when = new Date(Date.now() + mo * 30.44 * 864e5).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
  $('#eta-sub').textContent = `${w} minutes a week · B2 around ${when}`;
  const rows = [...SCEN.map(([t, x]) => [t, months(x), false]), ['Your plan', mo, true]];
  const max = Math.max(...rows.map(r => r[1]));
  $('#eta-bars').innerHTML = rows.map(([t, x, you]) => `<div class="r ${you ? 'you' : ''}"><span>${esc(t)}</span><div class="track"><div class="fill" style="width:${(x / max * 100).toFixed(1)}%"></div></div><b>${esc(fmtM(x).replace('about ', ''))}</b></div>`).join('');
}
['r-min', 'r-days'].forEach(id => $('#' + id).addEventListener('input', calc));
$('#boosts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  boosts.has(b.dataset.id) ? boosts.delete(b.dataset.id) : boosts.add(b.dataset.id);
  b.setAttribute('aria-pressed', boosts.has(b.dataset.id)); calc();
});
function canMeter() { const n = C.can.filter((c, k) => S.can[k]).length; $('#can-meter').style.width = (n / C.can.length * 100) + '%'; }
$('#can').addEventListener('change', e => { const k = e.target.dataset.k; if (k == null) return; S.can[k] = e.target.checked; save(); canMeter(); });
function renderCal() {
  const t = new Date(), dow = (t.getDay() + 6) % 7, start = new Date(t); start.setDate(t.getDate() - dow - 28);
  const tk = today(); let html = ['M', 'T', 'W', 'T', 'F', 'S', 'S'].map(d => `<span style="background:none;aspect-ratio:auto">${d}</span>`).join('');
  for (let i = 0; i < 35; i++) {
    const d = new Date(start); d.setDate(start.getDate() + i);
    const k = dkey(d), n = S.activity[k] || 0, fut = k > tk;
    html += `<span class="${n >= 3 ? 'l2' : n ? 'l1' : ''} ${k === tk ? 'today' : ''}" style="${fut ? 'opacity:.35' : ''}" title="${k}: ${n} tasks">${d.getDate()}</span>`;
  }
  $('#cal').innerHTML = html;
}
function renderMiles() {
  const done = EX.filter(e => S.results[e.id]).length;
  const m = [
    ['First exercise finished', done >= 1], ['Five exercises finished', done >= 5], ['All ten exercises finished', done >= 10],
    ['A score of 90% or more', EX.some(e => S.results[e.id]?.best >= 90)], ['Practised with your voice', S.voice > 0],
    ['Three days in a row', streak() >= 3], ['Wrote down your why', !!whySentence(S.why)], ['Ten flashcards reviewed', S.fcReviews >= 10]
  ];
  $('#miles').innerHTML = m.map(([t, on]) => `<div class="mile ${on ? 'on' : 'off'}"><i></i>${esc(t)}</div>`).join('');
}

/* ---------- How to learn ---------- */
const RDAYS = [1, 2, 3, 5, 7, 10, 14, 21];
const reviews = new Set([1, 3, 7, 14]);
function memory(t, revs) {
  let s = 1.2, last = 0;
  for (const r of revs) { if (r > t) break; s *= 2.6; last = r; }
  return Math.exp(-(t - last) / s);
}
function drawCurve() {
  const svg = $('#curve'); if (!svg.isConnected || svg.closest('[hidden]')) return;
  const W = svg.clientWidth || 600, H = 280, ml = 42, mr = 14, mt = 14, mb = 30;
  const x = d => ml + d / 30 * (W - ml - mr), y = r => mt + (1 - r) * (H - mt - mb);
  const revs = [...reviews].sort((a, b) => a - b);
  const pts = f => { let p = ''; for (let t = 0; t <= 30; t += 0.1) p += `${p ? 'L' : 'M'}${x(t).toFixed(1)},${y(f(t)).toFixed(1)}`; return p; };
  let g = '';
  [0, 0.25, 0.5, 0.75, 1].forEach(r => { g += `<line x1="${ml}" x2="${W - mr}" y1="${y(r)}" y2="${y(r)}" style="stroke:var(--line)"/><text x="${ml - 8}" y="${y(r) + 4}" text-anchor="end">${r * 100}%</text>`; });
  [0, 5, 10, 15, 20, 25, 30].forEach(d => { g += `<text x="${x(d)}" y="${H - 8}" text-anchor="middle">${d === 0 ? 'day 0' : d}</text>`; });
  revs.forEach(d => { g += `<line x1="${x(d)}" x2="${x(d)}" y1="${y(1)}" y2="${y(0)}" style="stroke:var(--ok);stroke-dasharray:2 4;opacity:.6"/>`; });
  g += `<path d="${pts(t => memory(t, []))}" style="fill:none;stroke:var(--muted);stroke-width:2;stroke-dasharray:6 5"/>`;
  g += `<path d="${pts(t => memory(t, revs))}" style="fill:none;stroke:var(--ok);stroke-width:3"/>`;
  g += `<text x="${x(2.3)}" y="${y(memory(2.3, [])) - 8}" style="fill:var(--soft)">no reviews</text>`;
  const end = memory(30, revs);
  g += `<text x="${x(30) - 4}" y="${y(end) - 10}" text-anchor="end" style="fill:var(--ok);font-weight:700">with ${revs.length} ${revs.length === 1 ? 'review' : 'reviews'}</text>`;
  svg.setAttribute('viewBox', `0 0 ${W} ${H}`); svg.innerHTML = g;
  $('#curve-num').textContent = `Day 30: about ${Math.round(end * 100)}% remembered, vs almost nothing without them`;
}
const curveObs = new ResizeObserver(drawCurve); curveObs.observe($('#curve'));
$('#curve-days').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const d = +b.dataset.d; reviews.has(d) ? reviews.delete(d) : reviews.add(d);
  b.setAttribute('aria-pressed', reviews.has(d)); drawCurve();
});

const INT = [0, 1, 3, 7, 14, 30];
let fcQ = [], fcBack = false;
const card = k => S.srs[k] || { box: 1, due: today() };
function fcBuild(all) { fcQ = C.cards.map((c, k) => k).filter(k => all || card(k).due <= today()); fcBack = false; }
function renderFc() {
  const el = $('#fc'), acts = $('#fc-acts');
  $('#fc-count').textContent = fcQ.length ? `${fcQ.length} due` : 'Nothing due';
  const counts = [1, 2, 3, 4, 5].map(b => C.cards.filter((c, k) => card(k).box === b).length);
  $('#fc-boxes').innerHTML = counts.map((n, b) => `<div><span>${n}</span><i style="height:${Math.max(3, n / C.cards.length * 80)}px"></i><span>box ${b + 1}</span></div>`).join('');
  if (!fcQ.length) {
    el.innerHTML = `<div class="term">All done for today</div><div class="ex">Come back tomorrow — the cards you know will wait longer each time.</div>`;
    acts.innerHTML = `<button class="btn ghost" type="button" data-fc="all">Practise all cards anyway</button>`; return;
  }
  const c = C.cards[fcQ[0]];
  el.innerHTML = `<div class="note">Box ${card(fcQ[0]).box}</div><div class="term">${esc(c.w)}</div>${fcBack ? `<div><b>${esc(c.d)}</b></div><div class="ex">“${esc(c.e)}”</div>` : `<div class="ex">Do you remember what it means? Say it in your head first.</div>`}`;
  acts.innerHTML = fcBack
    ? `<button class="btn ghost" type="button" data-fc="again">Again</button><button class="btn" type="button" data-fc="good">Good</button><button class="btn ghost" type="button" data-fc="easy">Easy</button><button class="btn ghost push" type="button" data-fc="say">${I.play} Listen</button>`
    : `<button class="btn" type="button" data-fc="show">Show answer</button><button class="btn ghost push" type="button" data-fc="say">${I.play} Listen</button>`;
}
$('#fc-acts').addEventListener('click', e => {
  const b = e.target.closest('[data-fc]'); if (!b) return;
  const a = b.dataset.fc;
  if (a === 'all') { fcBuild(true); return renderFc(); }
  if (a === 'say') { const c = C.cards[fcQ[0]]; return say(fcBack ? [c.w, c.e] : c.w); }
  if (a === 'show') { fcBack = true; return renderFc(); }
  const k = fcQ.shift(), cur = card(k);
  const box = a === 'again' ? 1 : Math.min(5, cur.box + (a === 'easy' ? 2 : 1));
  S.srs[k] = { box, due: addDays(a === 'again' ? 0 : INT[box]) };
  if (a === 'again') fcQ.push(k);
  S.fcReviews = (S.fcReviews || 0) + 1; act(); save();
  fcBack = false; renderFc();
});

const RMIN = [10, 20, 30, 45];
function renderRoutine() {
  const r = S.routine;
  $('#rt-min').innerHTML = RMIN.map(m => `<button type="button" data-m="${m}" aria-pressed="${r.min === m}">${m} min</button>`).join('');
  $('#rt-acts').innerHTML = C.routine.map(a => `<button type="button" data-id="${a.id}" aria-pressed="${!r.off.includes(a.id)}">${esc(a.t)}</button>`).join('');
  const on = C.routine.filter(a => !r.off.includes(a.id));
  if (!on.length) { $('#rt-line').innerHTML = ''; $('#rt-list').innerHTML = '<li><span>Switch on at least one activity.</span></li>'; return; }
  const tw = on.reduce((s, a) => s + a.w, 0);
  let used = 0;
  const parts = on.map((a, k) => { const m = k === on.length - 1 ? r.min - used : Math.max(2, Math.round(r.min * a.w / tw)); const p = { a, from: used, m }; used += m; return p; });
  $('#rt-line').innerHTML = parts.map(p => `<div style="width:${p.m / r.min * 100}%;background:${p.a.c}" title="${esc(p.a.t)}">${p.m}′</div>`).join('');
  $('#rt-list').innerHTML = parts.map(p => `<li><b>${p.from}–${p.from + p.m} min</b><strong>${esc(p.a.t)}</strong><span>${esc(p.a.d)}</span><a class="btn ghost sm" href="#" data-go="${p.a.ex === 'how-to-learn' ? 'fc' : p.a.ex}">Open</a></li>`).join('');
}
$('#rt-min').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; S.routine.min = +b.dataset.m; save(); renderRoutine(); });
$('#rt-acts').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  const id = b.dataset.id, off = S.routine.off;
  S.routine.off = off.includes(id) ? off.filter(x => x !== id) : [...off, id]; save(); renderRoutine();
});

function renderDiag() {
  $('#diag').innerHTML = C.diag.map((q, k) => `<div class="q"><p>${esc(q.q)}</p><div class="pills" data-q="${k}" style="margin:6px 0 0">${q.a.map((a, j) => `<button type="button" data-j="${j}" aria-pressed="${S.diag[k] === j}">${esc(a.t)}</button>`).join('')}</div></div>`).join('');
  const n = Object.keys(S.diag).length, out = $('#diag-out');
  if (n < C.diag.length) { out.innerHTML = `<p class="note" style="margin-top:12px">${C.diag.length - n} ${C.diag.length - n === 1 ? 'question' : 'questions'} left.</p>`; return; }
  const score = {};
  C.diag.forEach((q, k) => q.a[S.diag[k]].ex.forEach((x, i) => { score[x] = (score[x] || 0) + (i === 0 ? 2 : 1); }));
  const top = Object.entries(score).sort((a, b) => b[1] - a[1]).slice(0, 3).map(e => e[0]);
  if (!top.length) { out.innerHTML = `<div class="fb ok"><b>You’re in good shape.</b>Push towards B2: do the role-plays with Claude’s corrections, and read one English article a day.</div>`; return; }
  out.innerHTML = `<div class="sh" style="margin-top:18px"><h3>Your top three next steps</h3></div><div class="list">${top.map(x => {
    if (x === 'fc') return `<div class="item"><span class="n">SR</span><div class="t"><b>Spaced repetition flashcards</b><small>Stop new words from disappearing</small></div><a class="btn sm" href="#" data-go="fc">Open</a></div>`;
    const e = EX[+x - 1];
    return `<div class="item"><span class="n">${e.id}</span><div class="t"><b>${esc(e.name)} — ${esc(e.title)}</b><small>${esc(e.skill)}</small></div><a class="btn sm" href="#ex-${e.id}">Start</a></div>`;
  }).join('')}</div>`;
}
$('#diag').addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  S.diag[b.closest('[data-q]').dataset.q] = +b.dataset.j; save(); renderDiag();
});

function renderHow() {
  $('#curve-days').innerHTML = RDAYS.map(d => `<button type="button" data-d="${d}" aria-pressed="${reviews.has(d)}">Review on day ${d}</button>`).join('');
  drawCurve();
  const P = C.principles;
  $('#principles').innerHTML = P.slice(0, 6).map(p => `<div class="card prin"><h3>${esc(p.t)}</h3><p>${esc(p.d)}</p><a href="#" data-go="${p.ex}">${esc(p.l)}</a></div>`).join('')
    + P.slice(6).map(p => `<div class="why-strip" style="grid-column:1/-1"><p><b>${esc(p.t)}.</b> ${esc(p.d)}</p><a class="out" href="#" data-go="${p.ex}" style="display:inline-flex;align-items:center;text-decoration:none">${esc(p.l)}</a></div>`).join('');
  fcBuild(false); renderFc();
  renderRoutine(); renderDiag();
  $('#traps').innerHTML = C.traps.map(t => `<div class="trap"><s>${esc(t.bad)}</s><span>${esc(t.good)}</span><a class="btn ghost sm" href="#ex-${t.ex}">Practise</a></div>`).join('');
}

/* ---------- start ---------- */
SP.onChange(() => {
  micClass();
  if (!$('#v-practice').hidden) renderVoice();
  $$('[data-a=ai]').forEach(b => { b.hidden = !SP.ask(); });
});
micClass();
window.addEventListener('hashchange', route);
route();
}
