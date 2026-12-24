// Walks every lesson like a learner (wrong answers included) and checks every audio clip.
// Run in the page: await (new Function(source + ';return walk()'))()
async function walk() {
  const w = ms => new Promise(r => setTimeout(r, ms)), $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)];
  const bad = [], errs = []; let clicks = 0;
  addEventListener('error', e => errs.push(e.message));
  addEventListener('unhandledrejection', e => errs.push('rejection ' + e.reason));
  const click = s => { const e = $(s); if (!e) { bad.push(location.hash + ' missing ' + s); return; } clicks++; e.click(); };
  const solve = () => { let k = 0; while (!$('.opt.yes') && k++ < 4) click('.opt:not(:disabled)'); };
  for (const l of LESSONS) for (const st of ['listen', 'story', 'scene', 'pattern', 'write', 'say']) {
    location.hash = l.id + '-' + st; await w(40);
    if (document.documentElement.scrollWidth > innerWidth) bad.push(location.hash + ' too wide');
    if (st === 'listen') { let g = 0; const n = LESSONS.indexOf(l), want = 5 + Math.min(n, 2); if (!$('main .soft').textContent.includes('of ' + want)) bad.push(location.hash + ' earlier lines missing'); while ($('.play.big') && g++ < 9) { click('[data-do=clue]'); solve(); click('[data-do=hearnext]'); } if (g > 7) bad.push('listen stuck'); }
    if (st === 'story') { $$('.w').forEach(x => { if (!CLIPS['w:' + bare(x.textContent)]) bad.push('no clip ' + x.textContent); }); click('.w'); click('[data-do=english]'); }
    if (st === 'scene') for (let i = 0; i < l.scene.turns.length; i++) { solve(); click('[data-do=turn]'); }
    if (st === 'pattern') { solve(); for (let i = 0; i < 3; i++) { let k = 0; while (!$('[data-do=fitnext]') && k++ < 4) click('[data-fit]:not(:disabled)'); click('[data-do=fitnext]'); } }
    if (st === 'write') { const nude = s => s.normalize('NFD').replace(/\p{M}/gu, '');
      const answers = [...l.write.gaps.map(g => g[1]), l.write.hear, l.write.build];
      const says = LESSONS.slice(0, LESSONS.indexOf(l)).flatMap(x => x.say), first = l === LESSONS[0]; if (!first) answers.push(null);
      const type = v => { $('#answer').value = v; $('#write').requestSubmit(); };
      answers.forEach((a, i) => { if (a === null) { const en = $('#write h2')?.textContent.slice(1, -1), s = says.find(s => s[1] === en); if (!s) { bad.push(location.hash + ' no earlier phrase'); return; } a = s[0]; } type('xyz'); if ($('[data-do=wnext]')) bad.push(location.hash + ' accepted a wrong answer');
        click('[data-do=wclue]'); $('#answer').value = 'ab'; $('#answer').setSelectionRange(1, 1); click('[data-letter=ř]'); if ($('#answer').value !== 'ařb') bad.push('letter button ' + $('#answer').value);
        if (i === 1) click('[data-do=wshow]'); else type(i % 2 ? a : nude(a).toLowerCase());
        if (!$('.note.yes')) bad.push(location.hash + ' refused ' + a);
        if (document.documentElement.scrollWidth > innerWidth) bad.push(location.hash + ' write too wide'); click('[data-do=wnext]'); }); }
    if (st === 'say') for (let i = 0; i < (l === LESSONS[0] ? 4 : 5); i++) click('[data-do=saynext]');
    if (st === 'say' && $$('.cas').length !== l.casual.length) bad.push(l.id + ' casual list missing');
    $$('[data-play]').forEach(p => { if (!CLIPS[p.dataset.play]) bad.push('no clip ' + p.dataset.play); });
    if (!$('a.btn.main')) bad.push(location.hash + ' no way on');
    if (st === 'story') { click('a.btn.main'); await w(20); }
  }
  // Decode every recording at both speeds, and check it is audible and the slow one is longer
  const f = {}, odd = []; let n = 0;
  const file = u => f[u] ||= typeof OFFLINE_AUDIO !== 'undefined' ? Promise.resolve(Uint8Array.from(atob(OFFLINE_AUDIO[u]), c => c.charCodeAt(0)).buffer) : caches.open('voices').then(c => c.match('voice/' + u)).then(r => r.arrayBuffer());
  const ctx = new OfflineAudioContext(1, 24000, 24000);
  await Promise.all(Object.entries(CLIPS).map(async ([k, [u, o, len, so, slen]]) => {
    try {
      const b = await file(u), [a, s] = await Promise.all([[o, len], [so, slen]].map(([x, l]) => ctx.decodeAudioData(b.slice(x, x + l)))); n += 2;
      const loud = q => q.getChannelData(0).some(x => Math.abs(x) > .06);
      if (!loud(a) || !loud(s) || a.duration < .12 || s.duration > 12 || s.duration < a.duration) odd.push([k, a.duration.toFixed(2), s.duration.toFixed(2)].join(' '));
    } catch (e) { odd.push(k + ' ' + e); }
  }));
  location.hash = 'casual'; await w(60); if ($$('.cas').length !== LESSONS.flatMap(l => l.casual).length || document.documentElement.scrollWidth > innerWidth) bad.push('casual page');
  location.hash = 'home'; await w(60);
  const p = JSON.parse(localStorage.getItem('ema-czech-v1'));
  return { clicks, bad, errs, clips: n, odd, finishedStops: $$('li.done').length, partsDone: Object.keys(p.done).length, wordsSaved: Object.keys(p.words).length };
}
