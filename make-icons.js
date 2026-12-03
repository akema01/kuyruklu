// Apollo ikonları: node make-icons.js  (sharp gerekir) → assets/*.png ve www/icon.png
// Sonra: npx @capacitor/assets generate --android  (android/res içine yazar)
const fs=require('fs'),sharp=require('sharp');eval(fs.readFileSync('www/js/art.js','utf8')+';global.cat=cat;global.ART_DEFS=ART_DEFS;global.OL=OL');
const defs=ART_DEFS.replace(/<svg[^>]*>/,'').replace('</svg>','');
const clean=s=>s.replace(/<svg[^>]*>/,'').replace('</svg>','').replace(/<g class="(e-open|e-closed|brow)"[^>]*>[\s\S]*?<\/g>/g,'').replace(/<path class="m-(norm|sad)"[^>]*\/>/g,'');
const body=clean(cat('happy'));
const head=body.match(/<g class="c-head">[\s\S]*<\/g>\s*<\/g>/)[0].replace(/<\/g>\s*$/,'');
const ST=`stroke="${OL}" stroke-linejoin="round" stroke-linecap="round"`;
/* uzay zemini + yıldızlar */
const sky=(w,h)=>`<defs><radialGradient id="bg" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="#5a22b0"/><stop offset=".55" stop-color="#1d0e52"/><stop offset="1" stop-color="#0b0620"/></radialGradient>
 <radialGradient id="pl" cx="35%" cy="30%" r="80%"><stop offset="0" stop-color="#ffd48a"/><stop offset=".6" stop-color="#ff7a59"/><stop offset="1" stop-color="#b83a7a"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#bg)"/>`+
 Array.from({length:Math.round(w*h/9000)},(_,i)=>{const x=(Math.sin(i*12.9898)*43758.5453%1+1)%1*w,y=(Math.sin(i*78.233)*12345.678%1+1)%1*h,r=1+((i*37)%5)/2;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r*(w/1024)}" fill="#fff" opacity="${.35+((i*13)%6)/10}"/>`}).join('');
/* halkalı gezegen (cx,cy merkez, r yarıçap) */
const ringed=(cx,cy,r)=>{const sw=r*.07;return `<g transform="rotate(-18 ${cx} ${cy})">
 <path d="M${cx-r*1.75} ${cy} A${r*1.75} ${r*.42} 0 0 1 ${cx+r*1.75} ${cy}" fill="none" stroke="${OL}" stroke-width="${sw*2.2}"/><path d="M${cx-r*1.75} ${cy} A${r*1.75} ${r*.42} 0 0 1 ${cx+r*1.75} ${cy}" fill="none" stroke="#ffe3a3" stroke-width="${sw*1.2}"/>
 <circle cx="${cx}" cy="${cy}" r="${r}" fill="url(#pl)" stroke="${OL}" stroke-width="${sw}"/>
 <path d="M${cx-r*.92} ${cy-r*.3} q${r*.9} ${-r*.18} ${r*1.84} 0" stroke="#fff" stroke-opacity=".35" stroke-width="${sw*1.3}" fill="none"/>
 <path d="M${cx-r*.96} ${cy+r*.18} q${r*.96} ${r*.16} ${r*1.92} 0" stroke="#8a2560" stroke-opacity=".35" stroke-width="${sw*1.1}" fill="none"/>
 <path d="M${cx-r*1.75} ${cy} A${r*1.75} ${r*.42} 0 0 0 ${cx+r*1.75} ${cy}" fill="none" stroke="${OL}" stroke-width="${sw*2.2}"/><path d="M${cx-r*1.75} ${cy} A${r*1.75} ${r*.42} 0 0 0 ${cx+r*1.75} ${cy}" fill="none" stroke="#ffe3a3" stroke-width="${sw*1.2}"/></g>`};
const headAt=(cx,cy,s)=>`<g transform="translate(${cx-60*s} ${cy-50*s}) scale(${s})"><g ${ST} stroke-width="3.4">${head}</g></g>`;
const bodyAt=(cx,cy,s)=>`<g transform="translate(${cx-60*s} ${cy-75*s}) scale(${s})">${body}</g>`;
const svg=(w,h,inner,bg=true)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${bg?sky(w,h):''}${inner}</svg>`);
(async()=>{
 const planetBg=ringed(760,250,150);
 await sharp(svg(1024,1024,planetBg+headAt(470,560,7.2))).png().toFile('assets/icon-only.png');
 await sharp(svg(1024,1024,headAt(512,532,5.4),false)).png().toFile('assets/icon-foreground.png');
 await sharp(svg(1024,1024,ringed(790,230,140))).png().toFile('assets/icon-background.png');
 await sharp(svg(2732,2732,ringed(1900,900,260)+bodyAt(1366,1330,5)+`<text x="1366" y="1900" font-family="Arial Rounded MT Bold,Arial" font-weight="700" font-size="170" text-anchor="middle" fill="#ffd23f">Apollo</text>`)).png().toFile('assets/splash.png');
 fs.copyFileSync('assets/splash.png','assets/splash-dark.png');
 await sharp(svg(512,512,ringed(380,125,75)+headAt(235,280,3.6))).png().toFile('www/icon.png');
 console.log('ok')})();
