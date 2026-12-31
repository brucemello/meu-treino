// Ponte com o Firebase (login e banco). É a única parte do app que conhece o Firebase.
import{initializeApp}from'firebase/app';
import{initializeAuth,indexedDBLocalPersistence,browserLocalPersistence,browserPopupRedirectResolver,onAuthStateChanged,signInWithEmailAndPassword,createUserWithEmailAndPassword,sendPasswordResetEmail,GoogleAuthProvider,signInWithPopup,signOut,deleteUser,reauthenticateWithCredential,reauthenticateWithPopup,EmailAuthProvider}from'firebase/auth';
import{initializeFirestore,memoryLocalCache,doc,collection,query,where,onSnapshot,getDoc,getDocs,setDoc,updateDoc,deleteDoc,runTransaction}from'firebase/firestore';
window.fogo={liga(cfg){const app=initializeApp(cfg),au=initializeAuth(app,{persistence:[indexedDBLocalPersistence,browserLocalPersistence],popupRedirectResolver:browserPopupRedirectResolver}),db=initializeFirestore(app,{localCache:memoryLocalCache()});au.languageCode='pt-BR';
 const d=p=>doc(db,p),q=(c,k,v)=>query(collection(db,c),where(k,'==',v));
 return{sessao:f=>onAuthStateChanged(au,u=>f(u?{uid:u.uid,email:u.email,google:u.providerData.some(p=>p.providerId==='google.com')}:null)),
 entra:(e,s)=>signInWithEmailAndPassword(au,e,s),cria:(e,s)=>createUserWithEmailAndPassword(au,e,s),esqueci:e=>sendPasswordResetEmail(au,e),google:()=>signInWithPopup(au,new GoogleAuthProvider),sai:()=>signOut(au),
 async confirma(s){const u=au.currentUser;if(s==null)await reauthenticateWithPopup(u,new GoogleAuthProvider);else await reauthenticateWithCredential(u,EmailAuthProvider.credential(u.email,s))},apagaConta:()=>deleteUser(au.currentUser),
 async le(p){const s=await getDoc(d(p));return s.exists()?s.data():null},async lista(c,k,v){return(await getDocs(q(c,k,v))).docs.map(x=>({id:x.id,...x.data()}))},
 ouve:(p,f,no)=>onSnapshot(d(p),s=>f(s.exists()?s.data():null),no),ouveLista:(c,k,v,f,no)=>onSnapshot(q(c,k,v),s=>f(s.docs.map(x=>({id:x.id,...x.data()}))),no),
 poe:(p,o)=>setDoc(d(p),o),muda:(p,o)=>updateDoc(d(p),o),tira:p=>deleteDoc(d(p)),
 // grava só se ninguém gravou antes; devolve a revisão nova ou null
 troca:(p,rev,o)=>runTransaction(db,async t=>{const s=await t.get(d(p)),r=s.exists()?s.data().rev:0;if(r!==rev)return null;t.set(d(p),{...o,rev:r+1});return r+1})}}};
