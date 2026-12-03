'use strict';
/* Kuyruklu: astronot kedi maskot. Durumlar: '' (normal), happy, sad, think */
function cat(state='',extra=''){return `<svg class="cat ${state} ${extra}" viewBox="0 0 120 150" aria-hidden="true">
<g class="c-float">
 <path class="c-tail" d="M82 120 C108 122 116 100 106 84 C101 76 92 80 96 88 C101 98 96 108 82 108Z" fill="url(#kFur)"/>
 <path d="M100 82 l6 -2 M104 92 l7 0" stroke="#d4561a" stroke-width="2.4" stroke-linecap="round"/>
 <rect x="41" y="126" width="16" height="18" rx="7" fill="url(#kSuit)"/><rect x="63" y="126" width="16" height="18" rx="7" fill="url(#kSuit)"/>
 <rect x="40" y="136" width="18" height="9" rx="4.5" fill="#8b5cff"/><rect x="62" y="136" width="18" height="9" rx="4.5" fill="#8b5cff"/>
 <rect x="33" y="92" width="54" height="44" rx="20" fill="url(#kSuit)" stroke="#b9a6f7" stroke-width="1.5"/>
 <rect x="49" y="106" width="22" height="15" rx="4" fill="#2b1a5c"/>
 <circle class="c-led l1" cx="54" cy="113.5" r="2.6" fill="#35e0ff"/><circle class="c-led l2" cx="60" cy="113.5" r="2.6" fill="#ff4fa3"/><circle class="c-led l3" cx="66" cy="113.5" r="2.6" fill="#ffd23f"/>
 <g class="c-arm-l"><rect x="20" y="96" width="16" height="30" rx="8" fill="url(#kSuit)" stroke="#b9a6f7" stroke-width="1.2"/><circle cx="28" cy="126" r="6.5" fill="url(#kFur)"/></g>
 <g class="c-arm-r"><rect x="84" y="96" width="16" height="30" rx="8" fill="url(#kSuit)" stroke="#b9a6f7" stroke-width="1.2"/><circle cx="92" cy="126" r="6.5" fill="url(#kFur)"/></g>
 <rect x="30" y="90" width="60" height="11" rx="5.5" fill="#9b6bff"/>
 <g class="c-head">
  <path d="M33 50 L37 20 L58 38Z" fill="url(#kFur)"/><path d="M87 50 L83 20 L62 38Z" fill="url(#kFur)"/>
  <path d="M38 42 L40 27 L51 37Z" fill="#ff9fc4"/><path d="M82 42 L80 27 L69 37Z" fill="#ff9fc4"/>
  <ellipse cx="60" cy="60" rx="31" ry="27" fill="url(#kFur)"/>
  <path d="M52 36 q2 6 0 9 M60 34 v10 M68 36 q-2 6 0 9" stroke="#d4561a" stroke-width="2.6" stroke-linecap="round" fill="none"/>
  <ellipse cx="60" cy="71" rx="15" ry="10" fill="#fff3e6"/>
  <ellipse cx="40" cy="68" rx="6" ry="3.6" fill="#ff6fa8" opacity=".45"/><ellipse cx="80" cy="68" rx="6" ry="3.6" fill="#ff6fa8" opacity=".45"/>
  <g class="e-open"><ellipse cx="47" cy="58" rx="5.2" ry="6.6" fill="#2a1640"/><ellipse cx="73" cy="58" rx="5.2" ry="6.6" fill="#2a1640"/><circle cx="48.8" cy="55.6" r="1.9" fill="#fff"/><circle cx="74.8" cy="55.6" r="1.9" fill="#fff"/></g>
  <g class="e-happy" fill="none" stroke="#2a1640" stroke-width="2.8" stroke-linecap="round"><path d="M42 60 q5 -7 10 0"/><path d="M68 60 q5 -7 10 0"/></g>
  <g class="e-closed" fill="none" stroke="#2a1640" stroke-width="2.6" stroke-linecap="round"><path d="M42 58 q5 5 10 0"/><path d="M68 58 q5 5 10 0"/></g>
  <g class="brow" stroke="#2a1640" stroke-width="2.4" stroke-linecap="round"><path d="M41 49 l10 -3"/><path d="M79 49 l-10 -3"/></g>
  <path d="M57 66 h6 l-3 3.4z" fill="#ff5f9e"/>
  <path class="m-norm" d="M54 71 q3 3 6 0 q3 3 6 0" stroke="#2a1640" stroke-width="1.9" fill="none" stroke-linecap="round"/>
  <path class="m-open" d="M53.5 70 q6.5 10 13 0z" fill="#c2185b" stroke="#2a1640" stroke-width="1.6" stroke-linejoin="round"/>
  <path class="m-sad" d="M55 74 q5 -4.5 10 0" stroke="#2a1640" stroke-width="1.9" fill="none" stroke-linecap="round"/>
  <g stroke="#fff" stroke-width="1.2" opacity=".85" stroke-linecap="round"><path d="M34 66 l-12 -2 M34 70 l-12 2"/><path d="M86 66 l12 -2 M86 70 l12 2"/></g>
 </g>
 <circle cx="60" cy="58" r="44" fill="url(#kGlass)" stroke="#e9f6ff" stroke-opacity=".75" stroke-width="2.5"/>
 <path d="M30 40 q10 -20 32 -24" stroke="#fff" stroke-opacity=".7" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M84 20 l8 -14" stroke="#cfd8ff" stroke-width="2.4" stroke-linecap="round"/><circle class="c-ant" cx="92" cy="6" r="4.6" fill="#ffd23f"/>
</g></svg>`}

const ART_DEFS=`<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<radialGradient id="kGlass" cx="35%" cy="28%" r="80%"><stop offset="0" stop-color="#fff" stop-opacity=".5"/><stop offset=".4" stop-color="#bfe9ff" stop-opacity=".14"/><stop offset="1" stop-color="#7fd0ff" stop-opacity=".1"/></radialGradient>
<linearGradient id="kSuit" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#d6c8ff"/></linearGradient>
<linearGradient id="kFur" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffb35c"/><stop offset="1" stop-color="#ff7a2e"/></linearGradient>
</defs></svg>`;

/* gezegen */
function planet(c,i){const id='pg'+i;return `<svg class="planet" viewBox="0 0 120 120" aria-hidden="true"><defs>
<radialGradient id="${id}" cx="35%" cy="30%" r="75%"><stop offset="0" stop-color="${c.c1}"/><stop offset="1" stop-color="${c.c2}"/></radialGradient></defs>
${c.ring?`<ellipse cx="60" cy="64" rx="56" ry="13" fill="none" stroke="${c.c1}" stroke-opacity=".55" stroke-width="5" transform="rotate(-14 60 64)"/>`:''}
<circle cx="60" cy="60" r="38" fill="url(#${id})"/>
<circle cx="47" cy="50" r="7" fill="#000" opacity=".12"/><circle cx="72" cy="70" r="10" fill="#000" opacity=".1"/><circle cx="70" cy="44" r="4" fill="#000" opacity=".12"/>
<path d="M30 52 q8 -22 32 -26" stroke="#fff" stroke-opacity=".45" stroke-width="4" fill="none" stroke-linecap="round"/>
${c.ring?`<path d="M6 76 Q60 92 114 52" fill="none" stroke="${c.c1}" stroke-opacity=".85" stroke-width="5" transform="rotate(-2 60 64)"/>`:''}
</svg>`}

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
 rocket:'<svg viewBox="0 0 24 24"><path d="M14 3c4 0 7 3 7 7l-6 6-7-7zM8 11l5 5-2 3-3-1-1-3-3-1zM6 16l2 2-4 3z"/></svg>'};
