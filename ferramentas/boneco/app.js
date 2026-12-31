// Toca o exercício no app. window.boneco.liga(tela, nome) devolve os controles.
import{Cena}from'./corpo.js';import{EX}from'./exercicios.js';
const suave=t=>t*t*(3-2*t);
// lista de trechos: [de, até, segundos]; de = até quando segura a posição
export function roteiro(ex){const n=ex.k.length,R=[];if(ex.rapido){for(let i=0;i<n;i++)R.push([i,(i+1)%n,ex.ini!=null?.27:.32]);return R}
 if(ex.seg)return[[0,0,.7],[0,1,1.1],[1,1,4.5]];
 if(n===2)return[[0,0,.45],[0,1,.95],[1,1,.45],[1,0,1.25]];
 for(let i=0;i<n;i++){const p=ex.para?ex.para[i]:1;if(p)R.push([i,i,.22]);R.push([i,(i+1)%n,ex.rit?.[i]??.95])}return R}
window.boneco={EX,tem:n=>n in EX,liga(tela,nome,op){const ex=op?{...EX[nome],...op}:EX[nome],cv=document.createElement('canvas');cv.style.cssText='display:block;width:100%;height:100%;touch-action:pan-y;cursor:grab';tela.append(cv);
 const w=()=>[Math.max(200,tela.clientWidth),Math.max(160,tela.clientHeight)],c=new Cena(cv,ex,...w(),Math.min(2,devicePixelRatio||1)),R=roteiro(ex),tot=R.reduce((s,r)=>s+r[2],0);let t=0,vel=1,anda=true,vivo=false,ult=0,q=0;
 const pinta=()=>{let x=t%tot,i=0;while(i<R.length-1&&x>=R[i][2]){x-=R[i][2];i++}const[a,b,d]=R[i],u=a===b?0:ex.rapido?(1-Math.cos(Math.PI*Math.min(1,x/d)))/2:suave(Math.min(1,x/d));c.desenha(a,b,u,(ex.ini||0)+t/tot);r.fase?.(ex.seg?(a===b&&a===1?'segura':'entra'):'')};
 const quadro=h=>{q=0;if(!vivo)return;const dt=Math.min(.05,(h-ult)/1000);ult=h;if(anda){t+=dt*vel;if(ex.roda)c.az=(ex.az??35)*Math.PI/180+Math.sin(t*.22)*ex.roda}pinta();if(anda)q=requestAnimationFrame(quadro)};
 const vai=()=>{if(!q&&vivo){ult=performance.now();q=requestAnimationFrame(quadro)}};
 const ro=new ResizeObserver(()=>{c.dim(...w());vai()});ro.observe(tela);
 let x0=null;cv.onpointerdown=e=>{x0=e.clientX;cv.setPointerCapture(e.pointerId);cv.style.cursor='grabbing'};cv.onpointermove=e=>{if(x0==null)return;c.az-=(e.clientX-x0)*.011;x0=e.clientX;vai();r.girou?.()};cv.onpointerup=cv.onpointercancel=()=>{x0=null;cv.style.cursor='grab'};
 cv.addEventListener('webglcontextlost',e=>{e.preventDefault();if(vivo!==null)r.caiu?.()});
 const r={anda(v){anda=v;vai()},devagar(v){vel=v?.4:1},visivel(v){vivo=v;if(v)vai();else{cancelAnimationFrame(q);q=0}},gira(g){c.az+=g;vai()},vai(s){t=s;pinta()},tot,fim(){vivo=null;cancelAnimationFrame(q);ro.disconnect();c.fim()}};return r}};
