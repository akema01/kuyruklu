// Sesli mod metin çevirisini kontrol eder: node test/speak-test.js [-v]
const fs=require('fs'),p=require('path'),w=p.join(__dirname,'..','www','js');
eval(['units.js','units2.js','istisna.js','speak.js'].map(f=>fs.readFileSync(p.join(w,f),'utf8')).join('\n')+';global.UNITS=UNITS;global.soruMetni=soruMetni;global.sayiOku=sayiOku;global.tokOku=tokOku');
const cases=[[0,'sıfır'],[7,'yedi'],[10,'on'],[19,'on dokuz'],[100,'yüz'],[101,'yüz bir'],[999,'dokuz yüz doksan dokuz'],[1000,'bin'],[1354,'bin üç yüz elli dört'],[2000,'iki bin'],[11000,'on bir bin'],[100000,'yüz bin'],[2000000,'iki milyon'],[1001001,'bir milyon bin bir']];
let bad=0;for(const[n,s]of cases){const r=sayiOku(n);if(r!==s){console.log('SAYI',n,r,'≠',s);bad++}}
for(const[t,s]of[['37,5','otuz yedi virgül beş'],['0,05','sıfır virgül sıfır beş'],['1.354','bin üç yüz elli dört'],['05','sıfır beş'],['12,25','on iki virgül yirmi beş']]){const r=tokOku(t);if(r!==s){console.log('TOK',t,r,'≠',s);bad++}}
const fq=(q,u)=>soruMetni(q,u);
for(const[q,s]of[['1.000 − 354','bin eksi üç yüz elli dört'],['48 × 5','kırk sekiz çarpı beş'],['852 ÷ 4','sekiz yüz elli iki bölü dört'],['368 + ? = 1.000','üç yüz altmış sekiz artı kaç eşittir bin'],['35<sup>2</sup>','otuz beş kare'],['%8 × 50','yüzde sekiz çarpı elli']]){const r=fq({q});if(r!==s){console.log('SORU',q,'→',r,'≠',s);bad++}}
let n=0;for(const u of UNITS){const qs=[u.gen(.2),u.gen(.9),...(u.dikkat||[]).filter(x=>x[2]).map(x=>x[2]())];
 for(const q of qs){const t=fq(q,u);n++;if(/\d|[<>×÷%²∥]/.test(t)){console.log('KALINTI',u.id,'|',q.q,'→',t);bad++}if(process.argv[2]==='-v')console.log(u.id.padEnd(11),t)}}
console.log('okunan soru',n,'hata',bad);process.exit(bad?1:0);
