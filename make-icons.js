const fs=require('fs'),sharp=require('sharp');eval(fs.readFileSync('www/js/art.js','utf8')+';global.cat=cat;global.ART_DEFS=ART_DEFS');
const defs=ART_DEFS.replace(/<svg[^>]*>/,'').replace('</svg>','');
const catSvg=cat('happy').replace(/<svg[^>]*>/,'').replace('</svg>','').replace(/<g class="(e-open|e-closed|brow)"[^>]*>[\s\S]*?<\/g>/g,'').replace(/<path class="m-(norm|sad)"[^>]*\/>/g,'');
const bg=(w,h)=>`<defs><radialGradient id="bg" cx="30%" cy="20%" r="95%"><stop offset="0" stop-color="#6a24c0"/><stop offset=".55" stop-color="#22105a"/><stop offset="1" stop-color="#0b0620"/></radialGradient></defs><rect width="${w}" height="${h}" fill="url(#bg)"/>`+
 Array.from({length:Math.round(w*h/9000)},(_,i)=>{const x=(Math.sin(i*12.9898)*43758.5453%1+1)%1*w,y=(Math.sin(i*78.233)*12345.678%1+1)%1*h,r=1+((i*37)%5)/2;return `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r*(w/1024)}" fill="#fff" opacity="${.35+((i*13)%6)/10}"/>`}).join('')+
 `<path d="M${w*.42} ${h*.08} l${-w*.28} ${h*.15}" stroke="#fff" stroke-opacity=".6" stroke-width="${w/200}" stroke-linecap="round"/>`;
const catAt=(cx,cy,s)=>`<g transform="translate(${cx-60*s} ${cy-75*s}) scale(${s})">${catSvg}</g>`;
const svg=(w,h,inner,withBg=true)=>Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">${defs}${withBg?bg(w,h):''}${inner}</svg>`);
(async()=>{
 await sharp(svg(1024,1024,catAt(512,540,5.4))).png().toFile('assets/icon-only.png');
 await sharp(svg(1024,1024,catAt(512,530,3.6),false)).png().toFile('assets/icon-foreground.png');
 await sharp(svg(1024,1024,'')).png().toFile('assets/icon-background.png');
 await sharp(svg(2732,2732,catAt(1366,1300,5)+`<text x="1366" y="1880" font-family="Arial Rounded MT Bold,Arial" font-weight="700" font-size="150" text-anchor="middle" fill="#ffd23f">Kuyruklu</text>`)).png().toFile('assets/splash.png');
 fs.copyFileSync('assets/splash.png','assets/splash-dark.png');
 await sharp(svg(512,512,catAt(256,270,2.7))).png().toFile('www/icon.png');
 console.log('ok')})();
