// Análise de composição corporal (formatos C, I e D) e de treinos. Usado no perfil do aluno e no painel do personal.
// As porcentagens são uma estimativa deste app, com base em altura e sexo. Não é o cálculo oficial de nenhum aparelho.
{
const esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),nf=(v,c=1)=>Number(v).toLocaleString('pt-BR',{maximumFractionDigits:c});
const dt=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)},iso=d=>d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
const br=(s,a)=>dt(s).toLocaleDateString('pt-BR',a?{day:'numeric',month:'short',year:'numeric'}:{day:'numeric',month:'short'}),entre=(a,b)=>Math.round((dt(b)-dt(a))/864e5),hoje=()=>iso(new Date());
const css=document.createElement('style');css.textContent=`.az{--az-m:light-dark(#0b8573,#2cc4ae);--az-g:light-dark(#b27700,#f5b700)}.az svg{display:block;width:100%;height:auto}.az svg text{font:14px Barlow,system-ui,sans-serif;fill:var(--ink)}.az svg .fr{fill:var(--mut);font-size:13px}.az svg .ft{font-weight:600}
.az .topo{display:flex;gap:16px;align-items:center}.az .letra{font:700 96px/.8 "Barlow Condensed","Arial Narrow",sans-serif;color:var(--az-m)}.az .topo b{font-size:19px;display:block;line-height:1.2}.az .graf{max-width:520px;margin-top:14px}
.az .fita{display:flex;gap:8px;overflow-x:auto;padding-bottom:6px;margin-top:8px}.az .fita>div{flex:none;width:96px;border:1px solid var(--line);border-radius:8px;padding:8px;text-align:center;font-size:14px}.az .fita .n{font-size:28px;display:block}.az .fita>div.at{border:2px solid var(--ink)}
.az h4{margin:22px 0 6px;font-size:17px}.az ul.fr2{margin:12px 0 0;padding-left:20px}.az ul.fr2 li{padding-block:3px}.az .tres{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:10px;font-size:14px;line-height:1.3;max-width:520px}.az .tres .n{font-size:30px;display:block}
.az .cg{list-style:none;margin:0;padding:0;max-width:640px}.az .cg li{display:flex;justify-content:space-between;gap:12px;border-top:1px solid var(--line);padding:9px 0}.az .cg span{color:var(--mut);font-size:14px;display:block}.az .cg b.v{white-space:nowrap}`;document.head.append(css);
const NOME={C:'Músculo abaixo do peso e da gordura',I:'Peso, músculo e gordura em equilíbrio',D:'Músculo acima do peso e da gordura'};
function forma(p,m){const h=p.altura/100,H=p.sexo==='Masculino';if(!(h>0)||!p.sexo||!m?.peso)return null;
 const gord=m.gordkg??(m.gordp!=null?m.peso*m.gordp/100:m.magra!=null?m.peso-m.magra:null);if(gord==null||gord<=0)return null;
 const k=H?.557:.545,lv=m.magra??m.peso-gord,sm=m.musc??(m.mtotal<lv*.68?m.mtotal:null),est=sm==null,musc=est?lv*k:sm,ideal=(H?22:21)*h*h,ig=ideal*(H?.15:.23),im=(ideal-ig)*k;
 const pc={p:m.peso/ideal*100,m:musc/im*100,g:gord/ig*100},pos={p:(pc.p-100)/15,m:(pc.m-100)/10,g:(pc.g-100)/(pc.g<100?20:60)},d=pos.m-(pos.p+pos.g)/2;
 return{letra:d>.5?'D':d<-.5?'C':'I',d,pc,pos,v:{p:m.peso,m:musc,g:gord},est}}
const serie=(p,ms)=>Object.keys(ms).sort().map(d=>({d,f:forma(p,ms[d])})).filter(x=>x.f);
const X=v=>14+(Math.max(-3.4,Math.min(4.6,v))+3.5)*28.5,Y=[52,112,172];
const curva=(f,e=1,dy=0,y=Y)=>{const a=X(f.pos.p)*e,b=X(f.pos.m)*e,c=X(f.pos.g)*e,q=2*b-(a+c)/2;return`M${a.toFixed(1)} ${y[0]+dy}Q${q.toFixed(1)} ${y[1]+dy} ${c.toFixed(1)} ${y[2]+dy}`};
function barras(f,ini){const l=[['p','Peso','var(--mut)'],['m','Músculo'+(f.est?' (estimado)':''),'var(--az-m)'],['g','Gordura','var(--az-g)']];
 return`<svg viewBox="0 0 340 206" role="img" aria-label="Formato ${f.letra}. ${l.map(([k,n])=>n+' '+nf(f.v[k])+' kg, '+nf(f.pc[k],0)+'% da referência').join('; ')}"><rect x="${X(-1)}" y="16" width="${X(1)-X(-1)}" height="172" fill="var(--soft)"/><text class="fr" x="${X(0)}" y="12" text-anchor="middle">faixa de referência</text>
${l.map(([k,n,c],i)=>`<text x="14" y="${Y[i]-14}" class="ft">${n}</text><text x="336" y="${Y[i]-3}" class="ft" text-anchor="end">${nf(f.v[k])} kg</text><text class="fr" x="336" y="${Y[i]+13}" text-anchor="end">${nf(f.pc[k],0)}%</text><rect x="14" y="${Y[i]-8}" width="${(X(f.pos[k])-14).toFixed(1)}" height="16" rx="3" fill="${c}"/>`).join('')}
${ini?`<path d="${curva(ini)}" fill="none" stroke="var(--ink)" stroke-width="2" stroke-dasharray="4 5" opacity=".6"/>`:''}<path d="${curva(f)}" fill="none" stroke="var(--ink)" stroke-width="4" stroke-linecap="round"/>${['p','m','g'].map((k,i)=>`<circle cx="${X(f.pos[k]).toFixed(1)}" cy="${Y[i]}" r="5.5" fill="var(--bg)" stroke="var(--ink)" stroke-width="3"/>`).join('')}</svg>`}
const mini=f=>`<svg viewBox="0 0 80 54" aria-hidden="true">${['p','m','g'].map((k,i)=>`<rect x="3" y="${6+i*18}" width="${(X(f.pos[k])*.3-3).toFixed(1)}" height="7" rx="2" fill="${['var(--mut)','var(--az-m)','var(--az-g)'][i]}" opacity=".55"/>`).join('')}<path d="${curva(f,.3,0,[9.5,27.5,45.5])}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linecap="round"/></svg>`;
const EXE={C:{pos:{p:1.4,m:-1.2,g:1.8}},I:{pos:{p:0,m:.1,g:0}},D:{pos:{p:.3,m:2.6,g:-.6}}};
const legenda=()=>`<div class="tres">${['C','I','D'].map(l=>`<div>${mini(EXE[l])}<b class="n">${l}</b>${NOME[l]}</div>`).join('')}</div>`;
function frases(s,ms){const a=s[0],b=s.at(-1),r=[];if(s.length<2)return['Com a próxima medição, aqui aparece o que mudou.'];const n=entre(a.d,b.d),di=k=>b.f.v[k]-a.f.v[k],mv=(v,g,p)=>(v>0?g:p)+' '+nf(Math.abs(v))+' kg';
 const m=di('m'),g=di('g'),p=di('p'),e=a.f.est||b.f.est,mis=a.f.est!==b.f.est;
 r.push(a.f.letra===b.f.letra?`O formato continua ${b.f.letra} desde ${br(a.d,1)}.`:`O formato mudou de ${a.f.letra} para ${b.f.letra} em ${n} dias.`);
 r.push(mis?'Uma das medições não tem músculo esquelético, então a diferença de músculo não dá para comparar.':Math.abs(m)<.3?'Músculo estável.':'Músculo'+(e?' (estimado)':'')+': '+mv(m,'ganhou','perdeu')+'.');r.push(Math.abs(g)<.3?'Gordura estável.':'Gordura: '+mv(g,'ganhou','perdeu')+'.');
 if(mis);else if(Math.abs(p)<1&&m>=.5&&g<=-.5)r.push('O peso quase não mudou, mas a composição melhorou: entrou músculo e saiu gordura.');
 else if(p<=-1&&m<=-.5)r.push('Parte do peso perdido foi músculo. Vale rever o treino e a alimentação com um profissional.');
 else if(p>=1&&g>m)r.push('A maior parte do peso ganho foi gordura.');
 if(Math.abs(b.f.d-a.f.d)>=.25&&a.f.letra===b.f.letra)r.push(b.f.d>a.f.d?'A curva está indo na direção do D.':'A curva está indo na direção do C.');
 return r}
function idade(p){if(!p.nasc)return p.idade??null;const a=dt(p.nasc),h=new Date();return h.getFullYear()-a.getFullYear()-(h.getMonth()<a.getMonth()||h.getMonth()===a.getMonth()&&h.getDate()<a.getDate()?1:0)}
function corpo(p,ms){const id=idade(p);if(id!=null&&id<18)return'<div class="az"><p class="mut">A leitura em C, I e D usa referências de adultos e não vale para menores de 18 anos.</p></div>';
 const s=serie(p,ms);if(!s.length){const f=[];if(!p.sexo)f.push('sexo biológico');if(!p.altura)f.push('altura');if(!Object.values(ms).some(m=>m.peso&&(m.gordkg!=null||m.gordp!=null||m.magra!=null)))f.push('uma medição com peso e gordura');
  return`<div class="az"><p>As barras de peso, músculo e gordura formam uma letra. O caminho de quem ganha músculo e perde gordura vai do C para o D.</p><div style="margin-top:12px">${legenda()}</div><p class="mut" style="margin-top:12px">Falta informar: ${f.join(', ')}.</p></div>`}
 const b=s.at(-1),a=s.length>1?s[0]:null;
 return`<div class="az"><div class="topo"><span class="letra" aria-hidden="true">${b.f.letra}</span><div><b>Formato ${b.f.letra}</b>${NOME[b.f.letra]}<span class="mut" style="display:block">Medição de ${br(b.d,1)}</span></div></div>
<div class="graf">${barras(b.f,a?.f)}</div>${a?`<p class="mut">Linha cheia: última medição. Linha tracejada: primeira medição, ${br(a.d,1)}.</p>`:''}<ul class="fr2">${frases(s,ms).map(t=>`<li>${t}</li>`).join('')}</ul>
${a?`<h4>De medição em medição</h4><div class="fita" tabindex="0" role="group" aria-label="Formato em cada medição">${s.map((x,i)=>`<div${i===s.length-1?' class="at"':''}>${mini(x.f)}<b class="n">${x.f.letra}</b>${br(x.d)}</div>`).join('')}</div>`:''}
<details style="margin-top:14px"><summary>O que significa cada letra</summary><div style="margin-top:10px">${legenda()}</div><p class="mut" style="margin-top:10px">A letra vem da leitura usada em exames de bioimpedância. As porcentagens são uma estimativa deste app pela altura e pelo sexo, então podem ser diferentes das do seu laudo. Diferenças pequenas podem ser só variação da medição: meça sempre no mesmo horário e no mesmo aparelho. Isto não é diagnóstico.</p></details></div>`}
// itens: treinos feitos ou planejados
function treinos(its,h=hoje()){const F=its.filter(x=>x.feito&&x.dia<=h),dias=[...new Set(F.map(x=>x.dia))].sort(),seg=dt(h);seg.setDate(seg.getDate()-(seg.getDay()+6)%7);
 const sem=[...Array(8)].map((_,i)=>{const a=new Date(seg);a.setDate(a.getDate()-7*(7-i));const b=new Date(a);b.setDate(b.getDate()+7);const x=iso(a),y=iso(b);return{ini:x,n:dias.filter(d=>d>=x&&d<y).length}});
 const por={};for(const x of F){const c=+x.carga;if(c>0){const o=por[x.nome]??={};o[x.dia]=Math.max(o[x.dia]||0,c)}}
 const cargas=Object.entries(por).map(([n,o])=>{const d=Object.keys(o).sort();return{n,a:o[d[0]],b:o[d.at(-1)],da:d[0],db:d.at(-1),q:d.length}}).filter(x=>x.q>1).sort((x,y)=>(y.b-y.a)/y.a-(x.b-x.a)/x.a);
 const lim=new Date(dt(h));lim.setDate(lim.getDate()-27);const g={};for(const d of dias.filter(d=>d>=iso(lim)))for(const k of new Set(F.filter(x=>x.dia===d).map(x=>x.grupo)))g[k]=(g[k]||0)+1;
 return{dias,ult:dias.at(-1)??null,parado:dias.length?entre(dias.at(-1),h):null,mes:dias.filter(d=>d>=iso(lim)).length,sem,cargas,grupos:g}}
function semanas(t){const M=Math.max(4,...t.sem.map(s=>s.n));return`<svg viewBox="0 0 340 130" style="max-width:520px" role="img" aria-label="Dias de treino por semana: ${t.sem.map(s=>br(s.ini)+', '+s.n).join('; ')}">${t.sem.map((s,i)=>{const h=s.n/M*78,x=6+i*42;return`<rect x="${x}" y="${100-h}" width="30" height="${h}" rx="3" fill="${i===7?'var(--ink)':'var(--mut)'}"/><text x="${x+15}" y="${94-h}" text-anchor="middle" class="ft">${s.n}</text>${i%2?'':`<text class="fr" x="${x+15}" y="120" text-anchor="middle">${br(s.ini).replace(/ de |\./g,' ').trim()}</text>`}`}).join('')}<path d="M0 100.5H340" stroke="var(--line)"/></svg>`}
function treino(its,max=8,ref){const t=treinos(its,ref);if(!t.dias.length)return'<div class="az"><p class="mut">Marque exercícios como feitos para ver a frequência e a evolução das cargas.</p></div>';
 return`<div class="az"><p><b>${t.mes} ${t.mes===1?'dia':'dias'}</b> de treino nas últimas 4 semanas.</p><h4>Dias de treino por semana</h4>${semanas(t)}${t.cargas.length?`<h4>Evolução das cargas</h4><ul class="cg">${t.cargas.slice(0,max).map(c=>{const v=c.b-c.a;return`<li><div>${esc(c.n)}<span>${nf(c.a)} kg em ${br(c.da)}, ${nf(c.b)} kg em ${br(c.db)}</span></div><b class="v">${v>0?'+':v<0?'−':''}${nf(Math.abs(v))} kg</b></li>`}).join('')}</ul>`:''}</div>`}
// O que o aluno envia: em arquivo (JSON) ou em código para colar numa conversa
function pacote(D,its,saude){const A='meu-treino-id';let id=null;try{id=localStorage.getItem(A)}catch{}if(!id){id=[...crypto.getRandomValues(new Uint8Array(8))].map(b=>b.toString(16).padStart(2,'0')).join('');try{localStorage.setItem(A,id)}catch{}}
 const l=dt(hoje());l.setDate(l.getDate()-183);const de=iso(l),i=idade(D.p),p={nome:D.p.nome,idade:i??undefined,sexo:D.p.sexo,altura:D.p.altura,objetivo:D.p.objetivo,nivel:D.p.nivel};if(saude)for(const k of['lesoes','cond','remedios','alergias'])p[k]=D.p[k];
 const m=saude?D.m:Object.fromEntries(Object.entries(D.m).map(([d,{sis,dia,fc,...x}])=>[d,x]).filter(([,x])=>Object.keys(x).length));
 return{app:'meu-treino-aluno',v:1,id,em:hoje(),p,m,itens:its.filter(x=>x.dia>=de&&x.dia<=hoje()).map(({dia,nome,grupo,feito,series,reps,carga})=>({dia,nome,grupo,feito,series,reps,carga}))}}
const passa=async(b,F)=>new Uint8Array(await new Response(new Blob([b]).stream().pipeThrough(new F('gzip'))).arrayBuffer());
async function codifica(j){let b=new TextEncoder().encode(JSON.stringify(j)),v='0';if(window.CompressionStream){b=await passa(b,CompressionStream);v='1'}let s='';for(let i=0;i<b.length;i+=8192)s+=String.fromCharCode(...b.subarray(i,i+8192));return'MEUTREINO'+v+':'+btoa(s)}
async function decodifica(t){const m=/MEUTREINO([01]):([A-Za-z0-9+/=\s]+)/.exec(t);if(!m)throw 0;let b=Uint8Array.from(atob(m[2].replace(/\s+/g,'')),c=>c.charCodeAt(0));if(m[1]==='1')b=await passa(b,DecompressionStream);return JSON.parse(new TextDecoder().decode(b))}
window.analise={pacote,codifica,decodifica,forma,serie,corpo,treinos,treino,mini,idade,esc,nf,br,dt,iso,entre,hoje,NOME,frases};
}
