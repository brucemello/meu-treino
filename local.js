// Guarda os treinos neste aparelho, no lugar do banco de dados da página do Claude.
{
const CHAVE='meu-treino-v1';let mapa;
const le=()=>{try{return new Map(Object.entries(JSON.parse(localStorage.getItem(CHAVE)||'{}')))}catch{return new Map()}};
mapa=le();const ouvintes=new Set(),avisa=()=>dispatchEvent(new Event('treinos')),apagou=id=>{try{const k='meu-treino-apagados',a=JSON.parse(localStorage.getItem(k)||'{}'),v=Date.now()-4e10;a[id]=Date.now();localStorage.setItem(k,JSON.stringify(Object.fromEntries(Object.entries(a).filter(([,t])=>t>v))))}catch{}};
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(Object.fromEntries(mapa)))}catch{mapa=le();throw{code:'quota_exceeded'}}for(const f of [...ouvintes])f()};
const busca=(k,v)=>({docs:[...mapa].filter(([,d])=>d[k]===v).map(([id,d])=>({id,data:()=>({...d})})),metadata:{fromCache:false}});
const col={where:(k,op,v)=>({get:async()=>busca(k,v),onSnapshot(f){const g=()=>f(busca(k,v));ouvintes.add(g);queueMicrotask(()=>ouvintes.has(g)&&g());return()=>ouvintes.delete(g)}}),
 doc:id=>({set:async d=>{mapa.set(id,{...d,_t:Date.now()});grava();avisa()},update:async d=>{if(!mapa.has(id))throw{code:'invalid_argument'};mapa.set(id,{...mapa.get(id),...d,_t:Date.now()});grava();avisa()},delete:async()=>{mapa.delete(id);apagou(id);grava();avisa()}})};
addEventListener('treinos-nuvem',()=>{mapa=le();for(const f of [...ouvintes])f()});addEventListener('storage',e=>{if(e.key===CHAVE){mapa=le();for(const f of [...ouvintes])f()}});
async function entrega(nome,blob){const a=new File([blob],nome,{type:blob.type});
 if(navigator.canShare?.({files:[a]})){try{await navigator.share({files:[a]});return}catch(e){if(e.name==='AbortError')throw{code:'declined'};throw e}}
 const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=nome;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000)}
window.claude={use:async n=>n==='db'?{collection:()=>col}:n==='user'?{id:async()=>'eu'}:n==='downloads'?{save:({filename,data})=>entrega(filename,data)}:null};
window.copia={
 async faz(){const d=new Date(),n='meu-treino-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.json';await entrega(n,new Blob([JSON.stringify({app:'meu-treino',itens:Object.fromEntries(mapa),perfil:window.perfil?.dados(),planos:JSON.parse(localStorage.getItem('meu-treino-planos')||'{}'),sessoes:JSON.parse(localStorage.getItem('meu-treino-sessoes')||'{}'),atividades:window.atividades?.bruto()})],{type:'application/json'}))},
 async volta(arq){const t=await arq.text();let j=t.includes('MEUTREINO')?await analise.decodifica(t):JSON.parse(t);
  // também recupera pelo arquivo ou PDF de "Enviar para o personal"; pula o que já está neste celular
  if(j?.app==='meu-treino-aluno'){const tem=new Set([...mapa.values()].map(d=>[d.dia,d.grupo,d.nome].join('|'))),o={};(Array.isArray(j.itens)?j.itens:[]).forEach((d,i)=>{if(!tem.has([d?.dia,d?.grupo,d?.nome].join('|')))o['rec-'+d?.dia+'-'+i]={...d,un:'min',ord:i}});j={app:'meu-treino',itens:o,perfil:{p:j.p,m:j.m}}}
  if(j?.app!=='meu-treino'||typeof j.itens!=='object')throw 0;let n=0;
  for(const[id,d]of Object.entries(j.itens)){if(!d||!/^\d{4}-\d\d-\d\d$/.test(d.dia)||typeof d.nome!=='string'||!['superior','inferior','funcional','esporte'].includes(d.grupo))continue;const x={dia:d.dia,mes:d.dia.slice(0,7),grupo:d.grupo,nome:d.nome.slice(0,60),un:d.un==='s'?'s':'min',feito:!!d.feito,ord:+d.ord||0};for(const k of['series','reps','carga','tempo',...(d.grupo==='esporte'?['kcal','kcalt','fcm','fcx','dist']:[])])x[k]=typeof d[k]==='number'?d[k]:null;for(const[k,n]of[['bloco',40],['desc',120],['nota',220]])if(typeof d[k]==='string'&&d[k])x[k]=d[k].slice(0,n);mapa.set(id,{...x,_t:Date.now()});n++}
  if(j.sessoes&&typeof j.sessoes==='object'){const a=JSON.parse(localStorage.getItem('meu-treino-sessoes')||'{}');for(const[k,x]of Object.entries(j.sessoes))if(/^\d{4}-\d\d-\d\d$/.test(k)&&x&&!((a[k]?.t||0)>=(+x.t||0)))a[k]={min:Math.min(900,Math.max(0,+x.min||0)),...(x.del?{del:1}:{}),...(x.i>0&&x.f>0?{i:+x.i,f:+x.f}:{}),...Object.fromEntries(['kcal','kcalt','fcm','fcx'].filter(c=>x[c]>0&&x[c]<2e4).map(c=>[c,+x[c]])),t:+x.t||1};localStorage.setItem('meu-treino-sessoes',JSON.stringify(a))}
  if(j.atividades)window.atividades?.recebe(j.atividades);if(j.planos&&window.assistente)assistente.recebe(j.planos);
  grava();avisa();window.perfil?.restaura(j.perfil);return{n,p:!!j.perfil}}};
navigator.storage?.persist?.();
}
