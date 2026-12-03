'use strict';
/* ============ EEM gezegeni + gerçek hayat görevleri ============ */
CHAPTERS.push({name:'Orion',sub:'EEM: elektrik hesapları',body:'orion',dist:'Yan yol · Takımyıldız · 1.344 ışık yılı',c1:'#9fb8ff',c2:'#2b2470',ring:0,after:3});
const tl=n=>f(n)+' TL';
const yrs=n=>String(n);

/* ---------------- EEM ÜNİTELERİ (ch 8) ---------------- */
const EEM=[
{id:'e_onek',ch:8,name:'Birim Önekleri',sub:'kΩ, mA, µF arasında gidip gel',tg:8,
 intro:'Elektronikte sayılar hep öneklerle gelir: kilo, mili, mikro. Önce bunlar arasında şimşek gibi gidip gelmeyi öğrenelim.',
 fikir:`Her önek bir öncekinin <b>1.000 katı</b>: <b>M → k → (birim) → m → µ → n</b>.<br>Küçük öneke inerken sayı büyür (×1.000): 4,7 kΩ = <b>4.700 Ω</b>.<br>Büyük öneke çıkarken sayı küçülür (÷1.000): 330 µA = <b>0,33 mA</b>.<br>Kısayol: virgülü her basamak için <b>3 hane</b> kaydır.`,
 neden:'kilo = 10³, mili = 10⁻³, mikro = 10⁻⁶. Komşu iki önek arasındaki fark her zaman 10³, yani 3 hane.',
 gorsel:'Önekleri bir merdiven gibi gör. Her basamak inişinde virgül üç adım sağa zıplar, her çıkışta üç adım sola.',
 gen(d){const s=stage(d,3),UN={'Ω':['M','k',''],'A':['','m','µ'],'V':['k','','m'],'F':['µ','n','p'],'Hz':['M','k','']},P={M:6,k:3,'':0,m:-3,'µ':-6,n:-9,p:-12};
  for(let t=0;t<200;t++){const u=pick(Object.keys(UN)),L=UN[u];let i=R(0,2),j;if(s<2){j=i+pick([-1,1]);if(j<0||j>2)continue}else{j=i?0:2;if(Math.abs(i-j)<2)continue}
   const v=pick(s===0?[R(1,9),R(10,99),R(1,9)+R(1,9)/10]:[R(1,9)/10+R(0,9)/100,R(100,999),R(1,9)+R(1,9)/10,R(10,99)/100]),e=P[L[i]]-P[L[j]],a=rr(v*10**e);
   if(a<0.001||a>9999999||String(a).split('.')[1]?.length>3||rr(v)!==v&&String(v).split('.')[1]?.length>2)continue;
   const down=e>0,fac=10**Math.abs(e);
   return Q(`${f(v)} ${L[i]}${u} = ? ${L[j]}${u}`,a,[info(`${L[i]||'birim'} → ${L[j]||'birim'}: ${down?'küçük öneke iniyorsun, sayı büyür':'büyük öneke çıkıyorsun, sayı küçülür'}`),st(`${f(v)} ${down?'×':'÷'} ${f(fac)}`,a,`virgül ${Math.abs(e)} hane ${down?'sağa':'sola'}`)],{unit:L[j]+u})}
  return Q('4,7 kΩ = ? Ω',4700,[st('4,7 × 1.000',4700)],{unit:'Ω'})}},

{id:'e_ohm',ch:8,name:'Ohm Yasası',sub:'mA × kΩ = V',tg:8,
 intro:'V = I · R. Ama asıl hile önekleri doğru eşleştirmek: mili ile kilo birbirini götürür.',
 fikir:`<b>mA × kΩ = V</b> (mili × kilo = 1, önekler kaybolur). 3 mA × 2 kΩ = <b>6 V</b>.<br><b>V ÷ kΩ = mA</b>. 12 V ÷ 4 kΩ = <b>3 mA</b>.<br><b>V ÷ mA = kΩ</b>. 10 V ÷ 2 mA = <b>5 kΩ</b>.<br>Formülü her seferinde çekme: üç formu da doğrudan ezberle.`,
 neden:'10⁻³ × 10³ = 1. Akım mA, direnç kΩ olunca gerilim doğrudan volt çıkar; çevirme yapmaya gerek kalmaz.',
 gorsel:'V tepede, I ve R altta duran bir üçgen gör. Aradığını parmağınla kapat: kalanlar yan yanaysa çarp, üst üsteyse böl.',
 gen(d){const s=stage(d,3),ty=s===0?'V':pick(['V','I','R']);let I,Rv;if(s<2){I=R(1,9);Rv=R(1,9)}else{I=pick([.5,1.5,2.5,.2,2,3,4]);Rv=pick([2.2,4.7,3.3,1.5,10,20,6.8])}
  const V=rr(I*Rv),tip='mA × kΩ = V (mili × kilo = 1)';
  if(ty==='V')return Q(`I = ${f(I)} mA, R = ${f(Rv)} kΩ → V = ?`,V,[info(tip),st(`${f(I)} × ${f(Rv)}`,V)],{unit:'V',small:1});
  if(ty==='I')return Q(`V = ${f(V)} V, R = ${f(Rv)} kΩ → I = ?`,I,[info('I = V ÷ R → V ÷ kΩ = mA'),st(`${f(V)} ÷ ${f(Rv)}`,I)],{unit:'mA',small:1});
  return Q(`V = ${f(V)} V, I = ${f(I)} mA → R = ?`,Rv,[info('R = V ÷ I → V ÷ mA = kΩ'),st(`${f(V)} ÷ ${f(I)}`,Rv)],{unit:'kΩ',small:1})}},

{id:'e_guc',ch:8,name:'Güç',sub:'V × mA = mW',tg:9,
 intro:'Bir direnç ne kadar ısınır, pil ne kadar güç verir? Güç hesabının üç formu var.',
 fikir:`<b>P = V × I</b> → V × mA = <b>mW</b>. 5 V × 20 mA = <b>100 mW</b>.<br><b>P = I² × R</b> → önce akımın karesi: 3 mA → 9 → × 2 kΩ = <b>18 mW</b>.<br><b>P = V² ÷ R</b> → 6 V → 36 → ÷ 4 kΩ = <b>9 mW</b>.<br>Hangi ikisi verildiyse ona uyan formu seç.`,
 neden:'V = I·R’yi P = V·I içine koyunca diğer iki form çıkar. Önekler yine mili ve kilo olduğu için sonuç mW olur.',
 gorsel:'Önce kareyi al ve ekranda parlat (9, 36…). Sonra onu dirençle çarp ya da böl.',
 gen(d){const s=stage(d,3),ty=s===0?'VI':pick(['VI','I2R','V2R']);
  if(ty==='VI'){const V=R(2,12),I=s===2?10*R(1,9):R(2,9);return Q(`V = ${V} V, I = ${I} mA → P = ?`,V*I,[info('P = V × I → V × mA = mW'),st(`${V} × ${I}`,V*I)],{unit:'mW',small:1})}
  if(ty==='I2R'){const I=R(2,9),Rv=R(1,s===2?9:5);return Q(`I = ${I} mA, R = ${Rv} kΩ → P = ?`,I*I*Rv,[info('P = I² × R'),st(`${I}²`,I*I),st(`${I*I} × ${Rv}`,I*I*Rv)],{unit:'mW',small:1})}
  const Rv=pick([1,2,4,5]),V=Rv===5?pick([5,10,15]):2*R(1,6);return Q(`V = ${V} V, R = ${Rv} kΩ → P = ?`,V*V/Rv,[info('P = V² ÷ R'),st(`${V}²`,V*V),st(`${V*V} ÷ ${Rv}`,V*V/Rv)],{unit:'mW',small:1})}},

{id:'e_par',ch:8,name:'Paralel Direnç',sub:'Eşitse yarısı',tg:10,
 intro:'Paralel bağlı dirençler her devrede karşına çıkar. Çoğu zaman formüle bile gerek yok.',
 fikir:`<b>İki eşit direnç</b> → yarısı. 10 kΩ ∥ 10 kΩ = <b>5 kΩ</b>.<br><b>Biri diğerinin n katıysa</b> → küçük × n ÷ (n + 1). 4 ∥ 12 → 12 = 3 × 4 → 4 × 3 ÷ 4 = <b>3 kΩ</b>.<br><b>Genel:</b> çarpım ÷ toplam. 2 ∥ 3 → 6 ÷ 5 = <b>1,2 kΩ</b>.<br>Kontrol: sonuç her zaman <b>küçük dirençten küçüktür</b>.`,
 neden:'1/R = 1/R₁ + 1/R₂ → R = R₁R₂ ÷ (R₁ + R₂). R₂ = n·R₁ koyunca R = R₁ · n ÷ (n + 1) çıkar.',
 gorsel:'İki direnci yan yana iki yol gibi gör: akım için yol arttıkça direnç küçülür. Sonucun küçük dirençten de küçük olduğunu hep hatırla.',
 gen(d){const s=stage(d,3);
  if(s===0){const a=pick([2,4,6,8,10,20,22,47,100,1,3,5]);return Q(`${f(a)} kΩ ∥ ${f(a)} kΩ`,a/2,[info('İki eşit direnç → yarısı'),st(`${f(a)} ÷ 2`,a/2)],{unit:'kΩ'})}
  if(s===1){const n=R(2,4),a=(n+1)*R(1,6),b=a*n,sw=Math.random()<.5;return Q(sw?`${b} kΩ ∥ ${a} kΩ`:`${a} kΩ ∥ ${b} kΩ`,a*n/(n+1),[info(`${b} = ${n} × ${a}`),st(`${a} × ${n}`,a*n),st(`${a*n} ÷ ${n+1}`,a*n/(n+1))],{unit:'kΩ'})}
  const[a,b]=pick([[2,3],[3,6],[6,12],[10,15],[20,30],[10,40],[12,24],[15,30],[2,8],[4,6],[6,10],[3,12],[1,4],[30,60]]);
  return Q(`${a} kΩ ∥ ${b} kΩ`,a*b/(a+b),[st(`${a} × ${b}`,a*b,'çarpım'),st(`${a} + ${b}`,a+b,'toplam'),st(`${a*b} ÷ ${a+b}`,a*b/(a+b))],{unit:'kΩ'})}},

{id:'e_bolucu',ch:8,name:'Gerilim Bölücü',sub:'kΩ başına düşen volt',tg:11,
 intro:'İki seri direnç gerilimi paylaşır. Formülü ezberlemek yerine paylaşımı düşün.',
 fikir:`Toplam direnci bul, gerilimi ona böl: <b>kΩ başına düşen volt</b>. Sonra istediğin direncin kΩ’u ile çarp.<br>12 V, R₁ = 2 kΩ, R₂ = 4 kΩ → toplam 6 kΩ → kΩ başına 2 V → R₂ üzerinde 4 × 2 = <b>8 V</b>.`,
 neden:'Seri devrede akım her yerde aynıdır: I = V ÷ R_toplam. Her direnç üzerindeki gerilim I × R, yani payına düşen kΩ kadar.',
 gorsel:'Gerilimi bir pasta gibi düşün: dirençler kΩ’ları kadar dilim alır.',
 gen(d){const s=stage(d,3),r1=R(1,s?9:5),r2=R(1,s?9:5),T=r1+r2,k=R(1,s===2?4:2),Vin=T*k,up=s===2&&Math.random()<.5,rr2=up?r1:r2;
  return Q(`V = ${Vin} V, R₁ = ${r1} kΩ, R₂ = ${r2} kΩ → ${up?'R₁':'R₂'} üzerindeki gerilim?`,k*rr2,[st(`${r1} + ${r2}`,T,'toplam kΩ'),st(`${Vin} ÷ ${T}`,k,'kΩ başına volt'),st(`${k} × ${rr2}`,k*rr2)],{unit:'V',small:1})}},

{id:'e_rc',ch:8,name:'RC Zaman Sabiti',sub:'kΩ × µF = ms',tg:10,
 intro:'Kondansatör ne kadar sürede dolar? Yine öneklerin dansı: kilo × mikro = mili.',
 fikir:`<b>τ = R × C</b>. Birimler: <b>kΩ × µF = ms</b>. 10 kΩ × 100 µF = <b>1.000 ms = 1 s</b>.<br>Kondansatör yaklaşık <b>5τ</b>’da tamamen dolar.<br>Kesim frekansı: <b>f ≈ 160 ÷ τ(ms)</b> Hz. τ = 1 ms → f ≈ <b>160 Hz</b>.`,
 neden:'10³ × 10⁻⁶ = 10⁻³ (mili). f = 1 ÷ (2πRC) ve 1 ÷ 2π ≈ 0,16.',
 gorsel:'Önekleri iki dans eden gibi düşün: k (+3) ve µ (−6) el ele tutuşunca m (−3) olurlar.',
 gen(d){const s=stage(d,3);
  if(s<2){const Rv=pick([1,2,4.7,5,10,22]),C=pick([1,10,100,22,47,2]),t=rr(Rv*C),five=s===1&&Math.random()<.5;
   return Q(`R = ${f(Rv)} kΩ, C = ${C} µF → ${five?'tam dolma (5τ)':'τ'} = ?`,five?t*5:t,five?[info('kΩ × µF = ms'),st(`${f(Rv)} × ${C}`,t,'τ'),st(`5 × ${f(t)}`,t*5)]:[info('kΩ × µF = ms'),st(`${f(Rv)} × ${C}`,t)],{unit:'ms',small:1})}
  const Rv=pick([1,10,100]),C=pick([1,10,100]),t=Rv*C/1000;
  return Q(`R = ${Rv} kΩ, C = ${C} nF → kesim frekansı f ≈ ?`,rr(159.155/t),[info('nF = 0,001 µF → τ = R × C ÷ 1.000 ms'),st(`τ = ${Rv} × ${C} ÷ 1.000`,t,'ms'),st(`160 ÷ ${f(t)}`,rr(160/t))],{unit:'Hz',small:1,tol:.1})}},

{id:'e_iki',ch:8,name:'2’nin Kuvvetleri',sub:'2¹⁰ = 1.024 çapası',tg:6,
 intro:'Bit, bayt, ADC çözünürlüğü… Dijital dünyada her şey 2’nin kuvveti.',
 fikir:`<b>2¹⁰ = 1.024</b> çapasını ezberle (yaklaşık bin).<br>Üstüne her +1 üs = ikiye katla: 2¹¹ = 2.048, 2¹² = 4.096.<br>Büyükleri parçala: 2¹⁶ = 2¹⁰ × 2⁶ = 1.024 × 64 = <b>65.536</b>.<br>12 bitlik ADC → 2¹² = <b>4.096</b> seviye.`,
 neden:'2ᵃ⁺ᵇ = 2ᵃ × 2ᵇ. Küçük kuvvetler (2⁶ = 64) ve 1.024 çapası birleşince her kuvvet iki adımda bulunur.',
 gorsel:'1.024’ü bir kule gibi gör; her kat ikiye katlanarak yükselir.',
 gen(d){const s=stage(d,3),n=s===0?R(3,10):R(11,16);
  if(s===2&&Math.random()<.5){const a=2**n;return Q(`${f(a)} = 2<sup>?</sup>`,n,[info('Çapa: 1.024 = 2¹⁰'),st(`${f(a)} ÷ 1.024`,a/1024),st(`10 + ${Math.log2(a/1024)}`,n)],{unit:'üs'})}
  if(n<=10)return Q(`2<sup>${n}</sup>`,2**n,[info('İkiye katla: '+Array.from({length:n},(_,i)=>f(2**(i+1))).join(', ')),st(`2<sup>${n}</sup>`,2**n)]);
  return Q(`2<sup>${n}</sup>`,2**n,[st('2<sup>10</sup>',1024,'çapa'),st(`2<sup>${n-10}</sup>`,2**(n-10)),st(`1.024 × ${2**(n-10)}`,2**n)])}},

{id:'e_db',ch:8,name:'Desibel',sub:'×10 = +10 dB, ×2 = +3 dB',tg:9,
 intro:'Desibel logaritmik ama kafadan hesabı çok kolay: sadece 10’ları ve 2’leri say.',
 fikir:`<b>Güçte:</b> her 10 kat <b>+10 dB</b>, her 2 kat <b>+3 dB</b>.<br>40 kat = 10 × 2 × 2 → 10 + 3 + 3 = <b>16 dB</b>.<br><b>Gerilimde</b> sayılar ikiye katlanır: 10 kat = <b>+20 dB</b>, 2 kat = <b>+6 dB</b>.<br>Tersine de çalışır: +23 dB = 10 + 10 + 3 → 10 × 10 × 2 = <b>200 kat</b>.`,
 neden:'dB = 10·log(P₂/P₁). log 10 = 1 ve log 2 ≈ 0,3. Gerilimde güç gerilimin karesi olduğu için 20·log kullanılır.',
 gorsel:'Kat sayısını 10’luk ve 2’lik tuğlalara ayır; her 10’luk tuğla 10 dB, her 2’lik tuğla 3 dB ağırlığında.',
 gen(d){const s=stage(d,3);let A=R(0,s?3:2),B=R(0,s?3:1);if(!A&&!B)B=1;const ratio=10**A*2**B,fac=[...Array(A).fill('10'),...Array(B).fill('2')].join(' × ');
  if(s===2&&Math.random()<.5){const dB=20*A+6*B;return Q(`Gerilim ${f(ratio)} katına çıktı → kaç dB?`,dB,[info('Gerilimde: 10 kat = 20 dB, 2 kat = 6 dB'),info(`${f(ratio)} = ${fac}`),st([...Array(A).fill('20'),...Array(B).fill('6')].join(' + '),dB)],{unit:'dB',small:1})}
  const dB=10*A+3*B,sum=[...Array(A).fill('10'),...Array(B).fill('3')].join(' + ');
  if(s>=1&&Math.random()<.5)return Q(`Güç +${dB} dB arttı → kaç kat?`,ratio,[info(`${dB} dB = ${sum}`),st(fac,ratio)],{unit:'kat',small:1});
  return Q(`Güç ${f(ratio)} katına çıktı → kaç dB?`,dB,[info(`${f(ratio)} = ${fac}`),st(sum,dB)],{unit:'dB',small:1})}}];

/* ---------------- GÖREVLER ---------------- */
const task=(name,steps)=>[info('Taktik: '+name),...steps];
const ITEMS=['ekmek','peynir','zeytin','deterjan','kahve','meyve','çay','makarna','süt','yoğurt'];
const GOREV=[
{id:'g_top',ch:1,name:'Görev: Market Kasası',sub:'Fişi kasiyerden önce topla',
 senaryo:[['Market fişi toplamı','Dost sayılar / soldan toplama'],['Maaş + ek gelir','Cüzdan yöntemi'],['1.999 TL’lik ürün','Yuvarla ve düzelt']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['fis','yuv']:['fis','maas','yuv']);
  if(ty==='fis'){const n=s===2?4:3,ps=Array.from({length:n},()=>s?R(12,299):R(11,99)),it=shuffle(ITEMS.slice()).slice(0,n);let c=ps[0];const o=[];for(const p of ps.slice(1)){o.push(st(`${f(c)} + ${f(p)}`,c+p));c+=p}
   return Q(`Market fişi: ${it.map((x,k)=>`${x} ${ps[k]} TL`).join(', ')}. Toplam?`,c,task('soldan topla, her ürünü cüzdana ekle',o),{small:1,unit:'TL'})}
  if(ty==='maas'){const a=R(15,45)*1000+R(0,9)*100+R(1,9)*10,b=R(1,9)*1000+R(1,9)*100+R(11,99);return Q(`Maaşın ${tl(a)}, ek işten ${tl(b)} kazandın. Toplam?`,a+b,task('cüzdan yöntemi',cumul(a,ch(b),'+')),{small:1,unit:'TL'})}
  const K=R(1,s?9:4)*1000,j=pick([1,1,2,10]),b=K-j,a=R(120,980);return Q(`${tl(b)}’lik telefon ve ${tl(a)}’lik kılıf. Toplam?`,a+b,task('yuvarla ve düzelt',[info(`${f(b)} = ${f(K)} − ${j}`),st(`${f(a)} + ${f(K)}`,a+K),st(`${f(a+K)} − ${j}`,a+b)]),{small:1,unit:'TL'})}},
{id:'g_cik',ch:2,name:'Görev: Para Üstü',sub:'Bütçe, para üstü, yaş hesabı',
 senaryo:[['200 TL verdin, hesap 137 TL','Yukarı say'],['Bütçeden kalan','Cüzdandan harca'],['Bina kaç yıllık?','Yukarı say']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['ustu','yil']:['ustu','butce','yil']);
  if(ty==='ustu'){const T=pick([100,200,500,1000]),m=R(Math.round(T*.3),T-3);if(T===100||T===1000){const k=T===100?2:3;return Q(`${tl(T)} verdin, hesap ${tl(m)}. Para üstü?`,T-m,task('9’lar ve 10',[...comp(m,k),st('Eşleri yan yana yaz',T-m)]),{small:1,unit:'TL'})}
   const r=Math.ceil(m/100)*100;return Q(`${tl(T)} verdin, hesap ${tl(m)}. Para üstü?`,T-m,task('yukarı say',r===m?[st(`${m} → ${T}`,T-m)]:[st(`${m} → ${r}`,r-m),st(`${r} → ${T}`,T-r),st(`${r-m} + ${T-r}`,T-m)]),{small:1,unit:'TL'})}
  if(ty==='butce'){const a=R(8,20)*1000,b=R(3001,a-501);return Q(`Bu ay bütçen ${tl(a)}, ${tl(b)} harcadın. Ne kaldı?`,a-b,task('cüzdandan harca',cumul(a,ch(b),'−')),{small:1,unit:'TL'})}
  let y;do{y=R(1850,1995)}while(y%10===0);const r=y<1900?1900:2000;return Q(`Bina ${yrs(y)}’de yapılmış. 2026’da kaç yaşında?`,2026-y,task('yukarı say',[st(`${yrs(y)} → ${yrs(r)}`,r-y),st(`${yrs(r)} → 2026`,2026-r),st(`${r-y} + ${2026-r}`,2026-y)]),{small:1,unit:'yıl'})}},
{id:'g_car',ch:3,name:'Görev: Toptancı',sub:'Paketler, saatlik ücret, koliler',
 senaryo:[['6 paket × 47 TL','Parçala ve çarp'],['Saatlik 25 TL × 36 saat','×25 = ×100 ÷ 4'],['99 TL’lik üründen 7 tane','Yuvarla ve çarp'],['11 sıra × 34 koltuk','×11 sihri']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['paket','x25']:['paket','x25','yuv','x11']);
  if(ty==='paket'){const n=R(3,9);let p;do{p=R(21,99)}while(p%10===0);const t=p-p%10;return Q(`${n} paket ${pick(ITEMS)} aldın, tanesi ${tl(p)}. Toplam?`,n*p,task('parçala ve çarp',[st(`${t} × ${n}`,t*n),st(`${p%10} × ${n}`,(p%10)*n),st(`${t*n} + ${(p%10)*n}`,n*p)]),{small:1,unit:'TL'})}
  if(ty==='x25'){const h=s?R(12,60):4*R(3,12);return Q(`Saatlik ücretin 25 TL. ${h} saat çalıştın. Kazancın?`,h*25,task('×25 = ×100, sonra ÷4',[st(`${h} × 100`,h*100),st(`${f(h*100)} ÷ 4`,h*25)]),{small:1,unit:'TL'})}
  if(ty==='yuv'){const K=pick([100,200,50,500]),j=pick([1,2,1,5]),n=R(3,9),p=K-j;return Q(`Tanesi ${tl(p)} olan kulaklıktan ${n} tane. Toplam?`,p*n,task('yuvarla ve çarp',[st(`${K} × ${n}`,K*n),st(`${j} × ${n}`,j*n),st(`${f(K*n)} − ${j*n}`,p*n)]),{small:1,unit:'TL'})}
  const a=R(12,98);const t=Math.floor(a/10),u=a%10,sm=t+u;return Q(`Salonda 11 sıra var, her sırada ${a} koltuk. Toplam koltuk?`,a*11,task('×11 sihri',[st(`${t} + ${u}`,sm),st(sm<10?`${t} | ${sm} | ${u}`:`${t}+1 | ${sm%10} | ${u}`,a*11)]),{small:1,unit:'koltuk'})}},
{id:'g_kare',ch:4,name:'Görev: Arsa Ölçümü',sub:'Kare alanlar, m²',
 senaryo:[['35 m × 35 m arsa','5 ile biten kare'],['Kenarı 53 m bahçe','50 civarı kare'],['Kenarı 43 m tarla','Her sayının karesi']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['k5','k50']:['k5','k50','kay']);
  if(ty==='k5'){const t=R(1,s?12:9),a=10*t+5;return Q(`Kenarı ${a} m olan kare bir arsa kaç m²?`,a*a,task('5 ile biten kare',[st(`${t} × ${t+1}`,t*(t+1)),st('Sonuna 25 ekle',a*a)]),{small:1,unit:'m²'})}
  if(ty==='k50'){const dd=R(1,9),up=Math.random()<.5,a=up?50+dd:50-dd,h=up?25+dd:25-dd;return Q(`Kenarı ${a} m olan kare bahçe kaç m²?`,a*a,task('50 civarı kare',[st(`25 ${up?'+':'−'} ${dd}`,h),st(`${dd}²`,dd*dd),st(`${h} | ${pad2(dd*dd)}`,a*a)]),{small:1,unit:'m²'})}
  let a;do{a=R(12,98)}while(a%5===0);const r=Math.round(a/10)*10,dd=Math.abs(a-r),o=a>r?a+dd:a-dd;return Q(`Kenarı ${a} m olan kare tarla kaç m²?`,a*a,task('kaydır, çarp, kareyi ekle',[st(`${r} × ${o}`,r*o),st(`${dd}²`,dd*dd),st(`${f(r*o)} + ${dd*dd}`,a*a)]),{small:1,unit:'m²'})}},
{id:'g_usta',ch:5,name:'Görev: Toplu Alım',sub:'Büyük siparişler, salon düzeni',
 senaryo:[['98 TL’lik üründen 103 tane','100’e yakın sayılar'],['48 sıra × 52 koltuk','Fark kareler'],['43 koli × 47 parça','Onlar aynı, birler 10'],['37 kişi × 24 TL','İki basamaklı çarpma']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['yuz','ayni']:['yuz','fark','ayni','genel']);
  if(ty==='yuz'){const x=R(1,9),y=R(1,9),a=100-x,b=100+y;return Q(`Tanesi ${a} TL olan üründen ${b} tane sipariş. Toplam?`,a*b,task('100’e yakın sayılar',[st(`${a} + ${y}`,a+y),st(`${a+y} × 100`,(a+y)*100),st(`${x} × ${y}`,x*y,'bunu çıkar'),st(`${f((a+y)*100)} − ${x*y}`,a*b)]),{small:1,unit:'TL'})}
  if(ty==='fark'){const m=R(2,9)*10,b=R(1,6);return Q(`Salonda ${m-b} sıra, her sırada ${m+b} koltuk. Toplam koltuk?`,(m-b)*(m+b),task('fark kareler',[st(`${m}²`,m*m),st(`${b}²`,b*b),st(`${f(m*m)} − ${b*b}`,(m-b)*(m+b))]),{small:1,unit:'koltuk'})}
  if(ty==='ayni'){const t=R(2,9),u=R(1,9),a=10*t+u,b=10*t+10-u;return Q(`${a} koli geldi, her kolide ${b} parça. Toplam parça?`,a*b,task('onlar aynı, birler 10',[st(`${t} × ${t+1}`,t*(t+1)),st(`${u} × ${10-u}`,u*(10-u)),st(`${t*(t+1)} | ${pad2(u*(10-u))}`,a*b)]),{small:1,unit:'parça'})}
  const a=R(21,49);let b;do{b=R(13,39)}while(b%10===0||b%10>=8);const u=b%10,T=b-u;return Q(`${a} kişilik grup, kişi başı ${tl(b)}. Toplam?`,a*b,task('iki basamaklı çarpma',[st(`${a} × ${T}`,a*T),st(`${a} × ${u}`,a*u),st(`${f(a*T)} + ${a*u}`,a*b)]),{small:1,unit:'TL'})}},
{id:'g_bol',ch:6,name:'Görev: Hesap Bölüşme',sub:'Bölüşme, taksit, yakıt',
 senaryo:[['Hesabı 4 kişi bölüşüyor','Kısa bölme'],['12 taksit','Adım adım bölme'],['45 L ile 540 km','Adım adım bölme']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['hesap','taksit']:['hesap','taksit','yakit']),FX={12:[4,3],15:[5,3],18:[2,9],24:[8,3],36:[4,9],45:[5,9],48:[8,6],35:[5,7]};
  if(ty==='hesap'){const b=R(3,8),q=R(s?101:41,s?399:199),n=b*q,qh=Math.floor(q/100)*100||Math.floor(q/10)*10,ql=q-qh;return Q(`Restoranda hesap ${tl(n)}, ${b} kişi eşit bölüşüyor. Kişi başı?`,q,task('kısa bölme',ql?[st(`${f(b*qh)} ÷ ${b}`,qh),st(`${f(b*ql)} ÷ ${b}`,ql),st(`${qh} + ${ql}`,q)]:[st(`${f(n)} ÷ ${b}`,q)]),{small:1,unit:'TL'})}
  if(ty==='taksit'){const D=pick([12,15,18,24]),q=R(s?150:50,s?999:300),n=D*q,[p1,p2]=FX[D];return Q(`${tl(n)}’lik telefon ${D} taksit. Aylık taksit?`,q,task('adım adım bölme',[info(`${D} = ${p1} × ${p2}`),st(`${f(n)} ÷ ${p1}`,n/p1),st(`${f(n/p1)} ÷ ${p2}`,q)]),{small:1,unit:'TL'})}
  const L=pick([45,36,48,35,24]),q=R(11,22),km=L*q,[p1,p2]=FX[L];return Q(`${L} litre yakıtla ${f(km)} km gittin. Litre başına kaç km?`,q,task('adım adım bölme',[info(`${L} = ${p1} × ${p2}`),st(`${f(km)} ÷ ${p1}`,km/p1),st(`${f(km/p1)} ÷ ${p2}`,q)]),{small:1,unit:'km'})}},
{id:'g_yuzde',ch:7,name:'Görev: Alışveriş Günü',sub:'Bahşiş, KDV, zam, kampanya',
 senaryo:[['%15 bahşiş','%10 + %5 çapaları'],['%20 KDV ekle','%10 × 2, sonra topla'],['%35 maaş zammı','Çapaları topla'],['%20 + %10 indirim','Art arda indirim']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['bahsis','kdv']:['bahsis','kdv','zam','kampanya']);
  if(ty==='bahsis'){const p=pick([10,15,20]),n=20*R(10,60),t=n*p/100;return Q(`Hesap ${tl(n)}. %${p} bahşiş ne kadar?`,t,task('%10 çapası',p===15?[st('%10',n/10),st('%5 = yarısı',n/20),st('Topla',t)]:[st('%10',n/10),...(p===20?[st('× 2',t)]:[])]),{small:1,unit:'TL'})}
  if(ty==='kdv'){const n=50*R(4,60),k=n/5;return Q(`Ürün KDV hariç ${tl(n)}. %20 KDV eklenince fiyat?`,n+k,task('%10 × 2, sonra topla',[st('%10',n/10),st('%20 = 2 × %10',k),st(`${f(n)} + ${f(k)}`,n+k)]),{small:1,unit:'TL'})}
  if(ty==='zam'){const n=1000*R(18,60),p=pick([25,35,15,45,12]),t=Math.floor(p/10),r=p%10,o=[st('%10',n/10)];let z=0;if(t>1)o.push(st(`%${t*10}`,t*n/10));z+=t*n/10;if(r===5){o.push(st('%5',n/20));z+=n/20}else if(r){o.push(st(`%${r} (%1 = ${f(n/100)})`,r*n/100));z+=r*n/100}
   o.push(st('Zam miktarı',z),st(`${f(n)} + ${f(z)}`,n+z));return Q(`Maaşın ${tl(n)}, %${p} zam geldi. Yeni maaş?`,n+z,task('çapaları topla',o),{small:1,unit:'TL'})}
  const n=100*R(3,30),n1=n*.8,n2=n1*.9;return Q(`${tl(n)}’lik mont: önce %20, kasada ek %10 indirim. Son fiyat?`,n2,task('art arda indirim',[st('%20 indirimli',n1),st(`${f(n1)} − %10`,n2)]),{small:1,unit:'TL'})}},
{id:'g_eem',ch:8,name:'Görev: Devre Masası',sub:'LED, şarj, pil ömrü',
 senaryo:[['LED için seri direnç','Ohm: V ÷ mA = kΩ'],['Şarj aleti kaç W?','P = V × I'],['Pil kaç saat gider?','mAh ÷ mA = saat'],['İki direnç paralel + seri','Paralel, sonra topla']],
 gen(d){const s=stage(d,3),ty=pick(s===0?['sarj','pil']:['led','sarj','pil','karma']);
  if(ty==='led'){const Vs=pick([5,9,12]),Vf=pick([2,3]),I=pick([10,20,5,15,25]),R_=(Vs-Vf)/I;if(!Number.isInteger(R_*1000))return this.gen(d);
   return Q(`${Vs} V kaynak, ${Vf} V’luk LED, ${I} mA akım. Seri direnç kaç Ω?`,R_*1000,task('V ÷ mA = kΩ',[st(`${Vs} − ${Vf}`,Vs-Vf,'direncin üzerindeki gerilim'),st(`${Vs-Vf} ÷ ${I}`,R_,'kΩ'),st('kΩ → Ω',R_*1000)]),{small:1,unit:'Ω'})}
  if(ty==='sarj'){const V=pick([5,9,12,20]),I=pick([1,1.5,2,2.5,3]);return Q(`Şarj aleti ${V} V, ${f(I)} A veriyor. Kaç W?`,V*I,task('P = V × I',[st(`${V} × ${f(I)}`,V*I)]),{small:1,unit:'W'})}
  if(ty==='pil'){const I=pick([50,100,125,200,250,400,500]),h=R(2,20),C=I*h;return Q(`${f(C)} mAh pil, devre ${I} mA çekiyor. Kaç saat gider?`,h,task('mAh ÷ mA = saat',[st(`${f(C)} ÷ ${I}`,h)]),{small:1,unit:'saat'})}
  const a=pick([2,4,6,10,20]),b=R(1,9);return Q(`İki ${a} kΩ direnç paralel, sonra ${b} kΩ seri. Toplam?`,a/2+b,task('eşit paralel → yarısı, sonra topla',[st(`${a} ∥ ${a}`,a/2),st(`${f(a/2)} + ${b}`,a/2+b)]),{small:1,unit:'kΩ'})}}];

for(const g of GOREV){Object.assign(g,{tg:16,mission:true,
  intro:'Gerçek hayatta soru hangi taktiği kullanacağını söylemez. Bu görevde önce soruyu tanıyacak, sonra doğru taktiği seçeceksin.',
  fikir:'Her soruda kendine sor: <b>Hangi sayılar var? Hangisi yuvarlağa yakın? Hangi taktik bunu kolaylaştırır?</b><ul class="rules">'+g.senaryo.map(([a,b])=>`<li>${a} → <b>${b}</b></li>`).join('')+'</ul>',
  neden:'Taktiği bilmek yetmez; ona ne zaman ihtiyaç olduğunu görmek gerekir. Sözel sorular bu tanıma refleksini çalıştırır.',
  gorsel:'Soruyu okurken sayıları zihin ekranına çıkar, kelimeleri at. Sonra sayıların üstünde hangi taktiğin “ışığı yandığını” düşün.'});
  const idx=UNITS.map(u=>u.ch).lastIndexOf(g.ch);if(g.ch===8)UNITS.push(g);else UNITS.splice(idx+1,0,g)}
/* EEM üniteleri: görev ünitesinden önce */
UNITS.splice(UNITS.findIndex(u=>u.id==='g_eem'),0,...EEM);
UNITS.forEach((u,i)=>{u.i=i});
