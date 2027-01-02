"""Refaz versao.js e sw.js com a lista de arquivos e uma versão nova. Rode depois de cada mudança: python3 ferramentas/gera-sw.py"""
import hashlib,json,pathlib,datetime
r=pathlib.Path(__file__).resolve().parent.parent
arqs=['index.html','entrada.html','entrada.js','personal.html','versao.js','atualiza.js','local.js','movimento.js','videos.js','boneco.js','analise.js','relatorio.js','perfil.js','conta.js','personal.js','agenda.js','qr.js','convite.html','aluno.html','aluno.js','aulas.js','atividades.js','assistente.js','sessao.js','fotos.js','nuvem.js','nuvem-config.js','nuvem-personal.js','privacidade.html','fogo.js','leitor.js','marca.svg','manifest.webmanifest','personal.webmanifest']+sorted(str(p.relative_to(r)) for g in('icone-*.png','fontes/*.woff2','exercicios/*.webp') for p in r.glob(g))
agora=datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=-3)))
(r/'versao.js').write_text(f"window.VERSAO='{agora:%d/%m/%Y %H:%M}';\n")
H={a:hashlib.sha256((r/a).read_bytes()).hexdigest()[:10] for a in arqs}
v=hashlib.sha256(json.dumps(H).encode()).hexdigest()[:10]
(r/'sw.js').write_text("""// Deixa o app funcionando sem internet. Arquivo gerado por ferramentas/gera-sw.py.
const V='treino-%s',H=%s;
// Só baixa o que mudou: o resto é copiado da versão anterior. Cada arquivo tem três tentativas.
async function instala(){const novo=await caches.open(V),velhos=[];for(const n of await caches.keys())if(n.startsWith('treino-')&&n!==V){const c=await caches.open(n),m=await c.match('mapa.json');if(m)velhos.push([c,await m.json()])}
 const fila=Object.entries(H),um=async()=>{for(let x;x=fila.pop();){const[a,h]=x;let r=null;for(const[c,m]of velhos)if(m[a]===h&&(r=await c.match(a)))break;for(let i=0;!r&&i<3;i++){try{const t=await fetch(a+'?h='+h,{cache:'reload'});if(t.ok)r=t}catch{}if(!r)await new Promise(f=>setTimeout(f,600*(i+1)))}if(!r)throw new Error(a);if(a==='index.html')await novo.put('./',r.clone());await novo.put(a,r)}};
 await Promise.all([um(),um(),um(),um(),um(),um()]);await novo.put('mapa.json',new Response(JSON.stringify(H)));await self.skipWaiting()}
self.addEventListener('install',e=>e.waitUntil(instala()));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('treino-')&&n!==V).map(n=>caches.delete(n)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;if(e.request.url.includes('/leitor/')){e.respondWith(caches.open('leitor-1').then(async c=>{const r=await c.match(e.request);if(r)return r;const n=await fetch(e.request);if(n.ok)c.put(e.request,n.clone());return n}));return}e.respondWith(caches.open(V).then(c=>c.match(e.request,{ignoreSearch:true})).then(r=>r||fetch(e.request)))});
"""%(v,json.dumps(H)))
print(v,len(arqs),'arquivos')
