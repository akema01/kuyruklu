// Bütün ünitelerin soru üreticilerini kontrol eder: node test/gen-test.js
const fs=require('fs'),p=require('path'),w=p.join(__dirname,'..','www','js');
eval(fs.readFileSync(p.join(w,'units.js'),'utf8')+fs.readFileSync(p.join(w,'units2.js'),'utf8')+';global.UNITS=UNITS;global.CHAPTERS=CHAPTERS');
let bad=0,cnt=0;
for(const u of UNITS){for(let k=0;k<3000;k++){const d=Math.random();let q;try{q=u.gen(d)}catch(e){console.log('ERR',u.id,e.message);bad++;break}
 cnt++;const ns=q.steps.filter(s=>!s.info),tol=q.tol||u.tol;
 if(!isFinite(q.a)||q.a<0){console.log('BADA',u.id,q.q,q.a);bad++;break}
 if(!u.noSteps){const last=ns[ns.length-1];if(!last){console.log('NOSTEP',u.id,q.q);bad++;break}
  const ok=tol?Math.abs(last.a-q.a)<=q.a*tol:Math.abs(last.a-q.a)<1e-6;if(!ok){console.log('MISMATCH',u.id,q.q,q.a,last.a);bad++;break}
  if(ns.some(s=>!isFinite(s.a)||String(s.a).split('.')[1]?.length>3)){console.log('STEP',u.id,q.q,JSON.stringify(ns));bad++;break}}
 if(String(q.a).split('.')[1]?.length>3&&!tol){console.log('DEC',u.id,q.q,q.a);bad++;break}}}
console.log('units',UNITS.length,'chapters',CHAPTERS.length,'checked',cnt,'bad',bad);
if(process.argv[2]==='-v'){console.log(UNITS.map(u=>u.ch+':'+u.id).join(' '));
 for(const u of UNITS.filter(u=>u.ch===8||u.mission))for(const d of [.1,.9]){const q=u.gen(d);console.log(u.id.padEnd(9),q.q.replace(/<[^>]+>/g,''),'=',q.a,q.unit||'')}}
process.exit(bad?1:0);
