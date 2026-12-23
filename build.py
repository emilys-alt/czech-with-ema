"""Rebuilds audio (macOS voice Zuzana), the hosted site and the single offline file.
Usage: python3 build.py [audio]   ("audio" re-records every clip)"""
import hashlib, re, subprocess, json, wave, array, os, sys, tempfile, base64, shutil
from concurrent.futures import ThreadPoolExecutor
R=16000
os.chdir(os.path.dirname(os.path.abspath(__file__)))
texts=json.loads(subprocess.check_output(['node','-e','''
const {LESSONS,words,plain,bare}=require("./docs/lessons.js");const seen=new Set,out={};
for(const l of LESSONS){const o=out[l.id]=[];const add=(k,t,w)=>{if(!seen.has(k)){seen.add(k);o.push([k,t,w])}};
 for(const s of l.story){add(plain(s[1]),plain(s[1]),0);for(const [w] of words(s[1])) add("w:"+bare(w),bare(w),1)}
 for(const t of l.scene.turns){add(t[0],t[0],0);for(const o of t[2])add(o[0],o[0],0)}
 for(const r of l.pattern.rows){const t=r[0].replace(/\\*/g,"");add(t,t,0)}
 for(const c of l.pattern.checks){const t=c[0].replace("___",c[2][c[3]]);add(t,t,0)}
 for(const s of l.say)add(s[0],s[0],0)}
console.log(JSON.stringify(out))''']))
def clip(job):
    k,t,w=job
    f=tempfile.mktemp('.wav')
    subprocess.run(['say','-v','Zuzana','-r','130' if w else '145','-o',f,f'--data-format=LEI16@{R}',t],check=True)
    with wave.open(f) as h: a=array.array('h',h.readframes(h.getnframes()))
    os.remove(f)
    loud=[i for i in range(0,len(a),80) if max(map(abs,a[i:i+80]))>250]
    if not loud: raise SystemExit('silent clip: '+t)
    return k,a[max(0,loud[0]-800):loud[-1]+2000]
load=lambda: json.loads(open('docs/clips.js').read().split('CLIPS = ')[1].rstrip(';\n'))
os.makedirs('private-audio',exist_ok=True)
idx={} if 'audio' in sys.argv or not os.path.exists('docs/clips.js') else load()
for u,jobs in texts.items():  # only records lines that have no clip yet
    todo=[j for j in jobs if j[0] not in idx]
    if not todo: continue
    path=f'private-audio/{u}.wav'; buf=array.array('h')
    if os.path.exists(path) and any(v[0]==u for v in idx.values()):
        with wave.open(path) as h: buf.frombytes(h.readframes(h.getnframes()))
    with ThreadPoolExecutor(6) as ex:
        for k,a in ex.map(clip,todo):
            idx[k]=[u,len(buf)*2,len(a)*2]; buf.extend(a)
    with wave.open(path,'wb') as h:
        h.setnchannels(1);h.setsampwidth(2);h.setframerate(R);h.writeframes(buf.tobytes())
    print(u,'recorded',len(todo),'clips')
open('docs/clips.js','w').write('// Made by build.py: text -> [audio file, byte offset, byte length]\nconst CLIPS = '+json.dumps(idx,ensure_ascii=False)+';\n')
idx=json.loads(open('docs/clips.js').read().split('CLIPS = ')[1].rstrip(';\n'))
missing=[j[0] for v in texts.values() for j in v if j[0] not in idx]
if missing: raise SystemExit('No audio for: '+str(missing))
ver=hashlib.sha256(b''.join(open(f'private-audio/{u}.wav','rb').read() for u in texts)).hexdigest()[:10]
open('docs/clips.js','w').write('// Made by build.py: text -> [recording, byte offset, byte length]. The recordings themselves are never published.\nconst VOICE_VERSION = '+json.dumps(ver)+';\nconst CLIPS = '+json.dumps(idx,ensure_ascii=False)+';\n')
# The private voice file: header length, header, then the recordings one after another
parts=[open(f'private-audio/{u}.wav','rb').read() for u in texts]
head=json.dumps({'ema':ver,'files':[[u,len(d)] for u,d in zip(texts,parts)]}).encode()
open('Ema voices (private).bin','wb').write(len(head).to_bytes(4,'little')+head+b''.join(parts))
html=re.sub('<!--pwa-->.*?<!--/pwa-->','',open('docs/index.html').read(),flags=re.S)
for n in ['lessons.js','clips.js','app.js']:
    html=html.replace(f'<script src="{n}"></script>','<script>\n'+open('docs/'+n).read()+'</script>')
data={u:base64.b64encode(open(f'private-audio/{u}.wav','rb').read()).decode() for u in texts}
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
