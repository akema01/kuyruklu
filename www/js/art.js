'use strict';
/* APOLLO: kalın hatlı sevimli astronot maskot.
   cat(durum, ek): durum '' | happy | sad | think ; ek: mini, wave, star, flag (pozlar) */
const OL='#2b1a4a';
function cat(state='',extra=''){const star=/star/.test(extra),flag=/flag/.test(extra);
return `<svg class="cat apollo ${state} ${extra}" viewBox="0 0 120 150" aria-hidden="true">
<g class="c-float" stroke="${OL}" stroke-width="3.4" stroke-linejoin="round" stroke-linecap="round">
 <rect x="31" y="78" width="58" height="42" rx="13" fill="#cfc8e4"/>
 <path d="M42 114 v20 q0 7 8 7 h6 q5 0 5 -6 v-21z" fill="url(#aSuit)"/>
 <path d="M78 114 v20 q0 7 -8 7 h-6 q-5 0 -5 -6 v-21z" fill="url(#aSuit)"/>
 <path d="M44 132 h15 M76 132 h-15" stroke-width="2.4" opacity=".55"/>
 <g class="c-arm-l"><path d="M38 90 q-15 5 -16 22 q0 8 7 8 q7 0 7 -8 q1 -8 7 -11z" fill="url(#aSuit)"/></g>
 <path d="M36 84 q-3 36 11 40 h26 q14 -4 11 -40z" fill="url(#aSuit)"/>
 <path d="M38 111 q22 6 44 0" stroke-width="2.6" fill="none"/>
 <rect x="48" y="93" width="24" height="15" rx="4" fill="#fff"/>
 <circle class="c-led" cx="66" cy="100.5" r="3.4" fill="#35c8ff" stroke-width="2"/>
 <path d="M52 104 q4 -1 7 -6" stroke="#ffb020" stroke-width="2.4" fill="none"/><circle cx="59.5" cy="97.5" r="2" fill="#ffd23f" stroke-width="1.4"/>
 <g class="c-arm-r"><path d="M83 90 q13 -5 17 -21 q2 -8 -5 -10 q-7 -1 -8 7 q-2 10 -10 12z" fill="url(#aSuit)"/>
  <path d="M89 62 q-1 -9 7 -10 q8 0 8 9 q0 7 -7 8 q-7 0 -8 -7z" fill="#fff"/></g>
 <g class="c-head">
  <rect x="14" y="38" width="13" height="25" rx="6.5" fill="#dcd6ee"/><rect x="93" y="38" width="13" height="25" rx="6.5" fill="#dcd6ee"/>
  <circle cx="60" cy="50" r="38" fill="url(#aSuit)"/>
  <path d="M29 50 q0 -27 31 -27 q31 0 31 27 q0 25 -31 25 q-31 0 -31 -25z" fill="url(#aVisor)"/>
  <g stroke="none">
   <g class="e-open"><ellipse cx="48" cy="50" rx="4.6" ry="6.2" fill="#9ff0ff"/><ellipse cx="72" cy="50" rx="4.6" ry="6.2" fill="#9ff0ff"/></g>
   <ellipse cx="40" cy="60" rx="5" ry="2.6" fill="#ff7fb8" opacity=".5"/><ellipse cx="80" cy="60" rx="5" ry="2.6" fill="#ff7fb8" opacity=".5"/>
  </g>
  <g fill="none" stroke="#9ff0ff" stroke-width="3">
   <g class="e-happy"><path d="M43 53 q5 -8 10 0"/><path d="M67 53 q5 -8 10 0"/></g>
   <g class="e-closed"><path d="M43 50 q5 5 10 0"/><path d="M67 50 q5 5 10 0"/></g>
   <g class="brow" stroke-width="2.6"><path d="M42 41 l10 3"/><path d="M78 41 l-10 3"/></g>
   <path class="m-norm" d="M55 62 q5 4 10 0" stroke-width="2.6"/>
   <path class="m-open" d="M54 61 q6 9 12 0z" fill="#9ff0ff" stroke-width="2"/>
   <path class="m-sad" d="M55 65 q5 -4 10 0" stroke-width="2.6"/>
  </g>
  <path d="M37 40 q4 -10 15 -12" stroke="#fff" stroke-opacity=".85" stroke-width="4.5" fill="none"/>
  <circle cx="79" cy="36" r="3.6" fill="#fff" stroke="none" opacity=".8"/>
 </g>
 ${flag?`<g class="c-flag"><path d="M8 146 V4" stroke-width="3.4"/><path d="M9.5 6 h38 l-8 11 l8 11 h-38z" fill="#ff5f7e"/><path d="M22 17 l2.4 4.8 5.3.7 -3.8 3.7 .9 5.2 -4.8 -2.5 -4.8 2.5 .9 -5.2 -3.8 -3.7 5.3 -.7z" transform="translate(4 -9)" fill="#ffd23f" stroke-width="1.6"/></g>`:''}
 ${star?`<g transform="translate(106 26) scale(1.55)"><path class="c-star" d="M0 -10 l3 6.4 7 .9 -5.1 4.8 1.3 6.9 -6.2 -3.4 -6.2 3.4 1.3 -6.9 -5.1 -4.8 7 -.9z" fill="#ffd23f" stroke-width="2.2"/></g>`:''}
</g></svg>`}
const apollo=cat;

const ART_DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="aSuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".75" stop-color="#eeeaf8"/><stop offset="1" stop-color="#cfc8e4"/></linearGradient>
<radialGradient id="aVisor" cx="38%" cy="30%" r="80%"><stop offset="0" stop-color="#6a4bb0"/><stop offset=".55" stop-color="#3a2470"/><stop offset="1" stop-color="#1f1240"/></radialGradient>
<linearGradient id="aFlame" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff6a8"/><stop offset=".5" stop-color="#ffb020"/><stop offset="1" stop-color="#ff5f2e" stop-opacity="0"/></linearGradient>
</defs></svg>`;

/* MEKİK: yukarı bakan beyaz-kırmızı roket, alevli */
function shuttle(){return `<svg class="shuttle" viewBox="0 0 60 100" aria-hidden="true"><g stroke="${OL}" stroke-width="3" stroke-linejoin="round">
<path class="sh-flame" d="M22 74 q8 30 8 30 q0 0 8 -30z" fill="url(#aFlame)" stroke="none"/>
<path d="M18 52 l-12 16 v8 l14 -6z" fill="#ff4d64"/><path d="M42 52 l12 16 v8 l-14 -6z" fill="#ff4d64"/>
<path d="M30 4 q16 14 16 44 v24 h-32 v-24 q0 -30 16 -44z" fill="url(#aSuit)"/>
<path d="M30 4 q9 8 13 20 h-26 q4 -12 13 -20z" fill="#ff4d64"/>
<circle cx="30" cy="42" r="8" fill="#7fe3ff"/><circle cx="30" cy="42" r="4.5" fill="#b9f3ff" stroke="none"/>
<path d="M23 72 h14 v6 h-14z" fill="#8a7fb0"/>
</g></svg>`}

/* GÖK CİSİMLERİ: her bölümün kendi çizimi (c.body) */
function planet(c,i){const id='pg'+i,b=c.body||'',bg=(a,z)=>`<radialGradient id="${id}" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="${a}"/><stop offset="1" stop-color="${z}"/></radialGradient>`;
 const S=`stroke="${OL}" stroke-width="3"`,ball=`<circle cx="60" cy="60" r="38" fill="url(#${id})" ${S}/>`,shine=`<path d="M33 50 q6 -20 28 -25" stroke="#fff" stroke-opacity=".55" stroke-width="5" fill="none" stroke-linecap="round"/>`;
 const clip=`<clipPath id="${id}c"><circle cx="60" cy="60" r="36.5"/></clipPath>`;
 let defs='',body='';
 if(b==='merkur'){defs=bg('#d8c3b0','#7a6152');body=ball+`<g clip-path="url(#${id}c)" fill="#5d473c" opacity=".45"><circle cx="45" cy="48" r="8"/><circle cx="72" cy="70" r="11"/><circle cx="74" cy="42" r="5"/><circle cx="46" cy="78" r="5"/><circle cx="88" cy="58" r="4"/></g>`+shine}
 else if(b==='venus'){defs=bg('#fff0bf','#e0973a');body=ball+`<g clip-path="url(#${id}c)" fill="none" stroke="#fff6dc" stroke-opacity=".55" stroke-width="6" stroke-linecap="round"><path d="M20 44 q20 -8 40 0 t40 -2"/><path d="M18 62 q22 8 44 0 t42 4"/><path d="M24 80 q18 -6 36 0 t36 -2"/></g>`+shine}
 else if(b==='dunya'){defs=bg('#6fd0ff','#1d4fb8');body=ball+`<g clip-path="url(#${id}c)"><path d="M30 40 q10 -8 18 0 q6 8 -2 14 q-6 6 -2 14 q-8 2 -12 -8 q-6 -10 -2 -20z" fill="#3fd17a" ${S}/><path d="M66 30 q14 0 18 12 q-4 6 -12 4 q-6 8 2 16 q8 6 4 16 q-10 4 -16 -6 q-6 -12 0 -22 q-4 -12 4 -20z" fill="#3fd17a" ${S}/><path d="M24 70 q14 -4 24 2" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/><path d="M62 84 q12 -4 22 0" stroke="#fff" stroke-width="5" stroke-linecap="round" fill="none" opacity=".8"/></g>`+shine}
 else if(b==='ay'){defs=bg('#f2f2f8','#8c8ca4');body=ball+`<g clip-path="url(#${id}c)" fill="#a7a7bd" ${S}><circle cx="46" cy="46" r="8"/><circle cx="72" cy="68" r="10"/><circle cx="74" cy="40" r="4.5"/><circle cx="44" cy="76" r="5"/></g>`+shine}
 else if(b==='mars'){defs=bg('#ffa071','#b23a1f');body=ball+`<g clip-path="url(#${id}c)"><path d="M40 24 q20 -6 40 0 q-20 8 -40 0z" fill="#fff" opacity=".9"/><path d="M28 60 q16 -10 30 2 q10 10 26 0 q6 14 -10 20 q-22 6 -34 -4 q-10 -8 -12 -18z" fill="#8f2c17" opacity=".55"/><circle cx="76" cy="48" r="5" fill="#8f2c17" opacity=".5"/></g>`+shine}
 else if(b==='jupiter'){defs=bg('#f6dfbb','#b9774a');body=ball+`<g clip-path="url(#${id}c)" stroke="none"><rect x="18" y="34" width="84" height="7" fill="#c98b5a"/><rect x="18" y="50" width="84" height="10" fill="#e8b98a"/><rect x="18" y="68" width="84" height="6" fill="#b96f43"/><rect x="18" y="82" width="84" height="7" fill="#d79b6b"/><ellipse cx="74" cy="72" rx="9" ry="5.5" fill="#d9472b" stroke="${OL}" stroke-width="2"/></g>`+shine}
 else if(b==='saturn'){defs=bg('#fff0c2','#c9a25a');body=`<ellipse cx="60" cy="62" rx="56" ry="14" fill="none" stroke="${OL}" stroke-width="12" transform="rotate(-14 60 62)"/><ellipse cx="60" cy="62" rx="56" ry="14" fill="none" stroke="#f2d48a" stroke-width="7" transform="rotate(-14 60 62)"/>`+ball+`<g clip-path="url(#${id}c)" stroke="none" opacity=".5"><rect x="18" y="44" width="84" height="6" fill="#d9b46a"/><rect x="18" y="70" width="84" height="5" fill="#b98f45"/></g>`+shine+`<path d="M8 80 Q60 100 112 54" fill="none" stroke="${OL}" stroke-width="12" stroke-linecap="round" transform="rotate(-2 60 62)"/><path d="M8 80 Q60 100 112 54" fill="none" stroke="#f2d48a" stroke-width="7" stroke-linecap="round" transform="rotate(-2 60 62)"/>`}
 else if(b==='uranus'){defs=bg('#d4fdff','#3fb4c9');body=`<ellipse cx="60" cy="60" rx="12" ry="54" fill="none" stroke="${OL}" stroke-width="8" transform="rotate(14 60 60)"/><ellipse cx="60" cy="60" rx="12" ry="54" fill="none" stroke="#bff6ff" stroke-width="4" transform="rotate(14 60 60)"/>`+ball+shine+`<path d="M70 8 Q80 60 62 112" fill="none" stroke="${OL}" stroke-width="8" stroke-linecap="round"/><path d="M70 8 Q80 60 62 112" fill="none" stroke="#bff6ff" stroke-width="4" stroke-linecap="round"/>`}
 else if(b==='orion'){defs=bg('#2b2470','#0b0828');const st=[[44,22],[80,26],[54,58],[62,60],[70,62],[40,96],[84,92]];
  body=`<circle cx="60" cy="60" r="44" fill="url(#${id})" ${S}/><g stroke="#9fb8ff" stroke-opacity=".6" stroke-width="1.6" fill="none"><path d="M44 22 L54 58 L40 96 M80 26 L70 62 L84 92 M54 58 L62 60 L70 62 M44 22 L80 26"/></g>`+st.map(([x,y],k)=>`<circle class="tw" style="animation-delay:${k*.3}s" cx="${x}" cy="${y}" r="${k===0?4.5:k===6?4:3}" fill="${k===0?'#ffb36b':k===6?'#bfe0ff':'#fff'}" stroke="none"/>`).join('')}
 else{defs=bg(c.c1,c.c2);body=ball+shine}
 return `<svg class="planet p-${b}" viewBox="0 0 120 120" aria-hidden="true" overflow="visible"><defs>${defs}${clip}</defs>${body}</svg>`}

const ICON={
 star:'<svg viewBox="0 0 24 24"><path d="M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4 6.1 20.5l1.2-6.5L2.5 9.4l6.6-.9z"/></svg>',
 flame:'<svg viewBox="0 0 24 24"><path d="M12 2c1 4 5 6 5 11a5 5 0 0 1-10 0c0-2 1-3.5 2-4.5 0 2 1 3 2 3-1-3 0-6 1-9.5z"/></svg>',
 gear:'<svg viewBox="0 0 24 24"><path d="M12 8.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zm8.6 5-.1-3 2-1.6-2-3.4-2.4.8-2.5-1.5L15 2.5h-4L10.4 4.8 8 6.3l-2.5-.8-2 3.4 2 1.6v3l-2 1.6 2 3.4 2.5-.8 2.4 1.5.6 2.3h4l.6-2.3 2.4-1.5 2.5.8 2-3.4z"/></svg>',
 lock:'<svg viewBox="0 0 24 24"><rect x="5" y="10.5" width="14" height="10.5" rx="3"/><path d="M8.2 10.5V7.8a3.8 3.8 0 0 1 7.6 0v2.7" fill="none" stroke="currentColor" stroke-width="2.6"/></svg>',
 back:'<svg viewBox="0 0 24 24"><path d="M15 4l-8 8 8 8" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
 close:'<svg viewBox="0 0 24 24"><path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="3" stroke-linecap="round"/></svg>',
 play:'<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>',
 eye:'<svg viewBox="0 0 24 24"><path d="M12 5C6 5 2 12 2 12s4 7 10 7 10-7 10-7-4-7-10-7zm0 11a4 4 0 1 1 0-8 4 4 0 0 1 0 8z"/></svg>',
 bs:'<svg viewBox="0 0 24 24"><path d="M9 5h11v14H9l-6-7z" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"/><path d="M12 9l5 6M17 9l-5 6" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg>',
 bulb:'<svg viewBox="0 0 24 24"><path d="M12 2a7 7 0 0 0-4 12.7V17h8v-2.3A7 7 0 0 0 12 2zM9 19h6v2H9z"/></svg>',
 rocket:'<svg viewBox="0 0 24 24"><path d="M14 3c4 0 7 3 7 7l-6 6-7-7zM8 11l5 5-2 3-3-1-1-3-3-1zM6 16l2 2-4 3z"/></svg>',
 ear:'<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z"/><path d="M16 8.5a5 5 0 0 1 0 7M18.5 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"/></svg>'};
