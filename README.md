# Kuyruklu — Kafadan Hesap Yolculuğu

Ders kitabı mantığıyla kafadan hesap öğreten Android uygulaması. 8 gezegen, 32 ünite; her ünite bir taktik:
konu anlatımı → çözümlü örnekler → 4 basamaklı hafıza merdiveni (40 soru) → sınav.

**APK indir:** https://github.com/akema01/kuyruklu/releases/latest/download/Kuyruklu.apk

- `www/` uygulamanın kendisi (HTML/CSS/JS). `www/js/units.js` müfredat ve soru üreticileri.
- `android/` Capacitor Android projesi. `main` dalına her gönderimde GitHub Actions APK derleyip yayınlar.
- Yerelde denemek için: `node serve.js` → http://localhost:5178
