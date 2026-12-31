// Boneco 3D: corpo articulado, equipamentos e câmera. As posições de cada exercício ficam em exercicios.js.
import*as T from'three';
export const V=(x,y,z)=>new T.Vector3(x,y,z),RAD=Math.PI/180;
const M=(c,r=.7,m=0)=>new T.MeshStandardMaterial({color:c,roughness:r,metalness:m});
const pele=M(0xd9dce1,.62),roupa=M(0x2b3038,.8),ativo=M(0xe2354b,.5),apoio=M(0xf2a35b,.55);
export const ferro=M(0x9aa1ab,.35,.55),preto=M(0x23272d),claro=M(0xbfc4cc,.6),fio=M(0x3b4048,.5),bolaM=M(0x5b8def,.45);
export const som=m=>{m.castShadow=m.receiveShadow=true;return m},malha=(g,m)=>som(new T.Mesh(g,m));
const C={coxa:.43,perna:.42,braco:.29,ante:.305,ombro:.185,quadril:.095,alto:.45};
function osso(L,perf,mat){const c=new T.CatmullRomCurve3(perf.map(([t,r])=>V(r,t*L,0)));return malha(new T.LatheGeometry(c.getPoints(24).map(p=>new T.Vector2(Math.max(.001,p.x),p.y)),24),mat)}
const bola=(r,mat,s=[1,1,1])=>{const m=malha(new T.SphereGeometry(r,22,16),mat);m.scale.set(...s);return m};
function ik(a,alvo,l1,l2,polo){const d=alvo.clone().sub(a),L=Math.max(Math.abs(l1-l2)+.01,Math.min(d.length(),(l1+l2)*.9995));d.normalize();const x=(l1*l1-l2*l2+L*L)/(2*L),h=Math.sqrt(Math.max(0,l1*l1-x*x)),p=polo.clone().addScaledVector(d,-polo.dot(d));if(p.lengthSq()<1e-6)p.set(0,0,1);p.normalize();return{meio:a.clone().addScaledVector(d,x).addScaledVector(p,h),fim:a.clone().addScaledVector(d,L)}}
export function orienta(g,a,b,frente){const y=b.clone().sub(a).normalize(),z=frente.clone().addScaledVector(y,-frente.dot(y));if(z.lengthSq()<1e-6)z.set(1,0,0).addScaledVector(y,-y.x);z.normalize();const x=y.clone().cross(z);g.position.copy(a);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z))}
const mix=(a,b,t)=>a==null?b:b==null?a:typeof a==='number'?a+(b-a)*t:a.map((v,i)=>mix(v,b[i],t));
// chaves com os dois lados: X vira Xd e Xe
const LADOS=['m','o','A','n','f','j','L','fp','fn','mt','ot'];
const abre=p=>{const r={...p};for(const k of LADOS)if(k in r){r[k+'d']??=r[k];r[k+'e']??=r[k];delete r[k]}return r};
export class Boneco{
 constructor(ex){const G=this.g=new T.Group,p=this.p={};this.ex=ex;const m=n=>ex.at.includes(n)?ativo:ex.ap?.includes(n)?apoio:null;
  const base=abre({t:0,tl:0,gi:0,tw:0,c:0,sh:0,cab:0,j:[.15,0,1],o:[.3,-.2,-1],fp:[.25,0,1],fn:[0,1,0],...ex.k[0]});
  // lados: o que uma posição não diz vem da primeira
  this.K=ex.k.map(k=>({...base,...abre(k)}));
  const add=(par,mesh,x,y,z,r)=>{mesh.position.set(x,y,z);if(r)mesh.rotation.set(...r);par.add(mesh);return mesh};
  const t=p.t=new T.Group;G.add(t);this.pt=osso(.5,[[-.12,.001],[-.1,.1],[.06,.142],[.3,.118],[.55,.145],[.82,.165],[.98,.11],[1.06,.05],[1.08,.001]],pele);this.pt.geometry.scale(1,1,.68);this.p0=this.pt.geometry.attributes.position.array.slice();t.add(this.pt);
  const sh=osso(.2,[[0,.001],[.03,.1],[.5,.15],[1,.138],[1.01,.13]],roupa);sh.scale.z=.74;add(t,sh,0,-.09,0);
  const u=p.u=new T.Group;t.add(u);const U=.3; // tudo do peito para cima gira junto
  for(const s of[-1,1]){add(u,bola(.1,m('peito')||pele,[.98,.72,.42]),s*.078,.385-U,.082,[-.12,0,s*.12]);add(u,bola(.1,m('costas')||pele,[.75,1.5,.4]),s*.1,.32-U,-.07,[.05,0,-s*.2]);add(u,bola(.07,m('trapezio')||pele,[1.15,.62,.65]),s*.075,.49-U,-.025,[0,0,-s*.42]);
   add(t,bola(.1,m('gluteo')||roupa,[.84,.95,.72]),s*.072,-.02,-.066);add(t,bola(.05,m('lombar')||pele,[.6,1.7,.4]),s*.04,.12,-.08);add(t,bola(.05,m('obliquo')||pele,[.5,1.6,1]),s*.095,.14,.03)}
  this.ab=[];for(let i=0;i<3;i++){const g=new T.Group;t.add(g);this.ab.push([g,.11+i*.066]);for(const s of[-1,1])add(g,bola(.034,m('abdomen')||pele,[1.05,.78,.4]),s*.036,0,.083+i*.004)}
  add(u,osso(.12,[[0,.05],[.5,.046],[1,.05]],pele),0,.5-U,0);const cb=p.cab=new T.Group;cb.position.set(0,.6-U,0);u.add(cb);add(cb,bola(.098,pele,[.86,1.15,1]),0,.075,.018);
  for(const k of['d','e']){const s=k==='e'?-1:1;
   const cs=p['cx'+k]=new T.Group;G.add(cs);cs.add(osso(C.coxa,[[-.06,.001],[-.03,.06],[.12,.088],[.4,.08],[.8,.056],[1,.052],[1.06,.001]],pele));cs.add(osso(C.coxa,[[-.06,.001],[-.03,.068],[.12,.097],[.38,.09],[.4,.085]],roupa));
   add(cs,bola(.062,m('quadriceps')||pele,[1.05,2.35,.75]),0,.24,.036);add(cs,bola(.056,m('posterior')||pele,[1.1,2.2,.75]),0,.23,-.038);add(cs,bola(.05,m('adutor')||pele,[.8,2.3,.95]),-s*.056,.2,.004);add(cs,bola(.05,m('abdutor')||roupa,[.7,1.7,1]),s*.082,.08,-.005);add(cs,bola(.05,pele),0,C.coxa,.006);
   const pr=p['pr'+k]=new T.Group;G.add(pr);pr.add(osso(C.perna,[[-.05,.001],[0,.05],[.25,.054],[.7,.036],[1,.034],[1.04,.001]],pele));add(pr,bola(.045,m('panturrilha')||pele,[1.1,2,.85]),0,.13,-.026);
   const pe=p['pe'+k]=new T.Group;G.add(pe);const sa=malha(new T.CapsuleGeometry(.042,.15,8,18),preto);sa.scale.set(1,1,.85);add(pe,sa,0,-.02,.05,[Math.PI/2,0,0]);
   const br=p['br'+k]=new T.Group;G.add(br);add(br,bola(.07,m('ombro')||pele,[1,1.15,1]),0,.015,0);br.add(osso(C.braco,[[-.05,.001],[0,.05],[.3,.047],[.8,.037],[1,.036],[1.05,.001]],pele));add(br,bola(.037,m('biceps')||pele,[1.05,2.1,.85]),0,.155,.02);add(br,bola(.036,m('triceps')||pele,[1.1,2.2,.8]),0,.14,-.022);
   const an=p['an'+k]=new T.Group;G.add(an);an.add(osso(.26,[[-.05,.001],[0,.037],[.25,.043],[.8,.027],[1,.025],[1.04,.001]],pele));if(m('antebraco'))add(an,bola(.034,m('antebraco'),[1.05,2,.9]),0,.075,.014);add(an,bola(.04,pele,[.8,1.15,.9]),0,C.ante-.01,0)}
  this.at=[];for(const f of ex.ob||[]){const r=f(this);if(r)this.at.push(r)}}
 // curva da coluna: gira de forma crescente entre .08 e .34 da base
 coluna(c){const N=26,P=[[0,0,0]];let y=0,z=0;for(let i=1;i<=N;i++){const s=i*.02,a=c*Math.min(1,Math.max(0,(s-.09)/.25));y+=.02*Math.cos(a);z+=.02*Math.sin(a);P.push([y,z,a])}return s=>{if(s<=0)return[s,0,0];const x=Math.min(N,s/.02),i=Math.min(N-1,Math.floor(x)),f=x-i,a=P[i],b=P[i+1],r=a.map((v,k)=>v+(b[k]-v)*f);if(s>N*.02){r[0]+=(s-N*.02)*Math.cos(r[2]);r[1]+=(s-N*.02)*Math.sin(r[2])}return r}}
 poe(i,j,u,fase=0){const A=this.K[i],B=this.K[j],P=this.p,q={};for(const k of new Set([...Object.keys(A),...Object.keys(B)]))q[k]=mix(A[k],B[k],u);this.q=q;this.fase=fase;
  const col=this.coluna(q.c*RAD),Q=new T.Quaternion().setFromEuler(new T.Euler(q.t*RAD,0,0)).multiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-q.tl*RAD)).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),q.gi*RAD));
  P.t.position.set(...q.p);P.t.quaternion.copy(Q);
  const o=this.p0,a=this.pt.geometry.attributes.position.array,tw=s=>q.tw*RAD*Math.min(1,Math.max(0,(s-.05)/.3));
  for(let k=0;k<o.length;k+=3){const[y,z,g]=col(o[k+1]),w=tw(o[k+1]),X=o[k]*Math.cos(w)+o[k+2]*Math.sin(w),Z=o[k+2]*Math.cos(w)-o[k]*Math.sin(w);a[k]=X;a[k+1]=y-Z*Math.sin(g);a[k+2]=z+Z*Math.cos(g)}
  this.pt.geometry.attributes.position.needsUpdate=true;this.pt.geometry.computeVertexNormals();
  const poeG=(g,s)=>{const[y,z,r]=col(s);g.position.set(0,y,z);g.quaternion.setFromAxisAngle(V(1,0,0),r).multiply(new T.Quaternion().setFromAxisAngle(V(0,1,0),tw(s)))};poeG(P.u,.3);if(q.tl)P.u.quaternion.premultiply(new T.Quaternion().setFromAxisAngle(V(0,0,1),-q.tl*.35*RAD));for(const[g,s]of this.ab)poeG(g,s);P.cab.rotation.x=q.cab*RAD;
  this.g.updateMatrixWorld(true);const inv=this.g.matrixWorld.clone().invert(),mu=inv.clone().multiply(P.u.matrixWorld),noU=(x,y,z)=>V(x,y-.3,z).applyMatrix4(mu),dirU=(x,y,z)=>V(x,y,z).transformDirection(mu);this.noU=noU;this.dirU=dirU;this.noT=(x,y,z)=>V(x,y,z).applyQuaternion(Q).add(P.t.position);this.dirT=(x,y,z)=>V(x,y,z).applyQuaternion(Q);
  if(this.ex.barraT){const[up,fr]=this.ex.barraT;this.bt=this.ex.barraP?this.noT(0,up,fr):noU(0,up,fr)}
  for(const k of['d','e']){const s=k==='e'?-1:1,E=v=>V(v[0]*s,v[1],v[2]);
   // pernas
   const qd=this.noT(s*C.quadril,0,0);let jo,pe,fr;const Lg=q['L'+k];
   if(Lg&&!q['f'+k]){const[f,ab,kf]=Lg.map(x=>x*RAD),d=V(Math.sin(ab)*s,-Math.cos(ab)*Math.cos(f),Math.cos(ab)*Math.sin(f));fr=V(0,Math.sin(f),Math.cos(f));jo=qd.clone().addScaledVector(d,C.coxa);pe=jo.clone().addScaledVector(d,C.perna*Math.cos(kf)).addScaledVector(fr,-C.perna*Math.sin(kf))}
   else{fr=E(q['j'+k]);const r=ik(qd,E(q['f'+k]),C.coxa,C.perna,fr);jo=r.meio;pe=r.fim}
   orienta(P['cx'+k],qd,jo,fr);const cn=pe.clone().sub(jo).normalize(),pf=jo.clone().sub(qd).normalize();
   let fp=fr.clone().addScaledVector(cn,-fr.dot(cn));if(fp.lengthSq()<.05||fr.dot(cn)<-.2)fp=pf.clone().addScaledVector(cn,-pf.dot(cn));if(fp.lengthSq()<1e-4)fp=fr.clone();fp.normalize();orienta(P['pr'+k],jo,pe,fp);
   if(q.ts!=null){const a=q.ts*RAD,d=fp.clone().multiplyScalar(Math.sin(a)).addScaledVector(cn,-Math.cos(a)),n=cn.clone().multiplyScalar(-Math.sin(a)).addScaledVector(fp,-Math.cos(a));orienta(P['pe'+k],pe,pe.clone().add(n),d)}else orienta(P['pe'+k],pe,pe.clone().add(E(q['fn'+k])),E(q['fp'+k]));
   this['j'+k]=jo;this['f'+k]=pe;this['cn'+k]=cn;this['ff'+k]=fp;
   // braços
   const om=noU(s*C.ombro,C.alto+q.sh,0);let co,ma,fb;const Ar=q['A'+k];
   if(Ar&&!q['m'+k]&&!q['mt'+k]&&!this.ex.pegada){const[f,ab,ec]=Ar.map(x=>x*RAD),d=V(Math.sin(ab)*s,-Math.cos(ab)*Math.cos(f),Math.cos(ab)*Math.sin(f)),n=q['n'+k]?E(q['n'+k]):V(0,Math.sin(f),Math.cos(f));n.addScaledVector(d,-n.dot(d)).normalize();co=om.clone().addScaledVector(d,C.braco);ma=co.clone().addScaledVector(d,C.ante*Math.cos(ec)).addScaledVector(n,C.ante*Math.sin(ec));fb=n}
   else{const alvo=this.ex.pegada&&this.bt?V(s*this.ex.pegada,this.bt.y,this.bt.z):q['mt'+k]?noU(q['mt'+k][0]*s,q['mt'+k][1],q['mt'+k][2]):E(q['m'+k]),po=q['ot'+k]?dirU(q['ot'+k][0]*s,q['ot'+k][1],q['ot'+k][2]):E(q['o'+k]),r=ik(om,alvo,C.braco,C.ante,po);co=r.meio;ma=r.fim;fb=ma.clone().sub(co).normalize();const d=co.clone().sub(om).normalize();fb.addScaledVector(d,-fb.dot(d));if(fb.lengthSq()<.01)fb=po.clone().negate()}
   orienta(P['br'+k],om,co,fb);orienta(P['an'+k],co,ma,fb);this['c'+k]=co;this['m'+k]=ma;this['an'+k]=ma.clone().sub(co).normalize()}
  this.mm=this.md.clone().add(this.me).multiplyScalar(.5);this.fm=this.fd.clone().add(this.fe).multiplyScalar(.5);for(const f of this.at)f(this)}}
// ---------- equipamentos: cada um recebe o boneco e pode devolver uma função de atualização ----------
const cilX=(r,l,mat)=>{const g=new T.CylinderGeometry(r,r,l,30);g.rotateZ(Math.PI/2);return malha(g,mat)};
const caixa=(w,h,d,mat=preto)=>malha(new T.BoxGeometry(w,h,d),mat);
export function haste(a,b,r=.02,mat=ferro){const m=malha(new T.CylinderGeometry(r,r,1,14),mat);estica(m,a,b);return m}
function estica(m,a,b){const d=b.clone().sub(a),L=d.length();m.position.copy(a).addScaledVector(d,.5);m.scale.set(1,L||.001,1);m.quaternion.setFromUnitVectors(V(0,1,0),d.normalize())}
const fixo=(...ms)=>b=>{for(const m of ms){const x=m();b.g.add(x)}};
export const em=(w,h,d,x,y,z,mat,rx=0)=>fixo(()=>{const m=caixa(w,h,d,mat);m.position.set(x,y,z);m.rotation.x=rx*RAD;return m});
export const tubo=(a,b,r,mat)=>fixo(()=>haste(V(...a),V(...b),r,mat));
export const junta=(...fs)=>b=>{const at=fs.map(f=>f(b)).filter(Boolean);if(at.length)return x=>at.forEach(f=>f(x))};
export const barra=(l,rs=[],onde)=>b=>{const g=new T.Group;g.add(cilX(.014,l,ferro));for(const s of[-1,1])rs.forEach((r,i)=>{const d=cilX(r,.035,i?ferro:preto);d.position.x=s*(l/2-.1-i*.045);g.add(d)});b.g.add(g);b.barra=g;return b=>g.position.copy(onde?onde(b):b.bt||b.mm)};
// barra W: as pontas retas e o meio em zigue-zague, onde ficam as mãos
export const barraW=(rs=[.1])=>b=>{const g=new T.Group,P=[[-.55,0],[-.27,0],[-.17,.045],[-.07,0],[.07,0],[.17,.045],[.27,0],[.55,0]].map(([x,y])=>V(x,y-.02,0));for(let i=1;i<P.length;i++){g.add(haste(P[i-1],P[i],.013,ferro));const e=malha(new T.SphereGeometry(.0135,12,10),ferro);e.position.copy(P[i]);g.add(e)}for(const s of[-1,1])for(const r of rs){const d=cilX(r,.035,preto);d.position.set(s*.47,-.02,0);g.add(d)}b.g.add(g);return b=>g.position.copy(b.mm)};
// halteres: eixo 'x' (palma para frente ou para trás), 'z' ou 'n' (neutra, na direção do corpo)
export const halteres=(eixo='x',lados='de',r=.06)=>b=>{const hs=[...lados].map(k=>{const g=new T.Group;g.add(cilX(.014,.2,ferro));for(const s of[-1,1]){const d=cilX(r,.06,preto);d.position.x=s*.09;g.add(d)}b.g.add(g);return[k,g]});
 return b=>{for(const[k,g]of hs){g.position.copy(b['m'+k]);let v=eixo==='x'?V(1,0,0):eixo==='z'?V(0,0,1):V(1,0,0).cross(b['an'+k]);const a=b['an'+k];v.addScaledVector(a,-v.dot(a));if(v.lengthSq()<.01)v=V(0,0,1);g.quaternion.setFromUnitVectors(V(1,0,0),v.normalize())}}};
// um halter só, na vertical, seguro pelas duas mãos
export const halter=(eixo)=>b=>{const g=new T.Group;g.add(malha(new T.CylinderGeometry(.015,.015,.24,14),ferro));for(const s of[-1,1]){const d=malha(new T.CylinderGeometry(.075,.075,.075,30),preto);d.position.y=s*.1;g.add(d)}b.g.add(g);return b=>{const d=eixo?V(...eixo):b.and.clone().add(b.ane).normalize();g.position.copy(b.mm).addScaledVector(d,.07);g.quaternion.setFromUnitVectors(V(0,1,0),d)}};
export const kettlebell=b=>{const g=new T.Group,c=malha(new T.SphereGeometry(.095,26,20),preto);c.position.y=.13;const a=malha(new T.TorusGeometry(.055,.013,12,28),ferro);a.position.y=.035;g.add(c,a);b.g.add(g);return b=>{g.position.copy(b.mm);g.quaternion.setFromUnitVectors(V(0,1,0),b.and.clone().add(b.ane).normalize())}};
export const cabo=(de,ate='mm',r=.006)=>b=>{const m=haste(V(0,0,0),V(0,1,0),r,fio);b.g.add(m);const a=V(...de);return b=>estica(m,a,typeof ate==='function'?ate(b):b[ate])};
export const cordaTri=(de)=>b=>{const m=haste(V(0,0,0),V(0,1,0),.006,fio),x=haste(V(0,0,0),V(0,1,0),.014,claro),y=haste(V(0,0,0),V(0,1,0),.014,claro);b.g.add(m,x,y);const a=V(...de);return b=>{const n=a.clone().sub(b.mm).normalize().multiplyScalar(.16).add(b.mm);estica(m,a,n);estica(x,n,b.md);estica(y,n,b.me)}};
// torre da polia: coluna com roldana na altura h
export const torre=(x,z,h,avanco=.0,alt=2.15)=>fixo(()=>{const g=new T.Group;const c=caixa(.1,alt,.08,claro);c.position.set(x,alt/2,z);const p=caixa(.4,.04,.4,preto);p.position.set(x,.02,z);g.add(c,p);const r=cilX(.045,.03,preto);r.position.set(x,h,z-avanco);g.add(r);if(avanco)g.add(haste(V(x,h,z),V(x,h,z-avanco),.02,claro));return g});
export const banco=(alt=.435,z=-.27,L=1.05,x=0)=>junta(em(.27,.07,L,x,alt-.035,z),em(.05,alt-.07,.05,x,(alt-.07)/2,z+L*.38,ferro),em(.05,alt-.07,.05,x,(alt-.07)/2,z-L*.38,ferro),em(.4,.04,.05,x,.02,z+L*.38,ferro),em(.4,.04,.05,x,.02,z-L*.38,ferro));
// assento com encosto na inclinação t (0 = em pé, -90 = deitado) a partir do quadril p
export const assento=(p,t,L=.78,folga=.115)=>b=>{const a=t*RAD,up=V(0,Math.cos(a),Math.sin(a)),fr=V(0,-Math.sin(a),Math.cos(a)),q=V(...p),s=caixa(.36,.07,.4);s.position.set(q.x,q.y-.135,q.z+.13);const e=caixa(.3,L,.06);e.position.copy(q).addScaledVector(up,L/2-.06).addScaledVector(fr,-folga-.035);e.rotation.x=a;const pe=caixa(.07,q.y-.17,.07,ferro);pe.position.set(q.x,(q.y-.17)/2,q.z+.08);const ba=caixa(.42,.04,.5,ferro);ba.position.set(q.x,.02,q.z+.02);b.g.add(s,e,pe,ba);if(t<-20)b.g.add(haste(q.clone().addScaledVector(up,.45).addScaledVector(fr,-folga-.06),V(q.x,.04,q.z-.24),.025,ferro))};
export const banqueta=(p)=>junta(em(.36,.07,.38,p[0],p[1]-.135,p[2]+.06),em(.07,p[1]-.17,.07,p[0],(p[1]-.17)/2,p[2]+.05,ferro),em(.42,.04,.42,p[0],.02,p[2]+.05,ferro));
// peça presa a um ponto do corpo
export const preso=(faz,poe)=>b=>{const m=faz();b.g.add(m);return b=>poe(m,b)};
export const rolo=(r,l)=>()=>cilX(r,l,preto);
export const placa=(w,h,d,mat)=>()=>caixa(w,h,d,mat);
export const esfera=(r,x,y,z)=>fixo(()=>{const m=malha(new T.SphereGeometry(r,40,30),bolaM);m.position.set(x,y,z);return m});
export const corda=(pts,r=.012,mat=preto,dentro)=>b=>{const m=som(new T.Mesh(new T.BufferGeometry,mat));m.userData.fora=!dentro;b.g.add(m);return b=>{m.geometry.dispose();m.geometry=new T.TubeGeometry(new T.CatmullRomCurve3(pts(b)),48,r,8)}};
export const liga=(a,b2,r=.02,mat=claro)=>b=>{const m=haste(V(0,0,0),V(0,1,0),r,mat);b.g.add(m);return b=>estica(m,a(b),b2(b))};
// ---------- cena ----------
export class Cena{
 constructor(cv,ex,w,h,pr=1){const r=this.r=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:!!ex.vazado,preserveDrawingBuffer:!!ex.foto,powerPreference:'low-power'});r.setPixelRatio(pr);r.setSize(w,h,false);r.shadowMap.enabled=true;r.shadowMap.type=T.PCFSoftShadowMap;r.toneMapping=T.ACESFilmicToneMapping;r.toneMappingExposure=1.15;
  const s=this.s=new T.Scene;if(!ex.vazado)s.background=new T.Color(0xeef0f3);s.add(new T.HemisphereLight(0xffffff,0xb9bec8,1.7));const l=new T.DirectionalLight(0xffffff,2.6);l.position.set(1.6,4,2.6);l.castShadow=true;l.shadow.mapSize.set(1024,1024);Object.assign(l.shadow.camera,{left:-1.8,right:1.8,top:2.4,bottom:-1.4});l.shadow.radius=5;l.shadow.bias=-.0008;l.shadow.normalBias=.012;s.add(l);
  const c=new T.Mesh(new T.CircleGeometry(20,40),new T.ShadowMaterial({opacity:ex.vazado?.45:.16}));c.rotation.x=-Math.PI/2;c.receiveShadow=true;s.add(c);
  this.b=new Boneco(ex);s.add(this.b.g);this.ex=ex;this.k=new T.PerspectiveCamera(26,w/h,.1,40);this.az=(ex.az??35)*RAD;this.el=(ex.el??14)*RAD;
  // enquadra: guarda os cantos do corpo e dos equipamentos em todas as posições
  this.pts=[];const n=this.b.K.length;for(let i=0;i<n;i++){this.b.poe(i,i,0,i/n);this.b.g.updateMatrixWorld(true);this.b.g.traverse(m=>{if(!m.isMesh||m.userData.fora)return;m.geometry.computeBoundingBox();const q=m.geometry.boundingBox;for(const x of[q.min.x,q.max.x])for(const y of[q.min.y,q.max.y])for(const z of[q.min.z,q.max.z])this.pts.push(V(x,y,z).applyMatrix4(m.matrixWorld))})}
  if(ex.fora)this.pts=this.pts.filter(ex.fora);this.dim(w,h)}
 dim(w,h){this.r.setSize(w,h,false);this.k.aspect=w/h;this.k.updateProjectionMatrix();const B=new T.Box3().setFromPoints(this.pts);this.alvo=B.getCenter(V(0,0,0));
  // a distância serve para qualquer giro na horizontal
  const f=Math.tan(this.k.fov*RAD/2)*.93;this.dist=az=>{const d=this.dir(az),x=V(0,1,0).cross(d).normalize(),y=d.clone().cross(x),c=this.alvo,P=[];let a=-9,b=9,m=-9,n=9;for(const p of this.pts){const X=(p.x-c.x)*x.x+(p.y-c.y)*x.y+(p.z-c.z)*x.z,Y=(p.x-c.x)*y.x+(p.y-c.y)*y.y+(p.z-c.z)*y.z,Z=(p.x-c.x)*d.x+(p.y-c.y)*d.y+(p.z-c.z)*d.z;P.push([X,Y,Z]);a=Math.max(a,X);b=Math.min(b,X);m=Math.max(m,Y);n=Math.min(n,Y)}const u=(a+b)/2,w=(m+n)/2;let D=1;for(const[X,Y,Z]of P)D=Math.max(D,Z+Math.abs(X-u)/(f*this.k.aspect),Z+Math.abs(Y-w)/f);this.des=x.multiplyScalar(u).add(y.multiplyScalar(w));return D};this.cam=null}
 dir(az){return V(Math.sin(az)*Math.cos(this.el),Math.sin(this.el),Math.cos(az)*Math.cos(this.el))}
 camera(){const c=this.az.toFixed(3);if(this.cam===c)return;this.cam=c;const D=this.dist(this.az),a=this.alvo.clone().add(this.des);this.k.position.copy(a).addScaledVector(this.dir(this.az),D);this.k.lookAt(a)}
 desenha(i,j,u,fase){this.b.poe(i,j,u,fase);this.camera();this.r.render(this.s,this.k)}
 fim(){this.s.traverse(m=>m.geometry?.dispose());this.r.dispose();this.r.forceContextLoss()}}
