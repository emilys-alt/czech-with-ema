// Walks every lesson like a learner (wrong answers included) and checks every audio clip.
// Run in the page: await (new Function(source + ';return walk()'))()
async function walk() {
  const w = ms => new Promise(r => setTimeout(r, ms)), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const bad = [], errs = []; let clicks = 0;
  addEventListener('error', e => errs.push(e.message));
  addEventListener('unhandledrejection', e => errs.push('rejection ' + e.reason));
  const click = s => { const e = $(s); if (!e) { bad.push(location.hash + ' missing ' + s); return; } clicks++; e.click(); };
  const solve = () => { let k = 0; while (!$('.opt.yes') && k++ < 4) click('.opt:not(:disabled)'); };
  for (const l of LESSONS) for (const st of ['listen', 'story', 'scene', 'pattern', 'say']) {
    location.hash = l.id + '-' + st; await w(40);
    if (document.documentElement.scrollWidth > innerWidth) bad.push(location.hash + ' too wide');
    if (st === 'listen') { let g = 0; while ($('.play.big') && g++ < 9) { click('[data-do=clue]'); solve(); click('[data-do=hearnext]'); } if (g > 7) bad.push('listen stuck'); }
    if (st === 'story') { $$('.w').forEach(x => { if (!CLIPS['w:' + bare(x.textContent)]) bad.push('no clip ' + x.textContent); }); click('.w'); click('[data-do=english]'); }
    if (st === 'scene') for (let i = 0; i < l.scene.turns.length; i++) { solve(); click('[data-do=turn]'); }
    if (st === 'pattern') { solve(); for (let i = 0; i < 3; i++) { let k = 0; while (!$('[data-do=fitnext]') && k++ < 4) click('[data-fit]:not(:disabled)'); click('[data-do=fitnext]'); } }
    if (st === 'say') for (let i = 0; i < 4; i++) click('[data-do=saynext]');
    $$('.play').forEach(p => { if (!CLIPS[p.dataset.play]) bad.push('no clip ' + p.dataset.play); });
    if (!$('a.btn.main')) bad.push(location.hash + ' no way on');
    if (st === 'story') { click('a.btn.main'); await w(20); }
  }
  const f = {}, odd = []; let n = 0;
  const file = u => f[u] ||= typeof OFFLINE_AUDIO !== 'undefined' ? Promise.resolve(Uint8Array.from(atob(OFFLINE_AUDIO[u]), c => c.charCodeAt(0)).buffer) : caches.open('voices').then(c => c.match('voice/' + u)).then(r => r.arrayBuffer());
  await Promise.all(Object.entries(CLIPS).map(async ([k, [u, o, len]]) => {
    const a = new Int16Array((await file(u)).slice(44 + o, 44 + o + len)); n++;
    if (a.length * 2 !== len || a.length < 2400 || a.length > 16000 * 9 || !a.some(x => Math.abs(x) > 2000)) odd.push(k + ' ' + a.length);
  }));
  location.hash = 'home'; await w(60);
  const p = JSON.parse(localStorage.getItem('ema-czech-v1'));
  return { clicks, bad, errs, clips: n, odd, finishedStops: $$('li.done').length, partsDone: Object.keys(p.done).length, wordsSaved: Object.keys(p.words).length };
}
