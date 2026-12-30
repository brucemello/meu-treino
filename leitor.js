// Lê relatório de bioimpedância (foto, print ou PDF) neste aparelho. Nada é enviado para fora.
{
const BASE=new URL('leitor/',document.baseURI).href;
const sem=t=>t.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
// chave, rótulos que valem, mínimo, máximo. A ordem importa: o mais específico vem antes.
const R=[
['idadem',/idade (metabolica|corporal|do corpo)|metabolic age|body age/,10,100],
['visc',/gordura visceral|visceral fat|\bvfl\b/,1,60],
['musc',/massa muscular esqueletica|musculo esqueletico|skeletal muscle( mass)?|\bmme\b|\bsmm\b/,8,80,'kg'],
['magra',/massa (corporal )?(magra|isenta de gordura)|massa livre (de|da) gordura|peso (corporal )?(magro|sem gordura)|fat[- ]?free (mass|body weight)|lean (body )?mass|\bmlg\b|\bffm\b/,20,140,'kg'],
['gordp',/(percentual|porcentagem|percentagem|taxa|indice|%) ?(de |da )?gordura( corporal)?|\bpgc\b|\bpbf\b|percent body fat|body fat (percentage|rate|%)/,2,75,'%'],
['gordkg',/massa (de |da )?gordura( corporal)?|massa gorda|(body )?fat mass|peso (de |da )?gordura/,1,150,'kg'],
['gordp',/gordura( corporal)?|body fat/,2,75,'%'],
['mtotal',/massa muscular|peso (dos )?muscul\w+|muscle mass/,15,120,'kg'],
['agua',/agua( corporal)?( total)?|(total )?body water|\btbw\b|hidratacao/,15,85,'agua'],
['osso',/massa ossea|peso (dos )?oss\w+|bone (mass|mineral)|conteudo mineral osseo/,0.5,8,'kg'],
['tmb',/taxa (de )?metabol\w+( basal)?|metabolismo basal|\btmb\b|\bbmr\b|basal metabolic rate/,600,5000],
['altura',/\baltura\b|estatura|\bheight\b/,1,230],
['fc',/frequencia cardiaca|batimentos|heart rate/,30,220],
['cintura',/circunferencia (da )?cintura|\bcintura\b(?!.{0,3}quadril)/,40,200],
['peso',/\bpeso\b( corporal| atual| total)?(?! (ideal|alvo|padrao|desejado|recomendado|magro|de |da |dos ))|\bbody ?weight\b|\bweight\b(?! control)/,25,300,'kg'],
];
const num=(t,milhar)=>{t=t.replace(/\s/g,'');if(milhar&&/^\d[.,]\d{3}$/.test(t))return +t.replace(/[.,]/,'');return +t.replace(',','.')};
// Números de uma linha, com a unidade e sem as faixas de referência (56,1 ~ 75,9) nem as escalas (70 85 100 115).
function numeros(l,milhar){
 l=l.replace(/\d{1,2}[\/.]\d{1,2}[\/.]\d{2,4}|\d{1,2}:\d{2}(:\d{2})?/g,' ').replace(/[\(\[]?\s*\d+(?:[.,]\d+)?\s*(?:~|–|—| a | ate |-)\s*\d+(?:[.,]\d+)?\s*[\)\]]?/g,' ');
 const x=[...l.matchAll(/(?<![\d.,])(\d{1,4}(?:[.,]\d{1,3})?)(?![\d])\s*(%|kg|kcal|cm2|cm|m\b|l\b|bpm|anos)?/g)].map(m=>({v:num(m[1],milhar),u:m[2]||'',d:/[.,]/.test(m[1]),i:m.index}));
 for(let i=0;i<x.length;){let j=i;while(j+1<x.length&&!x[j].d&&!x[j+1].d&&!x[j+1].u&&!x[j].u&&x[j+1].v>x[j].v)j++;if(j-i>=3)x.splice(i,j-i+1);else i=j+1}
 return x}
function acha(texto){
 const L=texto.split(/\n/).map(t=>sem(t).replace(/[|_=“”"]/g,' ').replace(/\s+/g,' ').trim()).filter(Boolean),o={};
 const usado=L.map(()=>[]);
 for(const[k,re,min,max,un]of R){if(k in o)continue;
  for(let i=0;i<L.length&&!(k in o);i++){const g=new RegExp(re.source,'g');let m;
   while((m=g.exec(L[i]))&&!(k in o)){const a=m.index,b=a+m[0].length;if(usado[i].some(([x,y])=>a<y&&b>x))continue;
    // depois do rótulo, até o próximo rótulo conhecido; se não houver número, as duas linhas seguintes
    let fim=L[i].length;for(const[,r2]of R){const n=new RegExp(r2.source,'g');n.lastIndex=b;const q=n.exec(L[i]);if(q&&q.index<fim)fim=q.index}
    const prox=[];for(let j=1;j<3&&L[i+j]!==undefined;j++){if(R.some(([,r2])=>r2.test(L[i+j])))break;prox.push(L[i+j])}
    const pct=/%/.test(m[0]+L[i].slice(b,b+4));
    for(const[p,t]of[L[i].slice(b,fim),...prox].entries()){let c=numeros(t,k==='tmb').filter(n=>n.v>=min&&n.v<=max);
     if(un==='kg')c=c.filter(n=>n.u!=='%'&&n.u!=='cm');if(un==='%')c=c.filter(n=>n.u!=='kg'&&(n.u==='%'||pct||n.d));
     if(k==='visc')c=c.filter(n=>n.u!=='cm2'&&n.u!=='kg'&&n.u!=='%');if(k==='altura')c=c.filter(n=>n.v<2.6||n.v>=100);
     const n=(p===0&&c[0])||c.find(n=>n.u&&n.d)||c.find(n=>n.d)||c[0];
     if(n){let q=k,v=n.v;if(k==='agua'&&n.u!=='%'&&(n.u==='l'||n.u==='kg'||/\((l|kg)\)/.test(L[i])))q='agual';if(k==='altura'&&v<3)v=Math.round(v*100);if(!(q in o))o[q]=v;usado[i].push([a,b]);break}}}}}
 const bp=/pressao( arterial)?\D{0,20}(\d{2,3})\s*[x\/]\s*(\d{2,3})/.exec(sem(texto));if(bp&&+bp[2]>=70&&+bp[2]<=250&&+bp[3]>=40&&+bp[3]<=150){o.sis=+bp[2];o.dia=+bp[3]}
 const hoje=new Date(),ds=[];for(const m of texto.matchAll(/(?<!\d)(\d{1,2})[\/.\-](\d{1,2})[\/.\-](\d{4}|\d{2})(?!\d)|(?<!\d)(\d{4})-(\d{2})-(\d{2})(?!\d)/g)){const a=m[4]?+m[4]:m[3].length===2?2000+ +m[3]:+m[3],me=+(m[5]||m[2]),d=+(m[6]||m[1]),x=new Date(a,me-1,d);if(x.getMonth()===me-1&&x.getDate()===d&&x<=hoje&&a>=2010)ds.push(x)}
 if(ds.length){const x=new Date(Math.max(...ds));o.data=x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')}
 return o}
function confere(o){const mg=o.magra??(o.peso&&(o.gordkg??(o.gordp!=null?o.peso*o.gordp/100:null))!=null?o.peso-(o.gordkg??o.peso*o.gordp/100):null);if(mg){if(o.mtotal!=null&&o.musc==null&&o.mtotal<mg*.68){o.musc=o.mtotal;delete o.mtotal}if(o.agual>mg)delete o.agual;if(o.agua!=null&&o.agua/100*o.peso>mg)delete o.agua}return o}
const script=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=no;document.head.append(s)});
async function ocr(telas,diz,ok=t=>Object.keys(acha(t)).length>=6){if(!window.Tesseract)await script(BASE+'tesseract.min.js');
 const w=await Tesseract.createWorker('por',1,{workerPath:BASE+'worker.min.js',corePath:BASE,langPath:BASE.slice(0,-1),workerBlobURL:false,gzip:true,logger:m=>m.status==='recognizing text'&&diz('Lendo a imagem: '+Math.round(m.progress*100)+'%')});
 try{let t='';for(const modo of['6','4']){await w.setParameters({tessedit_pageseg_mode:modo,preserve_interword_spaces:'1'});for(const c of telas)t+=(await w.recognize(c)).data.text+'\n';if(ok(t))break}return t}finally{await w.terminate()}}
function tela(img,w,h,larg){const e=larg?Math.min(larg/w,Math.sqrt(9e6/(w*h))):Math.min(3,Math.max(1,1800/w),Math.sqrt(9e6/(w*h))),c=document.createElement('canvas');c.width=Math.round(w*e);c.height=Math.round(h*e);const k=c.getContext('2d',{willReadFrequently:true});k.fillStyle='#fff';k.fillRect(0,0,c.width,c.height);k.drawImage(img,0,0,c.width,c.height);
 const d=k.getImageData(0,0,c.width,c.height),p=d.data;let s=0;for(let i=0;i<p.length;i+=4)s+=p[i]*.3+p[i+1]*.59+p[i+2]*.11;
 // Tela escura: vale o canal mais forte, para texto rosa, verde ou azul ficar tão nítido quanto o branco.
 const esc=s/(p.length/4)<110;for(let i=0;i<p.length;i+=4){const g=esc?255-Math.min(255,Math.max(0,(Math.max(p[i],p[i+1],p[i+2])-60)*1.5)):p[i]*.3+p[i+1]*.59+p[i+2]*.11;p[i]=p[i+1]=p[i+2]=g}
 k.putImageData(d,0,0);return c}
async function deImagem(arq,diz,ok){const u=URL.createObjectURL(arq);try{const i=new Image();i.src=u;await i.decode();return await ocr([tela(i,i.naturalWidth,i.naturalHeight)],diz,ok)}finally{URL.revokeObjectURL(u)}}
async function dePdf(arq,diz){const lib=await import(BASE+'pdf.min.mjs');lib.GlobalWorkerOptions.workerSrc=BASE+'pdf.worker.min.mjs';
 const doc=await lib.getDocument({data:await arq.arrayBuffer(),isEvalSupported:false}).promise,n=Math.min(doc.numPages,4);let t='';
 for(let i=1;i<=n;i++){const it=(await(await doc.getPage(i)).getTextContent()).items.filter(x=>x.str?.trim()).map(x=>({s:x.str,x:x.transform[4],y:x.transform[5]})).sort((a,b)=>b.y-a.y||a.x-b.x);
  let l=[],y=null;const fecha=()=>{if(l.length)t+=l.sort((a,b)=>a.x-b.x).map(x=>x.s).join(' ')+'\n';l=[]};for(const x of it){if(y!==null&&Math.abs(x.y-y)>4)fecha();if(!l.length)y=x.y;l.push(x)}fecha()}
 if(Object.keys(acha(t)).length>=3)return t;
 const cs=[];for(let i=1;i<=Math.min(n,2);i++){const pg=await doc.getPage(i),v=pg.getViewport({scale:2.2}),c=document.createElement('canvas');c.width=v.width;c.height=v.height;await pg.render({canvasContext:c.getContext('2d'),viewport:v}).promise;cs.push(tela(c,c.width,c.height))}
 return t+await ocr(cs,diz)}
// Resumo do exercício (Fitness, Saúde ou relógio): casa cada rótulo com o próximo valor do mesmo tipo.
const ESP=[['Vôlei de praia',/volei de praia|beach volley/],['Vôlei',/volei|volley/],['Futebol',/futebol|soccer/],['Beach tennis',/beach tennis/],['Tênis',/\btenis\b|tennis/],['Basquete',/basquete|basketball/],['Corrida',/corrida|\brun/],['Caminhada',/caminhada|\bwalk/],['Bicicleta',/bicicleta|ciclismo|cycling/],['Natação',/natacao|swim/],['Luta',/artes marciais|luta|boxe|martial/],['Dança',/\bdanca|dance/]];
const LE=[['fcm',/(med(ia)?\.? ?(de |da )?(bpm|freq\w*|fc|batimentos))|(bpm|fc|freq\w*\.? ?card\w*\.?) ?med|frequencia cardiaca|avg\.? heart rate|average heart rate/,'bpm'],['fcx',/max(ima)?\.? ?(de |da )?(bpm|freq\w*|fc)|(fc|bpm|freq\w*\.? ?card\w*\.?) ?max|max\.? heart rate/,'bpm'],['kcalt',/total de (calorias|cal\b)|(calorias|cal\.?) tota\w+|total cal/,'kcal'],['kcal',/(calorias|cal\.?|energia) (em )?ativ\w+|active (cal|energy)/,'kcal'],['tempo',/tempo (de |do |total)?( ?exerc\w*| ?treino| ?decorrido)?|duracao|workout time|duration/,'dur'],['dist',/distancia|distance/,'km']];
const TIPO={bpm:/(?<!\d)(\d{2,3})\s*(?:bpm|bom|bpn|8pm)/g,kcal:/(?<![\d:.,])(\d(?:[ .,]{0,2}\d){0,3})\s*k?[ce]al\b/g,km:/(?<!\d)(\d{1,3}(?:[.,]\d{1,2})?)\s*km\b(?!\/)/g,dur:/(?<!\d)(\d{1,2}):(\d{2}):(\d{2})(?!\d)|(?<!\d)(\d{1,2})\s*h\s*(\d{1,2})?\s*(?:min|m\b)?|(?<!\d)(\d{1,3})\s*min\b|(?<![\d:])(\d{1,2}):(\d{2})(?![\d:])/g};
const FX={fcm:[40,220],fcx:[60,230],kcal:[5,6000],kcalt:[5,8000],tempo:[1,720],dist:[.05,300]};
function achaEsporte(texto){
 const t=sem(texto).replace(/[|_“”"]/g,' ').replace(/\d{1,2}:\d{2}\s*(-|–|—|~|a|as)\s*\d{1,2}:\d{2}(?!:)/g,' ').replace(/[ \t]+/g,' ').replace(/^ | $/gm,'').replace(/\n+/g,'\n'),o={},V={};
 for(const k in TIPO)V[k]=[...t.matchAll(TIPO[k])].map(m=>({i:m.index,v:k==='dur'?(m[1]?+m[1]*60+ +m[2]+ +m[3]/60:m[4]?+m[4]*60+(+m[5]||0):m[6]?+m[6]:+m[7]+ +m[8]/60):k==='kcal'?+m[1].replace(/\D/g,''):+m[1].replace(',','.')}));
 const R=[];for(const[k,re,tp]of LE)for(const m of t.matchAll(new RegExp(re.source,'g')))if(!R.some(r=>m.index<r.b&&m.index+m[0].length>r.a))R.push({k,tp,a:m.index,b:m.index+m[0].length});
 for(const r of R.sort((x,y)=>x.a-y.a)){if(r.k in o)continue;let fim=r.b;for(let n=0;n<3&&fim>=0&&fim<t.length;n++)fim=(t.indexOf('\n',fim)+1)||t.length;
  const c=V[r.tp].find(x=>!x.u&&x.i>=r.b&&x.i<fim&&x.v>=FX[r.k][0]&&x.v<=FX[r.k][1]);if(c){c.u=1;o[r.k]=c.v}}
 if(!('tempo'in o)){const c=[...t.matchAll(/(?<!\d)(\d{1,2}):(\d{2}):(\d{2})(?!\d)/g)][0];if(c&&+c[1]<12)o.tempo=+c[1]*60+ +c[2]+ +c[3]/60}
 // Reservas: horário de início e fim, calorias do título e o topo do gráfico de batimentos.
 if(!('tempo'in o)){const h=/(\d{1,2}):(\d{2})\s*(?:-|–|—|~|a|as)\s*(\d{1,2}):(\d{2})(?!:)/.exec(sem(texto));if(h&&+h[1]<24&&+h[3]<24){const d=(+h[3]*60+ +h[4]-h[1]*60-h[2]+1440)%1440;if(d>0&&d<=720)o.tempo=d}}
 if(!('kcal'in o)&&!('kcalt'in o)){const c=V.kcal.find(x=>!x.u&&x.v>=5&&x.v<=6000);if(c)o.kcal=c.v}
 if(!('fcx'in o)){const g=/(?:^|\n)\W*(?:frequencia cardiaca|heart rate)\W*\n(?:[^\n]{0,25}\n){0,2}?\W*(\d{2,3})\W*(?=\n|$)/.exec(t);if(g&&+g[1]>=60&&+g[1]<=230&&(!o.fcm||+g[1]>o.fcm))o.fcx=+g[1]}
 if('tempo'in o)o.tempo=Math.round(o.tempo);if(o.kcal&&o.kcalt&&o.kcal>o.kcalt)[o.kcal,o.kcalt]=[o.kcalt,o.kcal];
 const e=ESP.find(([,re])=>re.test(t));if(e)o.nome=e[0];
 const en=/(jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec)\w*\.? (\d{1,2})(?!\d|:)/.exec(t),ms=en&&t.includes('workout')?en[2]+' de '+['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez']['janfebmaraprmayjunjulaugsepoctnovdec'.indexOf(en[1])/3]:t;
 const m=/(\d{1,2}) de (jan|fev|mar|abr|mai|jun|jul|ago|set|out|nov|dez)\w*\.?(?: de (\d{4}))?/.exec(ms);if(m){const h=new Date(),me='janfevmarabrmaijunjulagosetoutnovdez'.indexOf(m[2])/3;let d=new Date(m[3]?+m[3]:h.getFullYear(),me,+m[1]);if(!m[3]&&d>h)d=new Date(h.getFullYear()-1,me,+m[1]);if(d.getMonth()===me)o.data=d.getFullYear()+'-'+String(me+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')}
 return o}
// Lê o mesmo print em tamanhos diferentes e fica com o valor que mais se repete em cada campo.
async function votos(arq,diz){if(!window.Tesseract)await script(BASE+'tesseract.min.js');
 const u=URL.createObjectURL(arq);let w;try{const i=new Image();i.src=u;await i.decode();
  w=await Tesseract.createWorker('por',1,{workerPath:BASE+'worker.min.js',corePath:BASE,langPath:BASE.slice(0,-1),workerBlobURL:false,gzip:true});
  const P=[[1200,'6'],[1700,'6'],[900,'6'],[1450,'4'],[1100,'11'],[1900,'4']],C={},junta=()=>{const o={};for(const k in C){const l=[...C[k]].sort((a,b)=>b[1]-a[1]);o[k]=l[0][0]}return o};
  let rot=new Set();
  for(const[n,[larg,modo]]of P.entries()){diz(`Lendo o print: ${n+1}ª leitura`);await w.setParameters({tessedit_pageseg_mode:modo,preserve_interword_spaces:'1'});
   const t=(await w.recognize(tela(i,i.naturalWidth,i.naturalHeight,larg))).data.text,o=achaEsporte(t),s=sem(t);for(const[k,re]of LE)if(re.test(s))rot.add(k);
   // calorias ativas são sempre uma boa parte das totais; fora disso, uma das duas foi mal lida
   if(o.kcal&&o.kcalt&&o.kcal<o.kcalt*.35){delete o.kcal;delete o.kcalt}
   for(const k in o){const m=C[k]??=new Map();m.set(o[k],(m.get(o[k])||0)+1)}
   const firme=k=>C[k]&&Math.max(...C[k].values())>=2;if(n>0&&['tempo','kcal','kcalt','fcm'].every(firme)&&[...rot].every(firme))break}
  const o=junta();if(o.kcal&&o.kcalt&&o.kcal>o.kcalt)delete o.kcalt;if(o.fcm&&o.fcx&&o.fcx<o.fcm)delete o.fcx;return o}finally{URL.revokeObjectURL(u);await w?.terminate()}}
window.leitor={acha,achaEsporte,async leEsporte(arqs,diz){diz('Abrindo o print…');const o={};for(const a of arqs){const x=await votos(a,diz);for(const k in x)if(!(k in o))o[k]=x[k]}return o},async le(arq,diz){diz('Abrindo o relatório…');const pdf=arq.type==='application/pdf'||/\.pdf$/i.test(arq.name),t=pdf?await dePdf(arq,diz):await deImagem(arq,diz);const o=confere(acha(t));if(!o.data){const d=acha(arq.name.replace(/_/g,'-')).data;if(d)o.data=d}return o}};
}
