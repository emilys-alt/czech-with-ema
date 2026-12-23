"""Rebuilds audio (macOS voice Zuzana Premium), the hosted site and the single offline file.
Usage: python3 build.py [audio]   ("audio" re-records every clip)"""
import hashlib, re, subprocess, json, wave, array, os, sys, tempfile, base64, shutil
from concurrent.futures import ThreadPoolExecutor
R=24000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
texts=json.loads(subprocess.check_output(['node','-e','''
const {LESSONS,words,plain,bare}=require("./docs/lessons.js");const seen=new Set,out={};
for(const l of LESSONS){const o=out[l.id]=[];const add=(k,t,w)=>{if(!seen.has(k)){seen.add(k);o.push([k,t,w])}};
 for(const s of l.story){add(plain(s[1]),plain(s[1]),0);for(const [w] of words(s[1])) add("w:"+bare(w),bare(w),1)}
 for(const t of l.scene.turns){add(t[0],t[0],0);for(const o of t[2])add(o[0],o[0],0)}
 for(const r of l.pattern.rows){const t=r[0].replace(/\\*/g,"");add(t,t,0)}
 for(const c of l.pattern.checks){const t=c[0].replace("___",c[2][c[3]]);add(t,t,0)}
 for(const s of l.say)add(s[0],s[0],0);for(const c of l.casual)for(const t of [c[0],c[1]])if(t)add(t,t,0)}
console.log(JSON.stringify(out))''']))
VOICE='Zuzana (Premium)'   # download it in System Settings > Accessibility > Spoken Content
SPEED={'line':(145,95),'word':(130,90)}   # words per minute: normal, slow
CLIPDIR='private-audio/clips'; os.makedirs(CLIPDIR,exist_ok=True)
if VOICE not in subprocess.check_output(['say','-v','?'],text=True): raise SystemExit(VOICE+' is not installed on this Mac.')
def clip(text,rate):
    """Records one line, trims the silence and compresses it. Lines already recorded are reused."""
    out=f"{CLIPDIR}/{hashlib.sha256(f'{VOICE}|{rate}|{text}'.encode()).hexdigest()[:20]}.m4a"
    if not os.path.exists(out) or 'audio' in sys.argv:
        with tempfile.TemporaryDirectory() as d:
            subprocess.run(['say','-v',VOICE,'-r',str(rate),'-o',d+'/a.wav',f'--data-format=LEI16@{R}',text],check=True)
            with wave.open(d+'/a.wav') as h: a=array.array('h',h.readframes(h.getnframes()))
            step=R//200; loud=[i for i in range(0,len(a),step) if max(map(abs,a[i:i+step]))>250]
            if not loud: raise SystemExit('silent clip: '+text)
            with wave.open(d+'/b.wav','wb') as h:
                h.setnchannels(1);h.setsampwidth(2);h.setframerate(R);h.writeframes(a[max(0,loud[0]-R//20):loud[-1]+R//8].tobytes())
            subprocess.run(['afconvert',d+'/b.wav',d+'/b.m4a','-f','m4af','-d','aac','-b','48000'],check=True)
            shutil.move(d+'/b.m4a',out)
    return open(out,'rb').read()
jobs=[(u,k,t,r) for u,js in texts.items() for k,t,w in js for r in SPEED['word' if w else 'line']]
with ThreadPoolExecutor(8) as ex: made=list(ex.map(lambda j:clip(j[2],j[3]),jobs))
# The layout only ever grows at the end, so voice files people already have keep working.
# To start afresh (a new voice, say), move private-audio/layout.json away: everyone then needs the new file.
LAYOUT='private-audio/layout.json'
layout=json.load(open(LAYOUT)) if os.path.exists(LAYOUT) else {'version':None,'units':{}}
name=lambda t,r: hashlib.sha256(f'{VOICE}|{r}|{t}'.encode()).hexdigest()[:20]
placed={n for ns in layout['units'].values() for n in ns}
for u,k,t,r in jobs:
    ns=layout['units'].setdefault(u,[])
    if name(t,r) not in placed: ns.append(name(t,r)); placed.add(name(t,r))
data={}; where={}
for u,ns in layout['units'].items():
    data[u]=bytearray()
    for n in ns:
        d=open(f'{CLIPDIR}/{n}.m4a','rb').read(); where[n]=(u,len(data[u]),len(d)); data[u]+=d
idx={}
for u,k,t,r in jobs:
    w=where[name(t,r)]; idx.setdefault(k,[w[0]]).extend(w[1:])
print(len(idx),'lines and words, each at two speeds')
ver=layout['version']=layout['version'] or hashlib.sha256(b''.join(data.values())).hexdigest()[:10]
json.dump(layout,open(LAYOUT,'w'))
open('docs/clips.js','w').write('// Made by build.py: text -> [lesson, offset, length, slow offset, slow length]. The recordings themselves are never published.\nconst VOICE_VERSION = '+json.dumps(ver)+', VOICE_SIZES = '+json.dumps({u:len(d) for u,d in data.items()})+';\nconst CLIPS = '+json.dumps(idx,ensure_ascii=False)+';\n')
# The private voice file: header length, header, then the recordings one after another
head=json.dumps({'ema':ver,'files':[[u,len(d)] for u,d in data.items()]}).encode()
pack='Ema voices (private).bin'
open(pack,'wb').write(len(head).to_bytes(4,'little')+head+b''.join(data.values())); print(pack,round(os.path.getsize(pack)/1048576,1),'MB')
html=re.sub('<!--pwa-->.*?<!--/pwa-->','',open('docs/index.html').read(),flags=re.S)
for n in ['lessons.js','clips.js','app.js']:
    html=html.replace(f'<script src="{n}"></script>','<script>\n'+open('docs/'+n).read()+'</script>')
data={u:base64.b64encode(d).decode() for u,d in data.items()}
html=html.replace('<!--offline-->','<script>const OFFLINE_AUDIO='+json.dumps(data)+'</script>')
out='Czech with Ema (offline).html'
open(out,'w').write(html); print(out,os.path.getsize(out)//1048576,'MB')

# Service worker: a new version number whenever any file changes, so phones fetch the update
files=['index.html','lessons.js','clips.js','app.js','manifest.webmanifest','icon-180.png','icon-192.png','icon-512.png']
v=hashlib.sha256(b''.join(open('docs/'+f,'rb').read() for f in files)).hexdigest()[:10]
open('docs/sw.js','w').write("// Made by build.py. Saves the whole app on the device, then serves it from there.\nconst CACHE = 'ema-"+v+"', FILES = "+json.dumps(['./']+files)+""";
addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache:'reload' }))))));
addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k.startsWith('ema-') && k !== CACHE).map(k => caches.delete(k))))));
addEventListener('fetch', e => { if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(e.request, { ignoreSearch:true })).then(r => r || fetch(e.request))); });
""")
print('offline version',v)
