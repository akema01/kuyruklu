'use strict';
/* ============ yardımcılar ============ */
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
const pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const nd=n=>R(10**(n-1),10**n-1);
const rr=x=>Math.round(x*10000)/10000;
function f(n){if(typeof n!=='number')return n;const neg=n<0;n=Math.abs(n);const s=String(rr(n));let[i,d]=s.split('.');i=i.replace(/\B(?=(\d{3})+(?!\d))/g,'.');return(neg?'−':'')+i+(d?','+d:'')}
const st=(t,a,note)=>({t,a:rr(a),note});
const info=t=>({t,info:true});
const Q=(q,a,steps,o)=>Object.assign({q,a:rr(a),steps},o||{});
const pad2=n=>String(n).padStart(2,'0');
const sq=x=>`${f(x)}<sup>2</sup>`;
const stage=(d,n)=>Math.min(n-1,Math.floor(d*n));
/* basamak değerleri: 386 → 300, 80, 6 */
function pv(n){const s=String(n),o=[];for(let i=0;i<s.length;i++){const v=+s[i]*10**(s.length-1-i);if(v)o.push(v)}return o}
/* parçalar: büyük basamaklar + son iki basamak birlikte: 4567 → 4000, 500, 67 */
function ch(n){if(n<100)return pv(n);const l=n%100,h=pv(n-l);return l?h.concat(l):h}
function cumul(a,parts,op){let c=a;const s=[];for(const p of parts){const v=op==='+'?c+p:c-p;s.push(st(`${f(c)} ${op} ${f(p)}`,v,p%100&&p>=10&&p<100?(op==='+'?`${p} = ${p-p%10} + ${p%10}`:`zor gelirse: − ${p+10-p%10} + ${10-p%10}`):''));c=v}return s}
/* 10^k'ya tamamlayıcı: her rakam 9'a, son (sıfır olmayan) rakam 10'a */
function comp(m,k){const s=String(m).padStart(k,'0').split('').map(Number),names=['birler','onlar','yüzler','binler','on binler'];let last=k-1;while(last>0&&s[last]===0)last--;const o=[];
  for(let i=0;i<=last;i++){const nm=names[k-1-i];o.push(i<last?st(`${nm}: ${s[i]} → 9`,9-s[i]):st(`${nm}: ${s[i]} → 10`,10-s[i]))}
  if(last<k-1)o.push(info('Sondaki 0’lar aynen kalır'));return o}

/* ============ bölümler (gezegenler) ============ */
const CHAPTERS=[
 {name:'Merkür',sub:'Temeller ve hafıza',body:'merkur',dist:'Güneşe 0,4 AU',c1:'#e3cdb8',c2:'#8a6c5a',ring:0},
 {name:'Venüs',sub:'Toplama',body:'venus',dist:'Güneşe 0,7 AU',c1:'#ffe39a',c2:'#d9902f',ring:0},
 {name:'Dünya',sub:'Çıkarma',body:'dunya',dist:'Güneşe 1 AU · ev',c1:'#7fd8ff',c2:'#1d63c9',ring:0},
 {name:'Ay',sub:'Çarpmanın temelleri',body:'ay',dist:'Dünya’dan 384.000 km',c1:'#f0f0f8',c2:'#8c8ca4',ring:0},
 {name:'Mars',sub:'Kareler',body:'mars',dist:'Güneşe 1,5 AU',c1:'#ffa071',c2:'#c2411f',ring:0},
 {name:'Jüpiter',sub:'İleri çarpma',body:'jupiter',dist:'Güneşe 5,2 AU',c1:'#f6d3a6',c2:'#c0783f',ring:0},
 {name:'Satürn',sub:'Bölme ve kesirler',body:'saturn',dist:'Güneşe 9,5 AU',c1:'#ffe9a8',c2:'#c9a04f',ring:1},
 {name:'Uranüs',sub:'Yüzde ve gerçek hayat',body:'uranus',dist:'Güneşe 19 AU',c1:'#c4fbff',c2:'#3fb0c6',ring:1}];

/* ============ üniteler ============
   gen(d): d 0 (kolay) → 1 (zor). steps: adım adım çözüm. tg: hedef saniye (zor soru için) */
const UNITS=[
/* ---------------- 0 · AY ÜSSÜ ---------------- */
{id:'hafiza',ch:0,name:'Yıldız Hafızası',sub:'Sayıyı gruplayıp canlandır',tg:0,pass:8,n:30,flash:true,noSteps:true,raw:true,
 intro:'Önce hafızanı çalıştıralım. Gökyüzündeki yıldızları tek tek sayamazsın ama takımyıldızları hatırlarsın. Sayılar da öyle!',
 fikir:`Uzun bir sayıyı rakam rakam değil, <b>ikişer gruplar</b> halinde tut: <b>4567</b> → “<b>kırk beş · altmış yedi</b>”. Dört rakam yerine iki “kelime” taşırsın.
 <ul class="rules"><li><b>Grupla:</b> 7 rakam = 4 parça (83 · 20 · 51 · 7).</li><li><b>Fısılda:</b> grupları içinden sesli tekrar et. Kulak hafızası göz hafızasından güçlüdür.</li><li><b>Tek cüzdan:</b> hesap yaparken aklında hep tek bir ara sonuç tut, eskisini sil.</li><li><b>Soldan başla:</b> cevabın büyük kısmı önce gelsin; küçük bir hata yapsan bile yakın olursun.</li></ul>`,
 neden:'Kısa süreli hafıza aynı anda yaklaşık 4 parça tutar. Rakamları gruplayınca parça sayısı yarıya iner; içinden tekrar etmek de parçaların silinmesini engeller.',
 gorsel:'Gözünü kapat ve sayıyı karanlık bir gökyüzüne neon harflerle yazılmış gibi düşün. Her grup farklı renkte parlasın: ilki pembe, ikincisi mavi, üçüncüsü sarı. Sonra o ekrana bakıp oku.',
 demo:[{big:'4567',cap:'Sayıyı bir kez gör.'},{big:'<i class="g1">45</i> <i class="g2">67</i>',cap:'İkişer grupla: “kırk beş · altmış yedi”'},
  {big:'<i class="g1">45</i> <i class="g2">67</i>',cap:'Gözünü kapat: gruplar karanlıkta neon gibi parlasın.',dark:1},
  {big:'<i class="g1">83</i> <i class="g2">20</i> <i class="g3">5</i>',cap:'Daha uzunu: 83 · 20 · 5 → üç parça.'},
  {big:'<i class="g1">83</i> <i class="g2">20</i> <i class="g3">5</i>',cap:'İçinden fısılda: “seksen üç, yirmi, beş”.',dark:1},
  {big:'1.235',cap:'Hesap yaparken ekranda tek bir <b>cüzdan</b> sayısı tut.'},
  {fly:'+ 4.000',big:'5.235',cap:'Parça gelir, cüzdana çarpar, cüzdan değişir.'},
  {fly:'+ 500',big:'5.735',cap:'Eski sayıyı unut, yalnızca cüzdana bak.'},
  {fly:'+ 67',big:'5.802',cap:'Bitti! Aklında hiçbir an iki şeyden fazlası yoktu.'}],
 gen(d){const len=3+Math.round(d*5);let s=String(R(1,9));while(s.length<len)s+=R(0,9);const g=s.match(/.{1,2}/g);
  return Q(g.map((x,i)=>`<i class="g${i%3+1}">${x}</i>`).join(' '),+s,[info('Gruplar: '+g.join(' · '))],{len})}},

{id:'tam',ch:0,name:'Tamamlayıcılar',sub:'100’e, 1.000’e ne kadar var?',tg:6,
 intro:'Uzayda her şey yuvarlak sayılara döner: 10, 100, 1.000. Bir sayının yuvarlağa ne kadar uzak olduğunu bir bakışta görmek, bütün taktiklerin temeli.',
 fikir:`Bir sayıyı 100’e ya da 1.000’e tamamlamak için: <b>her rakamı 9’a</b>, <b>son rakamı 10’a</b> tamamla.<br>368 + ? = 1.000 → 3→<b>6</b>, 6→<b>3</b>, 8→<b>2</b> → <b>632</b>.<br>Sonda 0 varsa aynen kalır: 470 → 5, 3, 0 → <b>530</b>.`,
 neden:'999’dan çıkarırken hiç elde oluşmaz; her rakam kendi başına 9’a tamamlanır. 1.000 = 999 + 1 olduğu için son rakam 9’a değil 10’a tamamlanır.',
 gorsel:'Sayıyı gör ve her rakamın altında “eşi” parlasın: 3’ün eşi 6, 6’nın eşi 3, 8’in eşi 2. Eşleri soldan sağa okuyunca cevap hazır.',
 gen(d){const s=stage(d,3),k=s+2;let m;do{m=R(k===2?11:10**(k-1)+1,10**k-1)}while(m%10===0&&Math.random()<.75);
  const T=10**k;if(s===2&&Math.random()<.5){const base=R(1,8)*T,x=base+m;return Q(`${f(x)} + ? = ${f(base+T)}`,T-m,[info(`Sadece son ${k} basamağa bak: ${f(m)}`),...comp(m,k),st('Eşleri yan yana yaz',T-m)])}
  return Q(`${f(m)} + ? = ${f(T)}`,T-m,[...comp(m,k),st('Eşleri yan yana yaz',T-m)])}},

{id:'kat',ch:0,name:'İkiye Katla, Yarıla',sub:'Roketin iki motoru',tg:7,
 intro:'İkiye katlamak ve yarılamak roketin iki motoru gibidir: ileride birçok taktik bunlarla çalışacak.',
 fikir:`<b>Soldan başla</b>: büyük parçayı önce katla, sonra küçükleri ekle.<br>2 × 386 → 600 → +160 = 760 → +12 = <b>772</b>.<br>Yarılarken de aynı: 7.436 ÷ 2 → 3.500 → +200 = 3.700 → +18 = <b>3.718</b>.`,
 neden:'Sayı, parçalarının toplamıdır; her parçayı ayrı katlarsan toplam da katlanır. Soldan başlayınca cevabın en önemli kısmı önce belli olur.',
 gorsel:'Kafandaki ekranda yalnızca biriken sonucu tut. Yeni parça gelince sonucu güncelle ve eski parçayı unut.',
 gen(d){const s=stage(d,4);const half=s>0&&Math.random()<.5;const dg=[2,3,3,4][s]+(half&&s===1?0:0);
  if(half){let n;do{n=nd(dg)}while(n%2);const ps=ch(n);let c=0;const o=ps.map((p,i)=>{const v=c+p/2;const r=i?st(`${f(c)} + ${f(p)} ÷ 2`,v):st(`${f(p)} ÷ 2`,v);c=v;return r});return Q(`${f(n)} ÷ 2`,n/2,o)}
  const n=nd(dg),ps=pv(n);let c=0;const o=ps.map((p,i)=>{const v=c+2*p;const r=i?st(`${f(c)} + ${f(p)} × 2`,v):st(`${f(p)} × 2`,v);c=v;return r});return Q(`2 × ${f(n)}`,2*n,o)}},

/* ---------------- 1 · TOPLUS ---------------- */
{id:'top_soldan',ch:1,name:'Soldan Toplama',sub:'Büyük basamaktan başla',tg:7,
 intro:'Okulda toplamayı sağdan öğrendik ama kafada soldan toplamak çok daha kolay.',
 fikir:`İlk sayıyı olduğu gibi al. İkinci sayıyı <b>basamaklarına ayır</b>, büyükten küçüğe ekle.<br>47 + 38 → 47 + 30 = <b>77</b> → 77 + 8 = <b>85</b>.<br>356 + 47 → 356 + 40 = 396 → 396 + 7 = <b>403</b>.`,
 neden:'Sağdan toplarken eldeleri aklında tutman gerekir. Soldan toplarken elde diye bir şey kalmaz; her adımda tek bir sayı tutarsın.',
 gorsel:'İlk sayı kafandaki ekranda büyükçe dursun. İkinci sayının parçaları sırayla gelip ona çarpsın; her çarpışmada ekrandaki sayı değişir.',
 gen(d){const s=stage(d,3),[x,y]=[[2,2],[3,2],[3,3]][s],a=nd(x),b=nd(y);return Q(`${f(a)} + ${f(b)}`,a+b,cumul(a,pv(b),'+'))}},

{id:'top_cuzdan',ch:1,name:'Cüzdan Yöntemi',sub:'1.235 + 4.567 gibi büyük toplamlar',tg:13,
 intro:'1.235 + 4.567 gibi büyük toplamlar için hafızanı yormayan yöntem: cüzdan.',
 fikir:`Birinci sayı senin <b>cüzdanın</b>. İkinci sayıyı üç parçaya böl: <b>binler, yüzler, son iki basamak</b>.<br>1.235 + 4.567 → +4.000 = 5.235 → +500 = 5.735 → +67 = <b>5.802</b>.<br>Her an aklında sadece cüzdan ve sıradaki parça var.`,
 neden:'Hafıza aynı anda birkaç parça tutabilir. Cüzdan yönteminde eski ara sonuçları atarsın; aklında hep iki şey kalır: cüzdan ve eklenecek parça.',
 gorsel:'Cüzdanı ekranın ortasında büyük ve parlak gör. Eklenecek parçayı küçük bir kuyruklu yıldız gibi düşün: gelir, cüzdana çarpar, cüzdan yeni sayıya dönüşür.',
 gen(d){const s=stage(d,3),[x,y]=[[3,3],[4,3],[4,4]][s],a=nd(x),b=nd(y);return Q(`${f(a)} + ${f(b)}`,a+b,cumul(a,ch(b),'+'))}},

{id:'top_yuvarla',ch:1,name:'Yuvarla ve Düzelt',sub:'+198 = +200 − 2',tg:7,
 intro:'198 eklemek mi? 200 ekle, 2 geri al. Uzay mühendislerinin favori hilesi!',
 fikir:`Sonu 7, 8, 9 ile biten sayıyı en yakın yuvarlak sayıya çevir, ekle, fazlayı geri çıkar.<br>47 + 29 → 47 + 30 = 77 → 77 − 1 = <b>76</b>.<br>356 + 198 → 356 + 200 = 556 → 556 − 2 = <b>554</b>.`,
 neden:'198 = 200 − 2. Yuvarlak sayı eklemek tek bir basamağı değiştirir, küçük düzeltme de kolaydır.',
 gorsel:'Önce yuvarlak sayıyla büyük bir zıplama yap, sonra küçük bir adım geri at. Ekranda bir ok ileri fırlar, sonra biraz geri döner.',
 gen(d){const s=stage(d,3),base=10**(s+1),j=R(1,s+2),k=R(1,s?5:8),K=k*base,b=K-j,a=nd(s+2);
  return Q(`${f(a)} + ${f(b)}`,a+b,[info(`${f(b)} = ${f(K)} − ${j}`),st(`${f(a)} + ${f(K)}`,a+K),st(`${f(a+K)} − ${j}`,a+b)])}},

{id:'top_liste',ch:1,name:'Dost Sayılar',sub:'Uzun listeyi eşleştirerek topla',tg:10,
 intro:'Uzun bir listeyi toplarken sırayla gitme: önce dostları bul!',
 fikir:`Toplamı 10 (ya da 100) eden sayılar <b>dost sayılardır</b>: 7+3, 6+4, 35+65. Listede önce dostları eşleştir, sonra kalanı ekle.<br>7 + 4 + 3 + 6 + 5 → (7+3) + (4+6) + 5 = <b>25</b>.`,
 neden:'Toplamanın sırası sonucu değiştirmez. Yuvarlak sayıları toplamak, rastgele sayıları toplamaktan çok daha kolaydır.',
 gorsel:'Dost sayıları birbirine bağlayan parlak bir çizgi düşün. Her çift bir “10 yıldızına” dönüşür; sonunda yıldızları say ve kalanı ekle.',
 gen(d){const s=stage(d,3),T=s===2?100:10,np=s===0?2:3-(s===2?1:0)+(s===2&&d>.85?1:0);const pairs=[];for(let i=0;i<np;i++){const x=T===10?R(1,9):R(11,89);pairs.push([x,T-x])}
  const left=T===10?R(1,9):R(11,89),list=shuffle(pairs.flat().concat(left));
  return Q(list.map(f).join(' + '),T*np+left,[...pairs.map(([x,y])=>st(`Dost çift: ${x} + ${y}`,T)),st(`${np} çift → ${np} × ${T}`,np*T),st(`${f(np*T)} + ${left}`,np*T+left)],{small:1})}},

/* ---------------- 2 · EKSION ---------------- */
{id:'cik_yuvarla',ch:2,name:'Yuvarla ve Düzelt (Çıkarma)',sub:'−29 = −30 + 1',tg:7,
 intro:'Çıkarmada da aynı hile: yuvarla, çıkar, düzelt. Tek fark: düzeltme ters yöne.',
 fikir:`83 − 29 → 83 − 30 = 53 → 1 fazla çıkardın, geri ekle: <b>54</b>.<br>532 − 198 → 532 − 200 = 332 → 332 + 2 = <b>334</b>.<br>Dikkat: çıkarmada düzeltme <b>ekleme</b> olur, çünkü fazladan çıkardın.`,
 neden:'29 = 30 − 1. 30 çıkarınca 1 fazla çıkarmış olursun; o 1’i geri vermen gerekir.',
 gorsel:'Büyük bir adım geri at (yuvarlak sayı), sonra küçük bir adım ileri dön.',
 gen(d){const s=stage(d,3),base=10**(s+1),j=R(1,s+2),k=R(1,s?5:7),K=k*base,b=K-j,a=R(K+5,10**(s+2)-1);
  return Q(`${f(a)} − ${f(b)}`,a-b,[info(`${f(b)} = ${f(K)} − ${j}`),st(`${f(a)} − ${f(K)}`,a-K),st(`${f(a-K)} + ${j}`,a-b)])}},

{id:'cik_tamamla',ch:2,name:'Yukarı Say',sub:'Kasiyer yöntemi',tg:8,
 intro:'Kasiyerler böyle yapar: çıkarmak yerine küçük sayıdan büyüğe doğru yukarı sayarlar.',
 fikir:`Birbirine yakın iki sayının farkını bulmak için küçük sayıdan büyüğe <b>atla</b>: önce en yakın yuvarlak sayıya, sonra hedefe.<br>512 − 486 → 486’dan 500’e <b>14</b>, 500’den 512’ye <b>12</b> → 14 + 12 = <b>26</b>.<br>2.003 − 1.867 → 1.867’den 2.000’e <b>133</b>, sonra <b>3</b> → <b>136</b>.`,
 neden:'Fark, iki sayı arasındaki mesafedir. Yuvarlak bir durakta mola vermek, mesafeyi iki kolay parçaya böler.',
 gorsel:'Bir sayı doğrusu düşün. Roketin küçük sayıdan kalkıyor, yuvarlak sayıda yakıt alıyor, sonra hedefe iniyor. İki uçuşun uzunluğunu topla.',
 gen(d){const s=stage(d,3);let a,b,r;
  if(s===0){do{b=R(12,88)}while(b%10===0);r=Math.ceil(b/10)*10;a=r+R(1,Math.min(19,99-r))}
  else if(s===1){r=R(2,9)*100;b=r-R(3,60);a=r+R(1,60)}else{r=R(2,9)*1000;b=r-R(15,250);a=r+R(1,150)}
  return Q(`${f(a)} − ${f(b)}`,a-b,[st(`${f(b)} → ${f(r)}`,r-b,'yuvarlak durağa kaç var?'),st(`${f(r)} → ${f(a)}`,a-r),st(`${r-b} + ${a-r}`,a-b)])}},

{id:'cik_9lar',ch:2,name:'Yuvarlaktan Çıkar',sub:'Para üstünü saymadan bil',tg:8,
 intro:'100 TL verdin, 37 TL tuttu. Para üstünü saymadan bil!',
 fikir:`Yuvarlak bir sayıdan çıkarırken <b>9’lar ve 10 kuralını</b> kullan: her rakamı 9’a, son rakamı 10’a tamamla.<br>1.000 − 368 = <b>632</b>.<br>5.000 − 1.368 ise iki parça: 5.000 − 2.000 = 3.000 ve 1.000 − 368 = 632 → <b>3.632</b>.`,
 neden:'Yuvarlak sayıdan çıkarmak tamamlayıcıyı bulmakla aynıdır; hiç elde ya da borç oluşmaz.',
 gorsel:'Rakamları tek tek gör ve her birinin altında “eşi” parlasın. Cevap, eşlerin dizisidir.',
 gen(d){const s=stage(d,3);
  if(s<2){const k=s+2,T=10**k;let m;do{m=R(k===2?11:101,T-1)}while(m%10===0&&Math.random()<.7);
   const qq=Math.random()<.4?`<small>Para üstü:</small> ${f(T)} TL verdin, hesap ${f(m)} TL`:`${f(T)} − ${f(m)}`;
   return Q(qq,T-m,[...comp(m,k),st('Eşleri yan yana yaz',T-m)],{small:qq.includes('TL')?1:0})}
  const K=R(3,9)*1000;let m;do{m=R(1001,K-1001)}while(m%1000===0);const th=Math.floor(m/1000)*1000,r=m-th,big=K-th-1000;
  return Q(`${f(K)} − ${f(m)}`,K-m,[info(`İki parça: (${f(K)} − ${f(th+1000)}) + (1.000 − ${r})`),st(`${f(K)} − ${f(th+1000)}`,big),...comp(r,3),st(`1.000 − ${r}`,1000-r),st(`${f(big)} + ${1000-r}`,K-m)])}},

{id:'cik_cuzdan',ch:2,name:'Cüzdandan Harca',sub:'Büyük çıkarmalar',tg:13,
 intro:'Büyük çıkarmalarda da cüzdan yöntemi işe yarar: cüzdandan parça parça harca.',
 fikir:`Büyük sayı cüzdanın. Küçük sayıyı <b>binler, yüzler, son iki basamak</b> diye böl ve sırayla çıkar.<br>5.234 − 1.879 → −1.000 = 4.234 → −800 = 3.434 → −79 = <b>3.355</b>.<br>İpucu: −79 zor gelirse −80 yap, 1 geri ekle.`,
 neden:'Toplamadaki gibi: aklında hep cüzdan ve sıradaki parça olur, eski sayıları unutursun.',
 gorsel:'Cüzdandaki sayı her harcamada küçülür. Ekranda sadece cüzdanı gör.',
 gen(d){const s=stage(d,3),[x,y]=[[3,2],[3,3],[4,4]][s];let a=nd(x),b=nd(y);if(b>a)[a,b]=[b,a];if(a===b)a+=R(11,99);return Q(`${f(a)} − ${f(b)}`,a-b,cumul(a,ch(b),'−'))}},

/* ---------------- 3 · ÇARPANYA ---------------- */
{id:'x5',ch:3,name:'×5, ×25, ×50',sub:'10 ve 100’ün kılık değiştirmiş hali',tg:7,
 intro:'5, 25 ve 50 gizli kahramanlardır: aslında 10 ve 100’ün kılık değiştirmiş halleri.',
 fikir:`<b>×5</b> = ×10, sonra yarıla. 48 × 5 → 480 ÷ 2 = <b>240</b>.<br><b>×50</b> = ×100, sonra yarıla.<br><b>×25</b> = ×100, sonra 4’e böl (iki kez yarıla). 36 × 25 → 3.600 ÷ 4 = <b>900</b>.<br><b>÷5</b> = ×2, sonra ÷10. 85 ÷ 5 → 170 ÷ 10 = <b>17</b>.<br><b>÷25</b> = ×4, sonra ÷100.`,
 neden:'5 = 10 ÷ 2 ve 25 = 100 ÷ 4. Sıfır eklemek ve yarılamak, 5 ile çarpmaktan çok daha kolaydır.',
 gorsel:'Sayının sonuna parlayan sıfırlar eklendiğini gör, sonra sayının ikiye (ya da dörde) bölündüğünü düşün.',
 gen(d){let s=stage(d,5);if(s&&Math.random()<.25)s=R(0,s-1);
  if(s===0||s===1&&Math.random()<.5){const a=s?R(102,998):R(12,98);return Q(`${f(a)} × 5`,a*5,[st(`${f(a)} × 10`,a*10),st(`${f(a*10)} ÷ 2`,a*5)])}
  if(s===1){const a=R(12,98);return Q(`${a} × 50`,a*50,[st(`${a} × 100`,a*100),st(`${f(a*100)} ÷ 2`,a*50)])}
  if(s<4){const a=s===2?4*R(3,30):R(12,99);return Q(`${a} × 25`,a*25,[st(`${a} × 100`,a*100),st(`${f(a*100)} ÷ 4`,a*25,'÷4 = iki kez yarıla')])}
  if(Math.random()<.5){const q=R(12,199),n=q*5;return Q(`${f(n)} ÷ 5`,q,[st(`${f(n)} × 2`,n*2),st(`${f(n*2)} ÷ 10`,q)])}
  const q=R(4,99),n=q*25;return Q(`${f(n)} ÷ 25`,q,[st(`${f(n)} × 4`,n*4),st(`${f(n*4)} ÷ 100`,q)])}},

{id:'x9',ch:3,name:'×9, ×99, ×101',sub:'Yuvarlağın bir eksiği, bir fazlası',tg:8,
 intro:'9 ve 99, yuvarlak sayıların bir eksiğidir. O yüzden çok kolaydırlar.',
 fikir:`<b>×9</b> = ×10, sonra sayının kendisini çıkar. 47 × 9 → 470 − 47 = <b>423</b>.<br><b>×99</b> = ×100, sonra kendisini çıkar. 34 × 99 → 3.400 − 34 = <b>3.366</b>.<br><b>×101</b> = ×100, sonra kendisini ekle. 34 × 101 → 3.400 + 34 = <b>3.434</b>.`,
 neden:'9 = 10 − 1, 99 = 100 − 1, 101 = 100 + 1. Çarpma dağılır: 47 × (10 − 1) = 470 − 47.',
 gorsel:'Önce sayıya sıfırlar ekleyip büyüt, sonra sayının kendisini ondan kopar ya da ona yapıştır.',
 gen(d){const s=stage(d,3);let a,m;if(s===0){a=R(12,99);m=9}else if(s===1){if(Math.random()<.5){a=R(102,999);m=9}else{a=R(12,99);m=99}}else{m=pick([99,101,99]);a=Math.random()<.5?R(12,99):R(102,499)}
  const B=m===9?10:100,op=m===101?'+':'−';return Q(`${f(a)} × ${m}`,a*m,[st(`${f(a)} × ${B}`,a*B),st(`${f(a*B)} ${op} ${f(a)}`,a*m)])}},

{id:'x11',ch:3,name:'×11 Sihri',sub:'Rakamları aç, ortaya toplamı koy',tg:7,
 intro:'11 ile çarpmanın büyülü bir kestirmesi var: rakamları iki yana aç, ortaya toplamlarını koy.',
 fikir:`İki basamaklı sayıyı 11 ile çarparken rakamları ayır, <b>ortaya toplamlarını</b> yaz.<br>23 × 11 → 2 | 2+3 | 3 → <b>253</b>.<br>Toplam 10 veya fazlaysa 1’i sola ekle: 57 × 11 → 5 | 12 | 7 → <b>627</b>.<br>Üç basamaklıda komşuları topla: 342 × 11 → 3 | 3+4 | 4+2 | 2 → <b>3.762</b>.`,
 neden:'11 = 10 + 1. 23 × 11 = 230 + 23; rakamlar bir basamak kayarak üst üste gelir, ortadakiler toplanır.',
 gorsel:'Sayının rakamlarının iki yana açıldığını, aradaki boşluğa da toplamlarının parlayarak oturduğunu gör.',
 gen(d){const s=stage(d,3);
  if(s<2){let t,u;do{t=R(1,9);u=R(1,9)}while(s===0?t+u>9:t+u<10);const a=10*t+u,sm=t+u;
   return Q(`${a} × 11`,a*11,[st(`${t} + ${u}`,sm),st(sm<10?`${t} | ${sm} | ${u}`:`${t}+1 | ${sm%10} | ${u}`,a*11,sm<10?'toplamı ortaya yaz':'10’u geçti: 1’i sola ekle')])}
  const a=R(102,989),x=Math.floor(a/100),y=Math.floor(a/10)%10,z=a%10;
  return Q(`${a} × 11`,a*11,[st(`${x} + ${y}`,x+y),st(`${y} + ${z}`,y+z),st(`${x} | ${x+y} | ${y+z} | ${z}`,a*11,'10’u geçenlerin 1’ini sola ekle')])}},

{id:'x2x1',ch:3,name:'Parçala ve Çarp',sub:'47 × 6 = 240 + 42',tg:7,
 intro:'Her çarpmanın en sağlam yolu: parçala, çarp, birleştir.',
 fikir:`İki basamaklı sayıyı <b>onlar ve birler</b> diye ayır, ikisini ayrı çarp, topla. Yine soldan başla!<br>47 × 6 → 40 × 6 = 240 → 7 × 6 = 42 → 240 + 42 = <b>282</b>.`,
 neden:'Dağılma özelliği: (40 + 7) × 6 = 40 × 6 + 7 × 6. Büyük parça önce gelince cevabın başı hemen belli olur.',
 gorsel:'240’ı cüzdana koy, 42’yi gelen parça olarak düşün. Çarpım tablosu sonucu gelir gelmez cüzdana ekle.',
 gen(d){const s=stage(d,3);let a;do{a=[R(12,49),R(21,99),R(51,99)][s]}while(a%10===0);const b=[R(2,5),R(3,9),R(6,9)][s],t=a-a%10,u=a%10;
  return Q(`${a} × ${b}`,a*b,[st(`${t} × ${b}`,t*b),st(`${u} × ${b}`,u*b),st(`${f(t*b)} + ${u*b}`,a*b)])}},

{id:'x_yuvarla',ch:3,name:'Yuvarla ve Çarp',sub:'49 × 6 = 300 − 6',tg:7,
 intro:'49 × 6 zor mu? 50 × 6 çok kolay. Sonra bir tane 6’yı geri al.',
 fikir:`Sonu 8 veya 9 olan sayıyı yuvarla, çarp, fazlayı çıkar.<br>49 × 6 → 50 × 6 = 300 → 1 × 6 = 6 fazla → <b>294</b>.<br>198 × 4 → 200 × 4 = 800 → 2 × 4 = 8 fazla → <b>792</b>.`,
 neden:'49 = 50 − 1, o yüzden 49 × 6 = 300 − 6.',
 gorsel:'Önce büyük, yuvarlak sonucu ekranda gör; sonra küçük bir parçanın ondan koptuğunu düşün.',
 gen(d){const s=stage(d,3),b=R(s?3:2,9);let K,j;if(s<2){K=R(2,9)*10;j=R(1,s+1)}else{K=R(1,9)*100;j=R(1,4)}const a=K-j;
  return Q(`${f(a)} × ${b}`,a*b,[st(`${f(K)} × ${b}`,K*b),st(`${j} × ${b}`,j*b,'bu kadar fazla çarptın'),st(`${f(K*b)} − ${j*b}`,a*b)])}},

{id:'x3x1',ch:3,name:'Üç Basamak × Bir',sub:'Çarpımda cüzdan',tg:13,
 intro:'Üç basamaklı × tek basamaklı: cüzdan yöntemi çarpmada da işe yarar.',
 fikir:`Sayıyı <b>yüzler, onlar, birler</b> diye böl; her parçayı çarpıp cüzdana ekle.<br>347 × 7 → 300 × 7 = 2.100 → + 40 × 7 = 2.380 → + 7 × 7 = <b>2.429</b>.`,
 neden:'Yine dağılma özelliği. Her adımda sadece bir çarpım tablosu sonucu ve cüzdan var.',
 gorsel:'Cüzdan büyür: 2.100… 2.380… 2.429. Her parça gelince sadece cüzdanı güncelle, gerisini bırak.',
 gen(d){const s=stage(d,3),a=[R(101,299),R(201,699),R(301,999)][s],b=[R(2,5),R(3,8),R(6,9)][s];let c=0;
  const o=pv(a).map((p,i)=>{const v=c+p*b,r=i?st(`${f(c)} + ${p} × ${b}`,v):st(`${p} × ${b}`,v);c=v;return r});return Q(`${a} × ${b}`,a*b,o)}},

{id:'yarila',ch:3,name:'Yarıla ve Katla',sub:'16 × 35 = 8 × 70',tg:8,
 intro:'Bir sayıyı yarıla, diğerini ikiye katla: sonuç değişmez ama işlem çok kolaylaşır.',
 fikir:`Çift sayıyı yarıla, 5 ile biten sayıyı ikiye katla.<br>16 × 35 → 8 × 70 = <b>560</b>.<br>Gerekirse tekrarla: 24 × 25 → 12 × 50 → 6 × 100 = <b>600</b>.`,
 neden:'(a ÷ 2) × (b × 2) = a × b. 5 ile biten sayı ikiye katlanınca 0 ile biter ve çarpma tek basamağa iner.',
 gorsel:'İki sayıyı bir terazinin iki kefesi gibi düşün: biri küçülürken diğeri büyür, terazi hep dengede kalır.',
 gen(d){const s=stage(d,3);let a,b;if(s===0){b=pick([15,25,35,45]);a=2*R(3,9)}else if(s===1){b=pick([15,35,45,55,65,75,85,95]);a=2*R(5,24)}else{b=pick([25,75,125,35,45,15]);a=4*R(3,12)}
  const A=a,B=b,o=[];let it=0;while(a%2===0&&(b%10!==0||b%100===50)&&it<3){o.push(st(`${a} ÷ 2`,a/2),st(`${b} × 2`,b*2));a/=2;b*=2;it++}
  o.push(st(`${a} × ${f(b)}`,a*b));return Q(Math.random()<.5?`${A} × ${B}`:`${B} × ${A}`,A*B,o)}},

/* ---------------- 4 · KAREZYA ---------------- */
{id:'kare5',ch:4,name:'5 ile Biten Kareler',sub:'35² = 1.225',tg:6,
 intro:'35², 65², 85²… 5 ile biten her sayının karesini bir saniyede söyleyebilirsin.',
 fikir:`Sondaki 5’i at, kalan sayıyı <b>bir fazlasıyla çarp</b>, sonuna <b>25</b> yaz.<br>35² → 3 × 4 = 12 → <b>1.225</b>.<br>115² → 11 × 12 = 132 → <b>13.225</b>.<br>Ondalıkta da çalışır: 6,5² → 6 × 7 = 42 → <b>42,25</b>.`,
 neden:'(10a + 5)² = 100 × a × (a + 1) + 25. Yani baş kısım a × (a + 1), son kısım hep 25.',
 gorsel:'Ekranda önce sonu gör: 25 hep sabit ve parlıyor. Önüne sadece küçük bir çarpım yerleştiriyorsun.',
 gen(d){const s=stage(d,3);if(s>0&&Math.random()<.35){const t=R(2,s===1?9:15),a=t+.5;return Q(sq(a),a*a,[st(`${t} × ${t+1}`,t*(t+1)),st('Sonuna ,25 ekle',a*a)])}
  const t=s===0?R(1,9):s===1?R(5,12):R(10,19),a=10*t+5;return Q(sq(a),a*a,[st(`${t} × ${t+1}`,t*(t+1)),st('Sonuna 25 ekle',a*a)])}},

{id:'kare50',ch:4,name:'50 Civarı Kareler',sub:'53² = 2.809',tg:8,
 intro:'41 ile 59 arasındaki kareler için özel bir kestirme var: 25’ten başla.',
 fikir:`50’nin üstündeyse: <b>25 + fark</b> baş kısım, <b>fark²</b> son iki basamak.<br>53² → 25 + 3 = 28 | 3² = 09 → <b>2.809</b>.<br>50’nin altındaysa: <b>25 − fark</b> | fark².<br>47² → 25 − 3 = 22 | 09 → <b>2.209</b>.`,
 neden:'(50 + d)² = 2.500 + 100 × d + d² = 100 × (25 + d) + d².',
 gorsel:'Ekranda 25 dursun. Fark kadar yukarı ya da aşağı kaysın, sağına da küçük kare iki basamak olarak yapışsın.',
 gen(d){const s=stage(d,3),dd=R(1,9),up=s===0?true:s===1?false:Math.random()<.5,a=up?50+dd:50-dd,h=up?25+dd:25-dd;
  return Q(sq(a),a*a,[st(`25 ${up?'+':'−'} ${dd}`,h,'baş kısım'),st(`${dd}²`,dd*dd,'son iki basamak (tek haneliyse başına 0)'),st(`${h} | ${pad2(dd*dd)}`,a*a)])}},

{id:'kare_kaydir',ch:4,name:'Her Sayının Karesi',sub:'43² = 40 × 46 + 9',tg:13,
 intro:'43²’yi çarpmadan bulabilirsin: sayıyı yuvarla, diğerini ters yöne kaydır.',
 fikir:`Sayıyı en yakın onluğa kaydır, aynı miktarı ters yöne de kaydır, ikisini çarp, sonra <b>kaydırma miktarının karesini</b> ekle.<br>43² → 40 × 46 = 1.840 → + 3² = 9 → <b>1.849</b>.<br>97² → 100 × 94 = 9.400 → + 9 → <b>9.409</b>.`,
 neden:'(a − d)(a + d) = a² − d². Bunu ters çevirirsen: a² = (a − d)(a + d) + d².',
 gorsel:'Sayıyı bir lastik gibi düşün: bir ucu yuvarlak sayıya çekilir, diğer ucu aynı kadar uzar. Sonunda küçük kareyi (9, 16…) eklemeyi unutma.',
 gen(d){const s=stage(d,3);let a,r;if(s===0){r=R(2,9)*10;a=r+pick([-2,-1,1,2])}else if(s===1){do{a=R(12,98)}while(a%5===0);r=Math.round(a/10)*10}else{r=R(1,3)*100;a=r+pick([-1,1])*R(1,9)}
  const dd=Math.abs(a-r),o=a>r?a+dd:a-dd;
  return Q(sq(a),a*a,[info(`${a} → ${r} (${dd} kaydır), diğeri ters yöne → ${o}`),st(`${r} × ${o}`,r*o),st(`${dd}²`,dd*dd),st(`${f(r*o)} + ${dd*dd}`,a*a)])}},

/* ---------------- 5 · USTALAR KUŞAĞI ---------------- */
{id:'ayni10',ch:5,name:'Onlar Aynı, Birler 10',sub:'43 × 47 = 2.021',tg:7,
 intro:'43 × 47 gibi çarpımlarda gizli bir desen var: onlar basamağı aynı, birlerin toplamı 10.',
 fikir:`Onlar aynı ve birlerin toplamı 10 ise: <b>onlar × (onlar + 1)</b> baş kısım, <b>birlerin çarpımı</b> son iki basamak.<br>43 × 47 → 4 × 5 = 20 | 3 × 7 = 21 → <b>2.021</b>.<br>81 × 89 → 8 × 9 = 72 | 1 × 9 = 09 → <b>7.209</b>.`,
 neden:'5 ile biten karenin genel halidir: (10a + b)(10a + 10 − b) = 100 × a(a + 1) + b(10 − b).',
 gorsel:'İki sayının birlerini bir köprü gibi gör: toplamları 10 ise köprü kurulur ve kestirme açılır.',
 gen(d){const s=stage(d,3),t=[R(1,5),R(5,9),R(10,19)][s];let u;do{u=R(1,9)}while(u===5&&Math.random()<.7);const a=10*t+u,b=10*t+10-u;
  return Q(`${a} × ${b}`,a*b,[st(`${t} × ${t+1}`,t*(t+1),'baş kısım'),st(`${u} × ${10-u}`,u*(10-u),'son iki basamak (tek haneliyse başına 0)'),st(`${t*(t+1)} | ${pad2(u*(10-u))}`,a*b)])}},

{id:'fark',ch:5,name:'Fark Kareler',sub:'47 × 53 = 50² − 3²',tg:9,
 intro:'47 × 53: ikisi de 50’nin iki yanında. Bu simetri işlemi çok kolaylaştırır.',
 fikir:`İki sayı bir yuvarlak sayıya <b>eşit uzaklıktaysa</b>: o sayının karesinden uzaklığın karesini çıkar.<br>47 × 53 → 50² − 3² = 2.500 − 9 = <b>2.491</b>.<br>32 × 38 → 35² − 3² = 1.225 − 9 = <b>1.216</b>.`,
 neden:'(a − b)(a + b) = a² − b². Ortadaki sayının karesi genelde kolaydır (yuvarlak ya da 5 ile biten).',
 gorsel:'İki sayıyı bir tahterevallinin iki ucu gibi gör; destek noktası ortadaki yuvarlak sayı. Onun karesini al, küçük bir parça çıkar.',
 gen(d){const s=stage(d,3);let m,b;if(s===0){m=R(2,9)*10;b=R(1,3)}else if(s===1){m=R(2,9)*10;b=R(1,9)}else if(Math.random()<.5){m=R(1,9)*10+5;b=R(1,4)}else{m=R(1,3)*100;b=R(1,9)}
  const x=m-b,y=m+b;return Q(`${x} × ${y}`,x*y,[info(`İkisi de ${m}’e ${b} uzak`),st(`${m}²`,m*m),st(`${b}²`,b*b),st(`${f(m*m)} − ${b*b}`,x*y)])}},

{id:'yuz',ch:5,name:'100’e Yakın Sayılar',sub:'99 × 102, 97 × 94',tg:9,
 intro:'İşte senin örneğin: 99 × 102. Bu ünitenin sonunda bunu gerçek hayatta saniyeler içinde yapacaksın.',
 fikir:`Her sayının 100’e <b>uzaklığını</b> bul.<br><b>İkisi de altında:</b> 97 × 94 → eksikler 3 ve 6 → 97 − 6 = 91 | 3 × 6 = 18 → <b>9.118</b>.<br><b>İkisi de üstünde:</b> 103 × 104 → 103 + 4 = 107 | 3 × 4 = 12 → <b>10.712</b>.<br><b>Biri altında biri üstünde:</b> 99 × 102 → 99 + 2 = 101 → 10.100, sonra 1 × 2 = 2 çıkar → <b>10.098</b>.`,
 neden:'(100 − a)(100 − b) = 100 × (100 − a − b) + a × b. Baş kısım çapraz farktan, son iki basamak eksiklerin çarpımından gelir.',
 gorsel:'Her sayının yanında küçük bir “eksik” ya da “fazla” etiketi parlasın. Etiketler çapraz uzanır (baş kısım), sonra birbiriyle çarpılır (son kısım).',
 gen(d){let s=stage(d,4);if(s===3&&Math.random()<.35)s=R(0,2);let x,y;
  if(s===2){do{x=R(2,15);y=R(2,12)}while(x*y>=100)}else{x=R(1,9);y=R(1,9)}
  if(s===0||s===2){const a=100-x,b=100-y;return Q(`${a} × ${b}`,a*b,[info(`100’e eksikler: ${x} ve ${y}`),st(`${a} − ${y}`,a-y,'baş kısım'),st(`${x} × ${y}`,x*y,'son iki basamak (tek haneliyse başına 0)'),st(`${a-y} | ${pad2(x*y)}`,a*b)])}
  if(s===1){const a=100+x,b=100+y;return Q(`${a} × ${b}`,a*b,[info(`100’ün fazlaları: ${x} ve ${y}`),st(`${a} + ${y}`,a+y,'baş kısım'),st(`${x} × ${y}`,x*y,'son iki basamak (tek haneliyse başına 0)'),st(`${a+y} | ${pad2(x*y)}`,a*b)])}
  const a=100-x,b=100+y,sw=Math.random()<.5;return Q(sw?`${b} × ${a}`:`${a} × ${b}`,a*b,[info(`${a}: ${x} eksik, ${b}: ${y} fazla`),st(`${a} + ${y}`,a+y),st(`${a+y} × 100`,(a+y)*100),st(`${x} × ${y}`,x*y,'bunu çıkar'),st(`${f((a+y)*100)} − ${x*y}`,a*b)])}},

{id:'x2x2',ch:5,name:'İki Basamaklı Çarpma',sub:'Son büyük patron: 47 × 23',tg:22,
 intro:'Son büyük patron: herhangi iki basamaklı iki sayıyı çarpmak. Artık bütün aletler elinde.',
 fikir:`Bir sayıyı olduğu gibi tut, diğerini <b>onlar ve birler</b> diye böl.<br>47 × 23 → 47 × 20 = 940 → 47 × 3 = 141 → 940 + 141 = <b>1.081</b>.<br>Sonu 8 veya 9 ise yuvarla: 47 × 29 → 47 × 30 = 1.410 → − 47 = <b>1.363</b>.<br>Önce özel bir taktik var mı diye bak: 100’e yakın mı, fark kare mi, 5 ile mi bitiyor?`,
 neden:'Her şey dağılma özelliğine dayanır: 47 × 23 = 47 × 20 + 47 × 3. 47 × 20 da aslında 47 × 2 ve bir sıfır.',
 gorsel:'İlk çarpımı (940) cüzdana koy ve sıkı tut. İkinci çarpımı hesaplarken cüzdanı içinden fısıldamaya devam et.',
 gen(d){const s=stage(d,3);let a=[R(12,49),R(21,79),R(31,99)][s],b;do{b=[R(12,29),R(13,49),R(31,99)][s]}while(b%10===0);if(a%10===0)a++;
  if(b%10>=8){const B=b+10-b%10,j=B-b;return Q(`${a} × ${b}`,a*b,[info(`${b} = ${B} − ${j}`),st(`${a} × ${B}`,a*B,`${a} × ${B/10}, sonra bir sıfır`),st(`${a} × ${j}`,a*j),st(`${f(a*B)} − ${a*j}`,a*b)])}
  const u=b%10,T=b-u;return Q(`${a} × ${b}`,a*b,[st(`${a} × ${T}`,a*T,`${a} × ${T/10}, sonra bir sıfır`),st(`${a} × ${u}`,a*u),st(`${f(a*T)} + ${a*u}`,a*b)])}},

/* ---------------- 6 · BÖLÜMİA ---------------- */
{id:'bol1',ch:6,name:'Kısa Bölme',sub:'852 ÷ 4 = 200 + 13',tg:10,
 intro:'Bölme, çarpmanın tersidir. Tersten düşünmeyi öğrenince bölme de kolaylaşır.',
 fikir:`Bölüneni, bölenin <b>kolay katlarına</b> ayır; her parçayı ayrı böl, sonuçları topla.<br>852 ÷ 4 → 800 + 52 → 800 ÷ 4 = 200, 52 ÷ 4 = 13 → <b>213</b>.<br>Tersten düşün: “4 kere kaç 52 eder?”`,
 neden:'Bölme de dağılır: (800 + 52) ÷ 4 = 800 ÷ 4 + 52 ÷ 4.',
 gorsel:'Sayıyı bir pasta gibi kes: büyük dilim kolay bölünsün, küçük dilim çarpım tablosundan çıksın.',
 gen(d){const s=stage(d,3),b=[R(2,5),R(3,9),R(4,9)][s],q=[R(11,40),R(21,99),R(101,499)][s],n=b*q,qh=q>=100?Math.floor(q/100)*100:Math.floor(q/10)*10,ql=q-qh;
  const o=[info(ql?`${f(n)} = ${f(b*qh)} + ${f(b*ql)}`:`${f(n)} = ${b} × ${qh}`),st(`${f(b*qh)} ÷ ${b}`,qh)];if(ql)o.push(st(`${f(b*ql)} ÷ ${b}`,ql),st(`${qh} + ${ql}`,q));return Q(`${f(n)} ÷ ${b}`,q,o)}},

{id:'bol_carpan',ch:6,name:'Adım Adım Bölme',sub:'÷12 = ÷4, sonra ÷3',tg:10,
 intro:'÷12 zor görünür ama aslında ÷4 ve ÷3 demektir.',
 fikir:`Büyük böleni <b>çarpanlarına</b> ayır, sırayla böl.<br>432 ÷ 12 → ÷ 4 = 108 → ÷ 3 = <b>36</b>.<br>÷16 = ÷4, sonra ÷4. ÷15 = ÷5, sonra ÷3.`,
 neden:'12 = 4 × 3. Önce 4’e, sonra 3’e bölmek, 12’ye bölmekle aynıdır.',
 gorsel:'Sayının iki kapıdan geçtiğini düşün: her kapıda biraz küçülür.',
 gen(d){const s=stage(d,3),L=[[12,4,3],[15,5,3],[14,2,7],[18,2,9],[16,4,4],[24,8,3],[36,4,9],[45,5,9],[35,5,7],[48,8,6]],[D,p1,p2]=pick(L.slice(0,[4,7,10][s])),q=[R(11,30),R(15,60),R(21,99)][s],n=D*q;
  return Q(`${f(n)} ÷ ${D}`,q,[info(`${D} = ${p1} × ${p2}`),st(`${f(n)} ÷ ${p1}`,n/p1),st(`${f(n/p1)} ÷ ${p2}`,q)])}},

{id:'kesir',ch:6,name:'Kesir Çapaları',sub:'1/8 = %12,5',tg:7,
 intro:'Hesaplarda en çok şu kesirler çıkar: yarım, çeyrek, beşte bir, sekizde bir. Yüzde karşılıklarını ezbere bil.',
 fikir:`Çapaları ezberle: <b>1/2 = %50</b>, <b>1/4 = %25</b>, <b>1/5 = %20</b>, <b>1/8 = %12,5</b>, <b>1/3 ≈ %33,3</b>.<br>Diğerleri çapanın katı: 3/8 → 3 × 12,5 = <b>%37,5</b>.<br>Bir sayının kesri: 240’ın 3/8’i → 240 ÷ 8 = 30 → × 3 = <b>90</b>.`,
 neden:'Kesir bir bölmedir: 3/8 = 3 × (1/8). Çapayı bilirsen gerisi tek bir çarpma.',
 gorsel:'Bir pizza düşün: 8 dilim, her dilim %12,5. Kaç dilim aldıysan o kadar çapa topla.',
 gen(d){const s=stage(d,3);if(s<2){const den=pick(s?[8,20,25,4,8]:[2,4,5,10]);let k;do{k=R(1,den-1)}while(den>2&&k===den/2&&Math.random()<.6);const one=100/den;
   return Q(`${k}/${den} = %?`,k*one,k===1?[st(`1/${den} = %?`,one,'çapa')]:[st(`1/${den} = %?`,one,'çapa'),st(`${k} × ${f(one)}`,k*one)])}
  const den=pick([4,5,8,3,6]);let k;do{k=R(1,den-1)}while(k===den/2);const N=den*R(3,40);
  return Q(`${f(N)} × ${k}/${den}`,N*k/den,[st(`${f(N)} ÷ ${den}`,N/den),st(`${f(N/den)} × ${k}`,N*k/den)])}},

/* ---------------- 7 · YÜZDE PAZARI ---------------- */
{id:'yuzde_capa',ch:7,name:'%10, %5, %1 Çapaları',sub:'Her yüzdeyi parçalardan kur',tg:13,
 intro:'Herhangi bir yüzdeyi üç çapayla bulursun: %10, %5 ve %1.',
 fikir:`<b>%10</b>: virgülü bir sola kaydır. 340 → 34.<br><b>%5</b>: %10’un yarısı → 17.<br><b>%1</b>: virgülü iki sola kaydır → 3,4.<br>Gerisi bunların toplamı: %35 = 3 × %10 + %5 → 102 + 17 = <b>119</b>.<br>%12 = %10 + 2 × %1 → 34 + 6,8 = <b>40,8</b>.`,
 neden:'Yüzde “yüzde kaç parça” demektir. %35 = %30 + %5 olduğu için parçaları ayrı bulup toplayabilirsin.',
 gorsel:'Ekranda %10’luk bir “tuğla” gör. %35 için üç tuğla ve yarım tuğla diz.',
 gen(d){const s=stage(d,3),p=s===0?pick([10,20,30,40,5,15]):s===1?pick([15,25,35,45,55,65,75,12,21,11]):R(11,89),n=20*(s===2?R(5,50):R(1,30));
  const t=Math.floor(p/10),r=p%10,five=r>=5,ones=r-(five?5:0),o=[st(`%10 × ${f(n)}`,n/10)];let parts=0,sum=0;
  if(t){if(t>1)o.push(st(`%${t*10} = ${t} × ${f(n/10)}`,t*n/10));parts++;sum+=t*n/10}
  if(five){o.push(st(`%5 = ${f(n/10)} ÷ 2`,n/20));parts++;sum+=n/20}
  if(ones){o.push(st(`%1 = ${f(n/100)} → %${ones}`,ones*n/100));parts++;sum+=ones*n/100}
  if(parts>1)o.push(st('Topla',sum));return Q(`%${p} × ${f(n)}`,p*n/100,o)}},

{id:'yuzde_takas',ch:7,name:'Yüzde Takası',sub:'%8 × 50 = %50 × 8',tg:7,
 intro:'%8 × 50 zor mu? Yer değiştir: %50 × 8, yani 8’in yarısı = 4!',
 fikir:`<b>%a × b = %b × a</b>. Hangisi kolaysa onu hesapla.<br>%8 × 50 → %50 × 8 = 8’in yarısı = <b>4</b>.<br>%36 × 25 → %25 × 36 = 36’nın çeyreği = <b>9</b>.`,
 neden:'%a × b = a × b ÷ 100. Çarpmanın sırası önemli olmadığı için a ile b yer değiştirebilir.',
 gorsel:'İki sayının yer değiştirdiğini, sonra kolay olanın (50 = yarısı, 25 = çeyreği) bir anahtar gibi parladığını gör.',
 gen(d){const s=stage(d,3),n=pick([[50,10,20],[25,50,20,75],[25,75,40,20,50]][s]),nm={50:'yarısı',25:'çeyreği',20:'beşte biri',10:'onda biri',75:'dörtte üçü',40:'beşte ikisi'}[n];
  const p=n===50?2*R(2,49):n===25||n===75?4*R(2,24):n===20||n===40?5*R(2,19):R(11,99);
  return Q(`%${p} × ${n}`,p*n/100,[info(`Yer değiştir: %${n} × ${p}`),st(`${p} sayısının ${nm}`,p*n/100)])}},

{id:'indirim',ch:7,name:'İndirim ve Zam',sub:'Kasaya gitmeden yeni fiyat',tg:13,
 intro:'Mağazada “%25 indirim” yazıyor. Kasaya gitmeden yeni fiyatı bil.',
 fikir:`1) İndirimi bul, fiyattan çıkar: 240 TL’de %25 → 60 → 240 − 60 = <b>180</b>.<br>2) Ya da kalanı direkt hesapla: %25 indirim = fiyatın %75’i → 240’ın dörtte üçü = <b>180</b>.<br>Zamda ekle: 80 TL’ye %15 zam → 8 + 4 = 12 → <b>92</b>.<br>Art arda iki indirim toplanmaz: %20, sonra %10 indirim = toplam %28 indirim.`,
 neden:'İndirimden sonra fiyatın (100 − indirim) yüzdesi kalır. İkinci indirim, indirimli fiyata uygulanır, ilk fiyata değil.',
 gorsel:'Fiyat etiketini gör; makasla bir dilim kesildiğini ve kalan parçanın yeni fiyat olduğunu düşün.',
 gen(d){const s=stage(d,3);
  if(s<2){const p=s===0?pick([10,20,25,50]):pick([15,30,35,40,5,20]),n=20*R(3,40),z=s===1&&Math.random()<.4,dc=n*p/100,ans=z?n+dc:n-dc;
   return Q(`${f(n)} TL · %${p} ${z?'zam':'indirim'}`,ans,[st(`%${p} × ${f(n)}`,dc,z?'zam miktarı':'indirim miktarı'),st(`${f(n)} ${z?'+':'−'} ${f(dc)}`,ans)],{small:1,unit:'TL'})}
  const p1=pick([10,20,50,25]),p2=pick([10,20]),n=100*R(2,20),n1=n*(100-p1)/100,n2=n1*(100-p2)/100;
  return Q(`${f(n)} TL · %${p1}, sonra %${p2} indirim`,n2,[st(`%${p1} indirimli`,n1),st(`${f(n1)} − %${p2}`,n2)],{small:1,unit:'TL'})}},

{id:'tahmin',ch:7,name:'Hızlı Tahmin',sub:'%10 yakınında olman yeter',tg:13,tol:.1,
 intro:'Bazen tam sonuç gerekmez: %10 yakın bir tahmin saniyeler içinde.',
 fikir:`Sayıları <b>yuvarla</b>, kolay işlemi yap. Cevabın %10 yakınındaysan kabul.<br><b>Çarpmada dengeli yuvarla:</b> birini yukarı yuvarladıysan diğerini aşağı. 487 × 23 → 500 × 22 = <b>11.000</b> (gerçek: 11.201).<br><b>Bölmede aynı yöne yuvarla:</b> 3.920 ÷ 41 → 4.000 ÷ 40 = <b>100</b> (gerçek: 95,6).`,
 neden:'Çarpmada ters yönlere yuvarlamak hataları dengeler. Bölmede ikisini aynı yöne yuvarlamak oranı korur.',
 gorsel:'Sayıların kuyruklarını (son basamaklarını) bulanıklaştır; sadece baştaki net rakamları gör.',
 gen(d){const s=stage(d,3),ty=s===0?pick(['top','car']):s===1?pick(['car','yuz','car']):pick(['bol','yuz','car']),T={tol:.1};
  const ok=(e,a)=>Math.abs(e-a)<=Math.abs(a)*.07;
  if(ty==='top'){const ns=Array.from({length:4},()=>R(110,990)),a=ns.reduce((x,y)=>x+y,0);let m=100,rs=ns.map(x=>Math.round(x/m)*m);if(!ok(rs.reduce((x,y)=>x+y,0),a)){m=50;rs=ns.map(x=>Math.round(x/m)*m)}
   return Q(ns.map(f).join(' + '),a,[info(`Yuvarla: ${rs.map(f).join(' + ')}`),st('Topla',rs.reduce((x,y)=>x+y,0))],Object.assign(T,{small:1}))}
  if(ty==='car'){const a=R(110,990),b=s===0?R(3,9):R(12,89),ab=a*b,ca=[100,50,10],cb=b<10?[1]:[10,5,1];let ra=a,rb=b;
   outer:for(const x of ca)for(const y of cb){const A=Math.round(a/x)*x,B=Math.round(b/y)*y;if(A&&B&&ok(A*B,ab)){ra=A;rb=B;break outer}}
   return Q(`${f(a)} × ${b}`,ab,[info(`Yuvarla: ${f(a)} ≈ ${f(ra)}, ${b} ≈ ${rb}`),st(`${f(ra)} × ${rb}`,ra*rb)],T)}
  if(ty==='yuz'){const p=R(11,89),n=R(12,98)*100,v=p*n/100;let rp=Math.round(p/5)*5;if(!ok(rp*n/100,v))rp=p;return Q(`%${p} × ${f(n)}`,v,[info(`Yuvarla: %${p} ≈ %${rp}`),st(`%${rp} × ${f(n)}`,rp*n/100)],T)}
  const b=R(12,89),n=R(1100,9900),rb=[Math.round(b/10)*10,Math.round(b/5)*5,b].find(x=>x&&ok(n/x,n/b)),e=Math.round(n/rb);
  return Q(`${f(n)} ÷ ${b}`,n/b,[info(`Yuvarla: ${b} ≈ ${rb}`),st(`${f(n)} ÷ ${rb} ≈ ?`,e,'yaklaşık yeter')],T)}}
];
UNITS.forEach((u,i)=>{u.i=i});
