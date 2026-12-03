// Bütün ünitelerin ve istisnaların soru üreticilerini kontrol eder: node test/gen-test.js
const fs=require('fs'),p=require('path'),w=p.join(__dirname,'..','www','js');
eval(['units.js','units2.js','istisna.js'].map(f=>fs.readFileSync(p.join(w,f),'utf8')).join('\n')+';global.UNITS=UNITS;global.CHAPTERS=CHAPTERS');
let bad=0,cnt=0,exc=0;
function check(u,name,gen,n){for(let k=0;k<n;k++){const d=Math.random();let q;try{q=gen.call(u,d)}catch(e){console.log('ERR',name,e.message);bad++;return}
 cnt++;const ns=q.steps.filter(s=>!s.info),tol=q.tol||u.tol;
 if(!isFinite(q.a)||q.a<0){console.log('BADA',name,q.q,q.a);bad++;return}
 if(!u.noSteps){const last=ns[ns.length-1];if(!last){console.log('NOSTEP',name,q.q);bad++;return}
  const ok=tol?Math.abs(last.a-q.a)<=q.a*tol:Math.abs(last.a-q.a)<1e-6;if(!ok){console.log('MISMATCH',name,q.q,q.a,last.a);bad++;return}
  if(ns.some(s=>!isFinite(s.a)||String(s.a).split('.')[1]?.length>3)){console.log('STEP',name,q.q,JSON.stringify(ns));bad++;return}}
 if(String(q.a).split('.')[1]?.length>3&&!tol){console.log('DEC',name,q.q,q.a);bad++;return}}}
for(const u of UNITS){check(u,u.id,u.gen,3000);
 if(!u.dikkat||!u.dikkat.length){console.log('NODIKKAT',u.id);bad++;continue}
 u.dikkat.forEach(([t,,g])=>{if(g){exc++;check(u,u.id+' / '+t,g,2000)}})}
console.log('units',UNITS.length,'chapters',CHAPTERS.length,'exception gens',exc,'checked',cnt,'bad',bad);
if(process.argv[2]==='-v')for(const u of UNITS)for(const[t,,g]of u.dikkat||[])if(g){const q=g();console.log(u.id.padEnd(11),q.q.replace(/<[^>]+>/g,''),'=',q.a,q.unit||'')}
process.exit(bad?1:0);
