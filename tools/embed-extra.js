// Puts the extra questions, cards and terms of one subject into index.html. Safe to run again: it replaces its own items.
// Usage: node tools/embed-extra.js content/net-extra.js
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const X = require(path.resolve(process.argv[2])), RE = /(const DATA_B64 = ")([^"]+)(")/;
const html = fs.readFileSync('index.html', 'utf8');
const data = JSON.parse(zlib.gunzipSync(Buffer.from(html.match(RE)[2], 'base64')));
const two = ([ar, en]) => { if (!ar || !en) throw new Error('missing language: ' + ar + en); return {ar, en}; };
let nq = 0;
for (const [ch, x] of Object.entries(X.chapters)){
  const id = `${X.sid}:${ch}`, c = data.content[X.sid].chapters.find(k => k.id === id), f = x.first;
  const put = (key, p, items, make) => {
    c[key] = c[key].filter(i => +i.id.split(':')[2].slice(1) < f[p]);
    if (c[key].length !== f[p]) throw new Error(`${id} ${key}: ${c[key].length} original items, expected ${f[p]}`);
    items.forEach((it, i) => c[key].push(Object.assign({id: `${id}:${p}${f[p] + i}`}, make(it), c.scope && c.scope.excluded ? {out: true} : {})));
  };
  put('questions', 'q', x.q, ([difficulty, slides, q, opts, ex]) => {
    if (opts.length !== 4 || new Set(opts.map(o => o[1])).size !== 4 || opts[0].length !== 2 || opts.slice(1).some(o => o.length !== 4)) throw new Error('bad options: ' + q[1]);
    const at = nq++ % 4, o = opts.slice(1); o.splice(at, 0, opts[0]);
    return {kind: 'q', chapter: id, type: /```/.test(q[1]) ? 'code' : 'scenario', difficulty, q: two(q), options: o.map(k => two(k)), correct: at, explain: two(ex), why: o.map(k => k.length === 4 ? {ar: k[2], en: k[3]} : null), slides};
  });
  put('cards', 'c', x.c, ([slides, q, a]) => ({kind: 'card', chapter: id, q: two(q), a: two(a), slides}));
  put('terms', 't', x.t, ([slides, term, def]) => ({kind: 'term', chapter: id, term: two(term), def: two(def), slides}));
  console.log(id, 'questions', c.questions.length, 'cards', c.cards.length, 'terms', c.terms.length);
}
const b64 = zlib.gzipSync(Buffer.from(JSON.stringify(data)), {level: 9}).toString('base64');
fs.writeFileSync('index.html', html.replace(RE, (_, a, b, z) => a + b64 + z));
