// Guarda os treinos neste aparelho, no lugar do banco de dados da página do Claude.
{
const CHAVE='meu-treino-v1';let mapa;
const le=()=>{try{return new Map(Object.entries(JSON.parse(localStorage.getItem(CHAVE)||'{}')))}catch{return new Map()}};
mapa=le();const ouvintes=new Set();
const grava=()=>{try{localStorage.setItem(CHAVE,JSON.stringify(Object.fromEntries(mapa)))}catch{mapa=le();throw{code:'quota_exceeded'}}for(const f of [...ouvintes])f()};
const busca=(k,v)=>({docs:[...mapa].filter(([,d])=>d[k]===v).map(([id,d])=>({id,data:()=>({...d})})),metadata:{fromCache:false}});
const col={where:(k,op,v)=>({get:async()=>busca(k,v),onSnapshot(f){const g=()=>f(busca(k,v));ouvintes.add(g);queueMicrotask(()=>ouvintes.has(g)&&g());return()=>ouvintes.delete(g)}}),
 doc:id=>({set:async d=>{mapa.set(id,{...d});grava()},update:async d=>{if(!mapa.has(id))throw{code:'invalid_argument'};mapa.set(id,{...mapa.get(id),...d});grava()},delete:async()=>{mapa.delete(id);grava()}})};
addEventListener('storage',e=>{if(e.key===CHAVE){mapa=le();for(const f of [...ouvintes])f()}});
async function entrega(nome,blob){const a=new File([blob],nome,{type:blob.type});
 if(navigator.canShare?.({files:[a]})){try{await navigator.share({files:[a]});return}catch(e){if(e.name==='AbortError')throw{code:'declined'};throw e}}
 const l=document.createElement('a');l.href=URL.createObjectURL(blob);l.download=nome;l.click();setTimeout(()=>URL.revokeObjectURL(l.href),60000)}
window.claude={use:async n=>n==='db'?{collection:()=>col}:n==='user'?{id:async()=>'eu'}:n==='downloads'?{save:({filename,data})=>entrega(filename,data)}:null};
window.copia={
 async faz(){const d=new Date(),n='meu-treino-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.json';await entrega(n,new Blob([JSON.stringify({app:'meu-treino',itens:Object.fromEntries(mapa),perfil:window.perfil?.dados()})],{type:'application/json'}))},
 async volta(arq){const j=JSON.parse(await arq.text());if(j?.app!=='meu-treino'||typeof j.itens!=='object')throw 0;let n=0;
  for(const[id,d]of Object.entries(j.itens)){if(!d||!/^\d{4}-\d\d-\d\d$/.test(d.dia)||typeof d.nome!=='string'||!['superior','inferior','funcional','esporte'].includes(d.grupo))continue;const x={dia:d.dia,mes:d.dia.slice(0,7),grupo:d.grupo,nome:d.nome.slice(0,60),un:d.un==='s'?'s':'min',feito:!!d.feito,ord:+d.ord||0};for(const k of['series','reps','carga','tempo',...(d.grupo==='esporte'?['kcal','kcalt','fcm','fcx','dist']:[])])x[k]=typeof d[k]==='number'?d[k]:null;mapa.set(id,x);n++}
  grava();window.perfil?.restaura(j.perfil);return{n,p:!!j.perfil}}};
navigator.storage?.persist?.();
// Versão nova: recarrega sozinho se o app acabou de abrir e ninguém tocou em nada; senão, mostra o aviso.
if('serviceWorker'in navigator){const sw=navigator.serviceWorker,tinha=!!sw.controller,t0=Date.now();let tocou=false,reg=null;
 addEventListener('pointerdown',()=>tocou=true,{once:true,capture:true});
 sw.addEventListener('controllerchange',()=>{if(!tinha)return;if(!tocou&&Date.now()-t0<20000)return location.reload();const n=document.getElementById('nova');n.hidden=false;document.getElementById('novab').onclick=()=>location.reload()});
 addEventListener('load',()=>sw.register('sw.js').then(r=>reg=r,()=>{}));
 document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg?.update().catch(()=>{})})}
}
