// Silnik: produkty, porcje, plan tygodnia, lista zakupów
const PROD0={};PROD_TXT.trim().split('\n').forEach(l=>{const a=l.split('|');PROD0[a[0]]={id:a[0],n:a[1],kat:+a[2],kcal:+a[3],b:+a[4],t:+a[5],w:+a[6],szt:+a[7]||0,jed:a[8]||'',fl:a[9]||''}});
const SLOTY=['s','d','o','p','k'];
const NAZ={s:'Śniadanie',d:'Drugi posiłek',o:'Obiad',p:'Przekąska',k:'Kolacja'};
const DNI=['Pon','Wt','Śr','Czw','Pt','Sob','Ndz'],DNIP=['poniedziałek','wtorek','środa','czwartek','piątek','sobota','niedziela'];
const osoba=(n,kcal,d)=>({n,kcal,b:20,t:30,m:{s:1,d,o:1,p:0,k:1},u:{s:25,d:15,o:30,p:10,k:20},tr:[],trk:300,odz:0,waga:0,tryb:'gkg',bkg:2,tkg:.9,cel:0});
const domyslny=()=>({v:1,start:0,os:[osoba('Osoba 1',2500,'jak'),osoba('Osoba 2',1900,'brak')],
 reg:{s:{m:0,e:0,dni:2},d:{m:0,e:0,dni:2},o:{m:1,e:1,dni:2},p:{m:0,e:0,dni:2},k:{m:0,e:0,dni:1}},
 bez:[],ulu:[],ukr:[],prod:{},rec:[],tyg:{},zak:{}});
const prod=(S,id)=>S.prod[id]||PROD0[id];
const wszystkie=S=>PRZEPISY.concat(S.rec);
const przepis=(S,id)=>wszystkie(S).find(r=>r.id===id);
const jePos=(o,sl)=>sl==='d'?o.m.d!=='brak':!!o.m[sl];
const N0=()=>({kcal:0,b:0,t:0,w:0});
const dod=(a,p,g)=>{a.kcal+=p.kcal*g/100;a.b+=p.b*g/100;a.t+=p.t*g/100;a.w+=p.w*g/100;return a};
const sumN=(a,b)=>({kcal:a.kcal+b.kcal,b:a.b+b.b,t:a.t+b.t,w:a.w+b.w});
const baza=(S,r)=>r.ing.reduce((a,x)=>dod(a,prod(S,x.p),x.g),N0());

function bloki(S,sl){const n=S.reg[sl].dni,o=[];for(let i=0;i<7;i+=n)o.push(Array.from({length:Math.min(n,7-i)},(_,k)=>i+k));return o}
const CELM={'-2':-.2,'-1':-.1,'0':0,'1':.05,'2':.1},CELN={'-2':'Szybsze chudnięcie','-1':'Chudnięcie','0':'Utrzymanie wagi','1':'Lekka masa','2':'Masa'},CELB={'-2':2.2,'-1':2,'0':1.6,'1':1.8,'2':1.8};
const kcalDnia=o=>Math.round(o.kcal*(1+(CELM[o.cel]||0))/10)*10;
const gkg=o=>o.tryb==='gkg'&&o.waga>0;
function makro(o){const K=kcalDnia(o);if(gkg(o)){const b=o.bkg*o.waga,t=o.tkg*o.waga;return{kcal:K,b,t,w:(K-4*b-9*t)/4}}return{kcal:K,b:K*o.b/400,t:K*o.t/900,w:K*(100-o.b-o.t)/400}}
function celDnia(o,d){const m=makro(o),tr=o.tr.includes(d)?+o.trk||0:0;return{kcal:m.kcal+tr,b:m.b,t:m.t,w:Math.max(0,m.w)+tr/4}}
function udzial(o,sl){const s=SLOTY.filter(x=>jePos(o,x)).reduce((a,x)=>a+o.u[x],0);return jePos(o,sl)&&s?o.u[sl]/s:0}
const skala=(c,k)=>({kcal:c.kcal*k,b:c.b*k,t:c.t*k,w:c.w*k});

// czy przepis spełnia zasady posiłku
const jedzacy=(S,sl)=>S.os.filter(o=>sl==='d'?o.m.d==='inny':jePos(o,sl)||(sl==='s'&&o.m.d==='jak'));
const odzOk=(S,o,sl)=>!!o.odz&&!S.bez.includes('odzywka')&&!S.reg[sl].m;
const wymOdz=r=>r.ing.some(x=>x.p==='odzywka'&&!x.o);
function dozwolony(S,r,sl){
  const g=S.reg[sl];
  if(wymOdz(r)&&!jedzacy(S,sl).every(o=>odzOk(S,o,sl)))return false;
  for(const x of r.ing){if(x.o)continue;const p=prod(S,x.p);if(!p)return false;
    if(S.bez.includes(x.p))return false;
    if(g.m&&p.fl.includes('m'))return false;
    if(g.e&&p.fl.includes('e')&&!(r.tw&&x.p==='jajko'))return false}
  return true}
const pasujeSlot=(r,sl)=>sl==='d'?(r.sl==='s'||r.sl==='p'):r.sl===sl;
function kandydaci(S,sl){return wszystkie(S).filter(r=>pasujeSlot(r,sl)&&dozwolony(S,r,sl)&&!S.ukr.includes(r.id)&&(r.d>=S.reg[sl].dni))}

function krok(p,g){if(p.fl.includes('c'))return p.szt;if(p.fl.includes('h'))return p.szt/2;return g<=12?1:g<=40?5:10}
// dobór porcji jednej osoby: f = krotność wspólnej masy, q = gramy składników osobnych
function dobierz(S,r,cel,odz){
  const wsp=N0(),os=[];let jestW=false;
  r.ing.forEach(x=>{if(x.o&&!odz)return;const p=prod(S,x.p);if(x.i)os.push({p,g:x.g,id:x.p,o:x.o});else{dod(wsp,p,x.g);jestW=true}});
  const s0=Math.max(.25,cel.kcal/baza(S,r).kcal);
  const ws=jestW?[{min:s0*.6,max:s0*1.6,st:.05,v:Math.round(s0*20)/20,r:s0,n:wsp}]:[];
  os.forEach(o=>{if(o.o){const c=o.g*s0;ws.push({min:0,max:45,st:5,v:Math.min(45,Math.round(c/5)*5),r:Math.max(5,c),n:dod(N0(),o.p,1)});return}const st=krok(o.p,o.g),c=o.g*s0;ws.push({min:Math.min(st,c*.5),max:Math.max(st,c*1.8),st,v:Math.max(st,Math.round(c/st)*st),r:c,n:dod(N0(),o.p,1)})});
  const bl=()=>{const a=N0();let reg=0;for(const z of ws){a.kcal+=z.n.kcal*z.v;a.b+=z.n.b*z.v;a.t+=z.n.t*z.v;a.w+=z.n.w*z.v;reg+=(z.v/z.r-1)**2}
    const K=cel.kcal;return 40*((a.kcal-K)/K)**2+3*((a.b-cel.b)*4/K)**2*2+3*((a.t-cel.t)*9/K)**2+3*((a.w-cel.w)*4/K)**2+reg*.03};
  let e=bl();
  for(let it=0;it<60;it++){let lep=false;
    for(const z of ws)for(const k of[1,-1,3,-3]){const o=z.v,n=o+k*z.st;if(n<z.min-1e-9||n>z.max+1e-9)continue;z.v=n;const e2=bl();if(e2<e-1e-9){e=e2;lep=true}else z.v=o}
    for(const y of ws)for(const z of ws){if(y===z)continue;const a=y.v,b=z.v;if(a+y.st>y.max||b-z.st<z.min)continue;y.v=a+y.st;z.v=b-z.st;const e2=bl();if(e2<e-1e-9){e=e2;lep=true}else{y.v=a;z.v=b}}
    if(!lep)break}
  const f=jestW?ws[0].v:0,q={};os.forEach((o,i)=>q[o.id]=ws[i+(jestW?1:0)].v);
  return{f,q,err:e}}

// wspólna masa na cały blok, zaokrąglona do wygodnych ilości
function masa(S,r,F){return r.ing.filter(x=>!x.i).map(x=>{const p=prod(S,x.p),g=x.g*F;let st=p.fl.includes('c')?p.szt:g<20?1:g<60?5:10;return{p:x.p,g:Math.max(st,Math.round(g/st)*st)}})}

const pon=d=>{const x=new Date(d);x.setHours(12,0,0,0);x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
const klucz=d=>{const x=new Date(d);return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0')+'-'+String(x.getDate()).padStart(2,'0')};
const dodajDni=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const zKlucza=k=>{const[a,b,c]=k.split('-').map(Number);return new Date(a,b-1,c,12)};

// układanie tygodnia; zachowaj = {slot:{dzień:id}} – przypięte posiłki
function ulozSlot(S,k,sl,wyb,los){
  const T=S.tyg[k],kan=kandydaci(S,sl);if(!kan.length)return;
  const poprz=S.tyg[klucz(dodajDni(zKlucza(k),-7))];
  const uzyte=new Set(),typy={};let jaja=0;const ileJaj=r=>r.ing.reduce((a,x)=>a+(x.p==='jajko'?x.g/56:0),0);
  const zapis=r=>{uzyte.add(r.id);jaja+=ileJaj(r);typy[r.typ]=(typy[r.typ]||0)+1};
  if(sl==='d')T.s.forEach(i=>i&&uzyte.add(i));
  const bb=bloki(S,sl);bb.forEach(b=>{if(!wyb(b[0])){const r=przepis(S,T[sl][b[0]]);if(r)zapis(r)}});
  const os=S.os.filter(o=>sl==='d'?o.m.d==='inny':jePos(o,sl));
  const dop=new Map();kan.forEach(r=>{let e=0;os.forEach(o=>e+=dobierz(S,r,skala(celDnia(o,-1),udzial(o,sl)),odzOk(S,o,sl)).err);dop.set(r.id,e)});
  bb.forEach((b,bi)=>{if(!wyb(b[0]))return;
    const sas=[bi-1,bi+1].map(i=>bb[i]&&przepis(S,T[sl][bb[i][0]])).filter(Boolean).map(r=>r.typ);
    let best=null,bs=1e9;
    for(const r of kan){let s=dop.get(r.id)*2.5+los()*1.1;
      if(uzyte.has(r.id))s+=20;if(poprz&&poprz[sl]&&poprz[sl].includes(r.id))s+=1.5;
      s+=(typy[r.typ]||0)*(r.typ==='Kanapki'?.05:.5);if(sl!=='k'&&sas.includes(r.typ))s+=.8;
      if(ileJaj(r))s+=.45*Math.max(0,jaja+ileJaj(r)-1.5);
      if(S.ulu.includes(r.id))s-=.6;
      if(s<bs){bs=s;best=r}}
    b.forEach(d=>T[sl][d]=best.id);zapis(best)})}
function tydzien(S,k,los=Math.random){
  let T=S.tyg[k];if(!T)T=S.tyg[k]={pin:{},off:{}};
  for(const sl of SLOTY){if(!T[sl])T[sl]=Array(7).fill(null);
    const zly=d=>{const r=przepis(S,T[sl][d]);return!r||!pasujeSlot(r,sl)||!dozwolony(S,r,sl)};
    const bb=bloki(S,sl);const bad=new Set(bb.filter(b=>zly(b[0])).map(b=>b[0]));
    if(bad.size)ulozSlot(S,k,sl,d=>bad.has(d),los);
    bb.forEach(b=>b.forEach(d=>T[sl][d]=T[sl][b[0]]))}
  return T}
function przelosuj(S,k,los=Math.random){const T=tydzien(S,k,los);for(const sl of SLOTY){ulozSlot(S,k,sl,d=>!T.pin[sl+d],los)}return T}

// pełne wyliczenie tygodnia
function policz(S,k){
  const T=tydzien(S,k),dni=Array.from({length:7},()=>S.os.map(()=>({pos:{},sum:N0(),cel:null}))),part=[];
  S.os.forEach((o,i)=>{for(let d=0;d<7;d++){const c=celDnia(o,d);const wyl=SLOTY.filter(sl=>T.off[sl+d]).reduce((a,sl)=>a+udzial(o,sl),0);dni[d][i].cel=skala(c,1-wyl);dni[d][i].pelny=c}});
  const partia=(sl,b)=>{const r=przepis(S,T[sl][b[0]]);if(!r)return;const por=[];
    b.forEach(d=>S.os.forEach((o,i)=>{const c=celDnia(o,d);
      const doda=(slot,cel)=>{const x=dobierz(S,r,cel,odzOk(S,o,slot));por.push({d,i,slot,r,f:x.f,q:x.q})};
      if(sl==='k'){if(!jePos(o,'k')||T.off['k'+d])return;const x=dni[d][i],moj=skala(c,udzial(o,'k'));
        const cl=(v,m)=>Math.min(m*1.6,Math.max(m*.5,v));
        doda('k',{kcal:cl(x.cel.kcal-x.sum.kcal,moj.kcal),b:cl(x.cel.b-x.sum.b,moj.b),t:cl(x.cel.t-x.sum.t,moj.t),w:cl(x.cel.w-x.sum.w,moj.w)});return}
      if(sl==='d'){if(o.m.d==='inny'&&!T.off['d'+d])doda('d',skala(c,udzial(o,'d')));return}
      if(jePos(o,sl)&&!T.off[sl+d])doda(sl,skala(c,udzial(o,sl)));
      if(sl==='s'&&o.m.d==='jak'&&!T.off['d'+d])doda('d',skala(c,udzial(o,'d')));
    }));
    if(!por.length)return;
    const F=por.reduce((a,x)=>a+x.f,0),m=F?masa(S,r,F):[],mn=m.reduce((a,x)=>dod(a,prod(S,x.p),x.g),N0());
    const P={sl,b,r,por,F,masa:m,id:sl+b[0]};
    por.forEach(x=>{x.part=P;x.ud=F?x.f/F:0;x.n=skala(mn,x.ud);for(const id in x.q)dod(x.n,prod(S,id),x.q[id]);
      const z=dni[x.d][x.i];z.pos[x.slot]=x;z.sum=sumN(z.sum,x.n)});
    part.push(P)};
  for(const sl of['s','d','o','p'])bloki(S,sl).forEach(b=>partia(sl,b));
  bloki(S,'k').forEach(b=>partia('k',b));
  return{T,dni,part}}

// dni: tablica dni tygodnia 0–6; partia dzielona na 2 dni liczy się proporcjonalnie do wybranych dni
function zakupy(S,k,dni){
  const W=policz(S,k),m={},sp=new Set(),D=new Set(dni);
  W.part.forEach(P=>{const sel=P.por.filter(x=>D.has(x.d));if(!sel.length)return;const fr=sel.length===P.por.length?1:sel.reduce((a,x)=>a+x.ud,0);
    P.masa.forEach(x=>m[x.p]=(m[x.p]||0)+x.g*fr);sel.forEach(x=>{for(const id in x.q)m[id]=(m[id]||0)+x.q[id]});
    (P.r.sp||'').split(',').map(x=>x.trim()).filter(Boolean).forEach(x=>sp.add(x))});
  const kat=KAT.map(()=>[]),dom=[];
  for(const id in m){const p=prod(S,id);(p.fl.includes('s')?dom:kat[p.kat]).push({id,g:m[id],p})}
  const s=(a,b)=>a.p.n.localeCompare(b.p.n,'pl');kat.forEach(a=>a.sort(s));dom.sort(s);
  return{kat,dom,sp:[...sp].sort((a,b)=>a.localeCompare(b,'pl'))}}

const licz=(v,dok=1)=>(Math.round(v*10**dok)/10**dok).toString().replace('.',',');
function odm(n,j){const f=JEDN[j]||[j,j,j,j];if(n!==Math.floor(n))return f[3];if(n===1)return f[0];const a=n%10,b=n%100;return a>=2&&a<=4&&(b<12||b>14)?f[1]:f[2]}
function ilosc(p,g,zak){
  const G=g>=1000?licz(g/1000,2)+' kg':Math.round(g)+' g';
  if(!p.szt)return G;
  let n=g/p.szt;n=zak?Math.ceil(n-.15)||1:Math.round(n*2)/2;
  if(!n)return G;
  if(p.id==='jajko')return n+' szt.';
  if(p.id==='skyr'||p.id==='wiejski'||p.id==='tunczyk'||p.fl.includes('c')||p.fl.includes('h')||zak)return licz(n)+' '+odm(n,p.jed)+' ('+G+')';
  return G+' (ok. '+licz(n)+' '+odm(n,p.jed)+')'}

