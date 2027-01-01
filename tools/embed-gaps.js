// Adds back the slide topics of sc:ch05-ch06 that the instructor's question bank does not cover:
// questions, cards, terms, and summary lines under a "not in the bank" label. Safe to run again.
// Run after tools/embed-bank.js, which removes them.
// Usage: node tools/embed-gaps.js
const fs = require('fs'), zlib = require('zlib'), RE = /(const DATA_B64 = ")([^"]+)(")/;
const html = fs.readFileSync('index.html', 'utf8');
const data = JSON.parse(zlib.gunzipSync(Buffer.from(html.match(RE)[2], 'base64')));
const extra = JSON.parse(fs.readFileSync('content/sc-slides-extra.json', 'utf8'));
const LABEL = {ar: '**من السلايدات (خارج بنك الأسئلة):**', en: '**From the slides (not in the question bank):**'};
for (const [ch, x] of Object.entries(extra)){
  const c = data.content.sc.chapters.find(k => k.id === 'sc:' + ch);
  for (const key of ['questions', 'cards', 'terms']){
    const have = new Set(c[key].map(i => i.id));
    c[key].push(...x[key].filter(i => !have.has(i.id)));
  }
  for (const lang of ['ar', 'en']){
    const parts = c.summary[lang].split(/^(?=## )/m);
    for (const [k, lines] of Object.entries(x.sections)){
      const i = +k + 1;
      if (!parts[i]) throw new Error(`${ch}: no summary section ${k}`);
      if (parts[i].includes(LABEL[lang])) continue;
      const end = i < parts.length - 1 ? '\n\n' : '';
      parts[i] = `${parts[i].trimEnd()}\n\n${LABEL[lang]}\n\n${lines[lang].join('\n')}${end}`;
    }
    c.summary[lang] = parts.join('');
  }
  console.log(c.id, 'questions', c.questions.length, 'cards', c.cards.length, 'terms', c.terms.length);
}
const b64 = zlib.gzipSync(Buffer.from(JSON.stringify(data)), {level: 9}).toString('base64');
fs.writeFileSync('index.html', html.replace(RE, (_, a, b, z) => a + b64 + z));
