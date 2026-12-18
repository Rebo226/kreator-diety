const $=s=>document.querySelector(s),KEY='kreator-diety';
const esc=x=>String(x??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const I={plan:'<path d="M4 6h16v14H4zM4 10h16M8 3v4M16 3v4"/>',got:'<path d="M5 10h14v7a3 3 0 0 1-3 3H8a3 3 0 0 1-3-3zM2 11h3M19 11h3M9 3v3M13 2v4"/>',zak:'<path d="M4 8h16l-2 12H6zM8 8l3-5M16 8l-3-5M10 12v4M14 12v4"/>',prz:'<path d="M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3zM9 9h6M9 13h6"/>',ust:'<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
 zam:'<path d="M4 8h13l-3-3M20 16H7l3 3"/>',pin:'<path d="M9 3h6l-1 6 4 4H6l4-4zM12 13v8"/>'};
const svg=k=>`<svg viewBox="0 0 24 24" aria-hidden="true">${I[k]}</svg>`;
const scal=x=>{const d=domyslny();if(!x||x.v!==1||!Array.isArray(x.os))return d;const r={...d,...x,reg:{...d.reg,...x.reg}};r.os=d.os.map((o,i)=>({...o,...(x.os[i]||{}),m:{...o.m,...(x.os[i]||{}).m},u:{...o.u,...(x.os[i]||{}).u}}));return r};
let S;try{S=scal(JSON.parse(localStorage.getItem(KEY)))}catch(e){S=domyslny()}
let blad=false;
function zapisz(){const gr=klucz(dodajDni(pon(new Date()),-28));for(const m of[S.tyg,S.zak])for(const k in m)if(k<gr)delete m[k];
  try{localStorage.setItem(KEY,JSON.stringify(S))}catch(e){if(!blad){blad=true;toast('Nie udało się zapisać. Zwolnij miejsce w telefonie.')}}}
const dzis=new Date();let tab='plan',tyg=klucz(pon(dzis)),dz=(dzis.getDay()+6)%7,fSl='s',szuk='';
let tT;function toast(t){const e=$('#toast');($('#dlg').open?$('#dlg'):document.body).append(e);e.textContent=t;e.classList.add('on');clearTimeout(tT);tT=setTimeout(()=>e.classList.remove('on'),2600)}
const MC=['sty','lut','mar','kwi','maj','cze','lip','sie','wrz','paź','lis','gru'];
const data=d=>d.getDate()+' '+MC[d.getMonth()];
const dzien=i=>dodajDni(zKlucza(tyg),i);
const zakDni=b=>b.length>1?DNI[b[0]]+'–'+DNI[b[b.length-1]]:DNIP[b[0]][0].toUpperCase()+DNIP[b[0]].slice(1);
const naDni=b=>b.length>1?zakDni(b):['poniedziałek','wtorek','środę','czwartek','piątek','sobotę','niedzielę'][b[0]];
const mk=n=>`<div class="mk"><span class="kb">Białko ${Math.round(n.b)} g</span><span class="kt">Tłuszcz ${Math.round(n.t)} g</span><span class="kw">Węgle ${Math.round(n.w)} g</span></div>`;
const pasek=n=>{const a=[n.b*4,n.t*9,n.w*4];return`<div class="bar" aria-hidden="true"><i class="kb" style="flex:${a[0]};background:var(--b)"></i><i style="flex:${a[1]};background:var(--t)"></i><i style="flex:${a[2]};background:var(--w)"></i></div>`};
const przegr=n=>`<span class="cmp"><i class="kb" style="flex:${Math.max(1,n.b*4)}" title="Białko">${Math.round(n.b)}</i><i class="kt" style="flex:${Math.max(1,n.t*9)}" title="Tłuszcz">${Math.round(n.t)}</i><i class="kw" style="flex:${Math.max(1,n.w*4)}" title="Węglowodany">${Math.round(n.w)}</i></span>`;

function rys(){
  const t=dzien(0),u=dzien(6),zT=tab==='plan'||tab==='got'||tab==='zak';
  const TYT={plan:'Plan',got:'Gotowanie',zak:'Zakupy',prz:'Przepisy',ust:'Ustawienia'};
  $('#top').innerHTML=`<div class="in"><div class="hrow"><h1>${TYT[tab]}</h1>${zT?`<div class="week"><button data-a="tyg" data-v="-7" aria-label="Poprzedni tydzień">‹</button><span>${t.getMonth()===u.getMonth()?t.getDate():data(t)}–${data(u)}</span><button data-a="tyg" data-v="7" aria-label="Następny tydzień">›</button></div>`:''}</div>
  ${tab==='plan'?`<div class="days">${DNI.map((n,i)=>`<button data-a="dz" data-v="${i}" aria-pressed="${i===dz}" class="${klucz(dzien(i))===klucz(new Date())?'dzis':''}">${n}<b>${dzien(i).getDate()}</b></button>`).join('')}</div>`:''}</div>`;
  $('#nav').innerHTML=Object.keys(TYT).map(k=>`<button data-a="tab" data-v="${k}" ${k===tab?'aria-current="page"':''}>${svg(k)}${TYT[k]}</button>`).join('');
  $('#main').innerHTML={plan:wPlan,got:wGot,zak:wZak,prz:wPrz,ust:wUst}[tab]();zapisz()}

function wPlan(){
  const W=policz(S,tyg),D=W.dni[dz];let h='';
  if(!S.start)h+=`<div class="info"><h3>Zacznij od kaloryczności</h3><p>Teraz wpisane są przykładowe wartości: ${S.os.map(o=>o.kcal).join(' i ')} kcal. Wpisz masę ciała i kalorie, wybierz cel, a porcje przeliczą się same.</p><p style="margin-top:10px"><button class="btn" data-a="tab" data-v="ust">Ustaw osoby</button></p></div>`;
  h+=`<section class="sum">${S.os.map((o,i)=>`<div class="os p${i}"><span class="n">${esc(o.n)}${o.tr.includes(dz)?' (trening)':''}</span><span><b>${Math.round(D[i].sum.kcal)}</b> z ${Math.round(D[i].cel.kcal)} kcal</span>${pasek(D[i].sum)}${mk(D[i].sum)}</div>`).join('')}</section>`;
  for(const sl of['s','d','o','p','k']){
    if(!S.os.some(o=>jePos(o,sl)))continue;
    const off=W.T.off[sl+dz],por=[0,1].map(i=>D[i].pos[sl]),x=por.find(Boolean);
    const sam=sl==='d'&&!S.os.some(o=>o.m.d==='inny');
    const id=sam?W.T.s[dz]:W.T[sl][dz],r=przepis(S,id),b=bloki(S,sam?'s':sl).find(b=>b.includes(dz));
    h+=`<section class="meal"><div class="mh"><div><div class="s">${NAZ[sl]}${off?'':sam?', to samo co śniadanie':b.length>1?', gotowane na '+naDni(b):''}</div>`;
    if(off){h+=`<div class="mut" style="font-size:16px">Jemy poza domem</div></div><button class="btn alt" data-a="off" data-v="${sl}">Przywróć</button></div></section>`;continue}
    if(!r||!x){h+=`<div>Żaden przepis nie pasuje do ustawień.</div></div><button class="btn alt" data-a="tab" data-v="ust">Ustawienia</button></div></section>`;continue}
    h+=`<button class="tt" data-a="otworz" data-v="${x.part.id}">${esc(sl==='d'&&!sam&&S.os.some(o=>o.m.d==='jak')?[...new Set(por.filter(Boolean).map(p=>p.r.n))].join(' / '):r.n)}</button></div>${sam?'':`<div class="row" style="flex-wrap:nowrap"><button class="ico" data-a="pin" data-v="${sl}" aria-pressed="${!!W.T.pin[sl+b[0]]}" aria-label="Przypnij, żeby losowanie tego nie zmieniło">${svg('pin')}</button><button class="ico" data-a="zamien" data-v="${sl}" aria-label="Zamień posiłek">${svg('zam')}</button></div>`}</div>
    <div class="boxes">${por.map((p,i)=>p?`<button class="box p${i}" data-a="otworz" data-v="${p.part.id}"><span class="cap"><span>${esc(S.os[i].n)}</span><b>${Math.round(p.n.kcal)} kcal</b></span>${przegr(p.n)}</button>`:'').join('')}</div></section>`}
  return h+`<p class="mut" style="margin-bottom:12px">Liczby w pojemnikach to gramy białka, tłuszczu i węglowodanów.</p><div class="row"><button class="btn" data-a="losuj">Ułóż tydzień od nowa</button><button class="btn alt" data-a="poza">Jemy poza domem</button></div>`}

function wGot(){
  const W=policz(S,tyg),ses={};
  W.part.filter(p=>p.sl!=='k').forEach(p=>(ses[p.b[0]]=ses[p.b[0]]||[]).push(p));
  const ks=Object.keys(ses).map(Number).sort((a,b)=>a-b);
  return`<p class="mut" style="margin-bottom:12px">Wszystko gotujesz wieczorem dnia poprzedniego. Kolacje robisz na bieżąco.</p>`+ks.map(d=>{const a=ses[d],w=dzien(d-1),i=(d+6)%7;
    return`<section class="card"><h2>${DNIP[i][0].toUpperCase()+DNIP[i].slice(1)} wieczorem, ${data(w)}</h2><p class="mut">Razem ok. ${a.reduce((s,p)=>s+p.r.min,0)} min, krócej, gdy coś piecze się obok.</p><ul class="list">${a.map(p=>`<li><button class="lnk" data-a="otworz" data-v="${p.id}"><span><b style="font-weight:600">${esc(p.r.n)}</b><br><span class="mut">${NAZ[p.sl]} na ${naDni(p.b)}, pojemników: ${p.por.length}</span></span><span class="r">${p.r.min} min</span></button></li>`).join('')}</ul></section>`}).join('')+
  `<section class="card"><h2>Przechowywanie</h2><p>Wystudź jedzenie i włóż do lodówki w ciągu 2 godzin, ryż jak najszybciej. Porcję na drugi dzień zjedz najpóźniej 48 godzin po ugotowaniu. Babeczki, placki, naleśniki i dania jednogarnkowe możesz zamrozić.</p></section>`}

function stanZak(){const z=S.zak[tyg]=S.zak[tyg]||{ok:{},wl:[]};if(!Array.isArray(z.dni))z.dni=[0,1,2,3,4,5,6];return z}
function opisDni(a){if(a.length===7)return'cały tydzień';const c=a.every((d,i)=>!i||d===a[i-1]+1);return c&&a.length>1?DNI[a[0]]+'–'+DNI[a[a.length-1]]:a.map(d=>DNI[d]).join(', ')}
function wZak(){
  const z=stanZak(),sel=z.dni,ks=sel.join('')+':';
  const wyb=`<section class="card"><h2>Na które dni?</h2><div class="tdni">${DNI.map((n,d)=>`<label><input type="checkbox" data-c="zdz" data-v="${d}" ${sel.includes(d)?'checked':''}>${n}<span class="mut" style="font-size:12px">${dzien(d).getDate()}</span></label>`).join('')}</div><div class="row"><button class="btn alt" data-a="zdni" data-v="all">Cały tydzień</button><button class="btn alt" data-a="zdni" data-v="none">Wyczyść</button></div><p class="mut" style="margin-top:10px">Danie gotowane na 2 dni liczy się tylko w części na wybrane dni.</p></section>`;
  if(!sel.length)return wyb+`<p class="card">Zaznacz przynajmniej jeden dzień, a pojawi się lista.</p>`;
  const Z=zakupy(S,tyg,sel);
  const poz=(id,n,r)=>`<li><label class="chk"><input type="checkbox" data-c="kup" data-v="${esc(id)}" ${z.ok[id]?'checked':''}><span class="x">${esc(n)}</span><span class="r">${r}</span></label></li>`;
  const sek=(n,li)=>li?`<section class="kat"><h2>${n}</h2><div class="card" style="padding:2px 14px"><ul class="list">${li}</ul></div></section>`:'';
  return wyb+KAT.map((n,k)=>sek(n,Z.kat[k].map(x=>poz(ks+x.id,x.p.n,ilosc(x.p,x.g,1))).join('')+z.wl.map((w,i)=>w.k===k?`<li style="display:flex;align-items:center"><label class="chk" style="flex:1"><input type="checkbox" data-c="kup" data-v="w:${esc(w.n)}" ${z.ok['w:'+w.n]?'checked':''}><span class="x">${esc(w.n)}</span></label><button class="ico" style="border:0" data-a="uswl" data-v="${i}" aria-label="Usuń ${esc(w.n)}">×</button></li>`:'').join(''))).join('')+
  sek('Sprawdź, czy masz w domu',Z.dom.map(x=>poz(ks+x.id,x.p.n,ilosc(x.p,x.g,1))).join('')+(Z.sp.length?`<li style="padding:11px 0">Przyprawy: ${esc(Z.sp.join(', '))}</li>`:''))+
  `<form class="card" data-f="dopisz"><h2>Dopisz coś od siebie</h2><div class="g2"><input name="n" placeholder="np. kawa" aria-label="Nazwa" required maxlength="60"><select name="k" aria-label="Kategoria">${KAT.map((n,i)=>`<option value="${i}" ${i===7?'selected':''}>${n}</option>`).join('')}</select></div><button class="btn alt">Dopisz do listy</button></form>
  <div class="row"><button class="btn" data-a="wyslij">Wyślij listę</button><button class="btn alt" data-a="odznacz">Odznacz wszystko</button></div>`}
function tekstZak(){const z=stanZak(),sel=z.dni,ks=sel.join('')+':',Z=zakupy(S,tyg,sel);let t='Zakupy: '+opisDni(sel)+' ('+(sel.length>1&&dzien(sel[0]).getMonth()===dzien(sel[sel.length-1]).getMonth()?dzien(sel[0]).getDate()+'–'+data(dzien(sel[sel.length-1])):data(dzien(sel[0]))+(sel.length>1?'–'+data(dzien(sel[sel.length-1])):''))+')\n';
  KAT.forEach((n,k)=>{const l=Z.kat[k].filter(x=>!z.ok[ks+x.id]).map(x=>'- '+x.p.n+': '+ilosc(x.p,x.g,1)).concat(z.wl.filter(w=>w.k===k&&!z.ok['w:'+w.n]).map(w=>'- '+w.n));if(l.length)t+='\n'+n.toUpperCase()+'\n'+l.join('\n')+'\n'});
  const d=Z.dom.filter(x=>!z.ok[ks+x.id]).map(x=>x.p.n);if(d.length||Z.sp.length)t+='\nSPRAWDŹ W DOMU\n'+d.concat(Z.sp).join(', ')+'\n';return t}

const SLP={s:'Śniadania',o:'Obiady',k:'Kolacje',p:'Przekąski'};
function lista(a,akc,ekstra=()=>''){return`<ul class="list">${a.map(r=>{const n=baza(S,r);return`<li><button class="lnk" data-a="${akc}" data-v="${r.id}"><span><b style="font-weight:600">${S.ulu.includes(r.id)?'★ ':''}${esc(r.n)}</b><br><span class="mut">${esc(r.typ)}, ${r.min} min${ekstra(r)}</span></span><span class="r">B ${Math.round(n.b*400/n.kcal)}%<br>T ${Math.round(n.t*900/n.kcal)}%<br>W ${Math.round(n.w*400/n.kcal)}%</span></button></li>`}).join('')}</ul>`}
const listaPrz=()=>{const q=szuk.toLowerCase(),a=wszystkie(S).filter(r=>r.sl===fSl&&(!q||(r.n+' '+r.typ+' '+r.ing.map(x=>prod(S,x.p)?.n).join(' ')).toLowerCase().includes(q)));
  return a.length?`<div class="card" style="padding:4px 14px">${lista(a,'przepis',r=>S.ukr.includes(r.id)?', ukryty':wymOdz(r)&&!dozwolony(S,r,r.sl)?', wymaga odżywki u wszystkich':!dozwolony(S,r,r.sl)?', niezgodny z zasadami':'')}</div>`:`<p class="card">Nic nie pasuje do „${esc(szuk)}”. Wpisz inny składnik albo dodaj własny przepis.</p>`};
function wPrz(){return`<div class="chips">${Object.keys(SLP).map(k=>`<button data-a="fsl" data-v="${k}" aria-pressed="${k===fSl}">${SLP[k]}</button>`).join('')}</div><input type="search" data-i="szuk" value="${esc(szuk)}" placeholder="Szukaj po nazwie lub składniku" aria-label="Szukaj przepisu" style="margin-bottom:12px;background:#fff"><div id="lp">${listaPrz()}</div><div class="row"><button class="btn" data-a="nowy">Dodaj przepis</button><button class="btn alt" data-a="nowyp">Dodaj produkt</button></div>`}

function wUst(){
  return S.os.map((o,i)=>`<section class="card p${i}" style="border-top:5px solid var(--c)"><div class="g2"><label class="f"><span>Imię</span><input data-i="os" data-o="${i}" data-k="n" value="${esc(o.n)}" maxlength="20"></label>
  <label class="f"><span>Masa ciała (kg)</span><input type="number" inputmode="decimal" step="0.1" min="30" max="250" data-c="os" data-o="${i}" data-k="waga" value="${o.waga||''}" placeholder="np. 75"></label></div>
  <label class="f"><span>Kalorie na utrzymanie wagi</span><input type="number" inputmode="numeric" min="1200" max="6000" step="10" data-c="os" data-o="${i}" data-k="kcal" value="${o.kcal}"></label>
  <p style="margin:-2px 0 14px"><button class="btn alt" data-a="kalk" data-v="${i}">Policz z wagi i wzrostu</button></p>
  <label class="f"><span id="cel${i}">${opisCel(o)}</span><input type="range" min="-2" max="2" step="1" data-i="cel" data-o="${i}" value="${o.cel}" list="cell"></label>
  <div class="mut" style="display:flex;justify-content:space-between;margin:-8px 0 14px"><span>Chudnięcie</span><span>Utrzymanie</span><span>Masa</span></div>
  <h3>Makroskładniki</h3><div class="seg" style="margin:8px 0 10px"><button data-a="tryb" data-o="${i}" data-v="gkg" aria-pressed="${o.tryb==='gkg'}">Gramy na kg</button><button data-a="tryb" data-o="${i}" data-v="pct" aria-pressed="${o.tryb!=='gkg'}">Procenty</button></div>
  <div id="mk${i}" style="margin-bottom:10px">${opisMk(o)}</div>
  ${o.tryb==='gkg'?`<label class="f"><span>Białko na kg masy ciała</span><input type="range" min="1.2" max="3" step="0.1" data-i="mk" data-o="${i}" data-k="bkg" value="${o.bkg}"></label>
  <label class="f"><span>Tłuszcz na kg (węglowodany to reszta kalorii)</span><input type="range" min="0.5" max="1.5" step="0.05" data-i="mk" data-o="${i}" data-k="tkg" value="${o.tkg}"></label>`:`<label class="f"><span>Białko</span><input type="range" min="10" max="40" data-i="mk" data-o="${i}" data-k="b" value="${o.b}"></label>
  <label class="f"><span>Tłuszcz (węglowodany to reszta)</span><input type="range" min="15" max="50" data-i="mk" data-o="${i}" data-k="t" value="${o.t}"></label>`}
  <label class="chk prze" style="margin-bottom:8px"><input type="checkbox" data-c="odz" data-o="${i}" ${o.odz?'checked':''}><span class="x">Ma odżywkę białkową<br><span class="mut">Dodaje ją do słodkich śniadań i przekąsek, gdy brakuje białka</span></span></label>
  <h3>Dni treningowe</h3><p class="mut">W te dni dochodzą kalorie z węglowodanów.</p><div class="tdni">${DNI.map((n,d)=>`<label><input type="checkbox" data-c="trd" data-o="${i}" data-v="${d}" ${o.tr.includes(d)?'checked':''}>${n}</label>`).join('')}</div>
  <label class="f"><span>Dodatkowe kalorie w dzień treningowy</span><input type="number" inputmode="numeric" min="0" max="3000" step="50" data-c="os" data-o="${i}" data-k="trk" value="${o.trk}"></label>
  <h3>Posiłki</h3><div style="margin-bottom:12px">${['s','o','p','k'].map(sl=>`<label class="chk prze"><input type="checkbox" data-c="pos" data-o="${i}" data-k="${sl}" ${o.m[sl]?'checked':''}><span class="x">${NAZ[sl]}</span></label>`).join('')}
  <label class="f"><span>Drugi posiłek do pracy</span><select data-c="dr" data-o="${i}">${[['brak','Brak'],['jak','Taki sam jak śniadanie'],['inny','Inny niż śniadanie']].map(([v,n])=>`<option value="${v}" ${o.m.d===v?'selected':''}>${n}</option>`).join('')}</select></label></div>
  <details><summary>Wielkość posiłków</summary>${SLOTY.filter(sl=>jePos(o,sl)).map(sl=>`<label class="f"><span id="u${i}${sl}">${NAZ[sl]}: ${Math.round(udzial(o,sl)*100)}% kalorii</span><input type="range" min="5" max="50" data-i="ud" data-o="${i}" data-k="${sl}" value="${o.u[sl]}"></label>`).join('')}</details></section>`).join('')+
  `<section class="card"><h2>Zasady posiłków</h2>${SLOTY.map(sl=>`<details ${sl==='o'?'open':''}><summary>${NAZ[sl]}</summary>
  <label class="chk prze"><input type="checkbox" data-c="reg" data-o="${sl}" data-k="m" ${S.reg[sl].m?'checked':''}><span class="x">Bez mleka i nabiału</span></label>
  <label class="chk prze"><input type="checkbox" data-c="reg" data-o="${sl}" data-k="e" ${S.reg[sl].e?'checked':''}><span class="x">Jajko tylko na twardo</span></label>
  ${sl==='k'?'':`<label class="f"><span>Gotowanie na</span><select data-c="dni" data-o="${sl}"><option value="1">1 dzień</option><option value="2" ${S.reg[sl].dni===2?'selected':''}>2 dni</option></select></label>`}</details>`).join('')}
  <p class="mut">Aplikacja sprawdza składniki przepisu. Przy wędlinach, pieczywie i gotowych produktach sprawdź też etykietę, bo mogą zawierać mleko lub jajko.</p></section>
  <section class="card"><h2>Czego nie jemy</h2><div class="seg" style="margin:8px 0">${S.bez.map(id=>prod(S,id)?`<button data-a="bezus" data-v="${id}" aria-label="Usuń z listy: ${esc(prod(S,id).n)}">${esc(prod(S,id).n)} ×</button>`:'').join('')}</div><select data-c="bez" aria-label="Dodaj produkt, którego nie jecie"><option value="">Dodaj produkt…</option>${opcjeProd()}</select><p class="mut" style="margin-top:8px">Przepisy z tymi produktami znikną z planu.</p></section>
  <section class="card"><h2>Kopia i drugi telefon</h2><p>Dane są tylko w tym telefonie. Skopiuj kod i wklej go w aplikacji na drugim telefonie, żeby mieć ten sam plan. Późniejsze zmiany nie przenoszą się same.</p><div class="row"><button class="btn" data-a="kod">Skopiuj kod</button><button class="btn alt" data-a="wklej">Wklej kod</button></div></section>
  <p class="mut">Wartości odżywcze są przybliżone, z typowych tabel produktów. Mięso, ryż, kasze i makarony ważysz przed gotowaniem.</p>`}
const opisCel=o=>{const p=Math.round((CELM[o.cel]||0)*100);return`Cel: ${CELN[o.cel]}, ${kcalDnia(o)} kcal${p?` (${p>0?'+':'−'}${Math.abs(p)}%)`:''}`};
function opisMk(o){const m=makro(o),K=m.kcal,W=o.waga>0?o.waga:0,kg=g=>W?`, ${licz(g/W)} g/kg`:'',pr=g=>Math.round(g/K*100)+'%';
  let h=`<p>Białko <b>${Math.round(m.b)} g</b> (${pr(m.b*4)}${kg(m.b)})<br>Tłuszcz <b>${Math.round(m.t)} g</b> (${pr(m.t*9)}${kg(m.t)})<br>Węglowodany <b>${Math.round(Math.max(0,m.w))} g</b> (${pr(Math.max(0,m.w)*4)}${kg(Math.max(0,m.w))})${o.tr.length&&o.trk?`, w dzień treningowy ${Math.round(Math.max(0,m.w)+o.trk/4)} g${kg(Math.max(0,m.w)+o.trk/4)}`:''}</p>`;
  const u=[];if(o.tryb==='gkg'&&!W)u.push('Wpisz masę ciała. Do tego czasu makro liczy się z procentów.');
  if(m.w<0)u.push('Białko i tłuszcz przekraczają kalorie. Obniż je albo zwiększ kalorie.');
  else if(W&&m.w/W<3)u.push('Mało węglowodanów przy treningach wytrzymałościowych (poniżej 3 g/kg). Zmniejsz deficyt lub tłuszcz albo zaznacz dni treningowe.');
  if(m.t*9/K<.2)u.push('Tłuszcz poniżej 20% kalorii to mało na dłuższy czas.');
  if((CELM[o.cel]||0)<=-.2)u.push('Szybsze chudnięcie stosuj krótko i nie przy ciężkich blokach treningowych.');
  return h+u.map(x=>`<p class="info" style="margin:8px 0 0;padding:8px 12px">${x}</p>`).join('')}
const opcjeProd=w=>Object.values({...PROD0,...S.prod}).sort((a,b)=>a.n.localeCompare(b.n,'pl')).map(p=>`<option value="${p.id}" ${p.id===w?'selected':''}>${esc(p.n)}</option>`).join('');

function okno(t,h){const d=$('#dlg');d.innerHTML=`<div class="dh"><h2>${esc(t)}</h2><button data-a="zamk" aria-label="Zamknij">×</button></div><div class="db">${h}</div>`;if(!d.open)d.showModal();d.scrollTop=0}
const skladniki=a=>`<table class="skl">${a.map(x=>{const p=prod(S,x.p);return`<tr><th scope="row">${esc(p.n)}</th><td>${ilosc(p,x.g)}</td></tr>`}).join('')}</table>`;
const akcje=(r,z)=>`<div class="row">${z?`<button class="btn" data-a="zamien" data-v="${z}">Zamień</button>`:''}<button class="btn alt" data-a="ulu" data-v="${r.id}">${S.ulu.includes(r.id)?'Usuń z ulubionych':'Dodaj do ulubionych'}</button><button class="btn alt" data-a="ukr" data-v="${r.id}">${S.ukr.includes(r.id)?'Proponuj znowu':'Nie proponuj'}</button><button class="btn alt" data-a="edyt" data-v="${r.id}">${r.wl?'Edytuj':'Zrób własną wersję'}</button>${r.wl?`<button class="btn zle" data-a="usun" data-v="${r.id}">Usuń</button>`:''}</div>`;
const kroki=r=>(r.k.length?`<section class="card"><h2>Przygotowanie</h2><ol class="k">${r.k.map(x=>`<li>${esc(x)}</li>`).join('')}</ol>${r.ing.some(x=>x.o)?`<p class="mut">${['s20','s21','s22','p1','p6'].includes(r.id)?'Osoby z odżywką wmieszają ją do swojego pojemnika i dodadzą 2–3 łyżki płynu.':'Osoby z odżywką wymieszają ją z 2–3 łyżkami jogurtu, napoju roślinnego lub wody na gęsty krem i zabiorą go do polania lub maczania.'} Ilość jest podana przy porcjach.</p>`:''}${r.sp?`<p class="mut">Przyprawy: ${esc(r.sp)}</p>`:''}</section>`:'');
const etyk=r=>r.ing.some(x=>prod(S,x.p).fl.includes('z'))&&S.reg[r.sl].m?`<p class="info">Sprawdź etykiety pieczywa i wędlin, bo mogą zawierać mleko.</p>`:'';
let otw=null;
function pokaz(id){
  const W=policz(S,tyg),P=W.part.find(p=>p.id===id);if(!P)return;otw=P;const r=P.r;
  // jednakowe porcje tej samej osoby łączymy
  const gr=[];P.por.forEach(x=>{const k=x.i+x.slot+x.f+JSON.stringify(x.q),g=gr.find(y=>y.key===k);g?g.d.push(x.d):gr.push({key:k,d:[x.d],x})});gr.sort((a,b)=>a.x.i-b.x.i);
  const szt=r.szt?Math.max(1,Math.round(r.szt*P.F)):0;
  let h=`<p class="mut" style="margin-bottom:12px">${NAZ[P.sl]}, ${zakDni(P.b)}. Czas: ${r.min} min.</p>`+etyk(r);
  if(P.masa.length)h+=`<section class="card"><h2>${P.por.length>1?'Przygotuj razem':'Składniki'}</h2>${skladniki(P.masa)}${szt?`<p class="mut">Podziel na ok. ${szt} szt.</p>`:''}</section>`;
  h+=kroki(r);
  if(P.sl!=='k'||P.por.length)h+=`<section class="card"><h2>${P.sl==='k'?'Porcje':'Podziel do pojemników'}</h2>${P.masa.length&&P.por.length>1?`<label class="f"><span>Waga gotowego dania w gramach (opcjonalnie)</span><input type="number" inputmode="numeric" min="0" data-i="waga" placeholder="Wpisz, a policzę gramy na porcję"></label>`:''}${gr.map(({d,x})=>`<div class="p${x.i}" style="border-left:5px solid var(--c);padding-left:12px;margin:14px 0"><h3><span style="color:var(--c)">${esc(S.os[x.i].n)}</span>${x.slot!==P.sl?', drugi posiłek':''}, ${d.length>1?d.length+' takie porcje':DNI[d[0]]}</h3><p>${P.masa.length&&P.por.length>1?`<b>${licz(x.ud*100,0)}% całości</b>${szt?`, ok. ${licz(Math.round(szt*x.ud*2)/2)} szt.`:''}<span data-w="${x.ud}"></span><br>`:''}${Object.entries(x.q).filter(([,g])=>g>0).map(([p,g])=>esc(prod(S,p).n)+': '+ilosc(prod(S,p),g)).join('<br>')}</p><p class="mut">Jedna porcja: ${Math.round(x.n.kcal)} kcal, B ${Math.round(x.n.b)} g, T ${Math.round(x.n.t)} g, W ${Math.round(x.n.w)} g</p></div>`).join('')}</section>`;
  okno(r.n,h+akcje(r,P.sl))}
function pokazPrz(id){const r=przepis(S,id),n=baza(S,r);otw=null;
  okno(r.n,`<p class="mut" style="margin-bottom:12px">${esc(r.typ)}, ${r.min} min. Porcja bazowa: ${Math.round(n.kcal)} kcal, B ${Math.round(n.b)} g, T ${Math.round(n.t)} g, W ${Math.round(n.w)} g.</p>${etyk(r)}<section class="card"><h2>Składniki na 1 porcję bazową</h2>${skladniki(r.ing)}</section>${kroki(r)}<div class="row" style="margin-bottom:8px"><button class="btn" data-a="dodaj" data-v="${r.id}">Dodaj do planu</button></div>${akcje(r)}`)}
function zamien(sl){const b=bloki(S,sl).find(b=>b.includes(otw&&otw.sl===sl&&$('#dlg').open?otw.b[0]:dz)),T=S.tyg[tyg],akt=T[sl][b[0]];
  const os=S.os.filter(o=>sl==='d'?o.m.d==='inny':jePos(o,sl));
  const a=kandydaci(S,sl).filter(r=>r.id!==akt).map(r=>({r,e:os.reduce((s,o)=>s+dobierz(S,r,skala(celDnia(o,b[0]),udzial(o,sl)),odzOk(S,o,sl)).err,0)-(S.ulu.includes(r.id)?.3:0)})).sort((x,y)=>x.e-y.e).map(x=>x.r);
  okno('Zamień: '+NAZ[sl].toLowerCase(),a.length?`<p class="mut" style="margin-bottom:10px">Zmiana dotyczy: ${zakDni(b)}. Na górze są przepisy najbliższe waszym celom.</p><div class="card" style="padding:4px 14px">${lista(a,'wybierz',r=>T[sl].includes(r.id)?', już w tym tygodniu':'')}</div>`:'<p class="card">Brak innych przepisów zgodnych z zasadami.</p>');
  cel={sl,b}}
let cel=null;
function ustaw(id,sl,b){const T=S.tyg[tyg];b.forEach(d=>T[sl][d]=id);T.pin[sl+b[0]]=1}

// własne przepisy
let ed=null;
function edytor(r){ed=r;okno(r.id?'Edycja przepisu':'Nowy przepis',`<form data-f="przepis"><section class="card"><label class="f"><span>Nazwa</span><input name="n" required maxlength="80" value="${esc(r.n)}"></label>
  <div class="g2"><label class="f"><span>Posiłek</span><select name="sl">${Object.keys(SLP).map(k=>`<option value="${k}" ${r.sl===k?'selected':''}>${SLP[k]}</option>`).join('')}</select></label><label class="f"><span>Rodzaj</span><input name="typ" maxlength="30" value="${esc(r.typ)}" placeholder="np. Placki"></label>
  <label class="f"><span>Czas (min)</span><input name="min" type="number" inputmode="numeric" min="1" max="600" required value="${r.min}"></label><label class="f"><span>Sztuk z porcji</span><input name="szt" type="number" inputmode="numeric" min="0" max="50" value="${r.szt||''}" placeholder="opcjonalnie"></label></div>
  <label class="chk prze"><input type="checkbox" name="d2" ${r.d>1?'checked':''}><span class="x">Można zrobić na 2 dni</span></label><label class="chk prze"><input type="checkbox" name="tw" ${r.tw?'checked':''}><span class="x">Jajko jest na twardo</span></label></section>
  <section class="card"><h2>Składniki na 1 porcję</h2><p class="mut">Zaznacz „osobno” przy tym, co nakładasz każdej osobie oddzielnie, np. ryż lub chleb. Odżywka oznaczona „osobno” trafi tylko do osób, które ją mają.</p><div id="sk">${r.ing.map(wiersz).join('')}</div><button type="button" class="btn alt" data-a="skl">Dodaj składnik</button><p id="edn" style="margin-top:10px"></p></section>
  <section class="card"><label class="f"><span>Przyprawy</span><input name="sp" maxlength="200" value="${esc(r.sp)}"></label><label class="f"><span>Przygotowanie, każdy krok w nowej linii</span><textarea name="k" rows="5" maxlength="3000">${esc(r.k.join('\n'))}</textarea></label></section><button class="btn">Zapisz przepis</button></form>`);edSuma()}
const wiersz=x=>`<div class="w" style="border-top:1px solid var(--line);padding:10px 0"><div style="display:grid;grid-template-columns:1fr 84px;gap:8px"><select data-x="p" aria-label="Produkt">${opcjeProd(x.p)}</select><input data-x="g" type="number" inputmode="decimal" min="1" max="3000" required value="${x.g}" aria-label="Gramy"></div><div class="row" style="justify-content:space-between"><label class="chk prze"><input type="checkbox" data-x="i" ${x.i?'checked':''}><span class="x">osobno</span></label><button type="button" class="ico" style="border:0;font-size:22px" data-a="sklus" aria-label="Usuń składnik">×</button></div></div>`;
const czytajSk=()=>[...document.querySelectorAll('#sk .w')].map(e=>({p:e.querySelector('[data-x=p]').value,g:+e.querySelector('[data-x=g]').value||0,i:e.querySelector('[data-x=i]').checked,o:e.querySelector('[data-x=p]').value==='odzywka'&&e.querySelector('[data-x=i]').checked}));
function edSuma(){const n=baza(S,{ing:czytajSk()});$('#edn').textContent=`Razem: ${Math.round(n.kcal)} kcal, białko ${Math.round(n.b)} g, tłuszcz ${Math.round(n.t)} g, węglowodany ${Math.round(n.w)} g`}
function nowyProd(){okno('Nowy produkt',`<form data-f="produkt" class="card"><label class="f"><span>Nazwa</span><input name="n" required maxlength="60"></label><label class="f"><span>Kategoria na liście zakupów</span><select name="kat">${KAT.map((n,i)=>`<option value="${i}">${n}</option>`).join('')}</select></label><h3>Wartości z etykiety na 100 g</h3><div class="g2">${[['kcal','Kalorie',900],['b','Białko (g)',100],['t','Tłuszcz (g)',100],['w','Węglowodany (g)',100]].map(([k,n,m])=>`<label class="f"><span>${n}</span><input name="${k}" type="number" inputmode="decimal" step="0.1" min="${k==='kcal'?1:0}" max="${m}" required></label>`).join('')}</div><label class="f"><span>Waga jednej sztuki w gramach (opcjonalnie)</span><input name="szt" type="number" inputmode="decimal" min="0" max="3000"></label><label class="chk prze"><input type="checkbox" name="m"><span class="x">Zawiera mleko</span></label><label class="chk prze"><input type="checkbox" name="e"><span class="x">Zawiera jajko</span></label><button class="btn">Zapisz produkt</button></form>`)}
function kalk(i){okno('Kalorie: '+S.os[i].n,`<form data-f="kalk" data-o="${i}" class="card"><div class="g2"><label class="f"><span>Płeć</span><select name="p"><option value="5">Mężczyzna</option><option value="-161" ${i?'selected':''}>Kobieta</option></select></label><label class="f"><span>Wiek</span><input name="w" type="number" inputmode="numeric" min="18" max="100" required></label><label class="f"><span>Waga (kg)</span><input name="m" type="number" inputmode="decimal" step="0.1" min="35" max="250" required value="${S.os[i].waga||''}"></label><label class="f"><span>Wzrost (cm)</span><input name="h" type="number" inputmode="numeric" min="130" max="220" required></label></div><label class="f"><span>Aktywność</span><select name="a"><option value="1.3">Praca siedząca, mało ruchu</option><option value="1.45">Praca siedząca, 1–3 treningi w tygodniu</option><option value="1.6">4–5 treningów lub praca w ruchu</option><option value="1.8">Trening prawie codziennie</option></select></label><button class="btn">Policz i ustaw</button><p class="mut" style="margin-top:12px">To szacunek wzorem Mifflina-St Jeora. Nie stosuj go w ciąży, podczas karmienia piersią ani przy chorobach wymagających diety, wtedy kaloryczność ustal z lekarzem lub dietetykiem. Wynik to kalorie na utrzymanie wagi. Jeśli zaznaczasz dni treningowe, wybierz tu aktywność bez treningów, bo w te dni kalorie dochodzą osobno.</p></form>`)}
const koduj=()=>{const b=new TextEncoder().encode(JSON.stringify(S));let s='';b.forEach(c=>s+=String.fromCharCode(c));return'DIETA1:'+btoa(s)};
const dekoduj=t=>{t=t.trim();if(!t.startsWith('DIETA1:'))throw 0;const x=JSON.parse(new TextDecoder().decode(Uint8Array.from(atob(t.slice(7).replace(/\s/g,'')),c=>c.charCodeAt(0))));if(x.v!==1||!Array.isArray(x.os))throw 0;return scal(x)};
async function kopiuj(t,ok){try{await navigator.clipboard.writeText(t);toast(ok)}catch(e){okno('Skopiuj ręcznie',`<div class="card"><textarea rows="10" readonly>${esc(t)}</textarea></div>`)}}
const przel=(a,x)=>{const i=a.indexOf(x);i<0?a.push(x):a.splice(i,1);return i<0};

const A={
 tab(v){if(v==='ust')S.start=S.start||0;tab=v;rys();scrollTo(0,0)},tyg(v){tyg=klucz(dodajDni(zKlucza(tyg),+v));rys()},dz(v){dz=+v;rys()},zdni(v){stanZak().dni=v==='all'?[0,1,2,3,4,5,6]:[];rys()},fsl(v){fSl=v;rys()},
 otworz:pokaz,przepis:pokazPrz,zamk(){$('#dlg').close()},zamien,
 pin(sl){const T=S.tyg[tyg],k=sl+bloki(S,sl).find(b=>b.includes(dz))[0];T.pin[k]=T.pin[k]?0:1;rys();toast(T.pin[k]?'Przypięte, losowanie tego nie zmieni':'Odpięte')},
 wybierz(id){ustaw(id,cel.sl,cel.b);$('#dlg').close();rys();toast('Zamienione')},
 losuj(){przelosuj(S,tyg);rys();scrollTo(0,0);toast('Nowy plan gotowy, przypięte posiłki zostały')},
 off(sl){const T=S.tyg[tyg];T.off[sl+dz]=T.off[sl+dz]?0:1;if($('#dlg').open)$('#dlg').close();rys()},
 poza(){const T=S.tyg[tyg];okno('Jemy poza domem',`<p style="margin-bottom:10px">Który posiłek w ${['poniedziałek','wtorek','środę','czwartek','piątek','sobotę','niedzielę'][dz]} pominąć? Zniknie z gotowania i zakupów.</p><div class="row">${SLOTY.filter(sl=>S.os.some(o=>jePos(o,sl))&&!T.off[sl+dz]).map(sl=>`<button class="btn alt" data-a="off" data-v="${sl}">${NAZ[sl]}</button>`).join('')}</div>`)},
 dodaj(id){const r=przepis(S,id),sl=r.sl;okno('Dodaj do planu',`<p style="margin-bottom:10px">Wybierz dni w tygodniu ${data(dzien(0))}–${data(dzien(6))}.</p><div class="row">${bloki(S,sl).map(b=>`<button class="btn alt" data-a="dodajd" data-v="${b[0]}">${zakDni(b)}</button>`).join('')}</div>`);cel={id,sl}},
 dodajd(d){const r=przepis(S,cel.id);if(!dozwolony(S,r,cel.sl)){toast('Ten przepis nie spełnia zasad: '+NAZ[cel.sl].toLowerCase());return}policz(S,tyg);ustaw(cel.id,cel.sl,bloki(S,cel.sl).find(b=>b[0]===+d));$('#dlg').close();rys();toast('Dodane do planu')},
 ulu(id){const j=przel(S.ulu,id);$('#dlg').close();rys();toast(j?'Dodane do ulubionych':'Usunięte z ulubionych')},
 ukr(id){const j=przel(S.ukr,id);$('#dlg').close();rys();toast(j?'Nie pojawi się przy kolejnym losowaniu':'Przepis wraca do losowania')},
 edyt(id){const r=JSON.parse(JSON.stringify(przepis(S,id)));if(!r.wl){r.id='';r.n+=' (moja wersja)'}edytor(r)},
 usun(id){if(!confirm('Usunąć ten przepis na stałe?'))return;S.rec=S.rec.filter(r=>r.id!==id);$('#dlg').close();rys();toast('Przepis usunięty')},
 nowy(){edytor({id:'',n:'',sl:fSl,typ:'',min:20,d:fSl==='k'?1:2,szt:0,ing:[{p:'jajko',g:56,i:false}],sp:'',k:[],tw:false})},nowyp:nowyProd,
 skl(){$('#sk').insertAdjacentHTML('beforeend',wiersz({p:'maka',g:50,i:false}));edSuma()},sklus(v,e){e.closest('.w').remove();edSuma()},
 uswl(i){stanZak().wl.splice(+i,1);rys()},odznacz(){stanZak().ok={};rys()},
 async wyslij(){if(!stanZak().dni.length){toast('Zaznacz dni');return}const t=tekstZak();if(navigator.share){try{await navigator.share({text:t});return}catch(e){if(e.name==='AbortError')return}}kopiuj(t,'Lista skopiowana')},
 kalk(i){kalk(+i)},tryb(v,e){S.os[+e.dataset.o].tryb=v;rys()},bezus(id){przel(S.bez,id);rys()},
 kod(){kopiuj(koduj(),'Kod skopiowany')},
 wklej(){okno('Wklej kod',`<form data-f="kod" class="card"><p class="mut">Zastąpi to wszystkie dane w tym telefonie.</p><label class="f"><span>Kod z drugiego telefonu</span><textarea name="t" rows="6" required></textarea></label><button class="btn">Wczytaj</button></form>`)}
};
document.addEventListener('click',e=>{if(e.target===$('#dlg')){$('#dlg').close();return}const b=e.target.closest('[data-a]');if(b)A[b.dataset.a](b.dataset.v,b)});
document.addEventListener('change',e=>{const t=e.target,c=t.dataset.c,o=t.dataset.o,k=t.dataset.k;if(t.closest('#sk')){edSuma();return}if(!c){if(t.dataset.i==='cel'){const x=S.os[o];if(x.tryb==='gkg'){x.bkg=CELB[x.cel];$('main [data-k=bkg][data-o="'+o+'"]').value=x.bkg;$('#mk'+o).innerHTML=opisMk(x);toast('Białko ustawione na '+licz(x.bkg)+' g/kg, możesz je zmienić')}}if(['ud','mk','cel'].includes(t.dataset.i))zapisz();return}
  if(c==='zdz'){const z=stanZak();przel(z.dni,+t.dataset.v);z.dni.sort((a,b)=>a-b);const y=scrollY;rys();scrollTo(0,y);return}
  if(c==='kup'){stanZak().ok[t.dataset.v]=t.checked?1:0;zapisz();return}
  if(c==='trd'){przel(S.os[o].tr,+t.dataset.v)}
  if(c==='os'){const v=k==='waga'?Math.round(+t.value*10)/10:Math.round(+t.value);if(k==='waga'&&!t.value){S.os[o].waga=0}else{S.os[o][k]=Math.min(+t.max,Math.max(+t.min,v||0));if(k==='kcal')S.start=1;if(v!==S.os[o][k])toast('Ustawiono '+licz(S.os[o][k])+(k==='waga'?' kg':' kcal')+', najbliższą dozwoloną wartość')}}
  if(c==='pos'){const m=S.os[o].m;m[k]=t.checked?1:0;if(!m.s&&!m.o&&!m.p&&!m.k&&m.d==='brak'){m[k]=1;toast('Zostaw przynajmniej jeden posiłek')}if(k==='s'&&!m.s&&m.d==='jak')m.d='inny'}
  if(c==='dr'){S.os[o].m.d=t.value==='jak'&&!S.os[o].m.s?'inny':t.value}
  if(c==='reg')S.reg[o][k]=t.checked?1:0;
  if(c==='odz')S.os[o].odz=t.checked?1:0;
  if(c==='dni'){S.reg[o].dni=+t.value}
  if(c==='bez'){if(t.value)przel(S.bez,t.value)}
  const y=scrollY,op=[...document.querySelectorAll('main details')].map(d=>d.open);rys();document.querySelectorAll('main details').forEach((d,i)=>{if(op[i]!==undefined)d.open=op[i]});scrollTo(0,y)});
document.addEventListener('input',e=>{const t=e.target,i=t.dataset.i,o=t.dataset.o,k=t.dataset.k;if(t.closest('#sk')){edSuma();return}if(!i)return;
  if(i==='szuk'){szuk=t.value;$('#lp').innerHTML=listaPrz()}
  if(i==='os'){S.os[o].n=t.value.trim()||'Osoba '+(+o+1);zapisz()}
  if(i==='mk'){S.os[o][k]=+t.value;$('#mk'+o).innerHTML=opisMk(S.os[o])}
  if(i==='cel'){S.os[o].cel=+t.value;$('#cel'+o).textContent=opisCel(S.os[o]);$('#mk'+o).innerHTML=opisMk(S.os[o])}
  if(i==='ud'){S.os[o].u[k]=+t.value;SLOTY.forEach(sl=>{const x=$('#u'+o+sl);if(x)x.textContent=NAZ[sl]+': '+Math.round(udzial(S.os[o],sl)*100)+'% kalorii'})}
  if(i==='waga')document.querySelectorAll('[data-w]').forEach(x=>x.textContent=+t.value>0?', '+Math.round(t.value*x.dataset.w)+' g':'')});
document.addEventListener('submit',e=>{e.preventDefault();const f=e.target,D=new FormData(f),g=k=>D.get(k);
  if(f.dataset.f==='dopisz'){const n=g('n').trim();if(!n)return;stanZak().wl.push({n,k:+g('k')});rys();toast('Dopisane')}
  if(f.dataset.f==='przepis'){const ing=[];czytajSk().filter(x=>x.g>0).forEach(x=>{const y=ing.find(z=>z.p===x.p);y?y.g+=x.g:ing.push(x)});if(!ing.length){toast('Dodaj przynajmniej jeden składnik');return}
    if(!baza(S,{ing}).kcal){toast('Składniki muszą mieć kalorie');return}
    const r={id:ed.id||'w'+Date.now(),wl:1,n:g('n').trim(),sl:g('sl'),typ:g('typ').trim()||'Własne',min:+g('min'),szt:+g('szt')||0,d:D.has('d2')?2:1,tw:D.has('tw'),ing,sp:g('sp').trim(),k:g('k').split('\n').map(x=>x.trim()).filter(Boolean)};
    const i=S.rec.findIndex(x=>x.id===r.id);i<0?S.rec.push(r):S.rec[i]=r;fSl=r.sl;tab='prz';$('#dlg').close();rys();toast('Przepis zapisany')}
  if(f.dataset.f==='produkt'){const id='x'+Date.now(),s=+g('szt')||0;S.prod[id]={id,n:g('n').trim(),kat:+g('kat'),kcal:+g('kcal'),b:+g('b'),t:+g('t'),w:+g('w'),szt:s,jed:s?'szt':'',fl:(D.has('m')?'m':'')+(D.has('e')?'e':'')};$('#dlg').close();rys();toast('Produkt zapisany, użyjesz go w przepisach')}
  if(f.dataset.f==='kalk'){const v=Math.round((10*g('m')+6.25*g('h')-5*g('w')+ +g('p'))*g('a')/10)*10;const k=Math.max(1200,v),x=S.os[f.dataset.o];x.kcal=k;x.waga=+g('m');S.start=1;$('#dlg').close();rys();toast('Utrzymanie: '+k+' kcal. Cel ustaw suwakiem.')}
  if(f.dataset.f==='kod'){try{const x=dekoduj(g('t'));policz(x,tyg);S=x;$('#dlg').close();rys();toast('Dane wczytane')}catch(err){toast('To nie jest pełny kod. Skopiuj go jeszcze raz w całości.')}}
});
rys();
if(navigator.storage&&navigator.storage.persist)navigator.storage.persist();
if('serviceWorker'in navigator&&location.protocol==='https:')navigator.serviceWorker.register('sw.js');
