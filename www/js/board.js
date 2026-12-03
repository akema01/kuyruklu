'use strict';
/* TAKTİK TAHTASI
   Senaryo: [[açıklama, yama, oklar], ...]
   yama: {id: [metin, x(0-100), y(satır), renk, boyut] | null}. Tanımsız alanlar önceki karedeki değeri korur.
   renk: p c y g v o r w (kutucuk), op (işaret), t (yazı). Renk 'x' → kutucuk hedefe uçup kaybolur ("yutulur").
   oklar: [[kaynakId, hedefId, etiket], ...] */
const RH=58;
function boardHTML(){return `<div class="board"><div class="bstage"><svg class="barrows"><defs><marker id="bah" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="#ffd23f"/></marker></defs><g></g></svg></div>
<div class="bcap"></div><div class="bctl"><button class="bb bprev" aria-label="Geri">${ICON.back}</button><div class="bdots"></div><button class="bb bnext" aria-label="İleri">${ICON.back}</button><button class="bb bplay">${ICON.play}<span>Oynat</span></button></div></div>`}
function compileBoard(script){const out=[];let cur={};
  for(const[cap,patch,arrows]of script){const nx={};for(const k in cur)nx[k]=Object.assign({},cur[k]);
    for(const k in(patch||{})){const v=patch[k];if(v===null){delete nx[k];continue}const o=nx[k]?Object.assign({},nx[k]):{t:'',x:50,y:0,c:'w',s:1};
      const[t,x,y,c,s]=v;if(t!=null)o.t=String(t);if(x!=null)o.x=x;if(y!=null)o.y=y;if(c==='x')o.eat=true;else if(c!=null){o.c=c;o.eat=false}if(s!=null)o.s=s;nx[k]=o}
    out.push({cap,chips:nx,arrows:arrows||[]});cur={};for(const k in nx)if(!nx[k].eat)cur[k]=nx[k]}
  return out}
function Board(root,script){const st=compileBoard(script),stage=$('.bstage',root),g=$('.barrows g',root),cap=$('.bcap',root),dots=$('.bdots',root);
  const maxY=Math.max(0,...st.flatMap(s=>Object.values(s.chips).map(c=>c.y)));stage.style.height=((maxY+1)*RH+30)+'px';
  dots.innerHTML=st.map((_,k)=>`<i data-k="${k}"></i>`).join('');
  let i=0,els={},auto=null,arT=null;
  function arrows(){g.innerHTML='';const s=st[i],R=stage.getBoundingClientRect();
    for(const[a,b,lab]of s.arrows){const A=els[a],B=els[b];if(!A||!B)continue;const ra=A.getBoundingClientRect(),rb=B.getBoundingClientRect();
      let x1=ra.left+ra.width/2-R.left,y1=ra.top+ra.height/2-R.top,x2=rb.left+rb.width/2-R.left,y2=rb.top+rb.height/2-R.top;
      const dx=x2-x1,dy=y2-y1,L=Math.hypot(dx,dy)||1,ux=dx/L,uy=dy/L,cut=(r)=>Math.min(Math.abs(r.width/2/(ux||1e-6)),Math.abs(r.height/2/(uy||1e-6)))+6;
      const c1=cut(ra),c2=cut(rb);let mx,my;
      if(L<c1+c2+14){/* yakın kutucuklar: üstten (ya da yandan) kemer */
        if(Math.abs(dx)>=Math.abs(dy)){y1=ra.top-R.top-2;y2=rb.top-R.top-2;mx=(x1+x2)/2;my=Math.min(y1,y2)-30}
        else{x1=ra.right-R.left+2;x2=rb.right-R.left+2;mx=Math.max(x1,x2)+32;my=(y1+y2)/2}}
      else{x1+=ux*c1;y1+=uy*c1;x2-=ux*c2;y2-=uy*c2;const bend=Math.min(40,L*.22)*(dx>=0?-1:1);mx=(x1+x2)/2-uy*bend;my=(y1+y2)/2+ux*bend}
      g.insertAdjacentHTML('beforeend',`<path class="ar" d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" marker-end="url(#bah)"/>${lab?`<text class="al" x="${(x1+2*mx+x2)/4}" y="${(y1+2*my+y2)/4+5}">${lab}</text>`:''}`)}}
  function render(){const s=st[i];
    for(const id in els)if(!s.chips[id]){const e=els[id];e.classList.add('out');setTimeout(()=>e.remove(),420);delete els[id]}
    for(const id in s.chips){const c=s.chips[id];let e=els[id];const fresh=!e;
      if(fresh){e=document.createElement('div');stage.appendChild(e);els[id]=e}
      const changed=!fresh&&e.dataset.t!==c.t;if(e.dataset.t!==c.t){e.innerHTML=c.t;e.dataset.t=c.t}
      e.className='chip k-'+c.c+(c.eat?' eat':'')+(fresh?' new':'');if(changed){void e.offsetWidth;e.classList.add('pop')}
      e.style.left=c.x+'%';e.style.top=(c.y*RH+RH/2+18)+'px';e.style.setProperty('--s',c.s)}
    cap.innerHTML=`<b>${i+1}/${st.length}</b> ${s.cap}`;dots.querySelectorAll('i').forEach((d,k)=>d.className=k===i?'on':k<i?'past':'');
    $('.bprev',root).disabled=i===0;$('.bnext',root).disabled=i===st.length-1;
    g.innerHTML='';clearTimeout(arT);arT=setTimeout(arrows,520)}
  function go(k){i=Math.max(0,Math.min(st.length-1,k));render();beep(SND.tap)}
  function stop(){clearInterval(auto);auto=null;root.classList.remove('auto')}
  $('.bprev',root).onclick=()=>{stop();go(i-1)};$('.bnext',root).onclick=()=>{stop();go(i+1)};
  dots.onclick=e=>{const d=e.target.closest('i');if(d){stop();go(+d.dataset.k)}};
  $('.bplay',root).onclick=()=>{if(auto){stop();return}if(i===st.length-1)go(0);root.classList.add('auto');auto=setInterval(()=>{if(!document.body.contains(root)||i>=st.length-1){stop();return}go(i+1)},2300)};
  render();return{go,count:st.length,states:st}}
