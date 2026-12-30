// Desenhos em movimento: cada arquivo de movimento/ tem 9 quadros (3 x 3), do início ao fim do exercício.
{
const css=document.createElement('style');css.textContent=`.mv{max-width:440px;margin:16px 0}.mv .tela{background:#fff;border-radius:8px;overflow:hidden;display:grid;place-items:center;height:260px;position:relative}
.mv .q{height:240px;max-width:100%;background-size:300% 300%;background-repeat:no-repeat}.mv .fase{position:absolute;left:10px;top:8px;color:#17181a;font-weight:600;font-size:14px}.mv .row{margin-top:8px}.como .mv{margin:0 0 10px}`;document.head.append(css);
const SEGURA=new Set(['prancha','prancha-lateral','cadeira-na-parede','canoa-isometrica','isometria-de-afundo','ponte-isometrica','flexao-isometrica']),SOLTO=new Set(['pular-corda','corda-naval','escalador','burpee']);
const calmo=matchMedia('(prefers-reduced-motion: reduce)');
// Sequência de [quadro, duração em ms]
function roteiro(s){const ida=[0,1,2,3,4,5,6,7,8],volta=[7,6,5,4,3,2,1],q=(a,ms)=>a.map(i=>[i,ms]);
 if(SEGURA.has(s))return[[0,600],...q(ida.slice(1,8),90),[8,4000]];
 if(s==='burpee')return[[0,350],...q([1,2,3],80),[4,300],...q([5,6,7],80),[8,350],...q([7,6,5],80),[4,250],...q([3,2,1],80)];
 if(SOLTO.has(s))return q([...ida,...volta],55);
 return[[0,550],...q(ida.slice(1,8),85),[8,550],...q(volta,125)]}
function liga(el){el.dataset.ok='1';const s=el.dataset.mv;
 el.innerHTML='<div class="tela"><div class="q" role="img"></div><span class="fase"></span></div><div class="row"><button type="button" data-a="p"></button><button type="button" data-a="l" aria-pressed="false">Devagar</button></div>';
 const q=el.querySelector('.q'),fase=el.querySelector('.fase'),bp=el.querySelector('[data-a=p]'),bl=el.querySelector('[data-a=l]'),R=roteiro(s);q.setAttribute('aria-label','Desenho em movimento: '+el.dataset.n);
 let i=0,anda=!calmo.matches,lento=false,visto=true,t=null;
 const mostra=()=>{const f=R[i][0];q.style.backgroundPosition=f%3*50+'% '+(f/3|0)*50+'%';fase.textContent=SEGURA.has(s)?(f===8?'Segure a posição':'Entre na posição'):''};
 const passo=()=>{clearTimeout(t);if(!el.isConnected){io.disconnect();return}if(!anda||!visto)return;t=setTimeout(()=>{i=(i+1)%R.length;mostra();passo()},R[i][1]*(lento?2.6:1))};
 const botao=()=>bp.textContent=anda?'Pausar':'Ver movimento';
 bp.onclick=()=>{anda=!anda;botao();passo()};bl.onclick=()=>{lento=!lento;bl.setAttribute('aria-pressed',lento);if(!anda){anda=true;botao()}passo()};
 const io=new IntersectionObserver(e=>{visto=e.at(-1).isIntersecting;passo()});
 const im=new Image();im.onload=()=>{q.style.aspectRatio=im.naturalWidth+'/'+im.naturalHeight;q.style.backgroundImage=`url(${im.src})`;mostra();io.observe(el)};
 im.onerror=()=>{el.outerHTML=`<img class="fg" src="exercicios/${s}.webp" alt="">`};im.src='movimento/'+s+'.webp';botao()}
new MutationObserver(()=>{for(const e of document.querySelectorAll('.mv:not([data-ok])'))liga(e)}).observe(document.documentElement,{childList:true,subtree:true});
window.movimento=(s,n)=>`<div class="mv" data-mv="${s}" data-n="${n}"></div>`;
}
