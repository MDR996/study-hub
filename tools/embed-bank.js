// Replaces the questions, summaries, cards and terms of sc:ch01-ch06 with content built from the instructor's question bank.
// Chapter 6 also keeps the older questions that cover topics the bank skips. Safe to run again.
// Usage: node tools/embed-bank.js
const fs = require('fs'), zlib = require('zlib'), RE = /(const DATA_B64 = ")([^"]+)(")/;
const html = fs.readFileSync('index.html', 'utf8');
const data = JSON.parse(zlib.gunzipSync(Buffer.from(html.match(RE)[2], 'base64')));
const bank = JSON.parse(fs.readFileSync('content/sc-bank.json', 'utf8'));
const notes = new Map(fs.readFileSync('content/sc-bank-notes.txt', 'utf8').trim().split(/\r?\n/).map(l => { const [n, s, t] = l.split('|'); return [+n, {slide: +s, text: t}]; }));
const RANGES = [[1, 43], [44, 98], [99, 136], [137, 185], [186, 214], [215, 251]];
// Older chapter 6 questions on: lighter protocols, photo printing example, URI, PUT, GET, JSON/XML, keeping old versions, repeated POST.
const KEEP = [1, 8, 12, 13, 14, 23, 32, 35, 36].map(n => `sc:ch06:q${n}`);
RANGES.forEach(([a, b], i) => {
  const id = `sc:ch0${i + 1}`, c = data.content.sc.chapters.find(x => x.id === id);
  const added = bank.slice(a - 1, b).map(x => {
    const note = notes.get(x.n);
    if (!note || x.o.length !== 4 || !(x.c >= 0 && x.c < 4)) throw new Error('bad bank item ' + x.n);
    return {id: `${id}:b${x.n}`, kind: 'q', chapter: id, type: 'mcq', difficulty: 1, q: {en: x.q}, options: x.o.map(en => ({en})), correct: x.c, explain: {ar: note.text}, slides: [note.slide], bank: x.n};
  });
  const kept = i === 5 ? c.questions.filter(q => KEEP.includes(q.id)) : [];
  if (i === 5 && kept.length !== KEEP.length) throw new Error('missing kept questions: ' + kept.length);
  c.questions = added.concat(kept);
  console.log('%s bank %d kept %d total %d', id, added.length, kept.length, c.questions.length);
});
// Summaries, cards and terms of ch01-ch06 are built from the bank: one line per question, under the
// section that covers its slide. A section with no question is dropped, together with its slide range.
let page = html;
RANGES.forEach((_, i) => {
  const id = `sc:ch0${i + 1}`, c = data.content.sc.chapters.find(x => x.id === id);
  const re = new RegExp(`('${id}':')([^']*)(')`), ranges = page.match(re)[2].split(' ');
  const parts = md => { const p = md.split(/^(?=## )/m); return {title: p[0].trim(), heads: p.slice(1).map(x => x.split('\n')[0]).filter(h => !/exam tips|نصائح/i.test(h))}; };
  const ar = parts(c.summary.ar), en = parts(c.summary.en);
  if (ar.heads.length !== ranges.length || en.heads.length !== ranges.length) throw new Error('section count ' + id);
  const starts = ranges.map(r => +r.split(/[-,]/)[0]);
  const has = (r, n) => r.split(',').some(x => { const [a, z] = x.split('-').map(Number); return n >= a && n <= (z || a); });
  const secs = ranges.map(() => []);
  for (const q of c.questions){
    const n = q.slides[0]; let k = ranges.findIndex(r => has(r, n));
    if (k < 0) k = Math.max(0, starts.filter(x => x <= n).length - 1);
    secs[k].push(q);
  }
  const keep = secs.map((x, k) => x.length ? k : -1).filter(k => k >= 0);
  const ans = q => q.options[q.correct].en;
  const note = q => (q.explain && q.explain.ar) || q.q.ar || q.q.en;
  const build = (p, line) => [p.title, ...keep.map(k => [p.heads[k], ...secs[k].map(line)].join('\n'))].join('\n\n');
  c.summary = {ar: build(ar, q => `- \u200F${note(q)} — **\u2068${ans(q)}\u2069**`), en: build(en, q => `- ${q.q.en} **${ans(q)}**`)};
  for (const k of Object.keys(c.explain || {})) c.explain[k] = keep.map(j => c.explain[k][j]);
  c.bankMain = true;
  page = page.replace(re, (_, x, y, z) => x + keep.map(j => ranges[j]).join(' ') + z);
  // "Which of these is NOT ..." questions make no sense without their options, so they get no card.
  c.cards = c.questions.filter(q => !/\bNOT\b|[Ww]hich of (the following|these)/.test(q.q.en)).map((q, j) => ({id: `${id}:bq${q.bank || 'o' + j}`, kind: 'card', chapter: id, q: {en: q.q.en}, a: {ar: `${ans(q)} — ${note(q)}`, en: ans(q)}, slides: q.slides}));
  // Glossary keeps only the terms the bank actually uses.
  const text = c.questions.map(q => q.q.en + ' ' + ans(q)).join(' ').toLowerCase().replace(/-/g, ' ');
  c.terms = c.terms.filter(x => x.term.en.split(/[()\/]/).map(w => w.trim().toLowerCase().replace(/-/g, ' ')).some(w => w.length > 2 && text.includes(w)));
  console.log('%s sections %d/%d cards %d terms %d', id, keep.length, ranges.length, c.cards.length, c.terms.length);
});
const b64 = zlib.gzipSync(Buffer.from(JSON.stringify(data)), {level: 9}).toString('base64');
fs.writeFileSync('index.html', page.replace(RE, (_, x, y, z) => x + b64 + z));
