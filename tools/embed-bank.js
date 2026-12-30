// Replaces the questions of sc:ch01-ch06 with the instructor's question bank.
// Chapter 6 also keeps the older questions that cover topics the bank skips. Safe to run again.
// Usage: node tools/embed-bank.js
const fs = require('fs'), zlib = require('zlib'), path = require('path'), RE = /(const DATA_B64 = ")([^"]+)(")/;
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
const X = require(path.resolve("content/sc-bank-extra.js"));
// Adds each line at the end of its ## section, once.
const addLines = (md, rows) => rows.reduce((text, [n, line]) => {
  if (text.includes(line)) return text;
  const L = text.split("\n"), heads = L.map((l, i) => /^## /.test(l) ? i : -1).filter(i => i >= 0);
  if (!heads[n - 1] && heads[n - 1] !== 0) throw new Error("no section " + n);
  let end = heads[n] === undefined ? L.length : heads[n];
  while (!L[end - 1].trim()) end--;
  L.splice(end, 0, ...(/^\s*\|/.test(L[end - 1]) ? [""] : []), "- " + line);
  return L.join("\n");
}, md);
for (const [ch, x] of Object.entries(X)){
  const id = "sc:" + ch, c = data.content.sc.chapters.find(k => k.id === id);
  c.summary.ar = addLines(c.summary.ar, x.sum.map(r => [r[0], r[1]]));
  c.summary.en = addLines(c.summary.en, x.sum.map(r => [r[0], r[2]]));
  c.cards = c.cards.filter(k => !k.id.startsWith(id + ":bc")).concat(x.card.map(([s, qa, qe, aa, ae], i) => ({id: id + ":bc" + i, kind: "card", chapter: id, q: {ar: qa, en: qe}, a: {ar: aa, en: ae}, slides: [s]})));
  c.terms = c.terms.filter(k => !k.id.startsWith(id + ":bt")).concat(x.term.map(([s, ta, te, da, de], i) => ({id: id + ":bt" + i, kind: "term", chapter: id, term: {ar: ta, en: te}, def: {ar: da, en: de}, slides: [s]})));
  console.log("%s cards %d terms %d", id, c.cards.length, c.terms.length);
}
const b64 = zlib.gzipSync(Buffer.from(JSON.stringify(data)), {level: 9}).toString('base64');
fs.writeFileSync('index.html', html.replace(RE, (_, x, y, z) => x + b64 + z));
