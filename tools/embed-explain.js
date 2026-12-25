// Puts content/<subject>-<chapter>.ar.md into index.html as chapter.explain.ar (one entry per summary section).
// Usage: node tools/embed-explain.js content/net-ch03.ar.md
const fs = require('fs'), zlib = require('zlib'), path = require('path');
const file = process.argv[2], m = path.basename(file).match(/^(\w+)-(\w+)\.(ar|en)\.md$/);
if (!m) throw new Error('name the file <subject>-<chapter>.<ar|en>.md');
const [, sid, ch, lang] = m, RE = /(const DATA_B64 = ")([^"]+)(")/;
const html = fs.readFileSync('index.html', 'utf8');
const data = JSON.parse(zlib.gunzipSync(Buffer.from(html.match(RE)[2], 'base64')));
const c = data.content[sid].chapters.find(x => x.id === `${sid}:${ch}`);
const secs = fs.readFileSync(file, 'utf8').replace(/\r\n/g, '\n').split(/^@@ .*\n/m).slice(1).map(s => s.trim());
// Same rule as secSplit() on the page: with several # headings, those are the sections; otherwise the ## headings are.
const text = c.summary[lang].replace(/^```[\s\S]*?^```/gm, ''), h1 = text.match(/^# .*$/gm) || [];
const want = (h1.length > 1 ? h1 : text.match(/^## .*$/gm) || []).filter(h => !/exam tips|نصائح/i.test(h)).length;
if (secs.length !== want) throw new Error(`${secs.length} sections in the file, ${want} in the summary`);
c.explain = Object.assign({}, c.explain, {[lang]: secs});
const b64 = zlib.gzipSync(Buffer.from(JSON.stringify(data)), {level: 9}).toString('base64');
fs.writeFileSync('index.html', html.replace(RE, (_, a, b, z) => a + b64 + z));
console.log(`${c.id}: ${secs.length} sections embedded`);
