// Painel do personal: lê os arquivos enviados pelos alunos e guarda só neste aparelho.
{
const CH='meu-treino-alunos-v1',$=i=>document.getElementById(i),{esc,nf,br,dt,iso,entre,hoje}=analise;
const KM=['peso','gordp','gordkg','musc','mtotal','magra','agua','agual','visc','osso','tmb','idadem','cintura','quadril','peito','braco','coxa','pant','sis','dia','fc'],KP=['nome','sexo','objetivo','nivel','lesoes','cond','remedios','alergias'],DIA=/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/,GR={superior:'superior',inferior:'inferior',funcional:'funcional',esporte:'esporte'};
const num=(v,a,b)=>typeof v==='number'&&v>=a&&v<=b;
function limpa(j){if(j?.app!=='meu-treino-aluno'||typeof j.id!=='string'||!/^[a-z0-9]{4,40}$/.test(j.id)||typeof j.p?.nome!=='string'||!j.p.nome.trim())return null;
 const p={};for(const k of KP)if(typeof j.p[k]==='string'&&j.p[k])p[k]=j.p[k].slice(0,k==='nome'?60:1000);if(num(j.p.idade,0,119))p.idade=j.p.idade;if(num(j.p.altura,100,230))p.altura=j.p.altura;if(!['Feminino','Masculino'].includes(p.sexo))delete p.sexo;
 const m={};for(const[d,x]of Object.entries(j.m||{}).slice(0,400)){if(!DIA.test(d)||!x)continue;const y={};for(const k of KM)if(num(x[k],.1,6000))y[k]=x[k];if(Object.keys(y).length)m[d]=y}
 const itens=[];for(const x of Array.isArray(j.itens)?j.itens.slice(0,8000):[]){if(!x||!DIA.test(x.dia)||typeof x.nome!=='string'||!Object.hasOwn(GR,x.grupo))continue;const y={dia:x.dia,nome:x.nome.slice(0,60),grupo:x.grupo,feito:!!x.feito};for(const k of['series','reps','carga'])if(num(x[k],0,2000))y[k]=x[k];itens.push(y)}
 return{id:j.id,em:DIA.test(j.em)&&j.em<=hoje()?j.em:hoje(),p,m,itens}}
let real={};try{for(const a of Object.values(JSON.parse(localStorage.getItem(CH)||'{}'))){const l=limpa(a);if(l)real[l.id]=l}}catch{}
let demo=null,ab=null;const lista=()=>Object.values(demo||real);
const grava=()=>{try{localStorage.setItem(CH,JSON.stringify(Object.fromEntries(Object.entries(real).map(([k,a])=>[k,{app:'meu-treino-aluno',...a}]))));return true}catch{return false}};
// Resumo do aluno. A referência é a data do arquivo: depois dela o painel não sabe o que o aluno fez.
function resumo(a){const t=analise.treinos(a.itens,a.em),menor=a.p.idade!=null&&a.p.idade<18,s=menor?[]:analise.serie(a.p,a.m),dm=Object.keys(a.m).filter(d=>a.m[d].peso).sort().at(-1),av=[];
 const velho=entre(a.em,hoje());if(velho>14)av.push(`Dados de ${velho} dias atrás: peça um arquivo novo`);
 if(t.parado==null)av.push('Nenhum treino marcado');else if(t.parado>=7)av.push(`${t.parado} dias sem treinar`);
 if(!dm)av.push('Sem bioimpedância');else if(entre(dm,hoje())>60)av.push(`Última medição há ${entre(dm,hoje())} dias`);
 const u=s.at(-1),q=s.at(-2);if(u&&q&&u.f.est===q.f.est){const d=u.f.v.m-q.f.v.m;if(d<=-.5)av.push(`Perdeu ${nf(-d)} kg de músculo na última medição`)}
 return{a,t,s,av,letra:u?.f.letra||null}}
function linha(ps,un,nome){if(!ps.length)return'';const W=300,H=96,vs=ps.map(p=>p.v);let a=Math.min(...vs),b=Math.max(...vs);const f=(b-a)*.2||1;a-=f;b+=f;const t0=+dt(ps[0].d),t1=+dt(ps.at(-1).d)||1,X=d=>ps.length<2?W/2:8+(+dt(d)-t0)/(t1-t0)*(W-16),Y=v=>70-(v-a)/(b-a)*60,df=vs.at(-1)-vs[0];
 return`<div><span class="mut">${nome}</span><b class="n">${nf(vs.at(-1))} ${un}</b><span class="mut">${ps.length>1?(Math.abs(df)<.05?'igual a ':(df>0?'+':'−')+nf(Math.abs(df))+' '+un+' desde ')+br(ps[0].d):br(ps[0].d)}</span><svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${nome}: ${ps.map(p=>nf(p.v)+' em '+br(p.d)).join('; ')}"><path d="M8 76H${W-8}" stroke="var(--line)"/><path d="M${ps.map(p=>X(p.d).toFixed(1)+' '+Y(p.v).toFixed(1)).join('L')}" fill="none" stroke="var(--ink)" stroke-width="2.5" stroke-linejoin="round"/>${ps.map(p=>`<circle cx="${X(p.d).toFixed(1)}" cy="${Y(p.v).toFixed(1)}" r="4" fill="var(--bg)" stroke="var(--ink)" stroke-width="2.5"/>`).join('')}${ps.length>1?`<text x="8" y="93">${br(ps[0].d)}</text><text x="${W-8}" y="93" text-anchor="end">${br(ps.at(-1).d)}</text>`:''}</svg></div>`}
function ficha(a){const r=resumo(a),p=a.p,dd=[p.idade!=null?p.idade+' anos':'',p.altura?(p.altura/100).toFixed(2).replace('.',',')+' m':'',p.nivel,p.objetivo].filter(Boolean),pe=Object.keys(a.m).sort().filter(d=>a.m[d].peso).map(d=>({d,v:a.m[d].peso})),pega=k=>r.s.map(x=>({d:x.d,v:x.f.v[k]}));
 const sau=[['lesoes','Lesões ou dores'],['cond','Condições de saúde'],['remedios','Remédios em uso'],['alergias','Alergias']].filter(([k])=>p[k]),ps=Object.keys(a.m).sort().filter(d=>a.m[d].sis&&a.m[d].dia).at(-1);
 const ul=r.t.dias.slice(-5).reverse().map(d=>{const x=a.itens.filter(i=>i.feito&&i.dia===d);return`<li><b>${br(d,1)}</b>${x.map(i=>esc(i.nome)+(i.series&&i.reps?' '+nf(i.series)+' x '+nf(i.reps):'')+(i.carga?' com '+nf(i.carga)+' kg':'')).join(', ')}</li>`}).join('');
 $('fi').innerHTML=`<button id="vol">Todos os alunos</button><h2 id="nm" tabindex="-1" style="margin-top:14px;outline:none">${esc(p.nome)}</h2><p class="dd">${esc(dd.join(', '))}</p><p class="mut">Dados recebidos até ${br(a.em,1)}</p>
${r.av.length?`<ul class="avs">${r.av.map(t=>`<li class="av">${t}</li>`).join('')}</ul>`:''}
<section><h3>Composição corporal</h3>${analise.corpo(p,a.m)}</section>
${pe.length?`<section><h3>Evolução</h3><div id="ln">${linha(pega('m'),'kg','Músculo'+(r.s.at(-1)?.f.est?' (estimado)':''))}${linha(pega('g'),'kg','Gordura')}${linha(pe,'kg','Peso')}</div></section>`:''}
<section><h3>Treinos</h3>${analise.treino(a.itens,8,a.em)}</section>
${ul?`<section><h3>Últimos treinos</h3><ul class="ut">${ul}</ul></section>`:''}
<section><h3>Cuidados</h3>${sau.length||ps?`<dl class="sau">${sau.map(([k,n])=>`<div><dt>${n}</dt><dd>${esc(p[k])}</dd></div>`).join('')}${ps?`<div><dt>Pressão</dt><dd>${a.m[ps].sis} x ${a.m[ps].dia} em ${br(ps,1)}</dd></div>`:''}</dl>`:'<p class="mut">O aluno não enviou informações de saúde. Pergunte antes de montar o treino.</p>'}</section>
${demo?'':'<section><button id="rem">Remover aluno</button></section>'}`;
 $('vol').onclick=()=>{ab=null;tela();document.querySelector(`#al [data-i="${a.id}"]`)?.focus()};
 const rm=$('rem');if(rm)rm.onclick=()=>{if(!rm.dataset.c){rm.dataset.c=1;rm.textContent='Toque de novo para remover';return}delete real[a.id];grava();ab=null;tela();$('msg').textContent=p.nome+' foi removido deste aparelho.'}}
function tela(){const L=lista().map(resumo).sort((x,y)=>y.av.length-x.av.length||x.a.p.nome.localeCompare(y.a.p.nome));$('aviso').hidden=!demo;$('ini').hidden=!!L.length;$('pan').hidden=!L.length;if(!L.length)return;
 const at=L.filter(r=>r.av.length).length,md=L.filter(r=>r.s.length>1&&r.s.at(-1).f.d-r.s[0].f.d>=.25).length;
 $('num').innerHTML=[[L.length,L.length===1?'aluno':'alunos'],[at,at===1?'precisa de atenção':'precisam de atenção'],[md,'com composição melhor que no início']].map(([n,t])=>`<div><b class="n">${n}</b>${t}</div>`).join('');
 if(ab&&!L.some(r=>r.a.id===ab))ab=null;if(!ab&&matchMedia('(min-width:960px)').matches)ab=L[0].a.id;
 $('al').innerHTML=L.map(r=>`<li><button data-i="${r.a.id}" aria-current="${ab===r.a.id}"><span class="l"${r.letra?` aria-label="Formato ${r.letra}"`:' aria-hidden="true"'}>${r.letra||'?'}</span><span><b>${esc(r.a.p.nome)}</b>${r.a.p.objetivo?`<span class="mut">${esc(r.a.p.objetivo)}</span>`:''}${r.av[0]?`<span class="av">${r.av[0]}${r.av.length>1?` e mais ${r.av.length-1}`:''}</span>`:''}</span><span class="f"><b class="n">${r.t.mes}</b>dias em<br>4 semanas</span></button></li>`).join('');
 $('pan').classList.toggle('dois',!!ab);if(ab)ficha((demo||real)[ab]);else $('fi').innerHTML=''}
$('al').onclick=e=>{const b=e.target.closest('[data-i]');if(!b)return;ab=b.dataset.i;$('msg').textContent='';tela();scrollTo(0,0);$('nm').focus({preventScroll:true})};
$('vt').onclick=()=>location.href='./';
const pede=()=>$('arq').click();$('im1').onclick=$('im2').onclick=pede;
new MutationObserver(()=>{if($('msg').textContent)$('msg').scrollIntoView({block:'nearest'})}).observe($('msg'),{childList:true});
const real1=()=>{if(demo){demo=null;ab=null;if(location.hash)history.replaceState(null,'',location.pathname)}};
// lê: [nome de origem, conteúdo já em objeto ou null]
function recebe(L){real1();const ok=[],ruim=[];for(const[o,j]of L){const a=j&&limpa(j);if(!a){ruim.push(o);continue}if(real[a.id]&&real[a.id].em>a.em){ruim.push(o+' (mais antigo que o já importado)');continue}real[a.id]=a;ok.push(a)}
 const g=!ok.length||grava();if(ok.length)ab=ok[0].id;tela();$('msg').textContent=[ok.length?ok.map(a=>a.p.nome).join(', ')+(ok.length>1?' importados.':' importado.'):'',ruim.length?'Não foi importado: '+ruim.join(', ')+'. Use o que o app gera em Perfil, "Mostrar ao personal".':'',g?'':'Não coube na memória do aparelho; os dados somem ao fechar.'].filter(Boolean).join(' ');return ok.length}
$('arq').onchange=async()=>{const fs=[...$('arq').files];$('arq').value='';const L=[];for(const f of fs){let j=null;try{if(f.size<2e7){const t=await f.text();j=t.includes('MEUTREINO')?await analise.decodifica(t):JSON.parse(t)}}catch{}L.push([f.name,j])}if(L.length)recebe(L)};
for(const b of document.querySelectorAll('.cola'))b.onclick=()=>{$('cx').hidden=false;$('msg').textContent='';$('cod').value='';$('cx').scrollIntoView({block:'center'});$('cod').focus()};
$('cxf').onclick=()=>$('cx').hidden=true;$('cx').onsubmit=async e=>{e.preventDefault();let j=null;try{j=await analise.decodifica($('cod').value)}catch{}if(!j){$('msg').textContent='Código incompleto ou inválido. Copie a mensagem inteira e cole de novo.';return}if(recebe([['código',j]]))$('cx').hidden=true};
for(const b of document.querySelectorAll('.meu'))b.onclick=()=>{let D,its;try{D=JSON.parse(localStorage.getItem('meu-treino-perfil-v1'));its=Object.values(JSON.parse(localStorage.getItem('meu-treino-v1')||'{}'))}catch{}if(!D?.p?.nome){$('msg').textContent='Preencha pelo menos seu nome em Meu treino, Perfil.';return}recebe([['seus dados',analise.pacote({p:D.p,m:D.m||{}},its||[],false)]])};
// Demonstração: alunos inventados, com datas contadas a partir de hoje
function exemplo(){const D=n=>{const d=dt(hoje());d.setDate(d.getDate()-n);return iso(d)},R=[['superior',['Supino reto','Puxada frontal','Rosca direta']],['inferior',['Agachamento livre','Leg press','Cadeira extensora']],['funcional',['Prancha','Burpee']]];
 const faz=(id,p,med,freq,parou,ca,sobe)=>{const m={},itens=[];for(const[n,peso,musc,gordkg]of med)m[D(n)]={peso,musc,gordkg,gordp:Math.round(gordkg/peso*1000)/10};let k=0;
  for(let n=84;n>=parou;n--){const w=dt(D(n)).getDay();if(!freq.includes(w))continue;const[g,ex]=R[k++%R.length];ex.forEach((nome,i)=>itens.push({dia:D(n),nome,grupo:g,feito:true,series:3,reps:g==='funcional'?null:12,carga:g==='funcional'?null:Math.round((ca*[1,1.6,.5][i]*(g==='inferior'?1.7:1)*(1+sobe*(84-n)/84))/2)*2}))}
  return{id,em:hoje(),p,m,itens}};
 return Object.fromEntries([
 faz('demo1',{nome:'Marina (exemplo)',idade:34,sexo:'Feminino',altura:165,objetivo:'Ganhar massa muscular',nivel:'Intermediário'},[[310,63.4,22.7,21.4],[205,62.6,23.8,18.6],[100,62.1,25,15.4],[5,62,26,12.8]],[1,2,4,5],1,22,.35),
 faz('demo2',{nome:'Carlos (exemplo)',idade:47,sexo:'Masculino',altura:176,objetivo:'Perder gordura',nivel:'Iniciante',lesoes:'Dor no joelho direito ao agachar fundo',cond:'Pressão alta controlada'},[[80,96.5,34.1,34.8],[50,93.8,34.3,31.9],[18,90.9,34.9,27.9]],[1,3,5],1,34,.2),
 faz('demo3',{nome:'Rafael (exemplo)',idade:28,sexo:'Masculino',altura:181,objetivo:'Ganhar força',nivel:'Avançado'},[[250,79,36.8,13.2],[130,80.1,38.1,12.2],[12,81.2,39.2,11.4]],[1,2,3,5,6],1,56,.18),
 faz('demo4',{nome:'Juliana (exemplo)',idade:41,sexo:'Feminino',altura:160,objetivo:'Cuidar da saúde',nivel:'Iniciante'},[[76,66.1,21.6,25.8],[40,64.9,21.5,24.8],[9,63.1,20.8,24.3]],[2,4],13,16,.06)].map(a=>[a.id,a]))}
const entra=()=>{demo=exemplo();ab=null;$('msg').textContent='';if(location.hash!=='#demo')history.replaceState(null,'','#demo');tela();scrollTo(0,0)};
$('dem').onclick=entra;$('sai').onclick=()=>{demo=null;ab=null;history.replaceState(null,'',location.pathname);tela();scrollTo(0,0)};addEventListener('hashchange',()=>{if(location.hash==='#demo'&&!demo)entra()});
{const e=exemplo().demo1,s=analise.serie(e.p,e.m);$('exa').innerHTML=`<div class="az"><div class="fita" style="margin:0">${s.map(x=>`<div>${analise.mini(x.f)}<b class="n">${x.f.letra}</b></div>`).join('')}</div><p class="mut">Exemplo fictício: a curva sai do C e chega ao D com ganho de músculo e perda de gordura.</p></div>`}
if(location.hash==='#demo')entra();else tela();
}
