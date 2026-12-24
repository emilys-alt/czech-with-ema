{
const app = document.getElementById('app'), glossEl = document.getElementById('gloss');
const OFFLINE = typeof OFFLINE_AUDIO !== 'undefined';
const esc = s => String(s).replace(/[&<>"']/g, c => '&#'+c.charCodeAt(0)+';');
const STEPS = [['listen','Listen'],['story','Read'],['scene','Talk'],['pattern','Pattern'],['write','Write'],['say','Say it']];
const PLAY = '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M4 1.5v17L18 10z"/></svg>';
const playBtn = (k, big) => `<button class="play ${big||''}" data-play="${esc(k)}" aria-label="Play ${big?'the line':esc(k.replace('w:',''))}">${PLAY}</button>`;

/* ---------- progress, kept on this device ---------- */
const KEY = 'ema-czech-v1';
let P = { done:{}, words:{}, trip:'', tripSet:0 };
const merge = o => { if (o) { Object.assign(P.done, o.done); P.words = { ...o.words, ...P.words }; if ((o.tripSet||0) > P.tripSet) { P.trip = o.trip; P.tripSet = o.tripSet; } } };
try { merge(JSON.parse(localStorage.getItem(KEY))); } catch {}
function save() {
  try { localStorage.setItem(KEY, JSON.stringify(P)); } catch {}
}
/* ---------- keep a full copy on this device ---------- */
let offline = OFFLINE || !navigator.serviceWorker ? '' : ['', 'Saving all lessons for offline use. Keep this open for a moment…'];
function setOffline(cls, text) { offline = [cls, text]; const e = document.getElementById('off'); if (e) { e.className = cls; e.textContent = text; } }
async function keepCopy() {
  if (!offline) return;
  const ready = () => setOffline('ready', 'Saved on this device. Every lesson works offline.');
  const failed = () => setOffline('', 'Not saved for offline yet. Reopen the app with a connection to finish.');
  try {
    const reg = await navigator.serviceWorker.register('sw.js');
    navigator.storage?.persist?.().catch(() => {});
    if (reg.active) { ready(); return; }
    const w = reg.installing || reg.waiting; if (!w) { failed(); return; }
    w.addEventListener('statechange', () => { if (w.state === 'activated') ready(); else if (w.state === 'redundant') failed(); });
  } catch { navigator.serviceWorker.controller ? ready() : failed(); }
}
const finish = (u, s) => { P.done[u+'-'+s] = 1; save(); };

/* ---------- audio: cut clips out of one file per lesson ---------- */
const files = {}, urls = {}, player = new Audio(); let slow = false, playId = 0;
function load(u) {
  return files[u] ||= (OFFLINE ? Promise.resolve(Uint8Array.from(atob(OFFLINE_AUDIO[u]), c => c.charCodeAt(0)).buffer)
    : caches.open('voices').then(c => c.match('voice/'+u)).then(r => { if (!r) throw Error('no recording'); return r.arrayBuffer(); })).catch(e => { delete files[u]; throw e; });
}
async function urlFor(k) {
  const id = (slow ? 'slow ' : '') + k; if (urls[id]) return urls[id];
  const c = CLIPS[k], at = slow ? 3 : 1, buf = await load(c[0]).catch(() => null);
  if (!buf || buf.byteLength < c[at] + c[at+1]) return null; // newer than this device's voice file
  return urls[id] = URL.createObjectURL(new Blob([new Uint8Array(buf, c[at], c[at+1])], { type:'audio/mp4' }));
}
/* Recordings arrive in a private file the learner adds once. They stay on this device. */
let voices = OFFLINE, older = false; // older: the voice file on this device lacks some newer lines
async function addVoices(file) {
  try {
    const buf = await file.arrayBuffer(), n = new DataView(buf).getUint32(0, true);
    if (n > 5000) throw Error('not a voice file');
    const head = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 4, n)));
    if (head.ema !== VOICE_VERSION) { toast('That voice file is from a different version of the app. Use the newest one.'); return; }
    let at = 4 + n; if (at + head.files.reduce((s, f) => s + f[1], 0) !== buf.byteLength) throw Error('cut short');
    await caches.delete('voices'); const c = await caches.open('voices');
    for (const [u, len] of head.files) { await c.put('voice/'+u, new Response(buf.slice(at, at + len))); at += len; }
    await c.put('voice/version', new Response(head.ema));
    for (const u in files) delete files[u];
    for (const k in urls) delete urls[k];
    voices = true; older = !head.files.every(f => f[1] >= (VOICE_SIZES[f[0]]||0)) || head.files.length < Object.keys(VOICE_SIZES).length; navigator.storage?.persist?.().catch(() => {}); if (!route().l) render(); toast('Recordings added. They stay on this device.');
  } catch { toast('That file couldn’t be read. Choose “Ema voices (private).bin”.'); }
}
async function findVoices() {
  if (OFFLINE || !window.caches) return;
  const r = await (await caches.open('voices')).match('voice/version');
  voices = !!r && await r.text() === VOICE_VERSION;
  if (voices) for (const u in VOICE_SIZES) { const f = await (await caches.open('voices')).match('voice/'+u); if (!f || (await f.blob()).size < VOICE_SIZES[u]) older = true; }
  if (voices && !route().l) render();
}
// Stand-in until recordings are added: the device's own Czech voice
const synth = window.speechSynthesis; synth?.getVoices();
function speak(k) {
  const id = playId, u = new SpeechSynthesisUtterance(k.replace('w:','')), v = synth?.getVoices().find(v => /^cs/i.test(v.lang));
  if (!v) { toast('No Czech voice on this device. Add the recordings from the All stops page.'); return Promise.resolve(false); }
  u.voice = v; u.lang = v.lang; u.rate = slow ? .6 : .9; synth.speak(u);
  return new Promise(r => { u.onend = () => r(id === playId); u.onerror = () => r(false); });
}
function stop() { playId++; player.pause(); player.onended = null; synth?.cancel(); }
// Resolves true when the clip finished, false when something else interrupted it
async function play(k) {
  stop(); const id = playId;
  if (!voices) return speak(k);
  try {
    const url = await urlFor(k); if (id !== playId) return false; if (!url) return speak(k);
    player.src = url;
    await player.play();
    return await new Promise(r => { player.onended = () => r(id === playId); });
  } catch (e) { if (id === playId && e.name !== 'AbortError') toast('The sound couldn’t play. Tap again.'); return false; }
}
let tt; function toast(html) { glossEl.innerHTML = html; glossEl.hidden = false; clearTimeout(tt); tt = setTimeout(() => glossEl.hidden = true, 5000); }

/* ---------- pictures ---------- */
const svg = (inner, label) => `<svg class="pic" viewBox="0 0 400 200" preserveAspectRatio="xMidYMid slice" role="img" aria-label="${label}">${inner}</svg>`;
const bg = (a, b) => `<rect width="400" height="200" fill="${a}"/><rect y="150" width="400" height="50" fill="${b}"/>`;
const face = (x, y, hair, coat, bun) => `${bun?`<circle cx="${x}" cy="${y-28}" r="10" fill="${hair}"/>`:''}<path d="M${x-27} ${y+(bun?6:26)}V${y-1}a27 27 0 0154 0v${bun?7:27}z" fill="${hair}"/><path d="M${x-34} ${y+90}q0-56 34-56t34 56z" fill="${coat}"/><rect x="${x-7}" y="${y+18}" width="14" height="20" fill="#e9ae8c"/><circle cx="${x}" cy="${y+1}" r="22" fill="#f5c4a4"/><path d="M${x-24} ${y-2}q2-25 24-25t24 25q-16-1-20-11-8 10-28 11z" fill="${hair}"/><circle cx="${x-8}" cy="${y+4}" r="2.4" fill="#2a1520"/><circle cx="${x+8}" cy="${y+4}" r="2.4" fill="#2a1520"/><path d="M${x-7} ${y+12}q7 6 14 0" stroke="#a3473f" stroke-width="2.5" fill="none" stroke-linecap="round"/>`;
const ema = (x, y) => face(x, y, '#5b2b25', '#1f7a8c');
const PICS = {
  home: () => svg(bg('#f7c59f','#b9785e')+`<path d="M150 150V60a50 50 0 01100 0v90z" fill="#7a3b2e"/><path d="M160 150V62a40 40 0 0180 0v88z" fill="#a8553f"/><path d="M200 24v126" stroke="#7a3b2e" stroke-width="4"/><circle cx="192" cy="100" r="4" fill="#ffd98a"/><rect x="20" y="40" width="56" height="70" fill="#fff3dc"/><path d="M48 40v70M20 75h56" stroke="#b9785e" stroke-width="4"/><path d="M0 200h400v-14H0z" fill="#8d5240"/>`+ema(130,104)+face(278,104,'#c9c3cb','#7d4e7d',1),'Ema and Mrs Nováková at the door'),
  cafe: () => svg(bg('#2f6f73','#7a4a2f')+`<rect y="142" width="400" height="12" fill="#a56a43"/><path d="M60 0v26M330 0v26" stroke="#1d4a4d" stroke-width="3"/><path d="M36 46q24-40 48 0zM306 46q24-40 48 0z" fill="#ffd98a"/>`+ema(110,82)+`<path d="M210 96h84q0 50-42 50t-42-50z" fill="#fff"/><path d="M294 104q26 0 18 20-6 12-24 10" fill="none" stroke="#fff" stroke-width="8"/><ellipse cx="252" cy="97" rx="42" ry="8" fill="#5a2f1c"/><path d="M236 80q-10-14 2-26M262 80q-10-14 2-26" stroke="#d9efec" stroke-width="4" fill="none" stroke-linecap="round"/><ellipse cx="252" cy="149" rx="58" ry="6" fill="#e6ddd4"/><ellipse cx="350" cy="140" rx="30" ry="13" fill="#d98f3d"/><circle cx="350" cy="136" r="10" fill="#6d1f3a"/>`,'Coffee and a pastry in a café'),
  tram: () => svg(bg('#a9d3de','#8c8791')+`<path d="M0 150V80h50V50l22-20 22 20v40h50V70h70v30h60V60l25-25 25 25v90z" fill="#7fb0bf"/><path d="M0 20h400" stroke="#4d5b66" stroke-width="2"/>`+TRAM(110,58,.62)+`<path d="M46 70v88" stroke="#3b3440" stroke-width="5"/><rect x="28" y="50" width="36" height="28" rx="4" fill="#b5121b"/><text x="46" y="70" text-anchor="middle" font-size="16" font-weight="700" fill="#fff" font-family="sans-serif">22</text>`,'Tram number 22 at a stop'),
  shop: () => svg(bg('#fbe3a6','#c98a4b')+`<path d="M150 62h240M150 122h240" stroke="#9a5f2f" stroke-width="8"/>${[170,204,238].map(x=>`<path d="M${x} 58V34l6-10h10l6 10v24z" fill="#fff"/><rect x="${x}" y="40" width="22" height="10" fill="#3c86b8"/>`).join('')}<path d="M280 58q0-30 45-30t45 30z" fill="#b8692c"/><path d="M302 34l8 16M322 30l8 18M342 32l8 16" stroke="#f0b877" stroke-width="4"/>${[180,212,244].map(x=>`<circle cx="${x}" cy="104" r="14" fill="#c8202b"/><path d="M${x} 92q2-10 8-10" stroke="#4b6b2f" stroke-width="3" fill="none"/>`).join('')}<rect x="286" y="84" width="34" height="34" fill="#4d8a57"/><rect x="330" y="78" width="34" height="40" fill="#d9682e"/>`+ema(86,96),'Ema by the shop shelves with milk, bread and apples'),
  heat: () => svg(bg('#8fa9c9','#5b4a63')+`<rect x="180" y="16" width="100" height="78" fill="#22365c"/><path d="M230 16v78M180 55h100" stroke="#fff" stroke-width="5"/>${[[196,34],[215,72],[246,30],[262,76],[250,46]].map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#fff"/>`).join('')}${[180,200,220,240,260].map(x=>`<rect x="${x}" y="108" width="17" height="54" rx="7" fill="#f2f0f2"/>`).join('')}<path d="M176 118h108M176 150h108" stroke="#cfcad2" stroke-width="4"/>`+ema(100,92)+`<path d="M72 118q28 18 56 0v14q-28 16-56 0z" fill="#d8323a"/>`+face(336,96,'#4a4a52','#3f6b4a',1),'A cold flat, a broken radiator and the caretaker'),
  food: () => svg(bg('#7d2f2f','#4c2020')+`<rect x="250" y="18" width="110" height="66" fill="#f3d9a4"/><path d="M262 34h70M262 48h86M262 62h54" stroke="#7d2f2f" stroke-width="4"/>`+ema(92,72)+`<path d="M0 146h400v54H0z" fill="#fff"/><path d="M0 146h400v10H0z" fill="#e8d6cf"/><ellipse cx="206" cy="150" rx="68" ry="13" fill="#d9e4ea"/><ellipse cx="206" cy="146" rx="50" ry="10" fill="#d98f3d"/><ellipse cx="190" cy="141" rx="18" ry="7" fill="#6b3524"/><circle cx="226" cy="140" r="8" fill="#fff6e6"/><circle cx="240" cy="143" r="8" fill="#fff6e6"/><path d="M306 92h44v62h-44z" fill="#eda927"/><path d="M350 104h14v32h-14" fill="none" stroke="#f7dfa2" stroke-width="7"/><path d="M302 92q0-14 13-12 6-10 16-3 14-6 16 5 10 2 6 12z" fill="#fff"/>`,'Ema at a restaurant table with dinner and a beer'),
  chat: () => svg(`<rect width="400" height="200" fill="#ffd27a"/><circle cx="204" cy="56" r="30" fill="#fff3c9"/><path d="M0 130q100-50 210-14t190-12v96H0z" fill="#8fae5d"/><path d="M0 164q200-24 400 0v36H0z" fill="#d9b382"/><rect x="24" y="80" width="10" height="72" fill="#704632"/><circle cx="29" cy="68" r="34" fill="#5f8a45"/><rect x="368" y="86" width="10" height="66" fill="#704632"/><circle cx="373" cy="70" r="30" fill="#5f8a45"/>`+ema(134,100)+face(272,100,'#c9c3cb','#7d4e7d',1),'Ema and Mrs Nováková chatting in the sun'),
  post: () => svg(bg('#f4d35e','#8a6a2f')+`<rect x="196" y="18" width="180" height="44" rx="6" fill="#1f4e8c"/><path d="M262 32h48v20h-48zM262 32l24 13 24-13" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round"/>`+face(286,98,'#8a4b2a','#1f4e8c',1)+`<path d="M190 146h210v54H190z" fill="#b98a45"/><path d="M190 146h210v9H190z" fill="#dcb26a"/><rect x="206" y="112" width="46" height="34" fill="#c98f55"/><path d="M229 112v34M206 127h46" stroke="#8d5a2c" stroke-width="4"/>`+ema(100,96)+`<path d="M130 32h34a12 12 0 0112 12v8a12 12 0 01-12 12h-14l-12 12v-12h-8a12 12 0 01-12-12v-8a12 12 0 0112-12z" fill="#fff"/><text x="147" y="57" text-anchor="middle" font-size="26" font-weight="700" fill="#b5121b" font-family="sans-serif">?</text>`,'Ema with a question at the post office counter'),
  way: () => svg(bg('#bfe0e8','#cdb79a')+`<path d="M0 150V70h54V46l24-20 24 20v24h40v80zM270 150V84h44V56l26-22 26 22v28h34v66z" fill="#d98a5b"/>${[18,64,108,286,330,370].map(x=>`<rect x="${x}" y="92" width="16" height="24" fill="#fff0cf"/>`).join('')}<path d="M196 200V40h10v160z" fill="#4b3b46"/><path d="M206 46h70l16 13-16 13h-70z" fill="#b5121b"/><path d="M196 82h-70l-16 13 16 13h70z" fill="#1f7a8c"/><path d="M222 59h44M180 95h-44" stroke="#fff" stroke-width="5"/>`+ema(70,112)+face(330,112,'#3a2b24','#d9a62e')+`<path d="M296 158l30-8 28 8v28l-28-8-30 8z" fill="#fff"/><path d="M326 150v28M302 172l16-10 14 8 16-6" stroke="#b5121b" stroke-width="3" fill="none"/>`,'Ema and a tourist with a map by a signpost'),
  bar: () => svg(bg('#3a2340','#6b3a26')+`<path d="M150 58h230M150 104h230" stroke="#8a5434" stroke-width="7"/>${[[164,'#3f8a5a'],[194,'#c8902e'],[224,'#8d2f3f'],[304,'#c8902e'],[334,'#3f8a5a'],[362,'#8d2f3f']].map(([x,c])=>`<path d="M${x} 54V32l5-6V16h8v10l5 6v22z" fill="${c}"/>`).join('')}${[168,196,320,348].map(x=>`<path d="M${x} 78h20l-3 22h-14z" fill="#cfe3ea" opacity=".75"/>`).join('')}<path d="M80 0v18" stroke="#ffd98a" stroke-width="3"/><path d="M56 40q24-44 48 0z" fill="#ffd98a"/>`+ema(80,94)+face(262,92,'#2f2a33','#e9e2d6')+`<path d="M0 156h400v44H0z" fill="#96562f"/><path d="M0 156h400v8H0z" fill="#c27a45"/><path d="M150 118h28v40h-28z" fill="#eda927"/><path d="M178 126h10v22h-10" fill="none" stroke="#f7dfa2" stroke-width="5"/><path d="M147 118q2-12 11-9 6-8 13 0 11-1 10 9z" fill="#fff"/><path d="M200 116h26q0 24-13 24t-13-24z" fill="#f6eeb4"/><path d="M213 140v16M204 157h18" stroke="#e8e2ee" stroke-width="3"/>`,'Ema at a bar with a beer and a glass of wine'),
  party: () => svg(bg('#ffc9b5','#b8636b')+`<path d="M0 14q100 40 200 6t200 0" fill="none" stroke="#8d3a4a" stroke-width="2"/>${[[24,24],[74,34],[124,34],[176,25],[232,14],[284,16],[336,21]].map(([x,y],i)=>`<path d="M${x} ${y}h26l-13 24z" fill="${['#1f7a8c','#f0b429','#b5121b'][i%3]}"/>`).join('')}`+ema(80,104)+face(310,104,'#e0b25a','#5a8f4e')+`<ellipse cx="196" cy="172" rx="70" ry="10" fill="#fff"/><path d="M146 132h100v38H146z" fill="#fff3dc"/><path d="M146 132h100v12q-12 12-25 0-12 12-25 0-12 12-25 0-12 12-25 0z" fill="#d8323a"/>${[172,196,220].map(x=>`<path d="M${x} 132v-20" stroke="#1f7a8c" stroke-width="5"/><path d="M${x} 96q8 9 0 15-8-6 0-15z" fill="#f0a020"/>`).join('')}`,'A birthday party with cake and candles'),
  train: () => svg(bg('#a8c4dd','#8b8790')+`<path d="M0 0h400v22H0z" fill="#4d5b66"/><path d="M60 22v132M356 22v132" stroke="#4d5b66" stroke-width="7"/><path d="M140 150V72q0-20 22-20h238v98z" fill="#1f5fa8"/><path d="M140 118h260v14H140z" fill="#fff"/>${[218,274,330].map(x=>`<rect x="${x}" y="68" width="42" height="36" rx="5" fill="#ffe9b8"/>`).join('')}<path d="M152 104V76q0-10 12-10h32v38z" fill="#ffe9b8"/><circle cx="158" cy="125" r="5" fill="#ffd34d"/><path d="M130 158h270" stroke="#3b3440" stroke-width="6"/><circle cx="106" cy="54" r="18" fill="#fff" stroke="#3b3440" stroke-width="4"/><path d="M106 43v11l8 5" stroke="#3b3440" stroke-width="3" fill="none"/>`+ema(76,112)+`<rect x="112" y="162" width="34" height="38" rx="5" fill="#b5121b"/><path d="M121 162v-14h16v14" fill="none" stroke="#5a2a30" stroke-width="4"/>`,'Ema on a platform beside a train'),
  hotel: () => svg(bg('#e7d3c0','#7d4b3a')+`<rect x="176" y="20" width="206" height="66" rx="6" fill="#7a3b2e"/>${[0,1,2,3,4].map(i=>`<path d="M${198+i*40} 34v10" stroke="#f3d9a4" stroke-width="3"/><circle cx="${198+i*40}" cy="50" r="7" fill="none" stroke="#ffd34d" stroke-width="4"/><path d="M${198+i*40} 57v16h6" stroke="#ffd34d" stroke-width="4" fill="none"/>`).join('')}`+face(290,102,'#33272b','#2f4a6d')+`<path d="M170 148h230v52H170z" fill="#a5623f"/><path d="M170 148h230v9H170z" fill="#d79a68"/><path d="M216 148a16 16 0 0132 0z" fill="#f0b429"/><circle cx="232" cy="130" r="4" fill="#f0b429"/>`+ema(86,100)+`<rect x="126" y="152" width="38" height="48" rx="6" fill="#d9682e"/><path d="M136 152v-18h18v18" fill="none" stroke="#5a2a30" stroke-width="4"/>`,'Ema checking in at a hotel desk'),
  retail: () => svg(bg('#dfe7d2','#9a7b5a')+`<path d="M150 34h230" stroke="#5b4a3f" stroke-width="6"/><path d="M158 34v122M372 34v122" stroke="#5b4a3f" stroke-width="5"/>${[[176,'#2f6fb0'],[226,'#4d8a57'],[322,'#d8a02e']].map(([x,c])=>`<path d="M${x+18} 34v10" stroke="#5b4a3f" stroke-width="3"/><path d="M${x} 58l12-12h14l12 12-8 10-5-4v40H${x+13-5}V64l-4 4z" fill="${c}"/>`).join('')}`+ema(82,100)+face(292,104,'#c98a3a','#8d4e7d')+`<path d="M204 124h40v46h-40z" fill="#fff"/><path d="M213 124q0-14 11-14t11 14" fill="none" stroke="#b5121b" stroke-width="4"/><path d="M204 142h40" stroke="#b5121b" stroke-width="7"/>`,'Ema helping a customer in a clothes shop'),
  service: () => svg(bg('#cdd9ee','#6d6a86')+`<rect x="196" y="38" width="150" height="96" rx="9" fill="#2b3350"/><rect x="206" y="48" width="130" height="76" fill="#eaf1fb"/><path d="M262 134h18v16h-18z" fill="#2b3350"/><path d="M246 78l26-12 26 12v26l-26 12-26-12z" fill="#c98f55"/><path d="M246 78l26 12 26-12M272 90v26" stroke="#8d5a2c" stroke-width="3" fill="none"/><path d="M0 150h400v50H0z" fill="#a56a43"/><path d="M0 150h400v8H0z" fill="#cf9565"/>`+ema(110,86)+`<path d="M83 86a27 27 0 0154 0" fill="none" stroke="#2b3350" stroke-width="6"/><rect x="77" y="82" width="12" height="20" rx="6" fill="#b5121b"/><rect x="131" y="82" width="12" height="20" rx="6" fill="#b5121b"/><path d="M137 102q0 12-18 11" fill="none" stroke="#2b3350" stroke-width="4"/><path d="M0 164h400v36H0z" fill="#a56a43"/><rect x="190" y="164" width="90" height="12" rx="4" fill="#f2f0f2"/>`,'Ema wearing a headset at a customer service desk'),
  doctor: () => svg(bg('#cfe6dc','#7fa898')+`<rect x="180" y="26" width="60" height="60" rx="8" fill="#fff"/><path d="M210 38v36M192 56h36" stroke="#2c8a5a" stroke-width="11"/>`+ema(110,96)+`<path d="M88 82q22-14 46 0" stroke="#fff" stroke-width="9" fill="none"/>`+face(290,96,'#d3a24c','#fff')+`<path d="M274 134q0 30 16 30t16-30" stroke="#45505c" stroke-width="4" fill="none"/><circle cx="290" cy="166" r="6" fill="#45505c"/>`,'Ema at the doctor’s')
};
function TRAM(x, y, s) { return `<g transform="translate(${x} ${y}) scale(${s})"><path d="M150-34l26-24M200-34l-24-24M150-58h54" stroke="#3b3440" stroke-width="5" fill="none"/><rect y="-34" width="400" height="140" rx="22" fill="#c4161f"/><path d="M0 60h400v24a22 22 0 01-22 22H22A22 22 0 010 84z" fill="#8f0d15"/><rect x="0" y="50" width="400" height="10" fill="#fff3dc"/>${[22,92,232,302].map(a=>`<rect x="${a}" y="-18" width="58" height="56" rx="7" fill="#ffe9b8"/>`).join('')}<rect x="164" y="-18" width="54" height="116" rx="5" fill="#ffe9b8"/><path d="M191-18v116" stroke="#8f0d15" stroke-width="5"/><rect x="372" y="-18" width="28" height="56" rx="7" fill="#ffe9b8"/><circle cx="322" cy="12" r="11" fill="#f5c4a4"/><path d="M310 14q-2-22 13-20 16 0 13 24-6-14-13-14-6 2-13 10z" fill="#5b2b25"/><path d="M304 38q0-16 18-16t18 16z" fill="#1f7a8c"/><circle cx="388" cy="74" r="7" fill="#fff3dc"/><circle cx="80" cy="108" r="17" fill="#2a1520"/><circle cx="320" cy="108" r="17" fill="#2a1520"/><circle cx="80" cy="108" r="6" fill="#9a8b92"/><circle cx="320" cy="108" r="6" fill="#9a8b92"/></g>`; }
const HERO = () => { const spire=(x,y,w)=>`<path d="M${x} 250V${y}l${w/2}-${w*2} ${w/2} ${w*2}V250z"/>`;
  return `<svg viewBox="0 0 1000 340" preserveAspectRatio="xMidYMax slice" role="img" aria-label="A red tram passing Prague Castle"><circle cx="790" cy="80" r="42" fill="var(--win)"/><g fill="var(--far)"><path d="M0 260q200-90 480-80t520 60v100H0z"/><path d="M330 200v-46h330v60H330z"/>${spire(440,100,24)}${spire(474,100,24)}${spire(540,86,34)}<path d="M498 200v-70l22-18 22 18v70z"/></g><g fill="var(--near)"><path d="M0 340V210h60l30-34 30 34h40v-26l34-28 34 28v36h70v-24h60l26-30 26 30h70v34h60l34-38 34 38h70v-30h50l28-32 28 32v26h60v-22l36-30 36 30v24h44v132z"/>${spire(40,170,22)}${spire(880,150,28)}</g><g fill="var(--win)">${[70,180,205,300,420,520,600,730,850,930].map((x,i)=>`<rect x="${x}" y="${232+i%3*8}" width="11" height="17"/>`).join('')}</g><rect y="312" width="1000" height="28" fill="#3b2433"/><path d="M0 318h1000" stroke="#a98a96" stroke-width="3"/><path d="M0 146h1000" stroke="var(--near)" stroke-width="2"/><g class="tram">${TRAM(300,204,.92)}</g></svg>`; };

/* ---------- views ---------- */
function route() { const m = location.hash.match(/^#(u\d+)-(\w+)$/), l = m && LESSONS.find(x => x.id === m[1]);
  return l && STEPS.some(s => s[0] === m[2]) ? { l, step:m[2] } : { page: { '#words':'words', '#casual':'casual' }[location.hash] || 'home' }; }
const nextStep = l => (STEPS.find(s => !P.done[l.id+'-'+s[0]]) || STEPS[0])[0];
let S = {};
function render(focus) {
  const r = route(); app.innerHTML = r.l ? lesson(r) : r.page === 'words' ? wordsPage() : r.page === 'casual' ? casualPage() : home();
  if (focus) app.querySelector('h1')?.focus({ preventScroll:true });
}
function go() { stop(); glossEl.hidden = true; const r = route(); S = { i:0, picked:[], log:[], all:false };
  if (r.l && voices) load(r.l.id).catch(() => {});
  if (r.step === 'listen') setupListen(r.l);
  if (r.step === 'write' || r.step === 'say') S.back = earlierPhrase(r.l);
  render(true); scrollTo(0,0); }

// Whole days between today and the trip, and a pace that finishes three weeks early
function tripLine() {
  const m = /^(\d{4})-(\d\d)-(\d\d)$/.exec(P.trip), now = new Date(); if (!m) return 'Set your trip date and you’ll get a pace to aim for.';
  const days = Math.round((Date.UTC(m[1], m[2]-1, m[3]) - Date.UTC(now.getFullYear(), now.getMonth(), now.getDate())) / 864e5);
  const left = LESSONS.length*STEPS.length - LESSONS.flatMap(l => STEPS.filter(s => P.done[l.id+'-'+s[0]])).length;
  if (days < 0) return 'Hope Prague was wonderful. Every stop is still here to replay.';
  if (!days) return 'It’s today. Šťastnou cestu!';
  const d = `<b>${days} day${days>1?'s':''} until Prague.</b> `;
  if (!left) return d + 'You’ve finished every stop. Keep replaying conversations to stay quick.';
  const n = Math.max(1, Math.ceil(left / Math.max(1, (days - 21) / 7)));
  return d + `${left} short part${left>1?'s':''} to go: ${n} a week gets you there${days>28?' with three weeks to spare':''}.`;
}
const anyScene = () => { const d = LESSONS.filter(l => P.done[l.id+'-scene']); const p = d.length ? d : [LESSONS[0]]; return p[Math.floor(Math.random()*p.length)].id; };
function home() {
  const cur = LESSONS.find(l => STEPS.some(s => !P.done[l.id+'-'+s[0]])) || LESSONS[0], fresh = !Object.keys(P.done).length;
  return `<div class="hero"><div class="wrap"><h1 tabindex="-1">Czech with Ema</h1><p>Ema has just moved to Prague. Learn Czech by living her first weeks with her.</p>
  <div class="row"><a class="btn main" href="#${cur.id}-${nextStep(cur)}">${fresh?'Start with':'Continue:'} ${cur.en[0].toLowerCase()+cur.en.slice(1)}</a><button class="btn" data-do="chat">Random conversation</button><a class="btn" href="#casual">Casual Czech</a><a class="btn" href="#words">Words you looked up</a></div></div>${HERO()}</div>
  <div class="wrap"><div class="trip"><p id="tripline">${tripLine()}</p><label>Trip date <input type="date" id="trip" value="${esc(P.trip)}"></label></div>${offline?`<p id="off" class="soft small ${offline[0]}" role="status">${offline[1]}</p>`:''}${voices&&!older?'':`<div class="note row"><p style="flex:1 1 300px">${older?'<b>There are new lines.</b> They use this device’s own Czech voice until you add the newest voice file. Your progress stays.':'<b>Add your recordings.</b> Choose your private voice file once and it stays on this device. Until then you’ll hear the device’s own Czech voice, if it has one.'}</p><label class="btn ${older?'':'main'}">${older?'Update':'Add'} recordings<input type="file" id="voices" class="vh"></label></div>`}<ol class="line">${LESSONS.map(l => { const n = STEPS.filter(s => P.done[l.id+'-'+s[0]]).length;
    return `<li class="${n===STEPS.length?'done':''}"><a class="stop" href="#${l.id}-${nextStep(l)}">${PICS[l.pic]().replace('class="pic"','')}<div><h2 lang="cs">${l.cs}</h2><p class="soft">${l.en}. ${l.place}.</p><span class="bar" role="img" aria-label="${n} of ${STEPS.length} parts done">${STEPS.map(s=>`<i class="${P.done[l.id+'-'+s[0]]?'on':''}"></i>`).join('')}</span></div></a></li>`; }).join('')}</ol>
  <p class="soft small" style="padding-bottom:40px">${OFFLINE?'This is your offline copy. Progress is kept in this browser.':'Going in order works best, but every stop is open.'} The voice is computer-generated.</p></div>`;
}
const casualRows = l => l.casual.map(([p, c, en, note, friends]) => `<div class="cas"><div class="row">${playBtn(c)}<div><div class="cz" lang="cs">${esc(c)}</div><span class="soft">${esc(en)}</span></div><span class="tag ${['','fr','rel'][friends]}">${['Fine with anyone','Friends only','Relaxed places'][friends]}</span></div><p class="small">${esc(note)}</p>${p?`<p class="small soft">Proper version: <button class="w" data-play="${esc(p)}" lang="cs">${esc(p)}</button></p>`:''}</div>`).join('');
function casualPage() {
  return `<header><div class="wrap"><a href="#home">All stops</a></div></header><main class="wrap narrow"><h1 tabindex="-1">Casual Czech</h1><p class="soft">Learn the proper version in each lesson first. These are the relaxed ones you’ll hear around you. “Relaxed places” means cafés, pubs and friendly shops. If you’re not sure, the proper version is always safe.</p>
  ${LESSONS.map(l => `<h2 style="margin-top:30px">${l.en}</h2>${casualRows(l)}`).join('')}</main>`;
}
function wordsPage() {
  const w = Object.entries(P.words).sort((a,b) => b[1].t - a[1].t);
  return `<header><div class="wrap"><a href="#home">All stops</a></div></header><main class="wrap narrow"><h1 tabindex="-1">Words you looked up</h1><p class="soft">Each one stays in the sentence where you met it. Play it, and see if it makes sense now.</p>
  ${w.map(([k,x]) => { const l = LESSONS.find(l => l.id === x.u), s = l?.story[x.i]; return s && CLIPS['w:'+k] ? `<div class="word">${playBtn(plain(s[1]))}<div><div class="cz" lang="cs">${words(s[1]).map(q => bare(q[0])===k?`<mark>${esc(q[0])}</mark>`:esc(q[0])).join(' ')}</div><details class="soft"><summary>Show meaning</summary><b>${esc(k)}</b>: ${esc((words(s[1]).find(q=>bare(q[0])===k)||[])[1]||'')}. ${esc(s[2])}</details></div></div>`:''; }).join('') || '<div class="note">Nothing here yet. When you tap a word in a story, it’s saved here.</div>'}</main>`;
}
function lesson({ l, step }) {
  const body = { listen:vListen, story:vStory, scene:vScene, pattern:vPattern, write:vWrite, say:vSay }[step](l);
  return `<header><div class="wrap"><a href="#home">All stops</a><b lang="cs">${l.cs}</b></div></header><nav class="steps" aria-label="Parts of this lesson"><div class="wrap narrow">${STEPS.map(s => `<a href="#${l.id}-${s[0]}" ${s[0]===step?'aria-current="page"':''}>${s[1]}${P.done[l.id+'-'+s[0]]?' ✓':''}</a>`).join('')}</div></nav><main class="wrap narrow">${body}</main>`;
}
const slowBtn = () => `<button class="btn" data-do="slow" aria-pressed="${slow}">Slower</button>`;
const nextLink = (l, step) => { const i = STEPS.findIndex(s => s[0]===step), n = STEPS[i+1], nl = LESSONS[LESSONS.indexOf(l)+1];
  return n ? `<a class="btn main" href="#${l.id}-${n[0]}">Next: ${n[1].toLowerCase()}</a>` : nl ? `<a class="btn main" href="#${nl.id}-listen">Next stop: ${nl.en.toLowerCase()}</a>` : `<a class="btn main" href="#home">Back to all stops</a>`; };
const shuffle = a => { a = [...a]; for (let i = a.length-1; i > 0; i--) { const j = Math.floor(Math.random()*(i+1)); [a[i],a[j]] = [a[j],a[i]]; } return a; };

// Earlier phrases come back: one from the stop before, others from anywhere earlier
const pick = a => a[Math.floor(Math.random()*a.length)];
function earlierPhrase(l) {
  const n = LESSONS.indexOf(l), own = l.say.map(s => s[0]);
  const from = LESSONS.slice(0, n).flatMap(x => x.say).filter(s => !own.includes(s[0]) && s[0].split(' ').length > 1);
  return from.length ? pick(from) : null;
}
// Listen: hear a line with no text, choose the meaning. Two lines return from earlier lessons.
function setupListen(l) {
  const n = LESSONS.indexOf(l), q = l.listen.map(i => [l, i]);
  if (n) { const p = LESSONS[n-1]; q.unshift([p, pick(p.listen)]); }
  if (n > 1) { const p = LESSONS[Math.floor(Math.random()*(n-1))]; q.splice(3, 0, [p, pick(p.listen)]); }
  S.q = q.map(([u,i]) => { const s = u.story[i]; return { s, old:u!==l, opts:shuffle([s[2], ...shuffle([...new Set(u.story.map(x=>x[2]))].filter(x=>x!==s[2])).slice(0,2)]) }; });
}
function vListen(l) {
  if (S.i >= S.q.length) return `<h1 tabindex="-1">Your ears are warmed up</h1><p>Now read the whole story. You already know how some of it sounds.</p>${PICS[l.pic]()}${nextLink(l,'listen')}`;
  const q = S.q[S.i], done = S.picked.includes(q.s[2]), k = plain(q.s[1]), clue = words(q.s[1]).filter(w=>bare(w[0])!=='ema').sort((a,b)=>bare(b[0]).length-bare(a[0]).length)[0];
  return `<h1 tabindex="-1">What do you hear?</h1><p class="soft">Line ${S.i+1} of ${S.q.length}.${q.old?' This one is from an earlier stop.':''} Play it as often as you like. Catching one word is enough to guess.</p>
  ${playBtn(k,'big')}<div class="row" style="justify-content:center">${slowBtn()}<button class="btn" data-do="clue">Give me a clue</button></div>
  ${S.clue&&!done?`<div class="note">Listen for <b lang="cs">${esc(bare(clue[0]))}</b>: ${esc(clue[1])}.</div>`:''}
  <div class="opts">${q.opts.map((o,i)=>`<button class="opt ${S.picked.includes(o)?(o===q.s[2]?'yes':'no'):''}" data-hear="${i}" ${done||S.picked.includes(o)?'disabled':''}>${esc(o)}</button>`).join('')}</div>
  ${done?`<div class="note yes"><div class="cz" lang="cs">${esc(k)}</div></div><button class="btn main" data-do="hearnext">${S.i+1<S.q.length?'Next line':'Finish listening'}</button>`:S.picked.length?'<p role="status">Not that one. Listen again.</p>':''}`;
}
function vStory(l) {
  return `<h1 tabindex="-1" lang="cs">${l.cs}</h1><p class="soft">Tap any word to hear it and see what it means here.</p>${PICS[l.pic]()}
  <div class="row"><button class="btn main" data-do="playall">Play the story</button>${slowBtn()}<button class="btn" data-do="english" aria-pressed="${!!S.en}">Show English</button></div>
  <div style="margin:14px 0 24px">${l.story.map((s,i)=>`<div class="ln" data-line="${i}">${playBtn(plain(s[1]))}<div>${s[0]?`<b class="small soft" lang="cs">${s[0]}</b>`:''}<div class="cz" lang="cs">${words(s[1]).map((w,j)=>`<button class="w" data-w="${i}-${j}">${esc(w[0])}</button>`).join(' ')}</div>${S.en?`<p class="soft">${esc(s[2])}</p>`:''}</div></div>`).join('')}</div>${nextLink(l,'story')}`;
}
function vScene(l) {
  const sc = l.scene, t = sc.turns[S.i], over = !t;
  if (t && !S.order) S.order = shuffle(t[2]);
  return `<h1 tabindex="-1">${l.place}</h1><p class="soft">${sc.set} Choose what to say. Often more than one reply fits.</p>
  <div class="talk"><b class="small soft" lang="cs">${sc.who}</b>${S.log.map(b=>`<div class="b ${b.me?'me':''}"><div class="row">${playBtn(b.cs)}<div><div lang="cs" class="cz">${esc(b.cs)}</div><div class="small">${esc(b.en)}</div></div></div></div>`).join('')}
  ${t?`<div class="b"><div class="row">${playBtn(t[0])}<div><div lang="cs" class="cz">${esc(t[0])}</div>${S.show||S.ok?`<div class="small">${esc(t[1])}</div>`:'<button class="w small" data-do="show">What does that mean?</button>'}</div></div></div>`:''}</div>
  ${over?`<div class="note yes"><b>You got through a whole conversation in Czech.</b> Play it again and try the other replies.</div><div class="row">${nextLink(l,'scene')}<button class="btn" data-do="again">Play again</button></div>`:`
  <div class="opts">${S.order.map((o,i)=>`<button class="opt ${S.picked.includes(o[0])?(o[2]?'yes':'no'):''}" data-reply="${i}" ${S.ok||S.picked.includes(o[0])?'disabled':''}><span lang="cs" class="cz">${esc(o[0])}</span>${S.picked.includes(o[0])?`<br><span class="small">${esc(o[1])}</span>`:''}</button>`).join('')}</div>
  ${S.note?`<div role="status" class="note ${S.ok?'yes':''}">${esc(S.note)}</div>`:''}${S.ok?'<button class="btn main" data-do="turn">Carry on</button>':''}`}`;
}
const marked = s => esc(s).replace(/\*(.+?)\*/g,'<mark>$1</mark>');
function vPattern(l) {
  const p = l.pattern, solved = S.picked.includes(p.a), c = p.checks[S.i], full = c && c[0].replace('___', c[2][c[3]]);
  return `<h1 tabindex="-1">${solved?p.title:'What do you notice?'}</h1><p class="soft">Play these and look at what changes.</p>
  <ul class="pat">${p.rows.map(r=>`<li>${playBtn(r[0].replace(/\*/g,''))}<div><div class="cz" lang="cs">${marked(r[0])}</div><span class="soft">${esc(r[1])}</span></div></li>`).join('')}</ul>
  <h2>${esc(p.q)}</h2><div class="opts">${p.opts.map((o,i)=>`<button class="opt ${S.picked.includes(i)?(i===p.a?'yes':'no'):''}" data-pat="${i}" ${solved||S.picked.includes(i)?'disabled':''}>${esc(o)}</button>`).join('')}</div>
  ${!solved?(S.picked.length?'<p role="status">Have another look at the examples.</p>':''):`<div class="note">${esc(p.why)}</div>
  ${c?`<h2 style="margin-top:28px">Try it</h2><p class="soft">${esc(c[1])}</p><div class="cz" lang="cs" style="font-size:28px">${S.fit?esc(full):esc(c[0])}</div><div class="row" style="margin:14px 0">${c[2].map((o,i)=>`<button class="btn" lang="cs" data-fit="${i}" ${S.fit||S.bad?.includes(i)?'disabled':''}>${esc(o)}</button>`).join('')}</div>${S.fit?`<div class="row">${playBtn(full)}<button class="btn main" data-do="fitnext">${S.i+1<p.checks.length?'Next one':'Done'}</button></div>`:S.bad?.length?'<p role="status">Not quite. Check the examples above.</p>':''}`:`<div class="note yes"><b>You’ve got the pattern.</b> You’ll keep meeting it in the stories.</div>${nextLink(l,'pattern')}`}`}`;
}
// Write: fill three gaps, type what you hear, then write a sentence from English
const noAccents = s => bare(s).normalize('NFD').replace(/\p{M}/gu,'').replace(/\s+/g,' ');
const LETTERS = [...'áčďéěíňóřšťúůýž'];
function task(l) {
  const w = l.write, n = S.i, en = t => l.say.find(s => s[0] === t)[1];
  if (n < w.gaps.length) { const [i, a] = w.gaps[n], s = l.story[i], ws = words(s[1]), at = ws.findIndex(x => bare(x[0]) === a);
    return { kind:'gap', full:plain(s[1]), en:s[2], answer:ws[at][0].replace(/[.,!?:]/g,''), before:ws.slice(0,at).map(x=>x[0]).join(' '), after:(ws[at][0].match(/[.,!?:]+$/)||[''])[0]+' '+ws.slice(at+1).map(x=>x[0]).join(' ') }; }
  if (n === w.gaps.length) return { kind:'hear', full:w.hear, en:en(w.hear), answer:w.hear };
  if (n === w.gaps.length + 1) return { kind:'build', full:w.build, en:en(w.build), answer:w.build };
  if (n === w.gaps.length + 2 && S.back) return { kind:'build', old:true, full:S.back[0], en:S.back[1], answer:S.back[0] };
}
const clueFor = a => a.split(' ').map(x => x.replace(/\p{L}+/gu, m => m[0] + ' _'.repeat(m.length-1))).join('   ');
function vWrite(l) {
  const t = task(l), total = l.write.gaps.length + 2 + (S.back ? 1 : 0);
  if (!t) return `<h1 tabindex="-1">Nicely written</h1><p>You’ve written real sentences from this stop. Next, say them out loud.</p>${PICS[l.pic]()}${nextLink(l,'write')}`;
  const [title, help] = { gap:['Fill in the missing word','Play the line if you’re not sure.'], hear:['Write what you hear','Play it as often as you like.'], build:['Write it in Czech', t.old ? 'This one is from an earlier stop.' : 'You’ve met this sentence before. Take your time.'] }[t.kind];
  const box = `<input id="answer" class="${t.kind}" lang="cs" autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false" aria-label="Your answer" value="${esc(S.val||'')}" ${S.right?'readonly':''} style="${t.kind==='gap'?`width:${t.answer.length+4}ch`:''}">`;
  return `<h1 tabindex="-1">${title}</h1><p class="soft">${S.i+1} of ${total}. ${help} Missing accents are fine.</p>
  <form id="write">${t.kind==='gap'?`<div class="row" style="flex-wrap:nowrap;margin:22px 0 6px">${playBtn(t.full)}<div class="cz" lang="cs" style="font-size:26px">${esc(t.before)} ${box}${esc(t.after)}</div></div><p class="soft">${esc(t.en)}</p>`
    : t.kind==='hear' ? `${playBtn(t.full,'big')}${box}` : `<h2 style="margin:22px 0 12px">“${esc(t.en)}”</h2>${box}`}
  ${S.right?'':`<div class="keys" role="group" aria-label="Czech letters">${LETTERS.map(c=>`<button type="button" class="btn" data-letter="${c}" lang="cs">${c}</button>`).join('')}</div>
  <div class="row"><button class="btn main">Check</button>${t.kind==='hear'?slowBtn().replace('<button','<button type="button"'):''}<button type="button" class="btn" data-do="wclue">Give me a clue</button>${S.miss?'<button type="button" class="btn" data-do="wshow">Show me</button>':''}</div>`}</form>
  ${S.clue&&!S.right?`<div class="note cz" lang="cs">${esc(clueFor(t.answer))}</div>`:''}
  <div role="status">${S.right?`<div class="note yes"><b>${S.right==='exact'?'Exactly right.':S.right==='accents'?'Right! Here it is with its accents.':'Here it is. You’ll meet it again.'}</b><div class="row" style="flex-wrap:nowrap;margin-top:8px">${t.kind==='gap'?'':playBtn(t.full)}<div><div class="cz" lang="cs">${esc(t.full)}</div>${t.kind==='gap'?'':esc(t.en)}</div></div></div>`:S.fb?`<div class="note">${S.fb}</div>`:''}</div>
  ${S.right?`<button class="btn main" data-do="wnext">${S.i+1<total?'Next':'Finish writing'}</button>`:''}`;
}
function checkWriting(l) {
  const t = task(l), v = document.getElementById('answer').value; S.val = v; if (!bare(v)) return;
  if (bare(v).replace(/\s+/g,' ') === bare(t.answer)) S.right = 'exact';
  else if (noAccents(v) === noAccents(t.answer)) S.right = 'accents';
  else { S.miss = true; const got = noAccents(v).split(' '), want = t.answer.split(' '), hit = want.filter(x => got.includes(noAccents(x)));
    S.fb = t.kind === 'gap' ? 'Not that word. Play the line and listen for it.' : hit.length ? `You have <b lang="cs">${hit.map(x => esc(x.replace(/[.,!?:]/g,''))).join(', ')}</b>. ${t.kind==='build'?'There can be other ways to say this, but try the one from the lesson.':'Listen again for the rest.'}` : 'Not yet. Try a clue.'; }
  if (S.right) play(t.full); render();
  const a = document.getElementById('answer'); if (S.right) app.querySelector('[data-do=wnext]').focus(); else { a.focus(); a.select(); }
}
const Rec = OFFLINE ? null : window.SpeechRecognition || window.webkitSpeechRecognition; let recOff = !Rec, rec = null;
const sayList = l => S.back ? [...l.say, S.back] : l.say;
function vSay(l) {
  const list = sayList(l), s = list[S.i];
  if (!s) return `<h1 tabindex="-1">Stop complete</h1><p>You’ve heard it, read it, used it, written it and said it.</p>${PICS[l.pic]()}<h2>How people really say it</h2><p class="soft">You know the proper versions now. These are the relaxed ones.</p>${casualRows(l)}<div style="margin-top:24px">${nextLink(l,'say')}</div>`;
  return `<h1 tabindex="-1">Say it out loud</h1><p class="soft">Phrase ${S.i+1} of ${list.length}.${s===S.back?' This one is from an earlier stop.':''} Listen, then say it along with the voice, then on your own.</p>
  ${playBtn(s[0],'big')}<div style="text-align:center"><div class="cz" lang="cs" style="font-size:28px">${esc(s[0])}</div><p class="soft" style="margin:4px auto 16px">${esc(s[1])}</p></div>
  <div class="row" style="justify-content:center">${slowBtn()}${recOff?'':`<button class="btn" data-do="mic" ${S.live?'disabled':''}>${S.live?'Listening…':'Check my speech'}</button>`}<button class="btn main" data-do="saynext">I said it</button></div>
  ${S.heard?`<div class="note" role="status"><p>${S.hit===S.heard.length?'Every word came through.':S.hit?`${S.hit} of ${S.heard.length} words came through. The red ones are worth another try.`:'It didn’t catch that. Try once more, a little slower.'}</p><div class="said" lang="cs">${S.heard.map(w=>w[1]?esc(w[0]):`<b>${esc(w[0])}</b>`).join(' ')}</div></div>`:''}
  ${recOff?`<p class="soft small" style="margin:18px auto;text-align:center">${OFFLINE?'Speech checking needs the online version.':'Speech checking isn’t available here. It works best in Chrome or Safari.'} Saying it aloud still counts.</p>`:''}`;
}
function listenToMe(s) {
  stop(); rec = new Rec(); rec.lang = 'cs-CZ'; rec.maxAlternatives = 3; const me = S; S.live = true; S.heard = null; render();
  const up = () => { if (S === me) render(); };
  rec.onresult = e => { const want = s.split(' '); let best = null;
    for (const a of e.results[0]) { const got = bare(a.transcript).split(/\s+/), h = want.map(w => { const i = got.indexOf(bare(w)); if (i >= 0) got.splice(i,1); return [w, i >= 0]; }), n = h.filter(x=>x[1]).length; if (!best || n > best.n) best = { h, n }; }
    me.heard = best.h; me.hit = best.n; };
  rec.onerror = e => { if (e.error === 'no-speech') toast('I didn’t hear anything. Try again.'); else if (e.error === 'network') toast('Speech checking needs a connection.'); else if (e.error !== 'aborted') recOff = true; };
  rec.onend = () => { me.live = false; up(); };
  try { rec.start(); } catch { recOff = true; me.live = false; render(); }
}

/* ---------- clicks ---------- */
async function playAll(l, me) { for (let i = 0; i < l.story.length; i++) { if (S !== me) return;
  document.querySelectorAll('.ln').forEach((e,j) => e.classList.toggle('now', i===j)); document.querySelector('.ln.now')?.scrollIntoView({ block:'nearest' });
  if (!await play(plain(l.story[i][1]))) { document.querySelectorAll('.ln.now').forEach(e=>e.classList.remove('now')); return; } }
  document.querySelectorAll('.ln.now').forEach(e=>e.classList.remove('now')); finish(l.id,'story'); }
app.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return; const d = b.dataset, { l, step } = route();
  if (d.play) { play(d.play); return; }
  if (d.w) { const [i,j] = d.w.split('-').map(Number), w = words(l.story[i][1])[j], k = bare(w[0]);
    document.querySelectorAll('.w.on').forEach(x=>x.classList.remove('on')); b.classList.add('on'); toast(`<b lang="cs">${esc(w[0].replace(/[.,!?:]/g,''))}</b>: ${esc(w[1])}`); play('w:'+k);
    P.words[k] = { u:l.id, i, t:Date.now() }; save(); return; }
  if (d.hear) { const q = S.q[S.i], o = q.opts[d.hear]; S.picked.push(o); if (o === q.s[2] || S.picked.length > 1) play(plain(q.s[1])); render(); return; }
  if (d.reply) { const o = S.order[d.reply]; S.picked.push(o[0]); S.note = o[3]; if (o[2]) S.ok = o; play(o[0]); render(); return; }
  if (d.pat) { S.picked.push(+d.pat); render(); return; }
  if (d.fit) { const c = l.pattern.checks[S.i]; if (+d.fit === c[3]) { S.fit = true; play(c[0].replace('___', c[2][c[3]])); } else (S.bad ||= []).push(+d.fit); render(); return; }
  if (d.letter) { const a = document.getElementById('answer'), at = a.selectionStart ?? a.value.length; a.setRangeText(d.letter, at, a.selectionEnd ?? at, 'end'); S.val = a.value; a.focus(); return; }
  switch (d.do) {
    case 'wclue': S.val = document.getElementById('answer').value; S.clue = true; break;
    case 'wshow': S.right = 'shown'; S.val = task(l).answer; play(task(l).full); break;
    case 'wnext': S.i++; S.val = ''; S.right = S.miss = S.fb = S.clue = null; if (!task(l)) finish(l.id,'write'); else if (task(l).kind === 'hear') play(task(l).full); break;
    case 'chat': location.hash = anyScene()+'-scene'; return;
    case 'slow': slow = !slow; document.querySelectorAll('[data-do=slow]').forEach(x=>x.setAttribute('aria-pressed',slow)); return;
    case 'clue': S.clue = true; break;
    case 'hearnext': S.i++; S.picked = []; S.clue = false; if (S.i >= S.q.length) finish(l.id,'listen'); else play(plain(S.q[S.i].s[1])); break;
    case 'english': S.en = !S.en; break;
    case 'playall': playAll(l, S); return;
    case 'show': S.show = true; break;
    case 'turn': { const t = l.scene.turns[S.i]; S.log.push({cs:t[0],en:t[1]},{cs:S.ok[0],en:S.ok[1],me:1}); S.i++; S.picked=[]; S.ok=S.note=S.show=S.order=null;
      const n = l.scene.turns[S.i]; if (n) play(n[0]); else finish(l.id,'scene'); break; }
    case 'again': go(); return;
    case 'fitnext': S.i++; S.fit = false; S.bad = null; if (S.i >= l.pattern.checks.length) finish(l.id,'pattern'); break;
    case 'mic': listenToMe(sayList(l)[S.i][0]); return;
    case 'saynext': if (rec) { try { rec.abort(); } catch {} } S.i++; S.heard = null; if (S.i >= sayList(l).length) finish(l.id,'say'); else play(sayList(l)[S.i][0]); break;
    default: return;
  }
  render(['hearnext','turn','fitnext','saynext','wnext'].includes(d.do));
});
// Moving on from the story counts as having read it
app.addEventListener('click', e => { const a = e.target.closest('a.btn.main'), r = route(); if (a && r.step === 'story') finish(r.l.id,'story'); });
app.addEventListener('change', e => { if (e.target.id === 'voices') { if (e.target.files[0]) addVoices(e.target.files[0]); return; } if (e.target.id !== 'trip') return; P.trip = e.target.value; P.tripSet = Date.now(); save(); document.getElementById('tripline').innerHTML = tripLine(); });
app.addEventListener('submit', e => { e.preventDefault(); if (e.target.id === 'write' && !S.right) checkWriting(route().l); });
// Keep the keyboard open when a letter button is tapped
app.addEventListener('pointerdown', e => { if (e.target.closest('[data-letter]')) e.preventDefault(); });
addEventListener('hashchange', go);
go(); keepCopy(); findVoices().catch(() => {});
}
