/* NeoGlot · Medical English — turns the level files (a1.js … pro.js) and the pictures (pics.js) into five courses:
   the exercise tracks used by js/app.js, the A4 notebook pages, the picture dictionary and the Did you know? page. */
{
const SP = window.Speech, PICS = window.MED_PICS, LEVELS = window.MED_LEVELS;
const ORDER = ['a1', 'a2', 'b1', 'b2', 'pro'];
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const ip = s => esc(s).replace(/(\S)([ˈˌ])/g, '$1\u2060$2'); // no line break before a stress mark inside a word

/* ---------- subjects: one colour each; anatomy takes the colour of the body system ---------- */
const SUBJ = { derm: 'Dermatology', hist: 'Histology', surg: 'Surgery', anat: 'Anatomy' };
const colour = u => ({ derm: 'beige', hist: 'green', surg: 'red' }[u.s] || u.c);

/* ---------- icons and stickers ---------- */
const ico = (d, o = '') => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true" ${o}>${d}</svg>`;
const I = {
  play: ico('<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7M18.5 5.5a9 9 0 0 1 0 13"/>'),
  derm: ico('<path d="M3 9c3-2 6 2 9 0s6-2 9 0M3 14c3-2 6 2 9 0s6-2 9 0M3 19c3-2 6 2 9 0s6-2 9 0"/><path d="M9 7c0-2 1-4 3-5M15 7c0-1.500 .8-3 2-4"/>'),
  hist: ico('<path d="M6 21h12M9 21a7 7 0 0 0 7-12"/><path d="m9 3 4 7-3 2-4-7zM8 15h6"/>'),
  surg: ico('<path d="M3 21c6-1 9-4 11-7l-3-3c-3 2-7 6-8 10zM12.500 9.500 19 3l2 2-6.500 6.500"/>'),
  anat: ico('<path d="M8.300 5.800a2.600 2.600 0 1 0-4.200 2.800 2.600 2.600 0 1 0 3.700 3.200L12.200 16.200a2.600 2.600 0 1 0 3.200 3.700 2.600 2.600 0 1 0 2.800-4.200 2.600 2.600 0 0 0-3.500-.6L8.900 9.300a2.600 2.600 0 0 0-.6-3.500z"/>'),
  one: ico('<circle cx="12" cy="7" r="4"/><path d="M4.500 21a7.500 7.500 0 0 1 15 0"/>'),
  many: ico('<circle cx="8.500" cy="8" r="3.300"/><circle cx="16.500" cy="9" r="2.700"/><path d="M2.500 20a6 6 0 0 1 12 0M16 14.500a5 5 0 0 1 5.500 5"/>'),
  teach: ico('<path d="M3 4h18v11H3zM12 15v5M8 20h8M7 8h6M7 11h9"/>'),
  pencil: ico('<path d="M4 20l1-5L16 4l4 4L9 19zM14 6l4 4"/>'),
  bulb: ico('<path d="M9 18h6M10 21h4M8.500 15A6.500 6.500 0 1 1 15.500 15c-.6.600-1 1.500-1 3h-5c0-1.500-.4-2.400-1-3z"/>'),
  book: ico('<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21h15"/>'),
  print: ico('<path d="M7 9V3h10v6M7 17H4v-7h16v7h-3M7 14h10v7H7z"/>'),
  ext: ico('<path d="M14 4h6v6M20 4l-9 9M18 14v6H4V6h6"/>')
};
const sticker = (icon, text, cls = '') => `<span class="stk ${cls}">${icon}<b>${esc(text)}</b></span>`;
const playBtn = (text, label = 'Listen') => `<button class="say-b" type="button" data-say="${esc(text)}" aria-label="${esc(label)}">${I.play}</button>`;

/* ---------- Latin: the data marks the stress with an acute (cáput). The transcription follows the traditional
   Central European school pronunciation (c before e, i = ts; ae, oe = e; s between vowels = z). ---------- */
const latPlain = s => s.normalize('NFD').replace(/\u0301/g, '').normalize('NFC');
function latIPA(text) {
  const word = w => {
    const ch = []; // {c, st}
    for (const c of w.toLowerCase().normalize('NFD')) { if (c === '\u0301') ch[ch.length - 1].st = true; else ch.push({ c, st: false }); }
    const V = 'aeiouy', out = [];
    const at = i => ch[i]?.c || '', isV = i => at(i) !== '' && V.includes(at(i));
    const front = i => 'eiy'.includes(at(i) || '-') || ((at(i) === 'a' || at(i) === 'o') && at(i + 1) === 'e');
    for (let i = 0; i < ch.length; i++) {
      const c = at(i), n = at(i + 1), add = (p, v = false, st = false) => out.push({ p, v, st });
      if ((c === 'a' || c === 'o') && n === 'e') { add('e', true, ch[i].st || ch[i + 1].st); i++; continue; }
      if (V.includes(c)) { add(c === 'y' ? 'i' : c, true, ch[i].st); continue; }
      if (n === 'h' && 'ptcr'.includes(c)) { add({ p: 'f', t: 't', c: 'x', r: 'r' }[c]); i++; if (c === 'r' && at(i + 1) === 'r') i++; continue; }
      if (c === 'q' && n === 'u') { add('k'); add('v'); i++; continue; }
      if (c === 'n' && (n === 'g' || n === 'c' || n === 'x')) { if (n === 'c' && front(i + 2)) add('n'); else add('ŋ'); continue; }
      if (c === 'g') { add('ɡ'); if (n === 'u' && isV(i + 2) && at(i - 1) === 'n') { add('v'); i++; } continue; }
      if (c === 'c') { if (n === 'c' && !front(i + 2)) continue; add(front(i + 1) ? 'ts' : 'k'); continue; }
      if (c === 't' && n === 'i' && !ch[i + 1].st && isV(i + 2) && !'stx'.includes(at(i - 1) || '-')) { add('ts'); continue; }
      if (c === 's') { if (n === 's') { add('s'); i++; } else add(isV(i - 1) && isV(i + 1) ? 'z' : 's'); continue; }
      if (c === 'x') { add('k'); add('s'); continue; }
      if (c === n) continue; // double consonants are written once
      add(c);
    }
    const k = out.findIndex(x => x.st), vowels = out.filter(x => x.v).length;
    if (k >= 0 && vowels > 1) {
      let s = k;
      if (s > 0 && !out[s - 1].v) {
        s--;
        if (s > 0 && !out[s - 1].v && ('lr'.includes(out[s].p) && 'pbtdkɡfx'.includes(out[s - 1].p) || out[s].p === 'v' && 'kɡ'.includes(out[s - 1].p))) s--;
      }
      if (out.slice(0, s).every(x => !x.v)) s = 0;
      out[s] = { ...out[s], p: 'ˈ' + out[s].p };
    }
    return out.map(x => x.p).join('');
  };
  return text.split(' ').map(word).join(' ');
}

/* ---------- terms ---------- */
const T = t => {
  const slug = t[7] || t[1].toLowerCase().replace(/ /g, '-');
  return { part: t[0], term: t[1], ipa: t[2], say: t[3], latin: t[4] ? latPlain(t[4]) : '', latIpa: t[4] ? latIPA(t[4]) : '', def: t[5], ex: t[6],
    camb: 'https://dictionary.cambridge.org/dictionary/english/' + slug, head: slug.replace(/-/g, ' ') };
};
ORDER.forEach(k => LEVELS[k].units.forEach((u, i) => { u.lv = k; u.n = i + 1; u.words = u.terms.map(T); u.colour = colour(u); u.subj = SUBJ[u.s] + (u.sys ? ' · ' + u.sys : ''); }));
const cambLink = w => `<a class="camb" href="${w.camb}" target="_blank" rel="noopener">Cambridge: ${esc(w.head)}${I.ext}</a>`;

/* ---------- pictures ---------- */
// Shared colour gradients live once in the page: Chrome ignores gradients that sit inside a hidden copy of a picture.
document.body.insertAdjacentHTML('beforeend', `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>${Object.values(PICS).map(sc => sc.defs || '').join('')}</defs></svg>`);
function skipped(sc, used) {
  const skip = new Set();
  Object.entries(sc.swap || {}).forEach(([k, list]) => used.includes(k) ? list.forEach(x => skip.add(x)) : skip.add(k));
  (sc.zones || []).forEach(k => used.includes(k) || skip.add(k)); // highlight zones appear only when they have a number
  return skip;
}
function art(scene, used, on) {
  const sc = PICS[scene], skip = skipped(sc, used);
  return `<g class="art" stroke="#5b4a44" stroke-width="1.6" stroke-linejoin="round" stroke-linecap="round"><g class="bg">${sc.bg}</g>${Object.entries(sc.parts).filter(([k]) => !skip.has(k)).map(([k, p]) =>
    `<g data-p="${k}"${k === on ? ' class="on"' : ''}>${p[0]}</g>`).join('')}</g>`;
}
// opts: on (highlighted part), pick (points without numbers), marks {part: right|wrong}, labels {part: text}
function figure(u, { on = null, pick = false, marks = {}, labels = {}, title = '' } = {}) {
  const sc = PICS[u.scene], used = u.words.map(w => w.part), k = sc.k || 1;
  const pts = u.words.map((w, i) => {
    const [, x, y, mx = x, my = y] = sc.parts[w.part];
    return `<g class="mk ${marks[w.part] || ''}${w.part === on ? ' sel' : ''}" data-pt="${w.part}" tabindex="0" role="button" aria-label="${pick ? `Point ${i + 1}` : `${i + 1}: ${esc(w.term)}`}">
      ${mx !== x || my !== y ? `<line x1="${x}" y1="${y}" x2="${mx}" y2="${my}"/><circle class="tip" cx="${x}" cy="${y}" r="2.500"/>` : ''}
      <circle class="c" cx="${mx}" cy="${my}" r="${11 * k}"/><text x="${mx}" y="${my + 4.2 * k}"${k === 1 ? '' : ` style="font-size:${12 * k}px"`}>${i + 1}</text></g>`;
  }).join('');
  const lbl = Object.entries(labels).map(([k, t]) => { const [, x, y, mx = x, my = y] = sc.parts[k]; const px = Math.min(sc.w - 58, Math.max(58, mx)); return `<text class="lbl" x="${px}" y="${my > 26 ? my - 15 : my + 25}">${esc(t)}</text>`; }).join('');
  return `<svg class="pic" viewBox="0 0 ${sc.w} ${sc.h}" role="group" aria-label="${esc(title || u.t)}">${art(u.scene, used, on)}${pts}${lbl}</svg>`;
}
const boxes = {}; // part bounding boxes, measured once per scene
function box(scene, part) {
  if (!boxes[scene]) {
    const sc = PICS[scene], h = document.createElement('div');
    h.style.cssText = 'position:absolute;left:-9999px;top:0;width:400px;height:400px;visibility:hidden';
    h.innerHTML = `<svg viewBox="0 0 ${sc.w} ${sc.h}" width="400" height="400">${Object.entries(sc.parts).map(([k, p]) => `<g data-p="${k}">${p[0]}</g>`).join('')}</svg>`;
    document.body.append(h); boxes[scene] = {};
    $$('[data-p]', h).forEach(g => { const b = g.getBBox(); boxes[scene][g.dataset.p] = [b.x, b.y, b.width, b.height]; });
    h.remove();
  }
  return boxes[scene][part];
}
function thumb(u, w) {
  const [x, y, bw, bh] = box(u.scene, w.part), s = Math.max(64, Math.max(bw, bh) + 26);
  return `<svg class="thumb" viewBox="${(x + bw / 2 - s / 2).toFixed(1)} ${(y + bh / 2 - s / 2).toFixed(1)} ${s.toFixed(1)} ${s.toFixed(1)}" role="img" aria-label="Picture: ${esc(w.term)}">${art(u.scene, u.words.map(v => v.part), w.part)}</svg>`;
}

/* ---------- exercise tracks for app.js ---------- */
function track(lv) {
  const L = LEVELS[lv], X = L.ex, all = L.units.flatMap(u => u.words.map(w => ({ u, w })));
  const uniq = list => { const seen = new Set(); return list.filter(x => !seen.has(x.w.term) && seen.add(x.w.term)); };
  const pick = (n, f = () => true) => uniq(shuffle(all)).filter(f).slice(0, n);
  const q = list => list.map(([t, opts, a]) => ({ q: t, opts, a }));
  const list = [
    { kind: 'label', name: 'Picture finder', title: 'Find it in the picture', skill: 'Vocabulary · pictures', mins: 5, task: 'Read the word and click the right point in the picture.',
      why: 'A word that is linked to a picture stays in memory longer than a word that is linked to a translation.', make: () => ({ items: pick(12) }) },
    { kind: 'match', name: 'Word match', title: 'Words and meanings', skill: 'Vocabulary', mins: 4, task: 'Click a word, then click its meaning. You get new words every time.',
      why: 'Finding the meaning yourself is much stronger than reading a list again.', make: () => ({ pairs: pick(8).map(({ w }) => ({ w: w.term, d: w.def, ex: w.ex })) }) },
    { kind: 'read', audio: true, name: 'Listening', title: X.listen.title, skill: 'Listening · real situations', mins: 6, task: 'Play the recording as many times as you need. Then answer the questions. The text opens when you check your answers.',
      why: 'In hospitals, the most important information is spoken. Listen for the key facts: who, what, where and when.', byline: X.listen.byline, text: X.listen.text, gloss: X.listen.gloss, questions: q(X.listen.q) },
    { kind: 'shadow', name: 'Pronunciation', title: 'Say it clearly', skill: 'Speaking · pronunciation', mins: 5, task: 'Listen, then press Record and repeat. Look at the transcription and the stressed syllable in CAPITALS.',
      why: 'A medical word with the wrong stress can be impossible to understand. Hearing and repeating fixes the right pattern.', make: () => ({ items: pick(6).map(({ w }) => ({ text: w.ex, tip: `${w.term} /${w.ipa}/ — say: ${w.say}` })) }) },
    { kind: 'dictate', name: 'Dictation', title: 'Write what you hear', skill: 'Listening · spelling', mins: 5, task: 'Listen and type the sentence. Spelling counts. British and American spellings are both accepted.',
      why: 'Many medical words don’t look the way they sound. Dictation connects the sound with the spelling.', make: () => ({ items: pick(6, x => x.w.ex.split(' ').length <= 12).map(({ w }) => ({ text: w.ex })) }) },
    { kind: 'gap', name: 'Gap fill', title: X.gap.title, skill: 'Grammar · word partners', mins: 5, task: 'Choose the right word for each gap, then press Check.',
      why: 'You learn grammar and word partners inside a real text, so you can use them at work.', text: X.gap.text, gaps: X.gap.gaps.map(([opts, why]) => ({ opts, a: 0, why })) },
    X.order && { kind: 'order', name: 'Word order', title: 'Build the sentence', skill: 'Grammar · sentences', mins: 4, task: 'Tap the words in the right order. One word is extra.',
      why: 'English word order is stricter than in Slavic languages. Building sentences trains it quickly.', items: X.order },
    X.parts && { kind: 'match', name: 'Word parts', title: 'Build medical words', skill: 'Vocabulary · Greek and Latin', mins: 4, task: 'Match each word part with its meaning, then read the example.',
      why: 'A few hundred Greek and Latin parts build thousands of medical words.', pairs: X.parts.map(([w, d, ex]) => ({ w, d, ex })) },
    { kind: 'spot', name: 'Fix the mistake', title: 'Spot the error', skill: 'Accuracy · typical mistakes', mins: 4, task: 'Each sentence has one mistake that Slavic speakers often make. Click the wrong word.',
      why: 'These mistakes come from translating word by word. When you can see them, you can avoid them.', items: X.spot },
    { kind: 'choice', fixed: true, wrong: 'Not quite.', name: 'Fact or myth?', title: 'Fact or myth?', skill: 'Reading · knowledge', mins: 4, task: 'Read the sentence and decide. Then read the explanation.',
      why: 'Patients believe many myths. Knowing the facts in English helps you to explain them.', items: X.facts.map(([s, ok, note]) => ({ s, opts: ['Fact', 'Myth'], a: ok ? 0 : 1, note })) },
    { kind: 'role', name: 'Conversations', title: 'With patients and colleagues', skill: 'Speaking · communication', mins: 7, task: 'Listen to the other person, then answer out loud or type. Try to use the phrases in the checklist.',
      why: 'When you have said it out loud before, the words are ready when you need them.', items: X.role.map(r => ({ ...r, targets: r.targets.map(([label, re]) => ({ label, re })) })) }
  ].filter(Boolean).map((e, i) => ({ id: i + 1, ...e }));
  const order = names => [...names, ...list.map(e => e.name).filter(n => !names.includes(n))].map(n => list.find(e => e.name === n)?.id).filter(Boolean);
  return {
    level: L.level, course: lv, dash: { sub: `Medical English ${L.level} — ${L.sub}`, note: L.note },
    ai: { teacher: 'a friendly medical English teacher', learner: L.learner },
    focus: { balanced: order(['Picture finder', 'Listening', 'Conversations', 'Word match', 'Gap fill', 'Pronunciation']), speaking: order(['Pronunciation', 'Conversations', 'Listening', 'Word order']), listening: order(['Listening', 'Dictation', 'Pronunciation', 'Conversations']), words: order(['Picture finder', 'Word match', 'Word parts', 'Gap fill', 'Word order', 'Fix the mistake']) },
    exercises: list
  };
}

/* ---------- notebook ---------- */
let ctx = null, unit = null, redraw = null; // ctx: {S, save, act, lv} from app.js
const st = u => { const nb = ctx.S.nb || (ctx.S.nb = {}); return nb[u.n] || (nb[u.n] = { done: {}, notes: '', draw: [] }); };
const TASKS = u => ['label', 'read', ...u.ind.map((x, i) => 'i' + i), ...u.grp.map((x, i) => 'g' + i), ...u.tch.map((x, i) => 't' + i), 'draw'];
const progress = (S, u) => { const d = S.nb?.[u.n]?.done || {}, t = TASKS(u); return Math.round(t.filter(k => d[k]).length / t.length * 100); };
const lines = n => `<div class="lines" aria-hidden="true">${'<i></i>'.repeat(n)}</div>`;
const sheet = (u, k, title, body, icon) => `<section class="sheet" data-sheet="${k}"><header class="s-top"><span class="tag">${I[u.s]}${esc(u.subj)}</span><span class="s-lv">Medical English ${esc(LEVELS[u.lv].level)} · Topic ${u.n}</span></header>
  ${title ? `<h2 class="s-h">${icon || ''}${esc(title)}</h2>` : ''}${body}<footer class="s-foot"><span>${esc(u.t)}</span><span>NeoGlot · page ${k}</span></footer></section>`;
const tick = (u, k) => `<label class="tick"><input type="checkbox" data-task="${k}" ${st(u).done[k] ? 'checked' : ''}><span>Done</span></label>`;
const task = (u, k, [title, mins, text, extra]) => `<div class="task"><div class="task-h"><b>${esc(title)}</b><span class="mini">${mins} min${extra && k[0] === 'g' ? ` · ${esc(extra)}` : ''}</span>${tick(u, k)}</div><p>${esc(text)}</p>
  ${k[0] === 't' ? `<details class="tnote"><summary>Teacher’s note</summary><p>${esc(extra)}</p></details>` : ''}</div>`;
const fact = u => `<aside class="sticky did"><span class="tape"></span><h3>${I.bulb} Did you know?</h3><p>${esc(u.fact[0])}</p>
  <a class="ted" href="https://ed.ted.com/lessons/${u.fact[1]}" target="_blank" rel="noopener">Watch on TED-Ed: “${esc(u.fact[2])}”${I.ext}</a><span class="url">ed.ted.com/lessons/${u.fact[1]}</span></aside>`;

function notebook(u) {
  const abc = 'abc', s = st(u);
  const p1 = sheet(u, 1, '', `<div class="cover"><span class="big-stk">${I[u.s]}</span><div><h1>${esc(u.t)}</h1><p>${esc(LEVELS[u.lv].name)}</p></div></div>
    <div class="can"><b>After this topic I can…</b><ul>${u.can.map(c => `<li>${esc(c)}</li>`).join('')}</ul></div>
    <figure class="fig" id="nb-fig">${figure(u, { title: `${u.t}: picture with ${u.words.length} numbered parts` })}</figure>
    <ol class="legend">${u.words.map((w, i) => `<li data-w="${i}"><button type="button" data-w="${i}"><b>${i + 1}</b> ${esc(w.term)} <i>/${ip(w.ipa)}/</i></button></li>`).join('')}</ol>${fact(u)}`);
  const p2 = sheet(u, 2, 'Words and pictures', `<div class="words">${u.words.map((w, i) => `<article class="word" id="nb-w${i}">
      <div class="w-pic">${thumb(u, w)}<b>${i + 1}</b></div>
      <div class="w-main"><h3>${esc(w.term)}${playBtn(w.term, `Listen: ${w.term}`)}</h3><p class="ph"><span class="ipa">/${ip(w.ipa)}/</span> say <b>${esc(w.say)}</b></p>
        ${w.latin ? `<p class="lat"><i lang="la">${esc(w.latin)}</i> <span class="ipa">/${ip(w.latIpa)}/</span></p>` : ''}</div>
      <div class="w-def"><p>${esc(w.def)} ${cambLink(w)}</p><p class="w-ex">${esc(w.ex)}${playBtn(w.ex, 'Listen to the example')}</p></div></article>`).join('')}</div>
    <div class="tipbox">${sticker(I.play, 'Say it right', 'sm')}<p>${esc(u.say)}</p><p class="fine">Names in <i>italics</i> are Latin, with the traditional school pronunciation (c before e or i = /ts/).</p></div>`, I.book);
  const p3 = sheet(u, 3, u.read.t, `<div class="read-b"><button class="btn ghost sm noprint" type="button" data-read>${I.play} Listen to the text</button></div>
    <div class="paper-text">${u.read.p.map(p => `<p>${esc(p)}</p>`).join('')}</div>
    <h3 class="mini-h">Check your understanding</h3><ol class="qs" id="nb-q">${u.read.q.map(([q, o], k) => `<li data-k="${k}"><p>${esc(q)}</p><div class="qo">${o.map((x, j) => `<button type="button" data-j="${j}" aria-pressed="false"><b>${abc[j]}</b> ${esc(x)}</button>`).join('')}</div></li>`).join('')}</ol>
    <div class="acts noprint"><button class="btn sm" type="button" id="nb-qc">Check answers</button><span class="note" id="nb-qm"></span></div>
    <div class="gram">${sticker(I.pencil, 'Language', 'sm')}<h3>${esc(u.lang.t)}</h3><p>${esc(u.lang.p)}</p><table>${u.lang.rows.map(([a, b]) => `<tr><td>${esc(a)}</td><td>${esc(b)}</td></tr>`).join('')}</table></div>`, I.book);
  const key = `Reading: ${u.read.q.map((q, i) => `${i + 1}${abc[q[2]]}`).join(', ')}. Picture: ${u.words.map((w, i) => `${i + 1} ${w.term}`).join(', ')}.`;
  const p4 = sheet(u, 4, 'Tasks', `
    <div class="cat c1">${sticker(I.one, 'Individual practice')}${u.ind.map((x, i) => task(u, 'i' + i, x)).join('')}</div>
    <div class="cat c2">${sticker(I.many, 'Group activities')}${u.grp.map((x, i) => task(u, 'g' + i, x)).join('')}</div>
    <div class="cat c3">${sticker(I.teach, 'Teacher-guided task')}${u.tch.map((x, i) => task(u, 't' + i, x)).join('')}<details class="tnote"><summary>Answer key</summary><p>${esc(key)}</p></details></div>
    <div class="notes"><label for="nb-notes">My notes</label><textarea id="nb-notes" spellcheck="false" placeholder="New words, questions for the teacher …">${esc(s.notes)}</textarea>${lines(5)}</div>`, I.pencil);
  const opts = shuffle(u.words.map(w => w.term));
  const p5 = sheet(u, 5, 'Label it and draw it', `
    <div class="cat c1"><div class="task-h">${sticker(I.one, 'Label the picture')}${tick(u, 'label')}</div>
      <div class="labelit"><figure class="fig sm" id="nb-lab">${figure(u, { pick: true, title: 'Picture to label' })}</figure>
      <ol id="nb-ls">${u.words.map((w, i) => `<li><b>${i + 1}</b><select data-i="${i}" aria-label="Number ${i + 1}"><option value="">choose…</option>${opts.map(o => `<option>${esc(o)}</option>`).join('')}</select><span class="ln"></span></li>`).join('')}</ol></div>
      <div class="acts noprint"><button class="btn sm" type="button" id="nb-lc">Check labels</button><span class="note" id="nb-lm"></span></div></div>
    <div class="cat c4"><div class="task-h">${sticker(I.pencil, 'Draw it yourself!', 'tilt')}${tick(u, 'draw')}</div>
      <p><b>${esc(u.draw[0])}.</b> ${esc(u.draw[1])}</p>
      <div class="pad"><canvas id="nb-cv" aria-label="Drawing area"></canvas><div class="ghost-pic" id="nb-gh" hidden>${figure(u, {}).replace(/<g class="mk[\s\S]*?<\/g>/g, '')}</div></div>
      <div class="padbar noprint"><span id="nb-col" role="group" aria-label="Colour">${['#1f2937', '#d0453f', '#2f6fb5', '#3d8f58', '#e08a2e', '#7c5cbf', '#b97a54', '#f3b6b0'].map((c, i) => `<button type="button" data-c="${c}" style="background:${c}" aria-label="Colour ${i + 1}" aria-pressed="${i === 0}"></button>`).join('')}</span>
        <button class="btn ghost sm" type="button" data-pad="thick" aria-pressed="false">Thick pen</button><button class="btn ghost sm" type="button" data-pad="undo">Undo</button><button class="btn ghost sm" type="button" data-pad="clear">Clear</button>
        <button class="btn ghost sm" type="button" data-pad="trace" aria-pressed="false">Show the picture</button><button class="btn ghost sm" type="button" data-pad="save">Save as image</button></div></div>`, I.pencil);
  return p1 + p2 + p3 + p4 + p5;
}
function renderNav() {
  const L = LEVELS[ctx.lv];
  $('#nb-nav').innerHTML = L.units.map(u => `<a class="nbt" data-col="${u.colour}" href="#med-${ctx.lv}-unit-${u.n}" ${u === unit ? 'aria-current="page"' : ''}>${I[u.s]}<span><small>${esc(SUBJ[u.s])} · ${progress(ctx.S, u)}%</small>${esc(u.t)}</span></a>`).join('');
}
function renderUnit(n) {
  unit = LEVELS[ctx.lv].units[n - 1]; ctx.S.unit = n; ctx.save();
  renderNav();
  const nb = $('#nb'); nb.dataset.col = unit.colour; nb.innerHTML = notebook(unit); $('#nb-tn').checked = false;
  initPad();
}
const setDone = (k, on) => { const d = st(unit).done; if (!!d[k] === on) return; if (on) { d[k] = true; ctx.act(); } else delete d[k]; ctx.save(); const c = $(`#nb [data-task="${k}"]`); if (c) c.checked = on; renderNav(); };

/* drawing pad: strokes are kept as numbers from 0 to 1000, so they fit any screen size */
function initPad() {
  const cv = $('#nb-cv'), s = st(unit), g = cv.getContext('2d'); let col = '#1f2937', w = 3, cur = null;
  const paint = () => {
    const r = cv.getBoundingClientRect(); if (!r.width) return;
    const dpr = Math.max(2, devicePixelRatio || 1); cv.width = Math.round(r.width * dpr); cv.height = Math.round(r.height * dpr);
    g.lineCap = g.lineJoin = 'round';
    for (const k of s.draw) line(k, 0);
  };
  const X = v => v / 1000 * cv.width, Y = v => v / 1000 * cv.height;
  const line = (k, from) => {
    g.strokeStyle = k.c; g.lineWidth = k.w / 1000 * cv.width; g.beginPath(); g.moveTo(X(k.p[from]), Y(k.p[from + 1]));
    if (k.p.length === 2) g.lineTo(X(k.p[0]) + 0.1, Y(k.p[1])); for (let i = from + 2; i < k.p.length; i += 2) g.lineTo(X(k.p[i]), Y(k.p[i + 1])); g.stroke();
  };
  const pos = e => { const r = cv.getBoundingClientRect(); return [Math.round((e.clientX - r.left) / r.width * 1000), Math.round((e.clientY - r.top) / r.height * 1000)]; };
  cv.onpointerdown = e => { if (e.button) return; cv.setPointerCapture(e.pointerId); cur = { c: col, w: w === 3 ? 5 : 14, p: pos(e) }; s.draw.push(cur); line(cur, 0); };
  cv.onpointermove = e => { if (!cur) return; const [x, y] = pos(e), n = cur.p.length; if (Math.hypot(x - cur.p[n - 2], y - cur.p[n - 1]) < 4) return; cur.p.push(x, y); line(cur, n - 2); };
  cv.onpointerup = cv.onpointercancel = () => { if (!cur) return; cur = null; ctx.save(); setDone('draw', true); };
  $('#nb-col').onclick = e => { const b = e.target.closest('[data-c]'); if (!b) return; col = b.dataset.c; $$('#nb-col button').forEach(x => x.setAttribute('aria-pressed', x === b)); };
  $('.padbar').onclick = e => {
    const b = e.target.closest('[data-pad]'); if (!b) return; const a = b.dataset.pad;
    if (a === 'thick') { w = w === 3 ? 9 : 3; b.setAttribute('aria-pressed', w === 9); }
    if (a === 'undo') { s.draw.pop(); ctx.save(); paint(); }
    if (a === 'clear') { if (!s.draw.length) return; if (b.dataset.sure) { delete b.dataset.sure; b.textContent = 'Clear'; s.draw.length = 0; ctx.save(); setDone('draw', false); paint(); } else { b.dataset.sure = 1; b.textContent = 'Click again to clear'; setTimeout(() => { if (b.isConnected) { delete b.dataset.sure; b.textContent = 'Clear'; } }, 3000); } }
    if (a === 'trace') { const h = $('#nb-gh'); h.hidden = !h.hidden; b.setAttribute('aria-pressed', !h.hidden); b.textContent = h.hidden ? 'Show the picture' : 'Hide the picture'; }
    if (a === 'save') {
      const c = document.createElement('canvas'); c.width = cv.width; c.height = cv.height; const q = c.getContext('2d'); q.fillStyle = '#fff'; q.fillRect(0, 0, c.width, c.height); q.drawImage(cv, 0, 0);
      const l = document.createElement('a'); l.download = `${unit.lv}-${unit.t.toLowerCase().replace(/[^a-z]+/g, '-')}.png`; l.href = c.toDataURL('image/png'); l.click();
    }
  };
  redraw = paint; paint();
}
addEventListener('resize', () => { if (redraw && $('#nb-cv')) redraw(); });

function showWord(part) {
  const i = unit.words.findIndex(w => w.part === part), w = unit.words[i]; if (i < 0) return;
  $('#nb-fig').innerHTML = figure(unit, { on: part, labels: { [part]: w.term } });
  $$('#nb .legend li').forEach(l => l.classList.toggle('on', +l.dataset.w === i)); SP.speak(w.term);
}
$('#v-med-notebook').addEventListener('click', e => {
  const m = e.target.closest('#nb-fig [data-pt]'); if (m) return showWord(m.dataset.pt);
  const l = e.target.closest('.legend [data-w]'); if (l) return showWord(unit.words[+l.dataset.w].part);
  if (e.target.closest('[data-read]')) return void SP.speak(unit.read.p);
  const o = e.target.closest('#nb-q [data-j]');
  if (o && !o.disabled) return $$('button', o.parentNode).forEach(b => b.setAttribute('aria-pressed', b === o));
  if (e.target.closest('#nb-qc')) {
    const rows = $$('#nb-q li'), left = rows.filter(r => !$('[aria-pressed=true]', r)).length;
    if (left) { $('#nb-qm').textContent = `Answer all the questions first — ${left} left.`; return; }
    let ok = 0;
    rows.forEach(r => { const a = unit.read.q[+r.dataset.k][2]; $$('button', r).forEach(b => { b.disabled = true; const j = +b.dataset.j; if (j === a) { b.classList.add('right'); if (b.getAttribute('aria-pressed') === 'true') ok++; } else if (b.getAttribute('aria-pressed') === 'true') b.classList.add('wrong'); }); });
    $('#nb-qm').textContent = `${ok} of ${rows.length} correct.`; e.target.closest('#nb-qc').hidden = true; setDone('read', true); return;
  }
  if (e.target.closest('#nb-lc')) {
    const sel = $$('#nb-ls select'), empty = sel.filter(x => !x.value).length;
    if (empty) { $('#nb-lm').textContent = `Label every number first — ${empty} left.`; return; }
    const marks = {}, labels = {}; let ok = 0;
    sel.forEach(x => { const w = unit.words[+x.dataset.i], r = x.value === w.term; if (r) ok++; x.classList.toggle('right', r); x.classList.toggle('wrong', !r); marks[w.part] = r ? 'right' : 'wrong'; });
    $('#nb-lab').innerHTML = figure(unit, { marks, labels });
    $('#nb-lm').textContent = ok === sel.length ? 'All correct!' : `${ok} of ${sel.length} correct. Change the red ones and check again.`;
    if (ok === sel.length) setDone('label', true);
  }
});
$('#v-med-notebook').addEventListener('change', e => {
  if (e.target.dataset.task) setDone(e.target.dataset.task, e.target.checked);
  if (e.target.matches('#nb-ls select')) e.target.classList.remove('right', 'wrong');
  if (e.target.id === 'nb-tn') $$('#nb .tnote').forEach(d => { d.open = e.target.checked; });
});
$('#v-med-notebook').addEventListener('input', e => { if (e.target.id === 'nb-notes') { st(unit).notes = e.target.value; ctx.save(); } });
$('#nb-print').addEventListener('click', () => print());
document.addEventListener('keydown', e => { // Enter/Space on a point in a picture acts as a click
  if (e.key !== 'Enter' && e.key !== ' ') return; const g = e.target.closest?.('svg.pic [data-pt]');
  if (g) { e.preventDefault(); g.dispatchEvent(new MouseEvent('click', { bubbles: true })); }
});

/* ---------- picture dictionary ---------- */
let subj = 'all', find = '';
function renderWords() {
  const L = LEVELS[ctx.lv], subs = ['all', ...new Set(L.units.map(u => u.s))];
  $('#wo-filter').innerHTML = subs.map(s => `<button type="button" data-s="${s}" aria-pressed="${s === subj}">${s === 'all' ? 'All' : SUBJ[s]}</button>`).join('');
  const q = find.trim().toLowerCase(), hit = w => !q || [w.term, w.latin, w.def].some(x => x.toLowerCase().includes(q));
  const groups = L.units.filter(u => subj === 'all' || u.s === subj).map(u => [u, u.words.filter(hit)]).filter(g => g[1].length);
  $('#wo-list').innerHTML = groups.map(([u, ws]) => `<section class="wgroup" data-col="${u.colour}"><h2>${I[u.s]}<a href="#med-${ctx.lv}-unit-${u.n}">${esc(u.t)}</a><small>${esc(u.subj)}</small></h2><div class="wcards">${ws.map(w => `<article class="wcard">${thumb(u, w)}<div><h3>${esc(w.term)}${playBtn(w.term, `Listen: ${w.term}`)}</h3>
    <p class="ph"><span class="ipa">/${ip(w.ipa)}/</span> <b>${esc(w.say)}</b></p>${w.latin ? `<p class="lat"><i lang="la">${esc(w.latin)}</i> <span class="ipa">/${ip(w.latIpa)}/</span></p>` : ''}<p>${esc(w.def)}</p>${cambLink(w)}</div></article>`).join('')}</div></section>`).join('') || '<p class="note">No words found. Try another spelling.</p>';
  $('#wo-ref').hidden = !L.ref;
}
$('#wo-filter').addEventListener('click', e => { const b = e.target.closest('[data-s]'); if (b) { subj = b.dataset.s; renderWords(); } });
$('#wo-find').addEventListener('input', e => { find = e.target.value; renderWords(); });

/* ---------- did you know? ---------- */
let scope = 'mine';
function renderFacts() {
  $('#fa-filter').innerHTML = [['mine', `${LEVELS[ctx.lv].level} (${LEVELS[ctx.lv].units.length})`], ['all', 'All levels (30)']].map(([k, t]) => `<button type="button" data-k="${k}" aria-pressed="${k === scope}">${t}</button>`).join('');
  const us = (scope === 'mine' ? [ctx.lv] : ORDER).flatMap(k => LEVELS[k].units);
  $('#fa-list').innerHTML = us.map(u => `<div class="fcard" data-col="${u.colour}"><div class="f-top"><span class="tag">${I[u.s]}${esc(u.subj)}</span><span class="note">${esc(LEVELS[u.lv].level)}</span></div><h3><a href="#med-${u.lv}-unit-${u.n}">${esc(u.t)}</a>${playBtn(u.fact[0])}</h3><p>${esc(u.fact[0])}</p><a class="ted" href="https://ed.ted.com/lessons/${u.fact[1]}" target="_blank" rel="noopener">TED-Ed: “${esc(u.fact[2])}”${I.ext}</a></div>`).join('');
}
$('#fa-filter').addEventListener('click', e => { const b = e.target.closest('[data-k]'); if (b) { scope = b.dataset.k; renderFacts(); } });

/* ---------- dashboard block: level ladder + topics ---------- */
function home(el) {
  const L = LEVELS[ctx.lv];
  el.innerHTML = `<nav class="ladder" aria-label="Medical English levels">${ORDER.map(k => `<a href="#med-${k}-home" ${k === ctx.lv ? 'aria-current="page"' : ''}><b>${k === 'pro' ? 'Pro<i>fessional</i>' : esc(LEVELS[k].level)}</b><small>${esc(LEVELS[k].name)}</small></a>`).join('')}</nav>
    <div class="sh"><h2>Notebook topics</h2><p>Five A4 pages each: picture, words, reading, tasks and drawing. The colour shows the subject.</p></div>
    <div class="topics">${L.units.map(u => `<a class="topic" data-col="${u.colour}" href="#med-${ctx.lv}-unit-${u.n}"><span class="tp">${figure(u).replace(/<g class="mk[\s\S]*?<\/g>/g, '')}</span><span class="tag">${I[u.s]}${esc(u.subj)}</span><b>${esc(u.t)}</b><span class="meter"><i style="width:${progress(ctx.S, u)}%"></i></span></a>`).join('')}</div>`;
}

window.MedCourse = {
  ORDER, LEVELS, figure, track,
  tracks: Object.fromEntries(ORDER.map(k => ['med-' + k, track(k)])),
  use(c) { ctx = c; },
  render(view, n) {
    redraw = null;
    if (view === 'med-notebook') renderUnit(Math.min(Math.max(n || ctx.S.unit || 1, 1), LEVELS[ctx.lv].units.length));
    if (view === 'med-words') { subj = 'all'; find = ''; $('#wo-find').value = ''; renderWords(); }
    if (view === 'med-facts') renderFacts();
  },
  home,
  factOfDay(lv) { const d = new Date(), n = Math.floor((d - new Date(d.getFullYear(), 0, 0)) / 864e5), us = LEVELS[lv].units; return us[n % us.length]; }
};
}
