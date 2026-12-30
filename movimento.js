// Exercícios em movimento: boneco 3D desenhado na hora por boneco.js, que só é carregado quando precisa. Sem 3D, mostra a imagem parada.
{
const css=document.createElement('style');css.textContent=`.mv{max-width:520px;margin:16px 0}.mv .tela{background:#eef0f3;border-radius:8px;overflow:hidden;height:min(340px,86vw);position:relative}.mv .tela img{width:100%;height:100%;object-fit:contain;display:block}
.mv .fase{position:absolute;left:12px;top:10px;color:#17181a;font-weight:600;font-size:15px;pointer-events:none}.mv .dedo{position:absolute;right:12px;bottom:9px;color:#4c5057;font-size:14px;pointer-events:none}.mv .row{margin-top:8px}.como .mv{margin:0 0 10px}
.mv .leg{font-size:15px;margin-top:10px;line-height:1.5}.mv .leg i{display:inline-block;width:12px;height:12px;border-radius:50%;margin-right:6px}`;document.head.append(css);
const NM={biceps:'bíceps',triceps:'tríceps',antebraco:'antebraço',peito:'peito',costas:'costas',trapezio:'trapézio',ombro:'ombros',gluteo:'glúteo',quadriceps:'frente da coxa',posterior:'parte de trás da coxa',panturrilha:'panturrilha',abdomen:'abdômen',obliquo:'lateral do abdômen',lombar:'lombar',adutor:'parte interna da coxa',abdutor:'lateral do quadril'};
const lista=l=>l.map(x=>NM[x]||x).join(', ').replace(/, ([^,]*)$/,' e $1');
const calmo=matchMedia('(prefers-reduced-motion: reduce)');let pronto=null;
const carrega=()=>pronto??=new Promise((ok,no)=>{const s=document.createElement('script');s.src='boneco.js';s.onload=()=>window.boneco?ok(window.boneco):no();s.onerror=()=>{pronto=null;s.remove();no()};document.head.append(s)});
async function liga(el){el.dataset.ok='1';const s=el.dataset.mv,parada=()=>{el.innerHTML=`<div class="tela"><img src="exercicios/${s}.webp" alt="${el.dataset.n}"></div>`};parada();let r=null;
 try{const B=await carrega();if(!el.isConnected||!B.tem(s))return;const ex=B.EX[s];
 el.innerHTML=`<div class="tela" role="img" aria-label="Boneco fazendo ${el.dataset.n}"><span class="fase"></span><span class="dedo">Arraste para girar</span></div><div class="row"><button type="button" data-a="p"></button><button type="button" data-a="l" aria-pressed="false">Devagar</button><button type="button" data-a="g">Girar</button></div><p class="leg"><i style="background:#e2354b"></i>Trabalha: ${lista(ex.at)}${ex.ap?`<br><i style="background:#f2a35b"></i>Ajuda: ${lista(ex.ap)}`:''}</p>`;
 const tela=el.querySelector('.tela'),b=a=>el.querySelector(`[data-a=${a}]`),fase=el.querySelector('.fase');let anda=!calmo.matches,lento=false;
 r=B.liga(tela,s);r.fase=f=>{const t=f==='segura'?'Segure a posição':f==='entra'?'Entre na posição':'';if(fase.textContent!==t)fase.textContent=t};r.girou=()=>el.querySelector('.dedo').hidden=true;r.caiu=parada;
 const bt=()=>b('p').textContent=anda?'Pausar':'Ver movimento';bt();r.anda(anda);
 b('p').onclick=()=>{anda=!anda;bt();r.anda(anda)};b('l').onclick=()=>{lento=!lento;b('l').setAttribute('aria-pressed',lento);r.devagar(lento);if(!anda){anda=true;bt();r.anda(true)}};
 b('g').onclick=()=>{let n=0;const g=()=>{r.gira(Math.PI/40);if(++n<20)requestAnimationFrame(g)};if(calmo.matches)r.gira(Math.PI/2);else g();r.girou()};
 const io=new IntersectionObserver(e=>r.visivel(e.at(-1).isIntersecting));io.observe(tela);el.fecha=()=>{io.disconnect();r.fim()}}
 catch{if(el.isConnected)parada()}}
const vivos=new Set;new MutationObserver(()=>{for(const e of vivos)if(!e.isConnected){vivos.delete(e);e.fecha?.()}for(const e of document.querySelectorAll('.mv:not([data-ok])')){vivos.add(e);liga(e)}}).observe(document.documentElement,{childList:true,subtree:true});
window.movimento=(s,n)=>`<div class="mv" data-mv="${s}" data-n="${n}"></div>`;
}
