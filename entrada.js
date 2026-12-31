// Tela de entrada: boneco 3D sobre a marca, escolha de papel e login.
{
const N=nuvem,$=i=>document.getElementById(i),marca=()=>N.guarda('meu-treino-entrada',1),PG={aluno:'aluno.html',personal:'personal.html'},TX={aluno:['Entrar como aluno','Veja suas aulas, responda reposições e mostre sua evolução.'],personal:['Entrar como personal','Sua agenda, seus alunos e as cobranças salvos na conta.']};let papel=null,U=null,ouve=false;
const conv=()=>!!N.pega('meu-treino-convite');
async function abre(p,volta){papel=p;marca();if(!N.on)return location.href=PG[p];$('f').hidden=false;$('cx').innerHTML='<p>Carregando…</p>';if(volta!==false)$('x').focus();
 try{const F=await N.liga();if(!ouve){ouve=true;F.sessao(u=>{U=u;if(u&&papel)location.replace(PG[papel]);else if(papel)caixa()})}else if(U)location.replace(PG[p]);else caixa()}catch(e){$('cx').innerHTML='<p role="alert"></p>';$('cx').firstChild.textContent=N.erro(e)}}
const caixa=()=>N.caixa($('cx'),{titulo:TX[papel][0],texto:papel==='aluno'&&conv()?'Seu personal convidou você. Crie sua conta ou entre para ver suas aulas.':TX[papel][1],novo:papel==='aluno'&&conv()});
for(const b of document.querySelectorAll('[data-p]'))b.onclick=()=>abre(b.dataset.p);$('x').onclick=()=>{papel=null;$('f').hidden=true};$('sem').onclick=()=>{marca();location.href='./'};if(!N.on)$('sem').textContent='Ir para os treinos';
addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('f').hidden)$('x').click()});
const q=new URLSearchParams(location.search).get('p');if(PG[q])abre(q,false);
// o boneco entra depois que a tela já apareceu; sem 3D, fica a imagem
const sem3d=()=>{$('b3').innerHTML='';},calmo=matchMedia('(prefers-reduced-motion: reduce)').matches;
const vai=()=>{const s=document.createElement('script');s.src='boneco.js';s.onload=()=>{try{const r=boneco.liga($('b3'),'agachamento',{vazado:1,roda:.55,az:38,el:9});r.caiu=sem3d;r.anda(!calmo);r.visivel(true);document.addEventListener('visibilitychange',()=>r.visivel(!document.hidden))}catch{sem3d()}};document.head.append(s)};
requestAnimationFrame(()=>setTimeout(vai,60));
}
