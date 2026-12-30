// Posições de cada exercício. Medidas em metros: y para cima, z para a frente do boneco, x para fora do corpo (vale para os dois lados).
// p quadril, t inclinação do tronco (0 em pé, 90 de bruços, -90 de costas), c curva da coluna, tl inclinação lateral, tw giro dos ombros.
// Braços: m mão + o lado do cotovelo, ou A [frente, abertura, dobra]. Pernas: f tornozelo + j lado do joelho, ou L [frente, abertura, dobra]. d/e no fim = só um lado.
import{V,ferro,claro,preto,barra,halteres,halter,kettlebell,cabo,cordaTri,torre,banco,assento,banqueta,em,tubo,preso,rolo,placa,esfera,corda,liga,haste}from'./corpo.js';
const pe={p:[0,.905,0],f:[.11,.06,0]},SE=[0,.55,0],sen={p:SE,f:[.17,.06,.42],j:[.25,1,.6]},sup={p:[0,.55,.1],t:-90,f:[.27,.06,.44],j:[.35,1,.5]};
const PT={fp:[0,-1,.35],fn:[0,.35,1],j:[0,-1,0],cab:-18};
// corpo reto apoiado nas pontas dos pés, com o ombro na altura y
const reto=(y,zp=-.78,yp=.13)=>{const s=(y-yp)/1.295,c=Math.sqrt(1-s*s);return{p:[0,yp+.845*s,zp+.845*c],t:90-Math.asin(s)*180/Math.PI,f:[.09,yp,zp]}};
const NU={mt:[.1,.66,-.07],ot:[1,.15,-.1]};
const bInc=[0,.55,.1],lin=(t)=>assento(bInc,t);
const rec=[0,.42,-.1];// leg press
const dir45=d=>[.15,.42+.707*d,-.1+.707*d];
const LPob=[assento(rec,-48,.8),em(.09,.09,1.7,.36,.62,.42,claro,-45),em(.09,.09,1.7,-.36,.62,.42,claro,-45),
 preso(placa(.62,.5,.05,claro),(m,b)=>{m.position.copy(b.fm).add(V(0,.07,.0)).addScaledVector(V(0,.707,.707),.075+(b.q.pl||0));m.rotation.x=-45*Math.PI/180+Math.PI/2+Math.PI/2+Math.PI/2}),
 ...[-1,1].map(s=>preso(rolo(.2,.07),(m,b)=>{m.position.copy(b.fm).addScaledVector(V(0,.707,.707),.2+(b.q.pl||0));m.position.x=s*.4}))];
const LPf={fp:[.08,.707,-.707],fn:[0,-.707,-.707],j:[.3,.7,-.7],p:rec,t:-48,m:[.27,.4,.0],o:[.5,-.3,-1]};
const cadeira=(y,...m)=>[assento([0,y,0],-8,.8),...m];
const roloPe=(lado)=>preso(rolo(.05,.42),(m,b)=>m.position.copy(b.fm).addScaledVector(b.ffd,lado*.085).addScaledVector(b.cnd,-.05));
const eixoCad=y=>[liga(b=>V(.25,y,.42),b=>b.fm.clone().add(V(.25,0,0)).addScaledVector(b.cnd,-.05),.02)];
const PES={c:[.2,0,1]};
const mach=(px,py,pz)=>[1,-1].map(s=>liga(()=>V(s*px,py,pz),b=>s>0?b.md:b.me,.022));
const ALTA=[torre(0,.62,2.12,.42),em(.42,.06,.14,0,.7,.36,preto),em(.05,.66,.05,0,.33,.44,ferro),banqueta(SE)];
const sobeDesce=(a,b)=>[a,b];
const passo={fd:[.1,.06,.42],fe:[.1,.16,-.46],fpe:[0,-.75,.66],fne:[0,.66,.75],jd:[.1,.4,1],je:[.05,-.8,.6]};
const agacho=(p,t)=>({p,t});
const S=Math.sin,PI=Math.PI;
export const EX={
'rosca-direta':{at:['biceps'],ap:['antebraco'],ob:[barra(1.15,[.13])],k:[{...pe,A:[0,4,10]},{A:[12,4,132]}]},
'rosca-alternada':{at:['biceps'],ap:['antebraco'],ob:[halteres('x')],k:[{...pe,A:[0,7,8]},{Ad:[10,5,132]},{},{Ae:[10,5,132]}]},
'rosca-martelo':{at:['biceps','antebraco'],ob:[halteres('n')],k:[{...pe,A:[0,7,8]},{A:[10,5,128]}]},
'rosca-concentrada':{at:['biceps'],az:28,ob:[banqueta(SE),halteres('x','d')],k:[{...sen,t:48,cab:-10,f:[.36,.06,.36],j:[.6,1,.5],Ad:[12,-2,12],nd:[-.45,.3,1],me:[.27,.62,.26],oe:[1,.4,-.2]},{Ad:[12,-2,118]}]},
'triceps-na-corda':{at:['triceps'],az:62,ob:[torre(0,.78,2.12,.3),cordaTri([0,2.08,.48])],k:[{...pe,t:8,A:[8,-3,105]},{A:[0,3,10]}]},
'triceps-testa':{at:['triceps'],az:58,el:20,ob:[banco(),barra(1.1,[.12])],k:[{...sup,A:[180,2,8]},{A:[190,2,108]}]},
'triceps-frances':{at:['triceps'],az:60,ob:[banqueta(SE),halter()],k:[{...sen,m:[.04,1.56,-.05],o:[.25,.4,1]},{m:[.04,1.2,-.24],o:[.25,1,.5]}]},
'triceps-no-banco':{at:['triceps'],ap:['ombro','peito'],az:62,ob:[em(1,.07,.3,0,.415,-.3),em(.05,.38,.24,.38,.19,-.3,ferro),em(.05,.38,.24,-.38,.19,-.3,ferro)],k:[{p:[0,.55,-.03],m:[.24,.47,-.22],o:[.1,.1,-1],f:[.1,.07,.64],j:[.1,1,.3],fp:[.15,.6,.8],fn:[0,.8,-.6]},{p:[0,.3,-.0]}]},
'supino-reto':{at:['peito'],ap:['triceps','ombro'],az:48,el:24,ob:[banco(),barra(1.6,[.2])],k:[{...sup,m:[.34,1.11,-.34],o:[1,-.8,.35]},{m:[.37,.72,-.27]}]},
'supino-inclinado':{at:['peito'],ap:['ombro','triceps'],az:48,el:20,ob:[lin(-55),barra(1.6,[.2])],k:[{...sup,t:-55,m:[.34,1.35,-.23],o:[1,-.8,.4]},{m:[.37,.96,-.1]}]},
'crucifixo':{at:['peito'],ap:['ombro'],az:38,el:24,ob:[banco(),halteres('z')],k:[{...sup,A:[180,8,16],n:[-.4,.5,0]},{A:[180,80,20],n:[-.3,1,0]}]},
'flexao-de-braco':{at:['peito'],ap:['triceps','ombro'],az:62,el:16,k:[{...PT,...reto(.6),m:[.27,.045,.44],o:[1,.3,-.7]},{...reto(.23),cab:-10}]},
'puxada-alta':{at:['costas'],ap:['biceps'],az:148,el:12,ob:[...ALTA,cabo([0,2.08,.2]),barra(1.05)],k:[{...sen,m:[.4,1.53,.12],o:[1,-.6,-.2]},{t:-12,m:[.4,1.1,.12]}]},
'remada-curvada':{at:['costas'],ap:['biceps','lombar'],az:60,ob:[barra(1.4,[.2])],k:[{p:[0,.82,-.17],t:62,cab:-25,f:[.13,.06,0],m:[.27,.46,.2],o:[.3,.6,-1]},{m:[.27,.76,.09]}]},
'remada-baixa':{at:['costas'],ap:['biceps'],az:66,ob:[em(.36,.07,1,0,.285,.12),em(.06,.25,.06,0,.125,-.2,ferro),em(.06,.25,.06,0,.125,.42,ferro),em(.5,.34,.05,0,.38,.83,claro,-14),torre(0,1.2,.64),cabo([0,.64,1.16])],k:[{p:[0,.42,0],t:14,f:[.12,.36,.73],j:[.2,1,0],fp:[.1,1,-.2],fn:[0,-.1,-1],m:[.05,.72,.6],o:[.3,-.6,-1]},{t:-4,m:[.06,.62,.17]}]},
'desenvolvimento-de-ombros':{at:['ombro'],ap:['triceps'],az:28,ob:[assento(SE,-6),halteres('x')],k:[{...sen,t:-6,m:[.36,1.12,-.02],o:[.6,-1,.15]},{m:[.22,1.55,-.03]}]},
'elevacao-lateral':{at:['ombro'],ap:['trapezio'],az:20,ob:[halteres('z')],k:[{...pe,A:[8,7,14],n:[0,.2,1]},{A:[8,86,14]}]},
'elevacao-frontal':{at:['ombro'],az:55,ob:[halteres('x')],k:[{...pe,A:[8,2,8]},{A:[88,2,8]}]},
'agachamento':{at:['quadriceps','gluteo'],ap:['posterior'],az:45,barraT:[.44,-.12],pegada:.38,ob:[barra(1.6,[.21,.15])],k:[{p:[0,.895,0],t:4,f:[.19,.06,0],j:[.3,0,1],o:[.3,-1,-.5]},{...agacho([0,.46,-.26],38),j:[.55,.2,1],cab:-20}]},
'leg-press':{at:['quadriceps','gluteo'],ap:['posterior'],az:62,el:16,ob:LPob,k:[{...LPf,f:dir45(.8)},{f:dir45(.47)}]},
'cadeira-extensora':{at:['quadriceps'],az:55,ob:cadeira(.62,roloPe(1),...eixoCad(.6)),k:[{p:[0,.62,0],t:-8,L:[88,3,84],ts:95,m:[.24,.55,.05],o:[.3,0,-1]},{L:[88,3,8]}]},
'mesa-flexora':{at:['posterior'],ap:['panturrilha'],az:58,el:20,ob:[banco(.5,.12,1.25),roloPe(-1),liga(()=>V(.2,.52,-.42),b=>b.fm.clone().add(V(.2,0,0)).addScaledVector(b.cnd,-.05),.02)],k:[{p:[0,.61,0],t:90,cab:-14,L:[-90,3,4],ts:105,m:[.23,.46,.62],o:[1,-.3,0]},{L:[-90,3,108]}]},
'stiff':{at:['posterior','gluteo'],ap:['lombar'],az:62,ob:[barra(1.4,[.2])],k:[{...pe,t:4,m:[.23,.78,.12],o:[.4,0,-1]},{p:[0,.86,-.2],t:78,cab:-20,m:[.23,.4,.13]}]},
'elevacao-pelvica':{at:['gluteo'],ap:['posterior'],az:60,barraT:[.03,.15],barraP:1,pegada:.33,ob:[em(1.1,.09,.34,0,.355,-.5),em(.06,.31,.28,.42,.155,-.5,ferro),em(.06,.31,.28,-.42,.155,-.5,ferro),barra(1.5,[.21])],k:[{p:[0,.22,-.05],t:-51,f:[.15,.06,.46],j:[.12,1,.4],o:[1,.2,-.6],cab:12},{p:[0,.47,.045],t:-86,cab:22}]},
'cadeira-abdutora':{at:['abdutor','gluteo'],az:18,el:20,ob:cadeira(.55,...[1,-1].map(s=>preso(placa(.05,.16,.2),(m,b)=>{const j=s>0?b.jd:b.je;m.position.copy(j).add(V(s*.09,0,-.03))}))),k:[{p:SE,t:-8,L:[86,0,86],ts:92,m:[.25,.5,.06],o:[.5,0,-1]},{L:[86,36,86]}]},
'panturrilha':{at:['panturrilha'],az:118,ob:[em(.6,.12,.34,0,.06,.2,preto),tubo([-.5,1.12,.42],[.5,1.12,.42],.02,ferro),tubo([.5,0,.42],[.5,1.12,.42],.025,ferro),tubo([-.5,0,.42],[-.5,1.12,.42],.025,ferro)],k:[{p:[0,.97,0],f:[.1,.135,0],fp:[.05,.4,1],fn:[0,1,-.4],m:[.2,1.14,.4],o:[.4,-1,-.2]},{p:[0,1.09,.03],f:[.1,.255,.04],fp:[.05,-.75,1],fn:[0,1,.75]}]},
'prancha':{seg:1,at:['abdomen'],ap:['ombro','gluteo'],az:66,k:[{...PT,...reto(.345),p:[0,.17,.02],t:66,m:[.12,.045,.75],o:[.1,-1,-1]},{...reto(.345),t:80,cab:-14}]},
'prancha-lateral':{seg:1,at:['obliquo','abdomen'],ap:['ombro'],az:-62,k:[{gi:-90,p:[0,.2,-.0],t:58,fd:[0,.06,-.8],fe:[0,.15,-.8],jd:[-1,0,0],je:[1,0,0],fpd:[-1,0,-.1],fpe:[1,0,-.1],fn:[0,.2,1],md:[-.3,.045,.46],od:[1,-1,0],me:[.06,.42,.06],oe:[.3,.8,.1]},{p:[0,.37,-.005],t:70,me:[.06,.52,.08]}]},
'isometria-de-afundo':{seg:1,at:['quadriceps','gluteo'],az:58,k:[{p:[0,.8,0],...passo,mt:[.17,.06,.05],ot:[1,0,-.5]},{p:[0,.5,0]}]},
'cadeira-na-parede':{seg:1,at:['quadriceps'],ap:['gluteo'],az:55,ob:[em(1.3,1.9,.06,0,.95,-.185,claro)],k:[{p:[0,.84,0],f:[.14,.06,.43],j:[.15,.6,1],mt:[-.1,.33,.17],ot:[1,-.5,.3]},{p:[0,.5,0]}]},
'ponte-isometrica':{seg:1,at:['gluteo'],ap:['posterior'],az:62,k:[{p:[0,.13,0],t:-90,f:[.13,.06,.38],j:[.1,1,.3],m:[.3,.05,.1],o:[1,-.2,0]},{p:[0,.37,-.07],t:-122,cab:28}]},
'canoa-isometrica':{seg:1,at:['abdomen'],ap:['quadriceps'],az:62,k:[{p:[0,.12,0],t:-90,L:[90,2,2],ts:140,A:[88,6,3]},{t:-80,c:34,L:[113,2,2],A:[104,3,3]}]},
'flexao-isometrica':{seg:1,at:['peito','triceps'],ap:['abdomen'],az:62,el:16,k:[{...PT,...reto(.6),m:[.21,.045,.44],o:[.15,.5,-1]},{...reto(.33)}]},
'burpee':{at:['quadriceps','peito'],ap:['ombro','abdomen'],az:58,rit:[.45,.35,.4,.35,.45],k:[{...pe,m:[.24,.8,.06],o:[.3,-.2,-1]},{p:[0,.36,-.14],t:62,cab:-15,f:[.16,.09,-.02],j:[.7,.2,1],m:[.21,.045,.38]},{...PT,...reto(.6,-.84),m:[.21,.045,.38]},{p:[0,.36,-.14],t:62,cab:-15,f:[.16,.09,-.02],j:[.7,.2,1],m:[.21,.045,.38]},{p:[0,1.06,0],f:[.1,.22,0],fp:[.1,-.8,.6],fn:[0,.6,.8],m:[.2,2.08,.03],o:[.5,.3,1]}]},
'escalador':{at:['abdomen'],ap:['quadriceps','ombro'],az:64,rapido:1,k:[{...PT,...reto(.6),m:[.2,.045,.42],o:[.3,0,-1],fd:[.1,.2,-.12],j:[.1,-1,.5]},{fd:[.09,.13,-.78],fe:[.1,.2,-.12]}]},
'kettlebell-swing':{at:['gluteo','posterior'],ap:['lombar'],az:60,ob:[kettlebell],k:[{p:[0,.76,-.2],t:62,cab:-25,f:[.24,.06,0],j:[.4,0,1],A:[-30,-15,4]},{p:[0,.885,0],t:-2,cab:0,A:[86,-15,4]}]},
'afundo-caminhando':{at:['quadriceps','gluteo'],az:55,k:[{...pe,jd:[.1,.4,1],je:[.1,.4,1],mt:[.17,.06,.05],ot:[1,0,-.5]},{p:[0,.5,0],...passo},{},{p:[0,.5,0],fe:passo.fd,fd:passo.fe,fpd:passo.fpe,fnd:passo.fne,je:passo.jd,jd:passo.je}]},
'subida-no-caixote':{at:['quadriceps','gluteo'],az:58,ob:[em(.6,.4,.42,0,.2,.45,claro)],rit:[.7,.6,.8],k:[{p:[0,.89,.04],t:8,fd:[.11,.46,.38],fe:[.11,.06,-.02],j:[.1,.3,1],A:[0,8,20]},{p:[0,1.12,.26],t:14,fe:[.11,.42,.02],A:[10,8,40]},{p:[0,1.3,.38],t:0,fe:[.11,.46,.38]}]},
'abdominal':{at:['abdomen'],az:64,k:[{p:[0,.13,0],t:-90,f:[.13,.06,.42],j:[.1,1,.3],...NU},{c:42}]},
'pular-corda':{at:['panturrilha'],ap:['ombro'],az:38,rapido:1,ob:[corda(b=>{const f=b.fase*2*PI,a=b.md,c=b.me;return[...Array(25)].map((_,i)=>{const w=i/24*PI,R=S(w);return V(a.x*Math.cos(w)*(1+.25*R),a.y-R*Math.cos(f)*(Math.cos(f)>0?a.y-.03:.95),a.z-S(f)*R*.95)})},.007,preto,1)],k:[{p:[0,.88,0],f:[.09,.06,0],A:[-6,16,70],n:[.75,0,.8]},{p:[0,1,0],f:[.09,.17,0],fp:[.1,-.6,1],fn:[0,1,.6]}],ini:.5},
'corda-naval':{at:['ombro','costas'],ap:['abdomen','quadriceps'],az:62,rapido:1,fora:p=>p.z<1.5,ob:['d','e'].map(k=>corda(b=>{const h=b['m'+k],s=k==='d'?1:-1;return[...Array(17)].map((_,i)=>{const w=i/16;return V(h.x*(1-w)+s*.1*w,h.y*(1-w)**2+.03+S(w*PI)*.17*(1+S(w*11-b.fase*2*PI+(k==='d'?PI:0))),h.z+(2.1-h.z)*w)})},.018)),k:[{p:[0,.68,-.2],t:34,cab:-18,f:[.2,.06,0],j:[.4,.1,1],md:[.2,1.02,.42],me:[.2,.62,.38],o:[.4,-.4,-1]},{md:[.2,.62,.38],me:[.2,1.02,.42]}]},
'supino-com-halteres':{at:['peito'],ap:['triceps','ombro'],az:48,el:24,ob:[banco(),halteres('x')],k:[{...sup,m:[.38,.74,-.27],o:[1,-.8,.35]},{m:[.2,1.12,-.34]}]},
'supino-declinado':{at:['peito'],ap:['triceps'],az:48,el:20,ob:[em(.27,.07,1.0,0,.45,-.2,preto,17),em(.06,.5,.06,0,.25,.2,ferro),em(.06,.24,.06,0,.12,-.55,ferro),em(.45,.04,.06,0,.02,.2,ferro),em(.45,.04,.06,0,.02,-.55,ferro),tubo([-.26,.6,.5],[.26,.6,.5],.055,preto),tubo([0,.5,.2],[0,.58,.5],.03,ferro),barra(1.5,[.2])],k:[{p:[0,.63,.12],t:-107,cab:8,f:[.13,.35,.62],j:[.1,1,.5],fp:[.1,.2,1],m:[.34,1.03,-.22],o:[1,-.8,.35]},{m:[.37,.69,-.13]}]},
'supino-inclinado-com-halteres':{at:['peito'],ap:['ombro','triceps'],az:48,el:20,ob:[lin(-55),halteres('x')],k:[{...sup,t:-55,m:[.38,.97,-.1],o:[1,-.8,.4]},{m:[.2,1.38,-.22]}]},
'supino-na-maquina':{at:['peito'],ap:['triceps','ombro'],az:52,ob:[assento(SE,-6,.95),...mach(.42,1.75,-.15),tubo([-.42,1.75,-.15],[.42,1.75,-.15],.03,claro),tubo([.42,0,-.25],[.42,1.75,-.15],.03,claro),tubo([-.42,0,-.25],[-.42,1.75,-.15],.03,claro)],k:[{...sen,t:-6,m:[.31,.9,.16],o:[1,-.1,-.8]},{m:[.24,.92,.5]}]},
'voador':{at:['peito'],az:30,el:18,ob:[assento(SE,-6,.95),...['d','e'].map(k=>preso(placa(.13,.28,.05),(m,b)=>{const c=b['c'+k].clone().lerp(b['m'+k],.45),s=k==='d'?1:-1,a=b['c'+k].clone().sub(b.noU(s*.185,.45,0)).normalize(),n=V(a.z*s,0,-a.x*s);m.position.copy(c).add(n.multiplyScalar(-.0)).add(V(a.z*-s,0,Math.abs(a.x)).multiplyScalar(-.0));m.position.addScaledVector(V(-a.z*s,0,a.x*s),.06);m.lookAt(m.position.clone().add(V(-a.z*s,0,a.x*s)))})),...['d','e'].map(k=>liga(b=>V(k==='d'?.2:-.2,1.62,-.04),b=>b['c'+k].clone().lerp(b['m'+k],.95).setY(1.62),.02)),...['d','e'].map(k=>liga(b=>b['c'+k].clone().lerp(b['m'+k],.95).setY(1.62),b=>b['m'+k],.018)),tubo([0,0,-.24],[0,1.62,-.24],.035,claro),tubo([-.22,1.62,-.1],[.22,1.62,-.1],.03,claro),tubo([0,1.62,-.24],[0,1.62,-.1],.03,claro)],k:[{...sen,t:-6,A:[90,78,90],n:[0,1,0]},{A:[90,-4,90]}]},
'crossover':{at:['peito'],ap:['ombro'],az:18,el:10,ob:[torre(1.05,-.12,1.95),torre(-1.05,-.12,1.95),cabo([1.05,1.95,-.12],'md'),cabo([-1.05,1.95,-.12],'me')],k:[{p:[0,.86,0],t:18,fd:[.11,.06,.24],fe:[.11,.09,-.24],fpe:[.1,-.35,1],fne:[0,1,.35],m:[.7,1.33,.18],o:[.2,-.3,-1]},{m:[.05,.84,.44],o:[1,.3,-.4]}]},
'paralelas':{at:['peito','triceps'],ap:['ombro'],az:48,ob:[1,-1].flatMap(s=>[tubo([s*.29,1.0,-.35],[s*.29,1.0,.35],.02,ferro),tubo([s*.29,0,-.32],[s*.29,1,-.32],.022,ferro),tubo([s*.29,0,.32],[s*.29,1,.32],.022,ferro)]),k:[{p:[0,1.12,-.03],t:6,L:[0,2,62],ts:130,m:[.29,1.01,.02],o:[.3,.1,-1]},{p:[0,.86,-.13],t:27}]},
'pullover-com-halter':{at:['costas','peito'],ap:['triceps'],az:62,el:18,ob:[banco(),halter()],k:[{...sup,A:[178,-16,12]},{A:[242,-16,18]}]},
'barra-fixa':{at:['costas'],ap:['biceps'],az:148,el:8,ob:[tubo([-.75,2.1,0],[.75,2.1,0],.018,ferro),tubo([.75,0,0],[.75,2.1,0],.03,claro),tubo([-.75,0,0],[-.75,2.1,0],.03,claro)],k:[{p:[0,1.12,-.02],L:[-4,2,68],ts:130,m:[.38,2.1,0],o:[.7,-1,.1]},{p:[0,1.47,-.09],t:-9,cab:-8}]},
'barra-fixa-supinada':{at:['costas','biceps'],az:50,el:8,ob:[tubo([-.75,2.1,0],[.75,2.1,0],.018,ferro),tubo([.75,0,0],[.75,2.1,0],.03,claro),tubo([-.75,0,0],[-.75,2.1,0],.03,claro)],k:[{p:[0,1.09,-.02],L:[-4,2,68],ts:130,m:[.16,2.1,0],o:[.15,-1,.6]},{p:[0,1.45,-.12],t:-9,cab:-8}]},
'puxada-supinada':{at:['costas'],ap:['biceps'],az:125,el:12,ob:[...ALTA,cabo([0,2.08,.2]),barra(.6)],k:[{...sen,m:[.17,1.57,.12],o:[.15,-1,.5]},{t:-12,m:[.17,1.1,.14]}]},
'puxada-com-triangulo':{at:['costas'],ap:['biceps'],az:125,el:12,ob:[...ALTA,cabo([0,2.08,.2]),barra(.12)],k:[{...sen,m:[.05,1.55,.13],o:[.5,-1,.4]},{t:-14,m:[.05,1.06,.17],o:[.6,-1,-.2]}]},
'remada-cavalinho':{at:['costas'],ap:['biceps','lombar'],az:58,ob:[liga(()=>V(0,.06,-1),b=>{const d=b.mm.clone().sub(V(0,.06,-1)).normalize();return b.mm.clone().addScaledVector(d,.42)},.018,ferro),preso(()=>haste(V(-.16,0,0),V(.16,0,0),.015,ferro),(m,b)=>{m.position.copy(b.mm)}),...[.26,.32].map(x=>preso(()=>{const m=haste(V(0,-.025,0),V(0,.025,0),.17,preto);return m},(m,b)=>{const d=b.mm.clone().sub(V(0,.06,-1)).normalize();m.position.copy(b.mm).addScaledVector(d,x);m.quaternion.setFromUnitVectors(V(0,1,0),d)}))],k:[{p:[0,.8,-.18],t:56,cab:-22,f:[.23,.06,0],j:[.35,0,1],m:[.12,.52,.24],o:[.35,.6,-1]},{m:[.12,.78,.16]}]},
'pulldown-com-bracos-esticados':{at:['costas'],ap:['triceps'],az:62,ob:[torre(0,.95,2.12,.25),cabo([0,2.08,.7]),barra(.6)],k:[{...pe,p:[0,.9,-.03],t:16,A:[122,2,8]},{A:[14,2,6]}]},
'levantamento-terra':{at:['posterior','gluteo','lombar'],ap:['quadriceps','trapezio'],az:55,ob:[barra(1.5,[.215])],k:[{p:[0,.56,-.24],t:56,cab:-25,f:[.12,.06,0],j:[.2,.2,1],m:[.26,.235,.09],o:[.3,0,-1]},{p:[0,.9,0],t:0,cab:0,m:[.25,.76,.09]}]},
'extensao-lombar':{at:['lombar','gluteo'],ap:['posterior'],az:62,ob:[em(.36,.1,.3,0,.72,.03,preto,45),tubo([0,.66,-.02],[0,.05,.1],.03,ferro),tubo([0,.16,-.64],[0,.68,-.02],.03,ferro),em(.5,.04,.05,0,.02,.12,ferro),em(.5,.04,.05,0,.02,-.68,ferro),tubo([0,.02,-.68],[0,.02,.12],.025,ferro),tubo([-.2,.36,-.66],[.2,.36,-.66],.045,preto),em(.4,.03,.25,0,.17,-.62,claro,-40)],k:[{p:[0,.86,0],t:45,f:[.1,.27,-.6],j:[0,-1,1],fp:[.1,-.7,.7],fn:[0,.7,.7],mt:[-.1,.36,.16],ot:[1,-.6,.3]},{t:108,c:12}]},
'super-homem':{at:['lombar','gluteo'],ap:['ombro'],az:64,k:[{p:[0,.12,0],t:90,cab:-8,A:[90,5,3],L:[-90,3,2],ts:155},{c:-26,cab:-14,A:[112,5,3],L:[-106,3,3]}]},
'desenvolvimento-com-barra':{at:['ombro'],ap:['triceps'],az:32,ob:[assento(SE,-6),barra(1.5,[.18])],k:[{...sen,t:-6,m:[.35,1.1,.12],o:[.5,-1,.1]},{m:[.33,1.53,-.0]}]},
'desenvolvimento-na-maquina':{at:['ombro'],ap:['triceps'],az:38,ob:[assento(SE,-6,.95),...mach(.36,1.3,-.55),tubo([-.36,1.3,-.55],[.36,1.3,-.55],.03,claro),tubo([.36,0,-.55],[.36,1.3,-.55],.03,claro),tubo([-.36,0,-.55],[-.36,1.3,-.55],.03,claro)],k:[{...sen,t:-6,m:[.36,1.08,.04],o:[.5,-1,.1]},{m:[.3,1.52,-.03]}]},
'desenvolvimento-arnold':{at:['ombro'],ap:['triceps'],az:28,ob:[assento(SE,-6),halteres('x')],k:[{...sen,t:-6,m:[.13,1.1,.2],o:[.1,-1,.7]},{m:[.36,1.2,.02],o:[.8,-1,.1]},{m:[.21,1.55,-.03],o:[.8,-1,.1]},{m:[.36,1.2,.02],o:[.8,-1,.1]}],rit:[.4,.4,.5,.6],para:[1,0,1,0]},
'remada-alta':{at:['ombro','trapezio'],ap:['biceps'],az:30,ob:[barra(1.15,[.13])],k:[{...pe,m:[.14,.78,.12],o:[1,.3,-.2]},{m:[.14,1.2,.16],o:[1,.9,0]}]},
'crucifixo-inverso':{at:['ombro','costas'],ap:['trapezio'],az:28,el:16,ob:[halteres('z')],k:[{p:[0,.8,-.2],t:74,cab:-20,f:[.13,.06,0],A:[4,3,14],n:[-.4,-1,.2]},{A:[4,84,16],n:[-.2,-1,.2]}]},
'encolhimento':{at:['trapezio'],az:25,ob:[halteres('n')],k:[{...pe,A:[0,8,4]},{sh:.065}]},
'rosca-scott':{at:['biceps'],ap:['antebraco'],az:58,ob:[banqueta(SE),em(.55,.06,.4,0,.79,.31,preto,45),tubo([0,.76,.3],[0,.03,.3],.03,ferro),em(.5,.04,.3,0,.02,.3,ferro),barra(1,[.12])],k:[{...sen,t:14,f:[.27,.06,.38],j:[.7,1,.5],A:[46,-2,14]},{A:[46,-2,122]}]},
'rosca-inclinada':{at:['biceps'],az:50,ob:[assento(bInc,-38),halteres('x')],k:[{...sup,t:-38,A:[-2,8,6]},{Ad:[4,8,130]},{},{Ae:[4,8,130]}]},
'rosca-na-polia':{at:['biceps'],ap:['antebraco'],az:58,ob:[torre(0,.75,.14,.12),cabo([0,.16,.6]),barra(.6)],k:[{...pe,A:[4,2,16]},{A:[12,2,128]}]},
'rosca-inversa':{at:['antebraco','biceps'],az:35,ob:[halteres('x')],k:[{...pe,A:[2,3,8]},{A:[12,3,122]}]},
'triceps-na-barra':{at:['triceps'],az:62,ob:[torre(0,.78,2.12,.3),cabo([0,2.08,.48]),barra(.5)],k:[{...pe,t:8,A:[8,0,105]},{A:[0,0,10]}]},
'triceps-coice':{at:['triceps'],az:66,ob:[banco(.44,.02,1.15,-.12),halteres('n','d')],k:[{p:[0,.9,-.2],t:72,cab:-20,fd:[.17,.06,-.22],jd:[.2,0,1],Le:[2,0,92],ts:120,me:[.14,.49,.32],oe:[.3,0,-1],Ad:[-70,3,82]},{Ad:[-74,3,8]}]},
'supino-fechado':{at:['triceps'],ap:['peito'],az:50,el:22,ob:[banco(),barra(1.5,[.18])],k:[{...sup,m:[.18,1.12,-.34],o:[.3,-.8,1]},{m:[.18,.72,-.22]}]},
'agachamento-hack':{at:['quadriceps','gluteo'],az:62,ob:[em(.6,.05,.5,0,.1,.66,claro,-35),em(.07,.07,1.9,.36,.72,-.22,claro,55),em(.07,.07,1.9,-.36,.72,-.22,claro,55),em(.8,.05,.06,0,.03,-.9,ferro),em(.8,.05,.06,0,.03,.75,ferro),preso(placa(.42,.85,.07),(m,b)=>{m.position.copy(b.noT(0,.24,-.17));m.rotation.x=-35*PI/180}),...[1,-1].map(s=>preso(placa(.12,.08,.24),(m,b)=>{m.position.copy(b.noT(s*.17,.57,-.02));m.rotation.x=-35*PI/180}))],k:[{p:[0,.86,.06],t:-35,cab:14,f:[.17,.18,.53],j:[.3,.3,1],fp:[.15,.57,.82],fn:[0,.82,-.57],mt:[.27,.5,.13],ot:[.6,-1,.2]},{p:[0,.54,.285]}]},
'agachamento-no-smith':{at:['quadriceps','gluteo'],ap:['posterior'],az:42,barraT:[.44,-.12],pegada:.38,ob:[barra(1.7,[.19]),...[.66,-.66].flatMap(x=>[tubo([x,0,-.09],[x,2.05,-.09],.022,claro),em(.06,.05,.9,x,.025,-.09,preto)]),tubo([-.66,2.05,-.09],[.66,2.05,-.09],.022,claro)],k:[{p:[0,.88,0],t:3,f:[.18,.06,.15],j:[.3,0,1],o:[.3,-1,-.5]},{p:[0,.46,-.13],t:18,j:[.5,.2,1]}]},
'agachamento-frontal':{at:['quadriceps'],ap:['gluteo','abdomen'],az:45,barraT:[.5,.085],pegada:.24,ob:[barra(1.6,[.2])],k:[{p:[0,.895,0],t:2,f:[.19,.06,0],j:[.3,0,1],o:[.2,.25,1]},{p:[0,.45,-.18],t:22,j:[.55,.2,1],cab:-14}]},
'agachamento-sumo':{at:['adutor','gluteo'],ap:['quadriceps'],az:22,ob:[halter([0,-1,0])],k:[{p:[0,.82,0],t:4,f:[.4,.06,0],fp:[.8,0,.8],j:[1,0,.8],A:[4,-17,4]},{p:[0,.52,-.08],t:12,A:[10,-17,4]}]},
'afundo-com-halteres':{at:['quadriceps','gluteo'],az:55,ob:[halteres('n')],k:[{...pe,jd:[.1,.4,1],je:[.1,.4,1],A:[0,9,4]},{p:[0,.5,0],...passo}]},
'cadeira-flexora':{at:['posterior'],ap:['panturrilha'],az:55,ob:cadeira(.62,roloPe(-1),...eixoCad(.6),em(.4,.07,.1,0,.74,.3,preto)),k:[{p:[0,.62,0],t:-8,L:[88,3,14],ts:92,m:[.24,.55,.05],o:[.3,0,-1]},{L:[88,3,98]}]},
'cadeira-adutora':{at:['adutor'],az:18,el:20,ob:cadeira(.55,...[1,-1].map(s=>preso(placa(.05,.16,.2),(m,b)=>{const j=s>0?b.jd:b.je;m.position.copy(j).add(V(-s*.085,0,-.05))}))),k:[{p:SE,t:-8,L:[86,36,86],ts:92,m:[.25,.5,.06],o:[.5,0,-1]},{L:[86,6,86]}]},
'gluteo-na-polia':{at:['gluteo'],ap:['posterior'],az:66,ob:[torre(0,.62,.14,.1),tubo([-.22,1.2,.56],[.22,1.2,.56],.018,ferro),cabo([.05,.15,.5],'fd'),preso(()=>haste(V(0,-.035,0),V(0,.035,0),.05,preto),(m,b)=>{m.position.copy(b.fd).addScaledVector(b.cnd,-.06);m.quaternion.setFromUnitVectors(V(0,1,0),b.cnd)})],k:[{p:[0,.9,0],t:10,fe:[.1,.06,0],Ld:[14,0,8],ts:92,m:[.17,1.2,.53],o:[.6,-1,0]},{t:16,Ld:[-36,0,10]}]},
'panturrilha-sentado':{at:['panturrilha'],az:60,ob:[banqueta(SE),em(.5,.09,.16,0,.045,.52,claro),preso(placa(.46,.08,.13),(m,b)=>m.position.copy(b.jd.clone().add(b.je).multiplyScalar(.5)).add(V(0,.095,-.05))),liga(()=>V(0,.05,.78),b=>b.jd.clone().add(b.je).multiplyScalar(.5).add(V(0,.1,.02)),.025),preso(rolo(.12,.12),(m,b)=>m.position.copy(b.jd.clone().add(b.je).multiplyScalar(.5)).add(V(0,.12,.13)))],k:[{p:SE,f:[.14,.1,.4],j:[.1,1,.6],fp:[.05,.3,1],fn:[0,1,-.3],mt:[.15,.12,.3],ot:[.6,-.4,-1]},{f:[.14,.205,.42],fp:[.05,-.65,1],fn:[0,1,.65]}]},
'panturrilha-no-leg-press':{at:['panturrilha'],az:62,el:16,ob:LPob,k:[{...LPf,f:dir45(.78),fp:[.08,.9,-.4],fn:[0,-.4,-.9],pl:-.01},{f:dir45(.835),fp:[.08,.98,.15],fn:[0,.15,-.98],pl:.045}]},
'abdominal-na-polia':{at:['abdomen'],az:62,ob:[banqueta(SE),torre(0,-.62,2.12,.0),tubo([0,2.12,-.62],[0,2.12,-.2],.02,claro),cordaTri([0,2.1,-.2])],k:[{...sen,mt:[.09,.68,.08],ot:[.5,-1,.5]},{t:14,c:58}]},
'abdominal-cruzado':{at:['obliquo','abdomen'],az:58,el:20,k:[{p:[0,.13,0],t:-90,c:38,tw:-34,f:[.13,.06,.42],j:[.1,1,.3],...NU,fe:[.1,.42,.42],fpe:[.1,.2,1]},{tw:34,fe:[.13,.06,.42],fpe:[.25,0,1],fd:[.1,.42,.42],fpd:[.1,.2,1]}]},
'abdominal-bicicleta':{at:['obliquo','abdomen'],ap:['quadriceps'],az:58,el:20,k:[{p:[0,.13,0],t:-90,c:38,tw:-34,...NU,Le:[146,0,95],Ld:[106,0,6],ts:130},{tw:34,Le:[106,0,6],Ld:[146,0,95]}]},
'elevacao-de-pernas':{at:['abdomen'],ap:['quadriceps'],az:62,k:[{p:[0,.13,0],t:-90,L:[95,2,4],ts:135,m:[.27,.05,.1],o:[1,-.2,0]},{L:[172,2,5]}]},
'abdominal-na-bola':{at:['abdomen'],az:62,ob:[esfera(.29,0,.29,-.06)],k:[{p:[0,.63,.2],t:-86,c:-12,f:[.17,.06,.6],j:[.15,1,.6],...NU},{c:42}]},
'rolamento-com-barra':{at:['abdomen'],ap:['costas'],az:62,ob:[barra(.8,[.19])],k:[{p:[0,.47,-.1],t:56,c:12,f:[.1,.08,-.41],j:[0,-1,1],ts:155,m:[.2,.2,.4],o:[.3,0,-1]},{p:[0,.33,.31],t:80,c:0,cab:-10,m:[.2,.2,1.28]}]},
'inclinacao-lateral':{at:['obliquo'],az:14,ob:[halteres('n','d')],k:[{...pe,tl:-6,Ad:[0,6,4],mte:[.17,.06,.05],ote:[1,0,-.4]},{tl:27,Ad:[0,-1,4]}]},
};
