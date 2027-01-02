// Perfil de saúde: dados pessoais, medições por data e evolução. Fica só neste aparelho.
{
const CH='meu-treino-perfil-v1',$=i=>document.getElementById(i),esc=t=>String(t??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const hoje=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')};
const dt=s=>{const[a,m,d]=s.split('-').map(Number);return new Date(a,m-1,d)},br=s=>dt(s).toLocaleDateString('pt-BR',{day:'numeric',month:'short',year:'numeric'});
const nf=(v,c=1)=>Number(v).toLocaleString('pt-BR',{maximumFractionDigits:c});
// chave, nome, unidade, mínimo, máximo
const M=[['Composição corporal',[['peso','Peso','kg',25,300],['gordp','Gordura corporal','%',2,75],['gordkg','Massa de gordura','kg',1,150],['musc','Músculo esquelético','kg',8,80],['mtotal','Massa muscular total','kg',15,120],['magra','Massa livre de gordura','kg',20,140],['agua','Água corporal','%',15,85],['agual','Água corporal','L',15,85],['visc','Gordura visceral','nível',1,60],['osso','Massa óssea','kg',.5,8],['tmb','Metabolismo basal','kcal',600,5000],['idadem','Idade corporal','anos',10,100]]],
['Medidas do corpo',[['cintura','Cintura','cm',40,200],['quadril','Quadril','cm',50,200],['peito','Peito','cm',50,200],['braco','Braço','cm',15,70],['coxa','Coxa','cm',25,110],['pant','Panturrilha','cm',15,70]]],
['Pressão e coração',[['sis','Pressão máxima','mmHg',70,250],['dia','Pressão mínima','mmHg',40,150],['fc','Batimentos em repouso','bpm',30,220]]]];
const T=M.flatMap(g=>g[1]),MK=new Map(T.map(m=>[m[0],m]));
const PC=[['nome',60],['nasc',10],['sexo',20],['altura',0],['objetivo',40],['nivel',40],['lesoes',1000],['cond',1000],['remedios',1000],['alergias',1000],['contato',120]];
function limpa(j){const o={p:{},m:{}};if(!j||typeof j!=='object')return o;for(const[k,n]of PC){const v=j.p?.[k];if(k==='altura'){if(v>=100&&v<=230)o.p[k]=+v}else if(typeof v==='string'&&v)o.p[k]=v.slice(0,n)}
 for(const[d,x]of Object.entries(j.m||{})){if(!/^\d{4}-\d\d-\d\d$/.test(d)||!x)continue;const y={};for(const[k,,,a,b]of T)if(typeof x[k]==='number'&&x[k]>=a&&x[k]<=b)y[k]=x[k];if(Object.keys(y).length)o.m[d]=y}return o}
let D;try{D=limpa(JSON.parse(localStorage.getItem(CH)))}catch{D=limpa()}
const grava=()=>{try{localStorage.setItem(CH,JSON.stringify(D));localStorage.setItem('meu-treino-perfil-t',Date.now());dispatchEvent(new Event('treinos'));return true}catch{av('Não consegui salvar. O espaço do aparelho pode ter acabado.');return false}};
const dias=()=>Object.keys(D.m).sort(),serie=k=>dias().filter(d=>D.m[d][k]!=null).map(d=>({d,v:D.m[d][k]}));
const idade=()=>{const n=D.p.nasc;if(!n)return null;const a=dt(n),h=new Date();let i=h.getFullYear()-a.getFullYear();if(h.getMonth()<a.getMonth()||h.getMonth()===a.getMonth()&&h.getDate()<a.getDate())i--;return i>=0&&i<120?i:null};
document.head.insertAdjacentHTML('beforeend',`<style>
#perfil{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;border:0;padding:0;background:var(--bg);color:var(--ink);overflow-y:auto;overscroll-behavior:contain}
#perfil>div{max-width:760px;margin:0 auto;padding:0 max(16px,env(safe-area-inset-right,0px)) calc(40px + env(safe-area-inset-bottom,0px)) max(16px,env(safe-area-inset-left,0px))}
#perfil header{position:sticky;top:0;background:var(--bg);z-index:1;padding:calc(14px + env(safe-area-inset-top,0px)) 0 10px;border-bottom:1px solid var(--line)}
#perfil section{padding-top:24px}#perfil h3{margin-bottom:10px}.pg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.pg .t{grid-column:1/-1}
#perfil label{display:block;font-size:14px;color:var(--mut)}#perfil label>*{display:block;color:var(--ink);margin-top:3px}#perfil textarea{width:100%;font:inherit;font-size:16px;border:1.5px solid var(--line);border-radius:8px;background:var(--bg);padding:10px;min-height:76px;resize:vertical}
#perfil input[type=date]{-webkit-appearance:none;appearance:none;min-width:0}#res2{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1px;background:var(--line);border:1px solid var(--line);border-radius:12px;overflow:hidden}
#res2 div{background:var(--bg);padding:12px 14px}#res2 .n{font-size:30px;display:block}#res2 span{font-size:14px;color:var(--mut);display:block;line-height:1.3}
.pri{background:var(--ink);color:var(--bg);border-color:var(--ink)}#perfil .row{margin-top:12px}#impin{position:absolute;opacity:0;width:1px;height:1px}
#ficha{border:2px solid var(--ink);border-radius:12px;padding:14px;margin-top:14px}#ficha h4{margin:18px 0 8px;font-size:16px}#ficha .lido input{border-color:var(--inferior);border-width:2px}#ficha input[aria-invalid=true]{border-color:var(--superior);border-width:2px}
#fimg{max-width:100%;max-height:300px;display:block;border-radius:8px;margin:10px 0}#hist{list-style:none;margin:0;padding:0}#hist li{border-top:1px solid var(--line);padding:10px 0;display:flex;gap:10px;align-items:center;justify-content:space-between}#hist b{display:block}#hist button{flex:none}
#graf svg{display:block;width:100%;height:190px;margin-top:10px}#graf text{font:13px Barlow,system-ui,sans-serif;fill:var(--mut)}#graf .v{fill:var(--ink);font-weight:600;font-size:15px}
</style>`);
const h1=document.querySelector('h1');h1.insertAdjacentHTML('afterend','<button id="pfb">Perfil</button>');const cab=document.createElement('div');cab.className='row sp';h1.before(cab);const bts=document.createElement('div');bts.className='row';bts.style.flexWrap='nowrap';const psb=document.createElement('button');psb.id='psb';psb.textContent='Personal';psb.setAttribute('aria-label','Abrir o modo personal');psb.onclick=()=>location.href='personal.html';
// o aluno não vê o botão do personal; o caminho para virar personal fica no fim do Perfil
try{const g=k=>JSON.parse(localStorage.getItem(k)||'null');psb.hidden=g('meu-treino-papel')!=='personal'&&!Object.keys(g('meu-treino-agenda-v1')?.al||{}).length&&!Object.keys(g('meu-treino-alunos-v1')||{}).length}catch{}bts.append(psb,$('pfb'));cab.append(h1,bts);
const op=(v,l)=>l.map(x=>`<option${x===v?' selected':''}>${x}</option>`).join('');
document.body.insertAdjacentHTML('beforeend',`<dialog id="perfil" aria-labelledby="pft"><div>
<header class="row sp"><h2 id="pft">Perfil</h2><button id="pff">Fechar</button></header>
<p class="mut" style="margin-top:12px">Seus dados e medidas ficam só neste celular, a não ser que você ligue a cópia na conta. O relatório também é lido aqui, sem ser enviado.</p>
${window.nuvem?.on?'<section id="psec"><h3>Aulas com personal</h3><div id="pau"></div><p id="pam" role="status" style="margin-top:10px"></p></section>':''}
<section><h3>Seus dados</h3><div class="pg">
<label class="t" for="p-nome">Nome<input id="p-nome" data-p="nome" maxlength="60" autocomplete="off"></label>
<label for="p-nasc">Nascimento<input type="date" id="p-nasc" data-p="nasc"></label>
<label for="p-altura">Altura (cm)<input id="p-altura" data-p="altura" inputmode="decimal" maxlength="5" autocomplete="off"></label>
<label for="p-sexo">Sexo biológico<select id="p-sexo" data-p="sexo"><option value="">Não informar</option>${op('',['Feminino','Masculino'])}</select></label>
<label for="p-nivel">Experiência<select id="p-nivel" data-p="nivel"><option value="">Escolher</option>${op('',['Iniciante','Intermediário','Avançado'])}</select></label>
<label class="t" for="p-objetivo">Objetivo<select id="p-objetivo" data-p="objetivo"><option value="">Escolher</option>${op('',['Ganhar massa muscular','Perder gordura','Ganhar força','Melhorar o condicionamento','Cuidar da saúde','Voltar de uma lesão'])}</select></label></div></section>
<section><h3>Situação atual</h3><div id="res2"></div><p class="mut" id="imcn" style="margin-top:8px"></p></section>
<section><h3>Análise de performance</h3><div id="anc"></div></section>
<section><h3>Medições</h3><p class="mut">Importe uma foto, um print ou o PDF da bioimpedância. Você confere os números antes de salvar.</p>
<div class="row"><button class="pri" id="impb">Importar bioimpedância</button><button id="manb">Preencher à mão</button></div><label class="sr" for="impin">Relatório de bioimpedância</label><input type="file" id="impin" tabindex="-1">
<p id="pav" role="status" style="margin-top:10px"></p><div id="ficha" hidden></div><ul id="hist" style="margin-top:16px"></ul></section>
<section id="evo"><h3>Evolução</h3><label for="gsel">Medida<select id="gsel"></select></label><div id="graf"></div></section>
<section><h3>Desempenho nos treinos</h3><div id="ant"></div></section>
<section><h3>Saúde</h3><div class="pg">${[['lesoes','Lesões ou dores','Ex.: dor no ombro direito'],['cond','Condições de saúde','Ex.: pressão alta, diabetes, asma'],['remedios','Remédios em uso',''],['alergias','Alergias','']].map(([k,n,e])=>`<label class="t" for="p-${k}">${n}<textarea id="p-${k}" data-p="${k}" maxlength="1000" placeholder="${e}"></textarea></label>`).join('')}
<label class="t" for="p-contato">Contato de emergência<input id="p-contato" data-p="contato" maxlength="120" placeholder="Nome e telefone" autocomplete="off"></label></div>
<p class="mut" style="margin-top:12px">Este perfil é um registro seu e não substitui avaliação médica. Para interpretar os resultados, fale com um médico, nutricionista ou educador físico.</p></section>
<section><h3>Mostrar ao personal</h3><p>Gera um PDF com sua evolução dos últimos 6 meses para mandar no WhatsApp. O personal lê direto ou importa no painel dele.</p>
<label for="pcs" style="display:flex;gap:10px;align-items:center;margin-top:12px;color:var(--ink);font-size:16px;min-height:44px"><input type="checkbox" id="pcs" style="width:22px;height:22px;min-height:0;flex:none;margin:0">Incluir pressão, lesões, condições de saúde, remédios e alergias</label>
${window.nuvem?.on?'<p style="margin-top:12px">Seu personal usa o app? <a href="aluno.html" style="color:inherit;font-weight:600">Abra Minhas aulas</a> para ver horários, responder reposições e mostrar sua evolução sempre atualizada.</p>':''}<div class="row"><button class="pri" id="pen">Enviar para o personal</button><button id="pco">Copiar código</button></div><p id="pes" role="status" style="margin-top:10px"></p>
<p class="mut" style="margin-top:10px">O PDF leva nome, idade, sexo, altura, objetivo, medições e treinos. Só recebe quem você escolher. É personal? <a href="personal.html" style="color:inherit;font-weight:600">Abra o painel do personal</a>.</p></section>
</div></dialog>`);
$('perfil').firstElementChild.append($('bk'));$('bk').hidden=false;
// ligação com o personal: digita o código aqui, aceita aqui, e as aulas abrem em seguida
if(window.nuvem?.on){const N=nuvem,X=$('pau'),fala=t=>$('pam').textContent=t||'',vai=()=>location.href='aluno.html';let cv=null,F=null,U=null;
const mostra=ou=>{const A=ou===true?null:N.pega('meu-treino-aulas'),h=hoje(),e=A?.l?.find(e=>e.d>=h&&!e.c&&!e.st);fala();
 X.innerHTML=A?`<p>${e?`Próxima aula: <b>${br(e.d)}, às ${esc(e.h)}</b>, com ${esc(e.p)}.`:'Você está ligado ao seu personal.'}</p><div class="row"><button type="button" class="pri" data-c="abre">Abrir Minhas aulas</button><button type="button" data-c="outro">Tenho outro código</button></div>`:`<form id="pcf" style="display:block"><p>Tem aula com personal? Digite o código que ele mandou para ver seus horários aqui no app.</p><label for="pcod" style="margin-top:12px">Código do convite<input id="pcod" placeholder="ABCD-2345" autocapitalize="characters" autocomplete="off" autocorrect="off" spellcheck="false" enterkeyhint="go" style="font-size:22px;font-weight:600;letter-spacing:.06em;text-transform:uppercase"></label><div class="row"><button class="pri">Usar código</button></div></form><p style="margin-top:18px">Seu personal ainda não usa o app?</p><div class="row"><button type="button" data-c="chama">Convidar meu personal</button></div>`},
// convite para o personal criar a conta dele, já com os alunos indicados
chama=()=>{const L=(l,i,v='',x='')=>`<label for="${i}" style="margin-top:12px">${l}<input id="${i}" maxlength="200" autocomplete="off" value="${esc(v)}" ${x}></label>`,p1=D.p.nome?.trim().split(/\s+/)[0]||'';fala();X.innerHTML=`<form id="pcg" style="display:block"><p>Ele recebe um link para criar a conta de personal, com os alunos que você indicar já na lista para confirmar.</p>${L('Nome do personal','cg-n')}${L('Seu nome','cg-d',p1)}${L('Quem mais treina com ele (separe por vírgula)','cg-a','','placeholder="Opcional"')}<div class="row"><button class="pri">Enviar no WhatsApp</button><button type="button" data-c="copia">Copiar mensagem</button><button type="button" data-c="volta">Voltar</button></div></form>`},
recado=()=>{const n=$('cg-n').value.trim(),d=$('cg-d').value.trim(),o=$('cg-a').value.split(/,|;| e /).map(x=>x.trim()).filter(Boolean);if(!d){fala('Escreva seu nome, para ele saber quem convidou.');return null}return`Oi${n?', '+n:''}! Uso o app Meu treino e queria controlar nossas aulas por ele. Você tem agenda, reposições e cobrança em um lugar só.\n\nCrie sua conta de personal por aqui:\n${N.linkP({d,n,a:[d,...o]})}\n\n${o.length?N.juntaN(['Eu',...o])+' já estamos indicados':'Eu já estou indicado'} na lista: é só confirmar e mandar o código para cada um.`};
X.oninput=e=>{fala();if(e.target.id==='pcod')N.hifen(e.target)};
X.onsubmit=async e=>{e.preventDefault();if(e.target.id==='pcg'){const t=recado();if(t)N.zap('',t);return}const b=X.querySelector('.pri'),c=await N.leConvite($('pcod').value);if(!c)return fala(N.CODX);b.disabled=true;fala('Procurando…');
 // sem conta, o código fica guardado e a tela de criar conta abre
 const conta=()=>{N.guarda('meu-treino-convite',c);vai()};if(!N.pega(N.FL)?.uid)return conta();
 try{F=await N.liga();U=await new Promise(r=>F.sessao(r));if(!U)return conta();const v=await F.le('vinculos/'+c);if(v&&v.aluno===U.uid)return vai();else if(!v||v.aluno)fala('Esse código não existe ou já foi usado. Confira com o personal.');
 else{cv={...v,id:c};fala();X.innerHTML=`<p><b>${esc(v.nomePersonal||'Seu personal')} convidou você.</b></p><p style="margin-top:4px">Você vai ver suas aulas, cancelar, repor e acompanhar a mensalidade. Ele não vê seus treinos nem medidas, a não ser que você ligue essa opção.</p><div class="row"><button type="button" class="pri" data-c="aceita">Aceitar convite</button><button type="button" data-c="volta">Agora não</button></div>`;X.querySelector('.pri').focus();return}}catch(e){fala(navigator.onLine?N.erro(e):'Sem internet agora. Tente de novo quando a conexão voltar.')}b.disabled=false};
X.onclick=async e=>{const b=e.target.closest('[data-c]'),c=b?.dataset.c;if(c==='abre')vai();if(c==='volta')mostra();if(c==='outro')mostra(true);if(c==='chama')chama();if(c==='copia'){const t=recado();if(t)navigator.clipboard.writeText(t).then(()=>fala('Mensagem copiada.'),()=>fala('Não consegui copiar. Use o WhatsApp.'))}if(c==='aceita'){b.disabled=true;try{await N.aceita(F,cv,U.uid);N.guarda('meu-treino-convite',null);vai()}catch(x){fala(N.erro(x));b.disabled=false}}};
$('pfb').addEventListener('click',()=>mostra())}
const av=t=>{$('pav').textContent=t||''};
function campos(){for(const e of document.querySelectorAll('[data-p]')){const v=D.p[e.dataset.p];e.value=v==null?'':e.dataset.p==='altura'?nf(v):v}}
function resumo(){const ult=k=>serie(k).at(-1),pe=ult('peso'),al=D.p.altura,im=pe&&al?pe.v/(al/100)**2:null,id=idade(),c=[];
 const vs=k=>{const s=serie(k),m=MK.get(k);if(!s.length)return;const a=s.at(-1),b=s.at(-2),df=b?a.v-b.v:null;c.push([m[2]==='nível'?'Nível '+nf(a.v):nf(a.v,2)+' '+m[2],m[1],b?(Math.abs(df)<.005?'igual a ':(df>0?'+':'−')+nf(Math.abs(df),2)+' desde ')+br(b.d):br(a.d)])};
 vs('peso');if(im)c.push([nf(im),'IMC','peso ÷ altura²']);for(const k of['gordp','musc','mtotal','visc','cintura'])vs(k);
 const s=ult('sis'),d=ult('dia');if(s&&d&&s.d===d.d)c.push([s.v+' x '+d.v,'Pressão',br(s.d)]);if(id!=null)c.push([id+' anos','Idade','']);
 $('res2').hidden=!c.length;$('res2').innerHTML=c.map(([v,n,x])=>`<div><span>${esc(n)}</span><b class="n">${esc(v)}</b><span>${esc(x)}</span></div>`).join('')+(c.length%2?'<div></div>':'');
 $('imcn').textContent=!c.length?'Preencha seus dados ou importe uma bioimpedância para ver o resumo.':im?(id!=null&&id<20?'As faixas de IMC para adultos não valem para menores de 20 anos.':'Referência da OMS para adultos: IMC de 18,5 a 24,9. Ele não separa músculo de gordura, então pode ficar alto em quem tem mais massa muscular.'):pe&&!al?'Informe a altura para calcular o IMC.':''}
function hist(){const ds=dias().reverse();$('hist').innerHTML=ds.map(d=>`<li><div><b>${br(d)}</b><span class="mut">${esc(T.filter(m=>D.m[d][m[0]]!=null).slice(0,4).map(m=>m[1]+' '+nf(D.m[d][m[0]],2)+(m[2]==='nível'?'':' '+m[2])).join(', '))}</span></div><button data-d="${d}" aria-label="Editar medição de ${br(d)}">Editar</button></li>`).join('')}
let gk='peso';
function graf(){const tem=T.filter(m=>serie(m[0]).length>1);$('evo').hidden=!tem.length;if(!tem.length)return;if(!tem.some(m=>m[0]===gk))gk=tem[0][0];$('gsel').innerHTML=tem.map(m=>`<option value="${m[0]}"${m[0]===gk?' selected':''}>${m[1]} (${m[2]})</option>`).join('');
 const s=serie(gk),W=Math.max(280,$('graf').clientWidth||340),H=190,x0=12,x1=W-12,t0=+dt(s[0].d),t1=+dt(s.at(-1).d),vs=s.map(p=>p.v);let a=Math.min(...vs),b=Math.max(...vs);const f=(b-a)*.15||Math.max(1,b*.02);a-=f;b+=f;
 const X=d=>x0+(+dt(d)-t0)/(t1-t0)*(x1-x0),Y=v=>138-(v-a)/(b-a)*100,P=s.map(p=>[X(p.d),Y(p.v)]),u=MK.get(gk)[2];
 $('graf').innerHTML=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(MK.get(gk)[1])}: ${nf(vs[0],2)} em ${br(s[0].d)}, ${nf(vs.at(-1),2)} em ${br(s.at(-1).d)}"><path d="M${x0} 164H${x1}" stroke="var(--line)"/><path d="M${P.map(p=>p.map(n=>n.toFixed(1)).join(' ')).join('L')}" fill="none" stroke="var(--inferior)" stroke-width="3" stroke-linejoin="round" stroke-linecap="round"/>${P.map(p=>`<circle cx="${p[0].toFixed(1)}" cy="${p[1].toFixed(1)}" r="5" fill="var(--inferior)" stroke="var(--bg)" stroke-width="2"/>`).join('')}<text class="v" x="${x0}" y="${P[0][1]-14}">${nf(vs[0],2)}</text><text class="v" x="${x1}" y="${P.at(-1)[1]+(P.at(-2)[1]<P.at(-1)[1]-4?24:-14)}" text-anchor="end">${nf(vs.at(-1),2)} ${u==='nível'?'':u}</text><text x="${x0}" y="184">${br(s[0].d)}</text><text x="${x1}" y="184" text-anchor="end">${br(s.at(-1).d)}</text></svg>`}
const itens=()=>{try{return Object.values(JSON.parse(localStorage.getItem('meu-treino-v1')||'{}'))}catch{return[]}};
const analisa=()=>{$('anc').innerHTML=analise.corpo(D.p,D.m);$('ant').innerHTML=analise.treino(itens())};
const tudo=()=>{resumo();hist();graf();analisa()};
let url=null,antes=null;
function fechaF(){$('ficha').hidden=true;$('ficha').innerHTML='';antes=null;if(url){URL.revokeObjectURL(url);url=null}}
// ficha: a mesma para importar, preencher e editar
function ficha(v,{titulo,lido=false,edita=null}){const im=url;$('ficha').innerHTML=`<h3>${titulo}</h3>${lido?'<p class="mut">Os campos com borda azul vieram do relatório. Confira um por um: a leitura pode errar.</p>':''}${im?`<img id="fimg" alt="Relatório importado" src="${im}">`:''}
<div class="pg"><label for="f-data">Data<input type="date" id="f-data" max="${hoje()}" value="${v.data||hoje()}"></label>${lido&&v.altura?`<label class="lido" for="f-altura">Altura (cm)<input id="f-altura" inputmode="decimal" value="${nf(v.altura)}"></label>`:''}</div>
${M.map(([g,l])=>`<h4>${g}</h4><div class="pg">${l.map(([k,n,u])=>`<label${lido&&v[k]!=null?' class="lido"':''} for="f-${k}">${n} (${u})<input id="f-${k}" data-m="${k}" inputmode="decimal" maxlength="7" autocomplete="off" value="${v[k]==null?'':String(v[k]).replace('.',',')}"></label>`).join('')}</div>`).join('')}
<p id="ferr" role="alert"></p><div class="row"><button class="pri" data-x="salva">Salvar medição</button><button data-x="cancela">Cancelar</button>${edita?'<button data-x="apaga">Apagar</button>':''}</div>`;antes=edita;$('ficha').hidden=false;$('ficha').scrollIntoView({block:'start'});$('perfil').scrollTop-=80}
function salvaF(){const o={},er=[];const le=t=>{t=t.trim();if(/^\d\.\d{3}$/.test(t))t=t.replace('.','');return Number(t.replace(',','.'))};
 for(const e of $('ficha').querySelectorAll('[data-m]')){const m=MK.get(e.dataset.m),t=e.value.trim();e.removeAttribute('aria-invalid');if(!t)continue;const v=le(t);if(!isFinite(v)||v<m[3]||v>m[4]){er.push(`${m[1]}: entre ${nf(m[3])} e ${nf(m[4])}`);e.setAttribute('aria-invalid','true')}else o[m[0]]=v}
 const d=$('f-data').value;if(!d||d>hoje())er.push('Escolha uma data até hoje');if(!er.length&&!Object.keys(o).length)er.push('Preencha pelo menos uma medida');
 const al=$('f-altura');let h=null;if(al&&al.value.trim()){h=le(al.value);if(!(h>=100&&h<=230))er.push('Altura: entre 100 e 230 cm')}
 if(er.length){$('ferr').textContent='Confira: '+er.join('. ')+'.';$('ferr').scrollIntoView({block:'center'});return}
 const v=JSON.stringify(D);if(antes&&antes!==d)delete D.m[antes];D.m[d]=antes===d?o:{...D.m[d],...o};if(h)D.p.altura=h;if(!grava()){D=JSON.parse(v);return}fechaF();campos();tudo();av('Medição de '+br(d)+' salva.');$('res2').scrollIntoView({block:'center'})}
$('ficha').onclick=e=>{const b=e.target.closest('[data-x]');if(!b)return;if(b.dataset.x==='salva')salvaF();else if(b.dataset.x==='cancela'){fechaF();av('')}else if(b.dataset.ok){delete D.m[antes];grava();fechaF();tudo();av('Medição apagada.')}else{b.dataset.ok=1;b.textContent='Toque de novo para apagar'}};
$('hist').onclick=e=>{const b=e.target.closest('[data-d]');if(b){fechaF();av('');ficha({...D.m[b.dataset.d],data:b.dataset.d},{titulo:'Editar medição',edita:b.dataset.d})}};
$('manb').onclick=()=>{fechaF();av('');ficha({},{titulo:'Nova medição'})};$('impb').onclick=()=>$('impin').click();
$('impin').onchange=async e=>{const a=e.target.files[0];e.target.value='';if(!a)return;fechaF();$('impb').disabled=true;
 try{const v=await leitor.le(a,av),n=Object.keys(v).filter(k=>MK.has(k)).length;if(a.type.startsWith('image/'))url=URL.createObjectURL(a);
  ficha(v,{titulo:n?'Confira a medição':'Preencha a medição',lido:n>0});av(n?(n===1?'Encontrei 1 medida':'Encontrei '+n+' medidas')+' no relatório.'+(v.data?'':' Não achei a data, então coloquei a de hoje.'):'Não reconheci as medidas desse relatório. Preencha à mão olhando para ele, ou tente uma foto mais nítida e reta.')}
 catch{av(navigator.onLine?'Não consegui ler esse arquivo. Tente uma foto nítida, um print ou o PDF.':'Na primeira vez, a leitura precisa de internet para baixar o leitor. Conecte e tente de novo.')}
 $('impb').disabled=false};
for(const e of document.querySelectorAll('[data-p]'))e.onchange=()=>{const k=e.dataset.p,t=e.value.trim();if(k==='altura'){let v=Number(t.replace(',','.'));if(v>0&&v<3)v=Math.round(v*100);if(t&&!(v>=100&&v<=230)){e.setAttribute('aria-invalid','true');av('');$('imcn').textContent='Altura: use centímetros, entre 100 e 230.';return}e.removeAttribute('aria-invalid');if(t){D.p.altura=v;e.value=nf(v)}else delete D.p.altura}else if(t)D.p[k]=t;else delete D.p[k];grava();resumo();analisa()};
$('gsel').onchange=e=>{gk=e.target.value;graf()};$('pfb').onclick=()=>{campos();$('perfil').showModal();$('perfil').scrollTop=0;tudo()};$('pff').onclick=()=>{document.activeElement?.blur();$('perfil').close()};
$('p-nasc').max=hoje();
const pacote=()=>{if(!D.p.nome){$('pes').textContent='Preencha seu nome em "Seus dados" para o personal saber de quem é.';return null}return analise.pacote(D,itens(),$('pcs').checked)};
$('pen').onclick=async()=>{const j=pacote();if(!j)return;const f='evolucao-'+(D.p.nome.normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[^A-Za-z0-9]+/g,'-').replace(/^-|-$/g,'')||'aluno')+'-'+hoje()+'.pdf';$('pes').textContent='Montando o PDF…';
 try{await(await claude.use('downloads')).save({filename:f,data:await relatorio.pdf(j)});$('pes').textContent='PDF pronto. O personal pode ler direto ou importar no painel dele.'}catch(e){$('pes').textContent=e?.code==='declined'?'Envio cancelado.':'Não consegui criar o arquivo. Tente de novo.'}};
// O texto é entregue como promessa: o Safari só deixa copiar durante o toque.
$('pco').onclick=async()=>{const j=pacote();if(!j)return;const t=analise.codifica(j);try{if(window.ClipboardItem)await navigator.clipboard.write([new ClipboardItem({'text/plain':t.then(x=>new Blob([x],{type:'text/plain'}))})]);else await navigator.clipboard.writeText(await t);$('pes').textContent='Código copiado. Cole na conversa com o personal; ele cola no painel dele.'}catch{$('pes').textContent='O celular não deixou copiar. Use "Enviar para o personal".'}};
addEventListener('treinos-nuvem',()=>{try{D=limpa(JSON.parse(localStorage.getItem(CH)))}catch{}if($('perfil').open){campos();tudo()}});
window.perfil={dados:()=>D,restaura(j){if(!j)return;const n=limpa(j);D={p:{...D.p,...n.p},m:{...D.m,...n.m}};grava();campos();tudo()}};
}
