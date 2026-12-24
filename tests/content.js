// Checks the lesson data itself: node tests/content.js
const { LESSONS, words, plain, bare } = require('../docs/lessons.js'); const bad = [], ids = new Set();
for (const l of LESSONS) { const e = m => bad.push(l.id + ': ' + m);
  if (ids.has(l.id)) e('repeated id'); ids.add(l.id);
  l.story.forEach((s, i) => { if (s.length !== 3) e('line ' + i); for (const [w, g] of words(s[1])) if (!w || !g) e(`no meaning for "${w}" in line ${i}`); });
  if (l.listen.length !== 5 || new Set(l.listen.map(i => l.story[i][2])).size !== 5) e('listen lines');
  for (const t of l.scene.turns) { if (t[2].length !== 3) e('replies to ' + t[0]); const ok = t[2].filter(o => o[2] === 1).length; if (!ok || ok === 3) e('needs right and wrong replies: ' + t[0]); if (t[2].some(o => !o[3])) e('no reason: ' + t[0]); }
  if (!l.pattern.opts[l.pattern.a] || l.pattern.checks.length !== 3) e('pattern'); for (const c of l.pattern.checks) if (!c[0].includes('___') || !c[2][c[3]]) e('check ' + c[0]);
  for (const [i, a] of l.write.gaps) if (words(l.story[i][1]).filter(w => bare(w[0]) === a).length !== 1) e(`gap "${a}" in line ${i}`);
  for (const t of [l.write.hear, l.write.build]) if (!l.say.some(s => s[0] === t)) e('phrase not in say: ' + t);
  if (l.say.length !== 4 || l.casual.length < 3) e('say or casual'); }
const says = LESSONS.flatMap(l => l.say.map(s => s[0])), en = LESSONS.flatMap(l => l.say.map(s => s[1]));
for (const [a, n] of [[says, 'say phrase'], [en, 'say English']]) a.forEach((x, i) => { if (a.indexOf(x) !== i) bad.push(`repeated ${n}: ${x}`); });
const app = require('fs').readFileSync(__dirname + '/../docs/app.js', 'utf8'); for (const l of LESSONS) if (!app.includes(`  ${l.pic}: () => svg(`)) bad.push('no picture ' + l.pic);
console.log(LESSONS.length + ' lessons,', bad.length ? bad : 'all content checks pass'); process.exit(bad.length ? 1 : 0);
