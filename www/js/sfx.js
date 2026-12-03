'use strict';
/* UZAY SESLERİ: WebAudio sentezi (dosya yok). Yumuşak sine + filtre + yankı. beep(SND.ok) gibi çağrılır. */
let AC=null,MAST=null,ECHO=null,NOISE=null;
function acx(){if(AC)return AC;AC=new(window.AudioContext||window.webkitAudioContext)();
  MAST=AC.createGain();MAST.gain.value=.6;const lp=AC.createBiquadFilter();lp.type='lowpass';lp.frequency.value=6000;MAST.connect(lp);lp.connect(AC.destination);
  ECHO=AC.createDelay(1);ECHO.delayTime.value=.24;const fb=AC.createGain(),ef=AC.createBiquadFilter();fb.gain.value=.34;ef.type='lowpass';ef.frequency.value=2400;
  ECHO.connect(ef);ef.connect(fb);fb.connect(ECHO);ef.connect(MAST);
  const n=AC.sampleRate*2,buf=AC.createBuffer(1,n,AC.sampleRate),d=buf.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;NOISE=buf;return AC}
function tone(f,t,dur,o={}){const{type='sine',vol=.16,echo=.35,glide=0,attack=.012}=o,osc=AC.createOscillator(),g=AC.createGain();
  osc.type=type;osc.frequency.setValueAtTime(f,t);if(glide)osc.frequency.exponentialRampToValueAtTime(f*glide,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+attack);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  osc.connect(g);g.connect(MAST);if(echo){const s=AC.createGain();s.gain.value=echo;g.connect(s);s.connect(ECHO)}osc.start(t);osc.stop(t+dur+.05)}
function bell(f,t,dur,vol){tone(f,t,dur,{vol,echo:.45});tone(f*2.01,t,dur*.55,{vol:vol*.3,echo:.3});tone(f*3.98,t,dur*.25,{vol:vol*.1,echo:.2})}
function hiss(t,dur,o={}){const{f1=300,f2=3000,q=1,vol=.2,type='bandpass'}=o,s=AC.createBufferSource(),bf=AC.createBiquadFilter(),g=AC.createGain();
  s.buffer=NOISE;bf.type=type;bf.Q.value=q;bf.frequency.setValueAtTime(f1,t);bf.frequency.exponentialRampToValueAtTime(f2,t+dur);
  g.gain.setValueAtTime(.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+dur*.3);g.gain.exponentialRampToValueAtTime(.0001,t+dur);
  s.connect(bf);bf.connect(g);g.connect(MAST);s.start(t);s.stop(t+dur+.05)}
const SFX={
  tap:t=>tone(900,t,.08,{vol:.06,echo:0,glide:1.25,attack:.004}),
  step:t=>bell(1175,t,.55,.08),
  ok:t=>{bell(1047,t,.9,.11);bell(1568,t+.09,1.1,.1)},
  bad:t=>{tone(220,t,.55,{vol:.13,echo:.25,glide:.7,attack:.03});hiss(t,.45,{f1:600,f2:150,vol:.04,type:'lowpass'})},
  win:t=>{[523,659,784,1047,1319].forEach((f,k)=>bell(f,t+k*.11,1.3,.09));hiss(t+.5,1.3,{f1:4000,f2:9000,vol:.03,type:'highpass'})},
  launch:t=>{hiss(t,2.4,{f1:160,f2:2200,q:.7,vol:.2});tone(52,t,2.2,{type:'triangle',vol:.15,echo:0,glide:1.7,attack:.35});tone(104,t+.25,1.7,{vol:.05,glide:2,echo:.2})},
  whoosh:t=>hiss(t,.55,{f1:2200,f2:380,q:1.4,vol:.07}),
  ping:t=>{tone(1760,t,.6,{vol:.05,echo:.5});tone(2637,t+.12,.5,{vol:.03,echo:.5})}};
const SND={ok:'ok',bad:'bad',step:'step',win:'win',tap:'tap',launch:'launch',whoosh:'whoosh',ping:'ping'};
function beep(name){if(typeof P!=='undefined'&&P&&!P.sound)return;try{acx();if(AC.state==='suspended')AC.resume();const fn=SFX[name];if(fn)fn(AC.currentTime+.02)}catch(e){}}
