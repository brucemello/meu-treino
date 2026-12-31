// Tela de entrada: boneco 3D sobre a marca, escolha de papel e login.
{
const N=nuvem,$=i=>document.getElementById(i),marca=()=>N.guarda('meu-treino-entrada',1),PG={aluno:'aluno.html',personal:'personal.html',treino:'./'},TX={aluno:['Entrar como aluno','Veja suas aulas, responda reposições e mostre sua evolução.'],treino:['Guardar meus treinos','Seus treinos ficam salvos na conta e voltam em qualquer celular em que você entrar.'],personal:['Entrar como personal','Sua área de trabalho: agenda, alunos, convites com código e cobranças.']};let papel=null,U=null,ouve=false;
// quem entra como personal passa a abrir o app na área dele. Quem já treina aqui e entra pelo painel continua abrindo no treino.
const PP='meu-treino-papel',vira=()=>{if(papel==='personal'&&(botao||!N.pega(PP)&&!Object.keys(N.pega('meu-treino-v1')||{}).length))N.guarda(PP,'personal');else if(botao)N.guarda(PP,'aluno')};let botao=false;
const marcaUid=u=>{const o=N.pega(N.FL);if(o?.uid!==u.uid)N.guarda(N.FL,{uid:u.uid});N.dono(u.uid)};
const conv=()=>!!N.pega('meu-treino-convite');
async function abre(p,volta){papel=p;marca();if(!N.on)return location.href=PG[p];$('f').hidden=false;$('cx').innerHTML='<p>Carregando…</p>';if(volta!==false)$('x').focus();
 try{const F=await N.liga();if(!ouve){ouve=true;F.sessao(u=>{U=u;if(u&&papel){marcaUid(u);vira();location.replace(PG[papel])}else if(papel)caixa()})}else if(U){marcaUid(U);vira();location.replace(PG[p])}else caixa()}catch(e){$('cx').innerHTML='<p role="alert"></p>';$('cx').firstChild.textContent=N.erro(e)}}
const exem=()=>{const b=document.createElement('button');b.textContent='Ver um exemplo, sem conta';b.style.cssText='width:100%;margin-top:26px';b.onclick=()=>location.href=PG[papel]+'#demo';$('cx').append(b)};
const caixa=()=>{const V=papel==='personal'&&N.limpaP(N.pega(N.CP));N.caixa($('cx'),V?{titulo:(V.d||'Seu aluno')+' convidou você',texto:'Crie sua conta de personal para cuidar da agenda, das reposições e das cobranças. '+N.juntaN(V.a)+(V.a.length>1?' já ficam na lista':' já fica na lista')+' para você confirmar.',novo:true}:{titulo:TX[papel][0],texto:papel==='aluno'&&conv()?'Seu personal convidou você. Crie sua conta ou entre para ver suas aulas.':TX[papel][1],novo:papel==='treino'||papel==='aluno'&&conv()});if(papel!=='treino')exem()};
for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>{botao=true;abre(b.dataset.p)};$('x').onclick=()=>{papel=null;$('f').hidden=true};$('sem').onclick=()=>{marca();N.guarda(PP,'aluno');location.href='./'};if(!N.on)$('sem').textContent='Ir para os treinos';
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('f').hidden)$('x').click()});
const q=new URLSearchParams(location.search).get('p'),pv=N.leP(location.hash);if(pv){N.guarda(N.CP,pv);history.replaceState(null,'',location.pathname+'?p=personal')}if(pv||PG[q])abre(pv?'personal':q,false);
// o boneco entra depois que a tela já apareceu; sem 3D, fica a imagem
const sem3d=()=>{$('b3').innerHTML='';},calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vai=()=>{const s=document.createElement('script');s.src='boneco.js';s.onload=()=>{try{const r=boneco.liga($('b3'),'agachamento',{vazado:1,roda:.55,az:38,el:9});r.caiu=sem3d;r.anda(!calmo);r.visivel(true);document.addEventListener('visibilitychange',()=>r.visivel(!document.hidden))}catch{sem3d()}};document.head.append(s)};
requestAnimationFrame(()=>setTimeout(vai,60));
}
