'use strict';
/* GEZEGEN TEMASI: ders/alıştırma/sınav ekranında arka plana o gök cisminin ufku ve hafif parçacıklar.
   FX('mars') açar, FX(null) kapatır. Animasyonları azalt açıksa parçacık yok, sadece ufuk. */
const FXH={/* ufuk çizimleri: viewBox 0 0 400 120, ekranın altına yapışır */
 merkur:`<path d="M0 70 q40 -14 80 -4 t90 2 t110 -8 t120 6 v54 h-400z" fill="#5b4438"/><path d="M0 92 q60 -12 130 0 t140 -6 t130 4 v34 h-400z" fill="#3c2a22"/><ellipse cx="96" cy="100" rx="26" ry="5" fill="#2a1c16"/><ellipse cx="300" cy="106" rx="34" ry="6" fill="#2a1c16"/>`,
 venus:`<path d="M0 78 q50 -22 110 -6 t120 -4 t170 -2 v54 h-400z" fill="#9a5a1e"/><path d="M0 96 q80 -14 160 -2 t240 -6 v32 h-400z" fill="#6e3b12"/>`,
 dunya:`<path class="wv" d="M0 72 q25 -10 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 v48 h-450z" fill="#1d6fd1" opacity=".75"/><path class="wv w2" d="M0 88 q25 -8 50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 t50 0 v32 h-450z" fill="#0d4aa3"/><path d="M0 104 q100 -8 200 0 t200 0 v16 h-400z" fill="#083577"/>`,
 ay:`<path d="M0 78 q60 -10 120 -2 t140 -4 t140 4 v44 h-400z" fill="#8d8da3"/><path d="M0 98 q100 -10 200 0 t200 -2 v24 h-400z" fill="#6b6b80"/><ellipse cx="80" cy="86" rx="20" ry="4" fill="#5d5d70"/><ellipse cx="250" cy="104" rx="28" ry="5" fill="#55556a"/><ellipse cx="340" cy="84" rx="12" ry="3" fill="#5d5d70"/>`,
 mars:`<path d="M0 66 q50 -24 100 -6 q40 14 90 -4 q60 -22 110 0 q50 18 100 -2 v66 h-400z" fill="#b5462a"/><path d="M0 92 q70 -18 140 -2 q60 12 130 -4 q70 -14 130 4 v30 h-400z" fill="#7e2a17"/>`,
 jupiter:`<path d="M0 84 q100 -16 200 -2 t200 -4 v42 h-400z" fill="#b9774a" opacity=".85"/><path d="M0 100 q100 -8 200 0 t200 0 v20 h-400z" fill="#8a4f2c"/>`,
 saturn:`<path d="M0 84 q100 -10 200 0 t200 -4 v40 h-400z" fill="#a8864a" opacity=".85"/><path d="M0 102 q100 -6 200 0 t200 0 v18 h-400z" fill="#7a5f30"/>`,
 uranus:`<path d="M0 74 l40 -18 l30 14 l50 -26 l44 24 l40 -14 l56 22 l40 -16 l50 20 l50 -12 v72 h-400z" fill="#7fd8e6"/><path d="M0 96 q100 -12 200 0 t200 -4 v28 h-400z" fill="#4aa9bd"/>`,
 orion:''};
/* gökte ek süs: Ay'dan Dünya görünür, Satürn'de halka, Uranüs'te yan yatmış halka */
const FXS={ay:`<div class="fx-earth">${'<i></i>'}</div>`,saturn:'<div class="fx-ring"></div>',uranus:'<div class="fx-ring u"></div>',jupiter:'<div class="fx-flash"></div>',
 orion:'<svg class="fx-con" viewBox="0 0 100 160" preserveAspectRatio="none"><path d="M30 20 L44 70 L26 130 M74 26 L60 76 L78 136 M44 70 L52 73 L60 76 M30 20 L74 26"/></svg>'};
/* parçacık tipi ve sayısı */
const FXP={merkur:['haze',5],venus:['cloud',6],dunya:['bub',16],ay:['dust',18],mars:['sand',22],jupiter:['swirl',5],saturn:['ice',16],uranus:['snow',26],orion:['twk',34]};
let fxCur=null;
function FX(body){const L=document.getElementById('fx');if(!L||body===fxCur)return;fxCur=body;L.innerHTML='';L.className=body?'on fx-'+body:'';if(!body)return;
  const red=matchMedia('(prefers-reduced-motion: reduce)').matches,rn=(a,b)=>a+Math.random()*(b-a);
  let h=FXS[body]||'';
  if(FXH[body])h+=`<svg class="fx-hz" viewBox="0 0 400 120" preserveAspectRatio="none">${FXH[body]}</svg>`;
  const[t,n]=FXP[body]||[];
  if(t&&!red)for(let i=0;i<n;i++)h+=`<i class="fp ${t}" style="--x:${rn(0,100).toFixed(1)}%;--y:${rn(0,100).toFixed(1)}%;--s:${rn(.5,1.5).toFixed(2)};--d:${(-rn(0,14)).toFixed(1)}s;--t:${rn(6,14).toFixed(1)}s"></i>`;
  L.innerHTML=h}
