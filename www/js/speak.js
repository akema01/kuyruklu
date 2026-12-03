'use strict';
/* SESLİ MOD: soruyu Türkçe konuşma metnine çevirip okur.
   APK: @capacitor-community/text-to-speech (Capacitor.Plugins.TextToSpeech) · tarayıcı: speechSynthesis */
const BIR=['','bir','iki','üç','dört','beş','altı','yedi','sekiz','dokuz'],ON=['','on','yirmi','otuz','kırk','elli','altmış','yetmiş','seksen','doksan'],OLC=['','bin','milyon','milyar'];
function uc(n){const y=Math.floor(n/100),o=Math.floor(n%100/10),b=n%10;return[y?(y===1?'yüz':BIR[y]+' yüz'):'',ON[o],BIR[b]].filter(Boolean).join(' ')}
function sayiOku(n){n=Math.floor(Math.abs(n));if(!n)return'sıfır';const p=[];let k=0;
  while(n>0){const g=n%1000;if(g)p.unshift(k===1&&g===1?'bin':uc(g)+(OLC[k]?' '+OLC[k]:''));n=Math.floor(n/1000);k++}return p.join(' ')}
/* "1.354,25" ya da "0045" gibi yazılmış sayı belirteci */
function tokOku(t){let[i,d]=t.split(',');i=i.replace(/\./g,'');let s='';
  if(i.length>1&&i[0]==='0'&&d==null){const z=i.match(/^0+/)[0].length;s=Array(z).fill('sıfır').join(' ')+(z<i.length?' '+sayiOku(+i):'');}
  else s=sayiOku(+i);
  if(d!=null){const z=(d.match(/^0+/)||[''])[0].length;s+=' virgül '+(Array(z).fill('sıfır').concat(z<d.length?[sayiOku(+d)]:[])).join(' ')}
  return s}
const SUP={'⁰':0,'¹':1,'²':2,'³':3,'⁴':4,'⁵':5,'⁶':6,'⁷':7,'⁸':8,'⁹':9,'⁻':'-'};
const BIRIM=[['TL’lik','liralık'],['TL’ye','liraya'],['TL’den','liradan'],['TL','lira'],['kΩ','kilo ohm'],['MΩ','mega ohm'],['Ω','ohm'],['mAh','mili amper saat'],['mA','mili amper'],['µA','mikro amper'],['µF','mikro farad'],['nF','nano farad'],['pF','piko farad'],
  ['mW','mili vat'],['kW','kilo vat'],['W','vat'],['mV','mili volt'],['kV','kilo volt'],['V','volt'],['A','amper'],['ms','milisaniye'],['µs','mikrosaniye'],['sn','saniye'],['s','saniye'],['dBm','desibel miliwatt'],['dB','desibel'],['kHz','kilo hertz'],['MHz','mega hertz'],['Hz','hertz'],['km','kilometre'],['m²','metrekare'],['m','metre'],['L','litre'],['kB','kilobayt']];
const bes=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const BRX=new RegExp('^\\s?('+BIRIM.map(b=>bes(b[0])).join('|')+')(?![A-Za-zçğıöşüÇĞİÖŞÜ])');
function soruMetni(q,u){
  let h=String(q.q).replace(/<sup>(.*?)<\/sup>/g,(m,x)=>x==='2'?'²':'^'+x).replace(/<[^>]+>/g,' ').replace(/&nbsp;/g,' ');
  if(u&&u.flash){return(h.match(/\d+/g)||[]).map(tokOku).join(', ')}
  h=h.replace(/m²/g,' metrekare').replace(/(\d+)\/(\d+)/g,'$1 bölü $2').replace(/[₀-₉]/g,c=>' '+BIR['₀₁₂₃₄₅₆₇₈₉'.indexOf(c)]).replace(/τ/g,' tav ').replace(/·/g,', ').replace(/≈/g,' yaklaşık ');
  h=h.replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹⁻]+/g,m=>m==='²'?' kare ':' üzeri '+[...m].map(c=>SUP[c]).join(''));
  h=h.replace(/\^\?/g,' üzeri kaç').replace(/\^(\d+)/g,' üzeri $1');
  h=h.replace(/%\s?/g,' yüzde ');
  let out='',i=0;const NR=/\d{1,3}(?:\.\d{3})+(?:,\d+)?|\d+(?:,\d+)?/y;
  while(i<h.length){NR.lastIndex=i;const m=NR.exec(h);
    if(m&&!(i>0&&/[A-Za-zçğıöşü]/.test(h[i-1])&&h[i-1]!=='e')){out+=' '+tokOku(m[0]);i+=m[0].length;const r=h.slice(i).match(BRX);if(r){out+=' '+BIRIM.find(b=>b[0]===r[1])[1];i+=r[0].length}continue}
    out+=h[i];i++}
  out=out.replace(/\s*=\s*\?/g,' kaç eder').replace(/\?\s*=/g,' kaç eşittir ').replace(/\s+\?/g,'?').replace(/\s*=\s*/g,' eşittir ')
   .replace(/\s[−-]\s/g,' eksi ').replace(/\s\+\s/g,' artı ').replace(/×/g,' çarpı ').replace(/÷/g,' bölü ').replace(/∥/g,' paralel ').replace(/→/g,', ')
   .replace(/(\d|[a-zı])\/(\S)/g,'$1 bölü $2').replace(/[’']/g,'')
   .replace(/\S*[Ωµ]\S*/g,m=>{const x=BIRIM.find(y=>y[0]===m.replace(/[?.,)]+$/,''));return x?x[1]+m.slice(x[0].length):m})
   .replace(/([Kk]aç(?: eder)?)\s+([^\s?.,]+)/g,(m,k,b)=>{const x=BIRIM.find(y=>y[0]===b);return x?(k.endsWith('eder')?k.replace(' eder',' '+x[1]+' eder'):k+' '+x[1]):m})
   .replace(/\s+([,?.)])/g,'$1').replace(/\(\s+/g,'(').replace(/\s+/g,' ').trim();
  return out}
const TTS=()=>window.Capacitor&&Capacitor.Plugins&&Capacitor.Plugins.TextToSpeech;
let sayTok=0;
async function say(text){const my=++sayTok,p=TTS();
  if(p){try{await p.stop()}catch(e){}await p.speak({text,lang:'tr-TR',rate:.9,pitch:1,volume:1,category:'ambient'});return my===sayTok}
  if('speechSynthesis' in window){speechSynthesis.cancel();const ut=new SpeechSynthesisUtterance(text);ut.lang='tr-TR';ut.rate=.9;
    const v=speechSynthesis.getVoices().find(v=>/^tr/i.test(v.lang));if(v)ut.voice=v;
    await new Promise(r=>{ut.onend=r;ut.onerror=r;speechSynthesis.speak(ut);setTimeout(r,15000)});return my===sayTok}
  throw new Error('Bu cihazda sesli okuma yok')}
function sayStop(){sayTok++;const p=TTS();try{if(p)p.stop();else if('speechSynthesis' in window)speechSynthesis.cancel()}catch(e){}}
async function sesVarMi(){const p=TTS();
  if(p){try{const r=await p.getSupportedLanguages();return!r||!r.languages||!r.languages.length||r.languages.some(l=>/^tr/i.test(l))}catch(e){return true}}
  if(!('speechSynthesis' in window))return false;let v=speechSynthesis.getVoices();
  if(!v.length){await new Promise(r=>{speechSynthesis.onvoiceschanged=r;setTimeout(r,1200)});v=speechSynthesis.getVoices()}
  return!v.length||v.some(x=>/^tr/i.test(x.lang))}
