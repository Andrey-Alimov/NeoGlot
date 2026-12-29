/* NeoGlot · Medical English — the illustration kit: shared shapes, shading and materials for the pictures in js/med/art/.
   Every picture is one SVG made of named parts. A term in a notebook points at a part, so the same drawing gives
   the numbered picture, the small picture next to each term, the "label it" task and the Picture finder exercise.
   scene: { w, h, bg, parts, k?, swap?, zones? }
     part  [svg, x, y, markerX?, markerY?] — x,y is the point on the part; the marker can stand aside on a leader line
     k     enlarges the numbers on a wide drawing
     swap  { a: ['b', 'c'] } shows either part a or parts b and c, depending on which one a topic uses
     zones parts that are drawn only when a topic points at them
   Drawings are simplified for language learning. Left/right follow the patient: their right side is on your left. */
{
const O = '#5b4a44', NS = 'stroke="none"';
const n = v => +(+v).toFixed(1);
const el = (x, y, rx, ry, f, o = '') => `<ellipse cx="${n(x)}" cy="${n(y)}" rx="${n(rx)}" ry="${n(ry)}" fill="${f}" ${o}/>`;
const pa = (d, f = 'none', o = '') => `<path d="${d}" fill="${f}" ${o}/>`;
const ln = (d, c = O, w = 2, o = '') => `<path d="${d}" fill="none" stroke="${c}" stroke-width="${w}" ${o}/>`;
const re = (x, y, w, h, f, r = 0, o = '') => `<rect x="${n(x)}" y="${n(y)}" width="${n(w)}" height="${n(h)}" rx="${r}" fill="${f}" ${o}/>`;
const tx = (x, y, t, s = 12, o = '') => `<text x="${x}" y="${y}" font-size="${s}" fill="#475569" stroke="none" text-anchor="middle" ${o}>${t}</text>`;
const rep = (list, f) => list.map(f).join('');
const seq = (k, f) => Array.from({ length: k }, (_, i) => f(i)).join('');
const st = (c, w = 1) => `stroke="${c}" stroke-width="${w}"`;

/* gradients are collected here and added to the page once (course.js): Chrome ignores a gradient inside a hidden picture */
let defs = '', ids = new Set();
const grad = (id, stops, o = 'x2="1" y2="0"', t = 'linear') => {
  if (!ids.has(id)) { ids.add(id); defs += `<${t}Gradient id="${id}" ${o}>${stops.map((s, i) => { const [p, c] = Array.isArray(s) ? s : [i / (stops.length - 1), s]; return `<stop offset="${n(p * 100)}%" stop-color="${c}"/>`; }).join('')}</${t}Gradient>`; }
  return `url(#${id})`;
};
const V = 'x2="0" y2="1"', DG = 'x2="1" y2="1"', ball = (cx = 0.38, cy = 0.32, r = 0.75) => `cx="${cx}" cy="${cy}" r="${r}"`;
const orb = (id, light, mid, dark) => grad(id, [light, [0.5, mid], dark], ball(), 'radial');

/* materials */
const M = {
  room: grad('k-room', ['#e6eff4', '#fbfdfe'], V),
  skin: grad('k-skin', ['#fbdcc3', [0.6, '#f3c3a0'], '#dfa07b'], DG), skinH: grad('k-skinh', ['#dca07c', [0.25, '#f5c9a8'], [0.55, '#fbdcc3'], [0.8, '#f0bd99'], '#d39470']), skinV: grad('k-skinv', ['#fbdcc3', [0.5, '#f3c3a0'], '#d1916c'], V),
  bone: grad('k-bone', ['#c4ab74', [0.3, '#fbf4dc'], [0.6, '#f0e2b8'], '#b0955c']), boneB: orb('k-boneb', '#fffbea', '#efe0b4', '#bda269'),
  steel: grad('k-steel', ['#69747f', [0.35, '#f3f6f8'], [0.6, '#aeb8c1'], '#5a6570']), dark: grad('k-dark', ['#1c232d', [0.35, '#66727f'], [0.6, '#333d49'], '#141a22']), blue: grad('k-blue', ['#1f5f8f', [0.35, '#8cc4e8'], [0.65, '#3f8bc0'], '#1a4f79']),
  fat: grad('k-fat', ['#fdeb9e', '#e9b949'], V), musc: grad('k-musc', ['#8f342f', [0.4, '#d3645a'], [0.65, '#b84a42'], '#7d2b27']),
  liver: orb('k-liver', '#c97a62', '#a14b38', '#6b2a1f'), stom: orb('k-stom', '#fbd0ae', '#e79b78', '#b2614a'), kidney: orb('k-kidney', '#cf6f68', '#9c3a3f', '#642026'),
  lung: orb('k-lung', '#fbd0c8', '#ec9d94', '#bd6260'), heart: orb('k-heart', '#ea8077', '#c23f39', '#7c1f1f'), spleen: orb('k-spleen', '#b5739a', '#824063', '#4f2140'), panc: orb('k-panc', '#fdeab0', '#eec25f', '#bf8a2a'), gall: orb('k-gall', '#b9d784', '#739b3b', '#42611c'),
  bowel: grad('k-bowel', ['#b8665c', [0.4, '#f2b9a9'], [0.7, '#dd9181'], '#a4534b']), nuc: orb('k-nuc', '#9c80cf', '#6a4aa3', '#3d2570'), glass: grad('k-glass', ['#eef9fd', [0.5, '#c9e8f3'], '#a3d0e2'], DG)
};
const room = (w, h) => re(0, 0, w, h, M.room, 8, NS);

/* a shaded tube along a path. Palettes: [edge, base, light, highlight] */
const ART = ['#7f1f1d', '#c9413b', '#e5746b', '#fbd0ca'], VEN = ['#22406f', '#4f7fc4', '#86aee4', '#dbe8fb'], NRV = ['#8a6a10', '#e3b52c', '#f6d76a', '#fff6cf'], GUT = ['#8f4741', '#dd9587', '#eeb3a5', '#fbe0d8'],
  AIR = ['#2f6f8d', '#8cc5dc', '#c2e4f0', '#f4fcff'], BON = ['#8d7446', '#ead9a8', '#f8efcf', '#fffdf2'], BILE = ['#3c5c1f', '#7fa646', '#a9cb6c', '#e9f5cf'], STL = ['#36414d', '#8c98a4', '#c9d1d8', '#ffffff'], URE = ['#94702a', '#e6c26a', '#f5dd9c', '#fff8df'];
const pipe = (d, w, p = ART, o = '') => `<g fill="none" ${o}>${ln(d, p[0], n(w + 2.6)) + ln(d, p[1], w) + ln(d, p[2], n(w * 0.55)) + ln(d, p[3], n(Math.max(0.7, w * 0.14)), `stroke-opacity=".85" transform="translate(${n(-w * 0.17)} ${n(-w * 0.17)})"`)}</g>`;
/* bowel with folds */
const gut = (d, w = 23, p = GUT) => ln(d, p[0], w + 2.6) + ln(d, p[1], w) + ln(d, p[2], n(w * 0.55)) + ln(d, p[3], n(w * 0.15), `stroke-dasharray="${n(w * 0.7)} ${n(w * 0.3)}" transform="translate(${n(-w * 0.13)} ${n(-w * 0.17)})"`) + ln(d, p[0], w - 2, `stroke-dasharray="1 ${n(w * 0.46)}" stroke-linecap="butt" stroke-opacity=".3"`);

/* a point turned into place: draw upright around 0,0 */
const at = (x, y, deg, inner, o = '') => `<g transform="translate(${n(x)} ${n(y)})${deg ? ` rotate(${deg})` : ''}" ${o}>${inner}</g>`;
const mir = (cx, inner) => `<g transform="translate(${2 * cx} 0) scale(-1 1)">${inner}</g>`;
const both = (cx, inner) => inner + mir(cx, inner);
/* a symmetrical closed outline: the right half as [x, y] and then curves [c1x, c1y, c2x, c2y, x, y], x measured from the midline */
const sym = (cx, [a, ...seg]) => {
  let d = `M${n(cx + a[0])} ${a[1]}`, p = a; const pts = [a];
  for (const s of seg) { d += `C${n(cx + s[0])} ${s[1]} ${n(cx + s[2])} ${s[3]} ${n(cx + s[4])} ${s[5]}`; pts.push([s[4], s[5]]); }
  for (let i = seg.length - 1; i >= 0; i--) { const s = seg[i], q = pts[i]; if (i === seg.length - 1 && s[4] !== 0) d += `L${n(cx - s[4])} ${s[5]}`; d += `C${n(cx - s[2])} ${s[3]} ${n(cx - s[0])} ${s[1]} ${n(cx - q[0])} ${q[1]}`; }
  return d + 'Z';
};
const rnd = seed => () => { seed = (seed + 0x6D2B79F5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
/* many round dots as one path */
const dots = (list, c, w, o = '') => ln(list.map(([x, y]) => `M${n(x)} ${n(y)}h.01`).join(''), c, w, o);
const scatter = (seed, k, x, y, w, h) => { const r = rnd(seed); return Array.from({ length: k }, () => [x + r() * w, y + r() * h]); };
const within = (seed, k, cx, cy, rx, ry) => { const r = rnd(seed); return Array.from({ length: k }, (_, i) => { const a = i * 2.4 + r() * 0.9, q = Math.sqrt((i + 0.3 + r() * 0.6) / k); return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); };
/* a blotch with a soft edge */
const soft = (x, y, rx, ry, c, o = 0.2, k = 4) => seq(k, i => el(x, y, rx * (1 - i * 0.62 / k), ry * (1 - i * 0.62 / k), c, `${NS} fill-opacity="${o}"`));
/* an irregular closed outline */
const blob = (seed, cx, cy, rx, ry, k = 9, j = 0.18) => { const r = rnd(seed), p = Array.from({ length: k }, (_, i) => { const a = i / k * 6.283, q = 1 - j / 2 + r() * j; return [cx + Math.cos(a) * rx * q, cy + Math.sin(a) * ry * q]; }); const m = (a, b) => [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2]; let s = m(p[k - 1], p[0]), d = `M${n(s[0])} ${n(s[1])}`; p.forEach((q, i) => { const e = m(q, p[(i + 1) % k]); d += `Q${n(q[0])} ${n(q[1])} ${n(e[0])} ${n(e[1])}`; }); return d + 'Z'; };

/* a long bone between two points; a and b: half widths of the ends, w: half width of the shaft */
const bone = (x1, y1, x2, y2, w, a, b = a) => { const L = Math.hypot(x2 - x1, y2 - y1), g = -Math.atan2(x2 - x1, y2 - y1) * 57.296;
  return at(x1, y1, n(g), pa(`M0 ${n(a * 0.25)}C${n(-a * 0.5)} ${n(-a * 0.5)} ${n(-a)} ${n(-a * 0.3)} ${n(-a)} ${n(a * 0.5)}C${n(-a)} ${n(a * 1.3)} ${n(-w)} ${n(a * 1.6)} ${n(-w)} ${n(a * 2.6)}L${n(-w)} ${n(L - b * 2.6)}C${n(-w)} ${n(L - b * 1.6)} ${n(-b)} ${n(L - b * 1.3)} ${n(-b)} ${n(L - b * 0.5)}C${n(-b)} ${n(L + b * 0.3)} ${n(-b * 0.5)} ${n(L + b * 0.5)} 0 ${n(L - b * 0.2)}C${n(b * 0.5)} ${n(L + b * 0.5)} ${n(b)} ${n(L + b * 0.3)} ${n(b)} ${n(L - b * 0.5)}C${n(b)} ${n(L - b * 1.3)} ${n(w)} ${n(L - b * 1.6)} ${n(w)} ${n(L - b * 2.6)}L${n(w)} ${n(a * 2.6)}C${n(w)} ${n(a * 1.6)} ${n(a)} ${n(a * 1.3)} ${n(a)} ${n(a * 0.5)}C${n(a)} ${n(-a * 0.3)} ${n(a * 0.5)} ${n(-a * 0.5)} 0 ${n(a * 0.25)}Z`, M.bone, st('#8d7446', 0.9)) + ln(`M${n(-w * 0.2)} ${n(a * 3)}V${n(L - b * 3)}`, '#b49a62', 0.6, 'stroke-opacity=".7"')); };

/* skin seen from above */
const skinTile = (x, y, w, h, seed = 1, inner = '') => { const r = rnd(seed); return re(x, y, w, h, M.skin, 10, st('#a8714f', 1.3)) +
  ln(seq(Math.round(w / 6), i => { const a = x + 6 + r() * (w - 34), b = y + 6 + r() * (h - 14); return `M${n(a)} ${n(b)}q${n(5 + r() * 5)} ${n(r() * 4 - 2)} ${n(12 + r() * 9)} ${n(r() * 5 - 2)}`; }), '#c98d68', 0.6, 'stroke-opacity=".55"') + dots(scatter(seed + 9, Math.round(w / 4), x + 5, y + 5, w - 10, h - 10), '#c0835f', 1.1, 'stroke-opacity=".6"') + inner; };
/* skin cut open and seen from the side, with a little of the surface; y is the edge between surface and cut */
const skinCut = (x, y, w, seed = 1, o = {}) => { const h1 = o.epi || 9, h2 = o.der || 30, h3 = o.fat ?? 14, s = 13, k = Math.round(w / 9), b = y + h1; const wave = seq(k, i => `q${n(w / k / 4)} 5 ${n(w / k / 2)} 0t${n(w / k / 2)} 0`);
  return pa(`M${x} ${y}L${x + s} ${y - s}H${x + w + s}L${x + w} ${y}Z`, grad('k-top', ['#fbe0ca', '#f0be9a'], V), st('#a8714f', 1)) + pa(`M${x + w} ${y}l${s} ${-s}V${y + h1 + h2 + h3 - s}L${x + w} ${y + h1 + h2 + h3}Z`, '#d69c77', st('#a8714f', 1)) + pa(`M${x + w} ${y + h1 + h2}l${s} ${-s}V${y + h1 + h2 + h3 - s}L${x + w} ${y + h1 + h2 + h3}Z`, '#d9a93a', NS) +
    re(x, y, w, h1 + h2 + h3, grad('k-derm', ['#f8cdb2', '#eeaa8e'], V), 0, NS) + (h3 ? re(x, y + h1 + h2, w, h3, '#f2c95c', 0, NS) + ln(`M${x + 5} ${n(y + h1 + h2 + h3 / 2)}H${x + w - 4}`, '#fbe391', n(h3 * 0.72), `stroke-dasharray="0 ${n(h3 * 0.86)}"`) : '') +
    pa(`M${x} ${b}${wave}V${y}H${x}Z`, '#d99366', st('#b06d45', 0.8)) + re(x, y, w, 2.6, '#f3d3b4', 0, NS) + dots(seq2(k * 2, i => [x + 3 + i * (w - 6) / (k * 2 - 1), b - 0.6]), '#8f5230', 1.5) +
    ln(seqd(Math.round(w / 6), seed, r => `M${n(x + 4 + r() * (w - 18))} ${n(b + 8 + r() * (h2 - 11))}q5 -3 10 0`), '#d98f78', 0.9) + pa(`M${x} ${y}H${x + w}V${y + h1 + h2 + h3}H${x}Z`, 'none', st('#8c5a3e', 1.1)); };
const seq2 = (k, f) => Array.from({ length: k }, (_, i) => f(i));
const seqd = (k, seed, f) => { const r = rnd(seed); return seq(k, () => f(r)); };

/* cells */
const rbc = (x, y, r, sq = 0.93) => el(x, y, r, r * sq, grad('k-rbc', [[0, '#fbdcd3'], [0.24, '#f5b9ad'], [0.5, '#dd675d'], [0.8, '#cb4640'], [1, '#a93430']], 'cx=".5" cy=".5" r=".52"', 'radial'), st('#8e2a27', 0.8)) + ln(`M${n(x - r * 0.68)} ${n(y - r * 0.28)}q${n(r * 0.16)} ${n(-r * 0.34)} ${n(r * 0.5)} ${n(-r * 0.44)}`, '#fbd5cd', n(r * 0.12), 'stroke-opacity=".9"');
const cellBody = (x, y, r, c = ['#fdfbff', '#eadff5', '#c9b5e2'], id = 'k-wbc') => el(x, y, r, r * 0.95, orb(id, ...c), st('#8d76b3', 1.2));
const platelet = (x, y, s = 1) => pa(blob(Math.round(x * 7 + y), x, y, 6.5 * s, 5 * s, 6, 0.5), '#d2b3e6', st('#8a62ab', 0.8)) + dots(within(Math.round(x + y), 5, x, y, 3.4 * s, 2.4 * s), '#7d4fa3', 1.3 * s);

/* the human figure from the front: head to feet, 7–413 high, centred on cx */
const HUMAN = [[0, 8], [14, 8, 23, 18, 23, 35], [26, 34, 26, 44, 22, 46], [20, 56, 16, 62, 11, 67], [10, 72, 10, 76, 12, 80], [16, 87, 28, 89, 40, 92], [53, 95, 59, 105, 60, 120], [62, 136, 65, 147, 67, 159], [70, 171, 75, 184, 77, 198], [79, 210, 80, 216, 82, 222], [88, 226, 93, 234, 94, 242], [94, 247, 90, 247, 88, 243], [87, 240, 86, 238, 85, 238], [86, 247, 87, 256, 86, 264], [85, 269, 82, 269, 81, 265], [81, 272, 76, 273, 75, 267], [74, 272, 70, 271, 70, 265], [68, 267, 66, 265, 66, 260], [65, 249, 66, 240, 68, 232], [69, 226, 68, 220, 66, 212], [63, 198, 58, 188, 56, 176], [54, 166, 52, 158, 50, 150], [48, 142, 45, 134, 43, 127], [43, 142, 39, 154, 36, 166], [34, 176, 35, 186, 38, 198], [42, 210, 43, 220, 43, 232], [43, 258, 39, 282, 35, 304], [32, 314, 32, 320, 34, 328], [37, 344, 35, 360, 29, 378], [27, 386, 26, 390, 28, 395], [33, 400, 39, 404, 39, 408], [38, 412, 30, 413, 23, 412], [15, 412, 13, 408, 14, 403], [16, 395, 16, 389, 15, 382], [14, 364, 11, 352, 12, 336], [13, 326, 12, 318, 11, 308], [10, 284, 4, 264, 2, 240], [1.5, 237, 1, 235, 0, 235]];
const human = (cx, f, o) => pa(sym(cx, HUMAN), f, o);
const reg = (x, y, rx, ry) => el(x, y, rx, ry, '#ffd75e', 'fill-opacity=".34" stroke="#1d6f8d" stroke-width="1.5" stroke-dasharray="5 3"');

window.MED_KIT = { O, NS, n, el, pa, ln, re, tx, rep, seq, seq2, seqd, st, grad, V, DG, ball, orb, M, room, ART, VEN, NRV, GUT, AIR, BON, BILE, STL, URE, pipe, gut, at, mir, both, sym, rnd, dots, scatter, within, soft, blob, bone, skinTile, skinCut, rbc, cellBody, platelet, human, HUMAN, reg, defs: () => defs };
window.MED_PICS = {};
}
