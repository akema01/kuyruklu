'use strict';
const $=(s,r=document)=>r.querySelector(s);
const app=$('#app');
const KEY='kuyruklu.v1';
const LV={1:'Tam destek',2:'Yarı destek',3:'Kaybolan sayılar',4:'Tam kafadan'};
const LVD={1:'Sayılar ekranda, her adımı sen yazarsın',2:'Sayılar ekranda, adımları aklında tutarsın',3:'Sayılar sen yazmaya başlayınca kaybolur, 2 kez geri bakabilirsin',4:'Sayılar yazmaya başlayınca kaybolur, geri bakmak yok'};
const DEF=()=>({u:{},days:{},sound:true,free:false,seen:false});
let P=load();
function load(){try{return Object.assign(DEF(),JSON.parse(localStorage.getItem(KEY)||'{}'))}catch(e){return DEF()}}
function save(){try{localStorage.setItem(KEY,JSON.stringify(P))}catch(e){}}
const U=id=>UNITS.find(u=>u.id===id);
const up=id=>P.u[id]||(P.u[id]={pi:0,pd:false,pass:false,stars:0});
const passed=id=>!!(P.u[id]&&P.u[id].pass);
function unlocked(i){if(P.free||i===0)return true;const u=UNITS[i],c=CHAPTERS[u.ch],first=UNITS.findIndex(x=>x.ch===u.ch)===i;
  if(first&&c.after!=null)return UNITS.filter(x=>x.ch===c.after).every(x=>passed(x.id));return passed(UNITS[i-1].id)}
const today=()=>{const d=new Date();return d.getFullYear()+'-'+pad2(d.getMonth()+1)+'-'+pad2(d.getDate())};
function streak(){const d=new Date(),k=x=>x.getFullYear()+'-'+pad2(x.getMonth()+1)+'-'+pad2(x.getDate());if(!P.days[k(d)])d.setDate(d.getDate()-1);let n=0;while(P.days[k(d)]){n++;d.setDate(d.getDate()-1)}return n}
const starsHTML=n=>`<span class="stars">${[1,2,3].map(i=>`<i class="${i<=n?'on':''}">${ICON.star}</i>`).join('')}</span>`;
const lvOf=(i,n)=>{const r=i/n;return r<.2?1:r<.45?2:r<.75?3:4};

/* ---------- zamanlayıcılar, ses ---------- */
let TM=[];const later=(fn,ms)=>{const t=setTimeout(fn,ms);TM.push(t);return t};
function clearT(){TM.forEach(clearTimeout);TM=[]}
const buzz=ms=>{try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
function burst(el,n=16,spread=1){const r=el.getBoundingClientRect();for(let i=0;i<n;i++){const s=document.createElement('i');s.className='spark'+(Math.random()<.5?' st':'');const a=Math.random()*Math.PI*2,d=(50+Math.random()*90)*spread;
  s.style.left=(r.left+r.width/2)+'px';s.style.top=(r.top+r.height/2)+'px';s.style.setProperty('--dx',Math.cos(a)*d+'px');s.style.setProperty('--dy',Math.sin(a)*d+'px');s.style.background=pick(['#ffd23f','#ff4fa3','#35e0ff','#3dfc9b','#b48cff']);document.body.appendChild(s);setTimeout(()=>s.remove(),1000)}}
function confetti(){for(let i=0;i<60;i++){const s=document.createElement('i');s.className='conf';s.style.left=Math.random()*100+'vw';s.style.background=pick(['#ffd23f','#ff4fa3','#35e0ff','#3dfc9b','#b48cff','#ff8a3d']);s.style.animationDelay=Math.random()*.6+'s';s.style.setProperty('--r',(Math.random()*720-360)+'deg');s.style.setProperty('--x',(Math.random()*80-40)+'px');document.body.appendChild(s);setTimeout(()=>s.remove(),3200)}}
function toast(t){const e=document.createElement('div');e.className='toast';e.innerHTML=t;document.body.appendChild(e);setTimeout(()=>e.classList.add('out'),1800);setTimeout(()=>e.remove(),2300)}

/* ---------- yönlendirme ---------- */
function go(h,rep){if(rep)location.replace('#'+h);else location.hash=h}
function back(fb){if(history.length>1)history.back();else go(fb||'/',1)}
window.addEventListener('hashchange',route);
function route(){clearT();sayStop();G=null;closeSheet();const[,a,b]=(location.hash.slice(1)||'/').split('/');document.body.dataset.scr=a||'map';window.scrollTo(0,0);
  const tu=(a==='u'||a==='p'||a==='e')&&b&&U(b),tb=tu?CHAPTERS[tu.ch].body:null;document.body.className=document.body.className.replace(/\bth-\S+/g,'').trim();if(tb)document.body.classList.add('th-'+tb);FX(tb);
  if(a==='u')lesson(b);else if(a==='p'||a==='e')play(a,b);else if(a==='w')play('w');else if(a==='s')settings();else map()}

/* ---------- HARİTA ---------- */
function map(){
  const cur=UNITS.findIndex((u,i)=>unlocked(i)&&!(P.u[u.id]&&P.u[u.id].pass));
  const stars=UNITS.reduce((a,u)=>a+((P.u[u.id]&&P.u[u.id].stars)||0),0),nPass=UNITS.filter(u=>P.u[u.id]&&P.u[u.id].pass).length,tdy=P.days[today()]||0;
  const msg=!nPass&&!tdy?'Merhaba, ben <b>Apollo</b>! Rotamız Güneş’e en yakın gezegen Merkür’den başlıyor. Kemerlerini bağla!':
    nPass===UNITS.length?'Bütün gezegenleri fethettin! Artık günlük ısınmayla formunu koru.':
    tdy?`Bugün <b>${tdy}</b> soru çözdün. ${tdy>=40?'Harika gidiyorsun!':'Biraz daha devam?'}`:`Tekrar hoş geldin! Sıradaki durak: <b>${cur>=0?UNITS[cur].name:''}</b>.`;
  let h=`<header class="top"><div class="brand"><span class="logo">${cat('','mini')}</span><div><b>Apollo</b><small>Kafadan hesap yolculuğu</small></div></div>
  <div class="stats"><span class="pill fl" title="Gün serisi">${ICON.flame}${streak()}</span><span class="pill sr" title="Yıldızlar">${ICON.star}${stars}</span><a class="ib" href="#/s" aria-label="Ayarlar">${ICON.gear}</a></div></header>
  <section class="hero"><div class="hero-cat">${cat()}</div><div class="bubble">${msg}</div></section>`;
  if(nPass)h+=`<a class="warm" href="#/w"><span class="wi">${ICON.flame}</span><span><b>Günlük ısınma</b><small>Geçtiğin ünitelerden karışık 12 soru · unutmamak için</small></span><span class="go">${ICON.play}</span></a>`;
  /* ROTA: tek SVG, her parça ayrı <path> (mekik parça parça uçar) */
  const W=Math.max(300,Math.min(528,(app.clientWidth||375)-32)),X=[.8,.5,.2,.5].map(k=>Math.round(k*W)),GAP=124;
  const segs=[],restSeg={};let y=10,ni=0,stops='',nodes='',deco='';
  const seg=(a,b,c,on,lane,cls='')=>{const my=(a[1]+b[1])/2;segs.push(`<path class="seg${on?' on':''}${cls}" ${cls?'':`data-i="${ni}" data-lane="${lane}"`} style="--c:${c.c1}" d="M${a[0]} ${a[1]} C${a[0]} ${my} ${b[0]} ${my} ${b[0]} ${b[1]}"/>`);return cls?-1:ni++};
  function lane(cis,ln){let prev=null;
    cis.forEach(ci=>{const c=CHAPTERS[ci],us=UNITS.filter(u=>u.ch===ci),done=us.filter(u=>passed(u.id)).length,open=unlocked(us[0].i),pp=[W/2,y+66];
      if(prev)seg(prev,pp,c,open,ln);
      stops+=`<div class="stop${open?'':' lock'}" id="ch-${c.body}" style="top:${y}px;--c1:${c.c1};--c2:${c.c2}">${planet(c,ci)}<div class="slab"><small>${c.dist}</small><h2>${c.name}</h2><p>${c.sub} · ${done}/${us.length}</p>${!open&&c.after!=null?`<p class="side">${CHAPTERS[c.after].name} bitince açılır</p>`:''}</div></div>`;
      prev=pp;y+=290;
      us.forEach((u,k)=>{const p=P.u[u.id]||{},ok=unlocked(u.i),cls=p.pass?'done':u.i===cur?'cur':ok?'open':'lock',pt=[X[k%4],y];
        restSeg[u.id]=seg(prev,pt,c,p.pass||u.i===cur,ln);prev=pt;
        nodes+=`<a class="node ${cls}" style="left:${pt[0]}px;top:${pt[1]}px;--c1:${c.c1};--c2:${c.c2}" ${ok?`href="#/u/${u.id}"`:`onclick="toast('Önce bir önceki ünitenin sınavını geç')"`}>
         <span class="disc">${cls==='lock'?ICON.lock:`<b>${u.i+1}</b>`}</span><span class="nl">${u.name}</span>${p.pass?starsHTML(p.stars):''}</a>`;
        y+=GAP});
      const sd=CHAPTERS.find(s=>s.after===ci);
      if(sd){const sOpen=us.every(u=>passed(u.id)),e=[W-8,prev[1]+86];seg(prev,e,sd,sOpen,ln,' fork');
        deco+=`<a class="forkl${sOpen?' on':''}" style="top:${e[1]+6}px;--c1:${sd.c1}" onclick="document.getElementById('ch-${sd.body}').scrollIntoView({behavior:'smooth',block:'center'})">${ICON.star}<span><b>${sd.name} yan yolu</b><small>${sOpen?'Açık · rotanın en altında':c.name+' bitince açılır'}</small></span></a>`;y+=70}
      y+=40});
    return prev}
  const mainC=CHAPTERS.map((c,i)=>i).filter(i=>CHAPTERS[i].after==null),sideC=CHAPTERS.map((c,i)=>i).filter(i=>CHAPTERS[i].after!=null);
  const endP=lane(mainC,'m');restSeg.END=ni-1;
  const nx=[W/2,endP[1]+130];seg(endP,nx,{c1:'#8fa2ff'},false,'m',' fade');
  deco+=`<div class="nexth" style="top:${nx[1]+6}px">Sırada: Neptün ve takımyıldızlar<small>yakında</small></div>`;y=nx[1]+110;
  if(sideC.length){deco+=`<div class="sideh" style="top:${y}px"><b>Yan yol</b><small>Takımyıldızlar · ana rotadan ayrılan özel görevler</small></div>`;y+=70;lane(sideC,'s')}
  h+=`<section class="route" style="height:${y+20}px"><svg width="${W}" height="${y+20}" viewBox="0 0 ${W} ${y+20}">${segs.join('')}</svg>${stops}${deco}${nodes}<div class="ship" id="ship">${shuttle()}</div></section>`;
  h+=`<footer class="foot">${cat('think','mini')}<p>Her ünite: konu anlatımı → çözümlü örnekler → 4 basamaklı alıştırma → sınav.</p></footer>`;
  app.innerHTML=h;app.dataset.w=W;
  if(!P.seen)onboard();
  fly(cur>=0?UNITS[cur].id:'END',restSeg,nPass);
}
/* MEKİK: P.ship'teki duraktan yeni durağa rota boyunca uçar */
function fly(tgt,restSeg,passedN){const ship=$('#ship');if(!ship)return;const els=[...app.querySelectorAll('.seg[data-i]')];
  const OFF=id=>id==='END'?0:68;
  const at=(si,l)=>{const el=els[si],L=el.getTotalLength();l=Math.max(0,Math.min(L,l));const a=el.getPointAtLength(l),b=el.getPointAtLength(Math.min(L,l+1.5)),c=el.getPointAtLength(Math.max(0,l-1.5));
    return{x:a.x,y:a.y,ang:Math.atan2(b.y-c.y,b.x-c.x)*180/Math.PI+90}};
  const put=p=>ship.style.transform=`translate(${p.x}px,${p.y}px) rotate(${p.ang}deg)`;
  const len=si=>els[si].getTotalLength(),restL=id=>Math.max(0,len(restSeg[id])-OFF(id));
  const t1=restSeg[tgt];if(t1==null)return;put(at(t1,restL(tgt)));
  const from=P.ship,s0=restSeg[from],red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  const view=()=>ship.scrollIntoView({block:'center',behavior:red?'auto':'smooth'});
  if(from===tgt||s0==null||s0>t1||els[s0].dataset.lane!==els[t1].dataset.lane||red){if(from!==tgt){P.ship=tgt;save()}if(passedN)later(view,300);return}
  /* yol: [parça, başlangıç, bitiş] listesi */
  const legs=[];for(let s=s0;s<=t1;s++)legs.push([s,s===s0?restL(from):0,s===t1?restL(tgt):len(s)]);
  const total=legs.reduce((a,g)=>a+g[2]-g[1],0);if(total<2){P.ship=tgt;save();return}
  const p0=at(s0,restL(from));put(p0);later(view,250);
  later(()=>{ship.classList.add('fly');beep(SND.launch);const dur=Math.min(3400,Math.max(1400,900+total*2.2)),t0=performance.now();
    const step=now=>{if(!ship.isConnected)return;let k=Math.min(1,(now-t0)/dur);const e=k<.5?2*k*k:1-Math.pow(-2*k+2,2)/2;let d=e*total;
      for(const g of legs){const L=g[2]-g[1];if(d<=L||g===legs[legs.length-1]){put(at(g[0],g[1]+Math.min(d,L)));break}d-=L}
      if(Math.abs(ship.getBoundingClientRect().top-innerHeight/2)>innerHeight*.3)window.scrollBy(0,(ship.getBoundingClientRect().top-innerHeight/2)*.08);
      if(k<1)requestAnimationFrame(step);else{ship.classList.remove('fly');P.ship=tgt;save();const n=$('.node.cur .disc');if(n){burst(n,14);beep(SND.ping)}}};
    requestAnimationFrame(step)},900)}
let rzT=0;addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{if(document.body.dataset.scr==='map'&&app.dataset.w&&Math.abs(+app.dataset.w-Math.min(528,app.clientWidth-32))>20)map()},250)});
function onboard(){const o=document.createElement('div');o.className='modal';o.innerHTML=`<div class="mbox"><div class="mcat">${cat('happy','wave')}</div><h2>Merhaba, ben Apollo!</h2>
 <ul class="onb"><li><b>Ders kitabı gibi:</b> her ünite tek bir taktik. Önce anlatım, sonra kolaydan zora onlarca soru.</li>
 <li><b>4 basamaklı merdiven:</b> önce adımları yazarak, sonunda sayılar kaybolunca tamamen kafadan.</li>
 <li><b>Sınavı geç, rotada ilerle:</b> her geçtiğin sınavda mekik bir sonraki durağa uçar. Hız tekrar ettikçe kendiliğinden gelir.</li></ul><button class="btn big">Yolculuğa başla</button></div>`;
 document.body.appendChild(o);o.querySelector('button').onclick=()=>{P.seen=true;save();o.classList.add('out');setTimeout(()=>o.remove(),300);beep(SND.win)}}

/* ---------- ZİHİN EKRANI ---------- */
const mindHTML=()=>`<div class="mind"><div class="mstars"></div><div class="mcatw">${cat('think')}<span class="tb t1"></span><span class="tb t2"></span></div>
 <div class="mlabel">zihin ekranı</div><div class="mq"></div><div class="mfly"></div><div class="mbig"></div><div class="mcap">▶ Oynat’a bas, gözünü kapatınca ne göreceğini izle.</div></div>`;
function framesFromQ(q){const fr=[{big:q.q,cap:'Soruyu bir kez oku.'},{big:'',q:q.q,cap:'Şimdi gözünü kapat. Soru köşede küçük bir yıldız gibi duruyor.',dark:1}];for(const s of q.steps)fr.push(s.info?{cap:s.t}:{fly:s.t,big:f(s.a),cap:s.note||''});fr.push({big:f(q.a),cap:`Cevap: <b>${f(q.a)}</b>`,end:1});return fr}
function player(el,frames){let i=-1,live=false;const big=$('.mbig',el),cap=$('.mcap',el),fly=$('.mfly',el);
  function show(fr){el.classList.toggle('dark',!!fr.dark);if(fr.q)$('.mq',el).innerHTML=fr.q;if(fr.fly){fly.innerHTML=fr.fly;fly.classList.remove('go');void fly.offsetWidth;fly.classList.add('go')}
    later(()=>{if(!live)return;if(fr.big!=null){big.innerHTML=fr.big;big.classList.remove('pop');void big.offsetWidth;big.classList.add('pop')}cap.innerHTML=fr.cap||'';if(fr.end)el.classList.add('done')},fr.fly?620:0)}
  function step(){if(!live)return;i++;if(i>=frames.length){live=false;el.classList.remove('playing');return}show(frames[i]);later(step,frames[i].cap&&frames[i].cap.length>40?2700:2200)}
  return{play(){live=true;i=-1;el.classList.remove('done','dark');el.classList.add('playing');big.innerHTML='';$('.mq',el).innerHTML='';cap.innerHTML='Gözlerini kapat…';later(step,1000)},set(fr){frames=fr},stop(){live=false}}}

/* ---------- DERS ---------- */
function stepsHTML(q,ans){return q.steps.map(s=>s.info?`<li class="inf">${s.t}</li>`:`<li><span>${s.t}</span><b>${ans?f(s.a):'?'}</b>${s.note&&ans?`<em>${s.note}</em>`:''}</li>`).join('')}
function lesson(id){const u=U(id);if(!u||!unlocked(u.i)){go('/',1);return}const c=CHAPTERS[u.ch],p=up(u.id),n=u.n||40,lv=lvOf(Math.min(p.pi,n-1),n);
  const EXD=[.05,.25,.45,.62,.8,.97],exs=[];for(const d of EXD){let q,t=0;do{q=u.gen(d)}while(t++<8&&exs.some(x=>x.q===q.q));exs.push(q)}
  app.innerHTML=`<header class="bar"><a class="ib" href="#/">${ICON.back}</a><span>${c.name} · Ünite ${u.i+1}/${UNITS.length}</span></header>
  <section class="lhead" style="--c1:${c.c1};--c2:${c.c2}">${planet(c,u.ch)}<div><small>${c.sub}</small><h1>${u.name}</h1><p>${u.sub}</p>${p.pass?starsHTML(p.stars):''}</div></section>
  <div class="say">${cat()}<div class="bubble">${u.intro}</div></div>
  <article class="card tcard"><h2><i class="hi">${ICON.bulb}</i>Taktik</h2>${u.rule?`<div class="rule">${u.rule}</div>`:''}${u.board?boardHTML():''}<details class="more"${u.board?'':' open'}><summary>Detaylı anlatım</summary><div class="rich">${u.fikir}</div></details></article>
  ${u.dikkat?`<article class="card dk"><h2><i class="hi wn">!</i>İstisnalar ve tuzaklar</h2><p class="mut">Kural her zaman aynı görünmez. Bunlar alıştırmada ve sınavda da karşına çıkacak.</p>${u.dikkat.map(([t,h,g],k)=>{const q=g&&g();return `<div class="dki"><b><span>${k+1}</span>${t}</b><p>${h}</p>${q?`<details class="ex"><summary><span class="lvl l3">Dene</span><span class="exq">${q.q}</span><span class="tap">çözüm</span></summary><ol class="steps">${stepsHTML(q,true)}</ol><div class="exa">= ${u.raw?q.a:f(q.a)}${q.unit?' '+q.unit:''}</div></details>`:''}</div>`}).join('')}</article>`:''}
  <article class="card why"><h2>Neden çalışır?</h2><p>${u.neden}</p></article>
  <article class="card mc"><h2><i class="hi">${ICON.eye}</i>Gözünü kapatınca</h2><p>${u.gorsel}</p>${mindHTML()}
   <div class="row"><button class="btn sm" id="mp">${ICON.play} Oynat</button>${u.demo?'':'<button class="btn sm ghost" id="mn">Yeni örnek</button>'}</div></article>
  <article class="card"><h2>Çözümlü örnekler</h2><p class="mut">Önce kendin dene, sonra çözüme dokun.</p>
   ${exs.map((q,k)=>`<details class="ex"><summary><span class="lvl l${k>>1}">${['Kolay','Kolay','Orta','Orta','Zor','Zor'][k]}</span><span class="exq">${q.q}</span><span class="tap">çözüm</span></summary><ol class="steps">${stepsHTML(q,true)}</ol><div class="exa">= ${u.raw?q.a:f(q.a)}${q.tol?' <small>(±%10 kabul)</small>':''}</div></details>`).join('')}</article>
  <article class="card"><h2>Hafıza merdiveni</h2><p class="mut">Alıştırma ${n} soru. Sorular zorlaştıkça destek azalır.</p><div class="ladder">${[1,2,3,4].map(l=>`<div class="rung r${l} ${p.pd||l<lv?'past':''} ${!p.pd&&l===lv&&p.pi?'now':''}"><b>${l}</b><span>${LV[l]}</span><small>${LVD[l]}</small></div>`).join('')}</div></article>
  <div class="cta"><a class="btn big" href="#/p/${u.id}">${p.pd?'Tekrar alıştırma':p.pi?'Alıştırmaya devam':'Alıştırmaya başla'} <small>${p.pd?n:p.pi}/${n}</small></a>
  <a class="btn alt" href="#/e/${u.id}">${p.pass?'Sınavı tekrar çöz':'Sınava gir'} <small>10 soru · ${u.pass||9} doğru · süre yok</small></a></div>`;
  if(u.board)Board($('.board'),u.board);
  const m=$('.mind'),pl=player(m,u.demo||framesFromQ(u.gen(.45)));$('#mp').onclick=()=>{pl.play();beep(SND.tap)};
  if($('#mn'))$('#mn').onclick=()=>{pl.set(framesFromQ(u.gen(Math.random())));pl.play()};
}

/* ---------- OYUN (alıştırma / sınav / ısınma) ---------- */
let G=null;
function play(mode,id){const u=id?U(id):null;
  if(mode!=='w'&&(!u||!unlocked(u.i))){go('/',1);return}
  const pool=mode==='w'?UNITS.filter(x=>P.u[x.id]&&P.u[x.id].pass):null;if(mode==='w'&&!pool.length){go('/',1);return}
  const n=mode==='p'?(u.n||40):mode==='e'?10:12;
  G={mode,u,pool,n,i:0,right:0,wrong:0,res:[],retried:false};
  if(mode==='p'){const p=up(u.id);if(p.pi>=n||p.pd&&!p.pi)p.pi=0;G.i=p.pi}
  app.innerHTML=`<div class="play"><div class="ptop"><button class="ib" id="px" aria-label="Kapat">${ICON.close}</button><div class="prog"><i></i></div><button class="ib vtog${P.voice?' on':''}" id="vt" aria-label="Sesli mod">${ICON.ear}</button><span class="lvchip"></span></div>
  <div class="pmid"><div class="pcat">${cat()}</div><div class="ptitle"></div>
   <div class="qcard" id="qc"><div class="qtxt"></div><div class="qhide"><div class="qstars"></div>${cat('think','mini')}<span>Gözlerini kapat… kafandaki ekrana bak</span></div><div class="tbar"><i></i></div></div>
   <ol class="psteps" id="ps"></ol><div class="ans" id="ans"><span></span></div></div>
  <div class="pad" id="pad">${['1','2','3','bs','4','5','6',',','7','8','9','0'].map(k=>`<button data-k="${k}" class="k${k==='bs'||k===','?' kf':''}">${k==='bs'?ICON.bs:k}</button>`).join('')}
   <button data-k="hint" class="k kh" id="kh"></button><button data-k="ok" class="k kok">Tamam</button></div></div>`;
  $('#px').onclick=()=>{if(G&&G.mode==='p'&&G.i>0)toast('İlerlemen kaydedildi');back('/u/'+(u?u.id:''))};
  $('#pad').onpointerdown=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;e.preventDefault();b.classList.add('pr');setTimeout(()=>b.classList.remove('pr'),120);key(b.dataset.k)};
  $('#vt').onclick=async()=>{beep(SND.tap);if(!P.voice){if(!(await sesVarMi())){toast('Bu cihazda Türkçe ses bulunamadı');return}P.voice=true;save();toast('Sesli mod: soru okunur, ekranda yazmaz');if(G&&G.q&&!G.wait)voiceQ()}else{P.voice=false;save();sayStop();if(G&&G.q)showText();toast('Klasik mod')}$('#vt').classList.toggle('on',P.voice)};
  next();
}
document.addEventListener('keydown',e=>{if(!G||!$('.play'))return;if(/^\d$/.test(e.key))key(e.key);else if(e.key===','||e.key==='.')key(',');else if(e.key==='Backspace')key('bs');else if(e.key==='Enter'){e.preventDefault();key(G.wait?'cont':'ok')}});

function next(){if(!G)return;if(G.i>=G.n){finish();return}
  const u=G.mode==='w'?pick(G.pool):G.u;let d,lv;
  if(G.mode==='p'){d=Math.max(0,Math.min(1,.04+.92*G.i/(G.n-1)+(Math.random()-.5)*.12));lv=lvOf(G.i,G.n)}else if(G.mode==='e'){d=.5+.5*G.i/(G.n-1);lv=4}else{d=.35+Math.random()*.6;lv=3}
  if(u.noSteps&&lv===1)lv=2;
  const exg=G.mode!=='w'&&u.dikkat?u.dikkat.filter(x=>x[2]):[],exq=exg.length&&(G.mode==='p'?G.i>=6&&G.i%5===1:G.i===3||G.i===7);
  const q=exq?pick(exg)[2]():u.gen(d);q.d=d;q.ex=exq?1:0;Object.assign(G,{q,cu:u,lv,inp:'',si:-1,stepErr:false,wait:false,peek:G.mode==='w'?0:2,hinted:false});
  const tg=u.tg?u.tg*(.8+.5*d):0;G.tg=tg;
  $('.prog i').style.width=(G.i/G.n*100)+'%';
  const chip=$('.lvchip');chip.className='lvchip l'+lv;chip.textContent=G.mode==='e'?'SINAV':LV[lv];
  $('.ptitle').innerHTML=G.mode==='w'?`<b>${u.name}</b>`:`${G.mode==='e'?'Sınav':'Alıştırma'} · ${G.i+1}/${G.n}${q.ex?' <b class="exb">İstisna</b>':''}`;
  const qc=$('#qc');qc.className='qcard'+(q.small?' small':'');const qt=$('.qtxt');qt.innerHTML=q.q+(G.mode!=='p'||lv>1||u.noSteps?' <span class="eq">= ?</span>':'');
  G.qhtml=qt.innerHTML;fitQ();
  setCat('');const ps=$('#ps');ps.innerHTML='';ps.className='psteps';
  if(lv===1&&!u.noSteps){ps.classList.add('live');ps.innerHTML=q.steps.map((s,k)=>s.info?`<li class="inf">${s.t}</li>`:`<li data-i="${k}" class="fut"><span>${s.t}</span><b class="slot"></b>${s.note?`<em>${s.note}</em>`:''}</li>`).join('');G.si=q.steps.findIndex(s=>!s.info);markStep()}
  $('#ans').classList.toggle('hidden',lv===1&&!u.noSteps);
  const kh=$('#kh');kh.disabled=false;kh.textContent=lv===1?'Taktik':lv===2?'İpucu':lv===3?'Göster':'—';if(lv===4||(G.mode==='w'&&lv===3)){kh.disabled=true}
  drawInp();
  // gizleme
  const digits=(qt.textContent.match(/\d/g)||[]).length;let hide=0;
  if(u.flash)hide=u.flash&&q.len?(q.len*[0,1100,900,700,550][lv]+500):0;G.hideOnType=!u.flash&&lv>=3;
  if(P.voice){hide=0;G.hideOnType=false;voiceQ()}
  if(hide)later(()=>{if(G&&G.q===q&&!G.wait){qc.classList.add('hid');beep(SND.whoosh)}},hide);
  // zaman çubuğu
  const tb=$('.tbar i');tb.style.transition='none';tb.style.width='100%';tb.parentNode.style.display='none';
  qc.classList.remove('in');void qc.offsetWidth;qc.classList.add('in');
  G.t0=performance.now();
}
function fitQ(){const qt=$('.qtxt'),len=qt.textContent.length;qt.style.fontSize=Math.max(22,Math.min(54,520/Math.max(8,len)))+'px'}
function voiceQ(){const qc=$('#qc'),qt=$('.qtxt');qc.classList.add('voice');qt.style.fontSize='';
  qt.innerHTML=`<div class="vq"><span class="vw">${'<i></i>'.repeat(7)}</span><button class="vr" id="vr">${ICON.ear}<span>Tekrar dinle</span></button></div>`;
  $('#vr').onclick=e=>{e.stopPropagation();speakQ()};speakQ()}
function speakQ(){const q=G.q,qc=$('#qc');qc.classList.add('talk');
  say(soruMetni(q,G.cu)).catch(()=>{toast('Bu cihazda sesli okuma yok, klasik moda geçildi');P.voice=false;save();$('#vt').classList.remove('on');if(G&&G.q===q)showText()}).finally(()=>{if(G&&G.q===q)qc.classList.remove('talk')})}
function showText(){const qc=$('#qc');if(!qc)return;qc.classList.remove('voice','talk');$('.qtxt').innerHTML=G.qhtml;fitQ()}
function setCat(s){const c=$('.pcat .cat');if(c){c.classList.remove('happy','sad','think');if(s)c.classList.add(s)}}
function markStep(){document.querySelectorAll('#ps li[data-i]').forEach(li=>{li.classList.toggle('act',+li.dataset.i===G.si);if(+li.dataset.i<=G.si)li.classList.remove('fut')});const a=$('#ps li.act');if(a)a.scrollIntoView({block:'nearest',behavior:'smooth'});drawInp()}
function drawInp(){const raw=G.cu&&G.cu.raw;let s=G.inp;if(!raw&&s){const[i,dd]=s.split(',');s=i.replace(/\B(?=(\d{3})+(?!\d))/g,'.')+(dd!==undefined?','+dd:'')}
  const t=s||'<i class="ph">cevabın</i>';if(G.si>=0){const sl=$(`#ps li[data-i="${G.si}"] .slot`);if(sl)sl.innerHTML=s||'<i class="caret"></i>'}else $('#ans span').innerHTML=t+(G.q&&G.q.unit?` <small>${G.q.unit}</small>`:'')}
function key(k){if(!G)return;if(G.wait){if((k==='ok'||k==='cont')&&$('#cont'))cont();return}
  if(k==='bs'){G.inp=G.inp.slice(0,-1)}else if(k===','){if(!G.inp.includes(',')&&!(G.cu&&G.cu.raw))G.inp=(G.inp||'0')+','}
  else if(k==='hint'){hint();return}else if(k==='ok'){submit();return}else if(/\d/.test(k)){if(G.inp.length<12)G.inp+=k;if(G.hideOnType){G.hideOnType=false;$('#qc').classList.add('hid');beep(SND.whoosh)}}
  beep(SND.tap);drawInp()}
function hint(){const lv=G.lv,qc=$('#qc');
  if(lv===1){sheet(`<h3>Taktik: ${G.cu.name}</h3>${G.cu.rule?`<div class="rule">${G.cu.rule}</div>`:''}<div class="rich">${G.cu.fikir}</div>${G.cu.dikkat?`<h3>İstisnalar</h3><ul class="dkl">${G.cu.dikkat.map(([t,h])=>`<li><b>${t}:</b> ${h}</li>`).join('')}</ul>`:''}<button class="btn big" onclick="closeSheet()">Anladım</button>`);return}
  if(lv===2){const ps=$('#ps');if(ps.innerHTML){ps.innerHTML='';return}ps.innerHTML=stepsHTML(G.q,false);G.hinted=true;return}
  if(lv===3&&qc.classList.contains('hid')&&G.peek>0){G.peek--;qc.classList.remove('hid');later(()=>{if(G&&!G.wait)qc.classList.add('hid')},1500);if(!G.peek)$('#kh').disabled=true}}
const num=s=>parseFloat(String(s).replace(',','.'));
function near(v,a,tol){return tol?Math.abs(v-a)<=Math.abs(a)*tol+1e-9:Math.abs(v-a)<1e-6}
function submit(){if(!G.inp||G.inp===','){const a=$(G.si>=0?'#ps':'#ans');a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake');buzz(20);return}
  const v=num(G.inp),q=G.q;
  if(G.si>=0){const s=q.steps[G.si],nxt=q.steps.findIndex((x,k)=>k>G.si&&!x.info),last=nxt<0,ok=near(v,s.a,last&&q.tol?q.tol:0),li=$(`#ps li[data-i="${G.si}"]`);
    li.classList.remove('act');li.classList.add(ok?'ok':'bad');if(!ok){G.stepErr=true;li.querySelector('.slot').innerHTML=`<s>${f(v)}</s> ${f(s.a)}`;buzz(60)}
    G.inp='';if(!last){beep(ok?SND.step:SND.bad);G.si=nxt;markStep();return}
    G.si=-1;done(!G.stepErr,v);return}
  done(near(v,q.a,q.tol),v)}
function done(ok,v){if(P.voice){sayStop();showText()}const t=(performance.now()-G.t0)/1000,qc=$('#qc');qc.classList.remove('hid');$('.tbar i').style.width=getComputedStyle($('.tbar i')).width;
  P.days[today()]=(P.days[today()]||0)+1;
  G.res.push({ok,t,tg:G.tg});
  if(ok){G.right++;qc.classList.add('good');setCat('happy');beep(SND.ok);buzz(25);burst(qc,14);
    const fast=G.tg&&t<=G.tg;$('#ans span').innerHTML=`${G.cu.raw?G.q.a:f(G.q.a)} <em class="okm">✓</em>`;$('#ans').classList.remove('hidden');
    G.wait=true;later(()=>{advance(true)},G.lv===4?900:700);save();return}
  G.wrong++;qc.classList.add('bad');setCat('sad');beep(SND.bad);buzz([60,40,60]);G.wait=true;save();
  const u=G.cu,q=G.q;
  sheet(`<div class="shd"><span class="sad">${cat('sad','mini')}</span><div><small>${G.stepErr?'Bir adımda hata vardı':'Olmadı, ama sorun değil'}</small><h3>Doğrusu: <b>${u.raw?q.a:f(q.a)}${q.unit?' '+q.unit:''}</b></h3>${G.stepErr?'':`<p class="you">Senin cevabın: ${u.raw?G.inp:f(v)}</p>`}</div></div>
   <div class="sq">${q.q}</div>${u.noSteps?`<p class="mut">${q.steps[0].t}. Grupları içinden fısıldayarak tekrar et.</p>`:`<ol class="steps">${stepsHTML(q,true)}</ol>`}
   ${G.mode==='p'&&!G.retried?'<p class="mut">Aynı zorlukta yeni bir soruyla tekrar deneyeceksin.</p>':''}<button class="btn big" id="cont">Devam</button>`);
  $('#cont').onclick=cont}
function cont(){closeSheet();advance(false)}
function advance(ok){if(!G)return;
  if(G.mode==='p'){if(!ok&&!G.retried){G.retried=true;next();return}G.retried=false;G.i++;const p=up(G.u.id);p.pi=G.i;save()}else G.i++;
  next()}
function sheet(h){closeSheet();const s=document.createElement('div');s.className='sheet';s.innerHTML=`<div class="sin">${h}</div>`;document.body.appendChild(s);requestAnimationFrame(()=>s.classList.add('on'))}
function closeSheet(){document.querySelectorAll('.sheet').forEach(s=>{s.classList.remove('on');setTimeout(()=>s.remove(),250)})}

/* ---------- SONUÇ ---------- */
function finish(){const g=G,u=g.u,acc=g.right,tot=g.res.length;G=null;clearT();
  const okr=g.res.filter(r=>r.ok),ratio=okr.length?okr.reduce((a,r)=>a+r.t/r.tg,0)/okr.length:0,avgT=okr.length?okr.reduce((a,r)=>a+r.t,0)/okr.length:0;
  let h='',win=false,pose='';
  if(g.mode==='p'){const p=up(u.id);p.pd=true;p.pi=0;save();win=true;
    h=`<h1>Alıştırma tamam!</h1><p class="big">${acc} doğru · ${g.wrong} yanlış</p><p>${g.wrong<=4?'Taktik oturmaya başladı. Şimdi sınavla refleks olduğunu kanıtla!':'Biraz zorlandın. Sınava girebilirsin ama bir tur daha alıştırma yapmak taktiği iyice oturtur.'}</p>
     <div class="cta"><button class="btn big" onclick="go('/e/${u.id}',1)">Sınava gir</button><button class="btn alt" onclick="go('/u/${u.id}',1)">Üniteye dön</button></div>`}
  else if(g.mode==='e'){const need=u.pass||9,pass=acc>=need;
    const stars=pass?(acc>=10?3:acc>need?2:1):0,p=up(u.id),first=!p.pass,prevBest=p.best;if(avgT&&(!p.best||avgT<p.best))p.best=+avgT.toFixed(1);save();
    const tline=avgT?`Ortalama ${avgT.toFixed(1)} sn${prevBest&&avgT<prevBest?' · yeni rekor!':prevBest?` · en iyin ${prevBest} sn`:''}`:'';
    if(pass){p.pass=true;p.stars=Math.max(p.stars||0,stars);save();win=true;pose='star'}
    const nu=UNITS[u.i+1],chC=CHAPTERS[u.ch],chDone=pass&&first&&UNITS.filter(x=>x.ch===u.ch).every(x=>passed(x.id));if(chDone)pose='flag';
    h=pass?`<h1>${chDone?chC.name+' fethedildi!':first?'Ünite tamamlandı!':'Yine geçtin!'}</h1>${chDone?`<p class="mut">Apollo bayrağı dikti. Mekik bir sonraki gök cismine hazır.</p>`:''}${starsHTML(stars)}<p class="big">${acc}/10 doğru</p><p class="mut">${tline}</p>
      <p>${stars===3?'Kusursuz! Hız kendiliğinden gelir; tekrar ettikçe süren kısalır.':'Geçtin! 10/10 yaparsan 3 yıldız senin.'}</p>
      <div class="cta">${nu?`<button class="btn big" onclick="go('/u/${nu.id}',1)">Sonraki ünite: ${nu.name}</button>`:''}<button class="btn alt" onclick="go('/',1)">Rotada ilerle</button></div>`
     :`<h1>Az kaldı!</h1><p class="big">${acc}/10 doğru</p>
      <p>Geçmek için en az ${need} doğru gerekiyor. Acele etme, süre yok: yanlışların çözümüne bakıp tekrar dene.</p>
      <div class="cta"><button class="btn big" onclick="go('/e/${u.id}',1)">Tekrar dene</button><button class="btn alt" onclick="go('/p/${u.id}',1)">Alıştırma yap</button></div>`}
  else{win=acc>=9;h=`<h1>Isınma bitti!</h1><p class="big">${acc}/${tot} doğru</p><p>${acc>=10?'Eski taktikler hâlâ keskin!':'Yanlış yaptığın ünitelere geri dönüp kısa bir alıştırma yapabilirsin.'}</p><div class="cta"><button class="btn big" onclick="go('/',1)">Haritaya dön</button></div>`}
  app.innerHTML=`<div class="result ${win?'win':'lose'}"><div class="rcat">${cat(win?'happy':'sad',pose||(win?'wave':''))}</div>${h}</div>`;
  if(win){beep(SND.win);confetti()}else beep(SND.bad)}

/* ---------- AYARLAR ---------- */
function settings(){app.innerHTML=`<header class="bar"><a class="ib" href="#/">${ICON.back}</a><span>Ayarlar</span></header>
 <article class="card"><label class="sw"><span><b>Ses efektleri</b><small>Doğru/yanlış sesleri</small></span><input type="checkbox" id="s1" ${P.sound?'checked':''}><i></i></label>
 <label class="sw"><span><b>Sesli soru modu</b><small>Soru sesli okunur, ekranda yazmaz. Kafadan hesabın en iyi antrenmanı.</small></span><input type="checkbox" id="s3" ${P.voice?'checked':''}><i></i></label>
 <label class="sw"><span><b>Serbest mod</b><small>Bütün üniteleri kilitsiz aç</small></span><input type="checkbox" id="s2" ${P.free?'checked':''}><i></i></label></article>
 <article class="card"><h2>Nasıl çalışır?</h2><div class="rich"><ul class="rules"><li>Her ünite tek bir taktik öğretir; kolaydan zora sıralıdır.</li><li>Alıştırma 4 basamaklı bir merdivendir: <b>${LV[1]}</b> → <b>${LV[2]}</b> → <b>${LV[3]}</b> → <b>${LV[4]}</b>.</li><li>Yanlış yaptığında aynı zorlukta yeni bir soru gelir.</li><li>Sınav 10 soru: doğruluk ölçülür, süre yok. Geçince sonraki ünite açılır.</li><li>Günlük ısınma, eski taktikleri unutmaman için karışık soru sorar.</li></ul></div></article>
 <article class="card danger"><h2>Sıfırla</h2><p class="mut">Bütün ilerleme ve yıldızlar silinir.</p><button class="btn alt" id="rs">İlerlemeyi sıfırla</button></article>
 <p class="ver">${cat('','mini')} Apollo · sürüm 2.0</p>`;
 $('#s1').onchange=e=>{P.sound=e.target.checked;save()};$('#s2').onchange=e=>{P.free=e.target.checked;save()};
  $('#s3').onchange=async e=>{if(e.target.checked&&!(await sesVarMi())){e.target.checked=false;toast('Bu cihazda Türkçe ses bulunamadı');return}P.voice=e.target.checked;save();if(P.voice)say('Sesli mod açık. Bin eksi üç yüz elli dört kaç eder?').catch(()=>{})};
 $('#rs').onclick=()=>{if(confirm('Bütün ilerleme silinsin mi? Bu geri alınamaz.')){P=DEF();P.seen=true;save();toast('Sıfırlandı');go('/',1)}}}

/* ---------- arka plan: yıldızlar ve kuyruklu yıldızlar ---------- */
(function sky(){const c=$('#sky'),x=c.getContext('2d');let W,H,S=[];const red=matchMedia('(prefers-reduced-motion: reduce)').matches;
  function rs(){W=c.width=innerWidth*devicePixelRatio;H=c.height=innerHeight*devicePixelRatio;S=Array.from({length:Math.round(innerWidth*innerHeight/3200)},()=>({x:Math.random()*W,y:Math.random()*H,r:(Math.random()*1.3+.3)*devicePixelRatio,p:Math.random()*6.3,s:.5+Math.random()*2,c:pick(['#fff','#fff','#ffe8a8','#bfe9ff','#ffc2e6'])}))}
  rs();addEventListener('resize',rs);
  function fr(t){x.clearRect(0,0,W,H);for(const s of S){x.globalAlpha=.35+.65*Math.abs(Math.sin(s.p+t/1000*s.s));x.fillStyle=s.c;x.beginPath();x.arc(s.x,s.y,s.r,0,7);x.fill()}if(!red)requestAnimationFrame(fr)}requestAnimationFrame(fr);
  if(!red)setInterval(()=>{if(document.hidden)return;const e=document.createElement('i');e.className='comet';e.style.top=Math.random()*50+'vh';e.style.left=(30+Math.random()*70)+'vw';document.body.appendChild(e);setTimeout(()=>e.remove(),1600)},6500)})();

document.body.insertAdjacentHTML('afterbegin',ART_DEFS);
route();
