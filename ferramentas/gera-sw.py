"""Refaz o sw.js com a lista de arquivos e uma versão nova. Rode depois de cada mudança: python3 ferramentas/gera-sw.py"""
import hashlib,json,pathlib
r=pathlib.Path(__file__).resolve().parent.parent
arqs=['index.html','local.js','manifest.webmanifest']+sorted(str(p.relative_to(r)) for g in('icone-*.png','fontes/*.woff2','exercicios/*.webp') for p in r.glob(g))
v=hashlib.sha256(b''.join((r/a).read_bytes() for a in arqs)).hexdigest()[:10]
(r/'sw.js').write_text(f"""// Deixa o app funcionando sem internet. Arquivo gerado por ferramentas/gera-sw.py.
const V='treino-{v}',A={json.dumps(['./']+arqs)};
self.addEventListener('install',e=>e.waitUntil(caches.open(V).then(c=>c.addAll(A.map(u=>new Request(u,{{cache:'reload'}})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('treino-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;e.respondWith(caches.open(V).then(c=>c.match(e.request,{{ignoreSearch:true}})).then(r=>r||fetch(e.request)))}});
""")
print(v,len(arqs),'arquivos')
