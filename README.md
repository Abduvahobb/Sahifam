# Sahifam — bolalar uchun kitob javoni

<p><img src="docs/logo.png" width="380" alt="Sahifam logosi"></p>

**Logo ma’nosi:** kitoblar — zinapoya. Har bir o‘qilgan kitob bolani bir pog‘ona yuqoriga ko‘taradi va u orzusi — yulduzga yetadi.

**Sahifam** — 3 yoshdan 14 yoshgacha bo‘lgan bolalar uchun bepul Android ilova. Unda 340 dan ortiq kitob (shundan 61 tasi ingliz va rus tilida) va 420 ta ovozli ertak bor. Kitoblar yosh bo‘yicha to‘rt bo‘limga ajratilgan.

📥 **Yuklab olish:** [is.gd/sahifam](https://is.gd/sahifam) yoki [Releases](https://github.com/Abduvahobb/Sahifam/releases/latest) bo‘limidan **Sahifam.apk** (Android, 4 MB)

<p>
  <img src="docs/kirish.png" width="200" alt="Kirish">
  <img src="docs/asosiy.png" width="200" alt="Bosh sahifa">
  <img src="docs/kitob.png" width="200" alt="Kitob oynasi">
  <img src="docs/javonim.png" width="200" alt="Javonim">
  <img src="docs/ertak.png" width="200" alt="Ovozli ertak">
  <img src="docs/viktorina.png" width="200" alt="Viktorina">
  <img src="docs/sertifikat.png" width="200" alt="Sertifikat">
  <img src="docs/ota-ona.png" width="200" alt="Ota-onalar bo‘limi">
  <img src="docs/stikerlar.png" width="200" alt="Stikerlar">
  <img src="docs/tungi.png" width="200" alt="Tungi rejim">
</p>
<p><img src="docs/planshet.png" width="620" alt="Planshetda"></p>

## Yosh bo‘limlari

| Yosh | Bo‘lim | Nimalar bor |
|---|---|---|
| 3–5 | Kichkintoylar | She’rlar, topishmoqlar, rasmli kitoblar |
| 5–7 | Ertaklar olami | Xalq ertaklari, Andersen, Pushkin, Alibobo, Kalila va Dimna |
| 7–10 | Hikoyalar | Pinokkio, Bilmasvoy, Maugli, Tom Soyer, Karlson |
| 10–14 | Sarguzashtlar | Shum bola, Robinzon Kruzo, Xazinalar oroli, Kichkina shahzoda, O‘tkan kunlar |

## Imkoniyatlar

- **Oddiy kirish** — faqat ism va yosh, parol yoki SMS kerak emas
- **Internetsiz o‘qish** — kitobni bir marta saqlasang, keyin internet kerak emas
- **Qayerda to‘xtaganing** eslab qolinadi, “Davom ettiramiz” tugmasi bilan qaytasan
- **Har kuni o‘qish seriyasi** va yutuqlar (100 sahifa, 3 kun ketma-ket…)
- **Ovozli ertaklar** — o‘qishni bilmaydigan kichkintoylar uchun 420 ta ertak (“Bolalik kunlarimda” turkumi)
- **Hammasi lotin yozuvida** — eski kirillcha nashrlar lotinchaga o‘girilgan
- **Viktorina va sertifikat** — mashhur kitoblar bo‘yicha 5 savol, to‘g‘ri yechganga sertifikat
- **Oylik “Yosh kitobxon” musobaqasi** — bronza, kumush, oltin medal va faxriy yorliq
- **Stikerlar albomi** — 48 ta rang-barang stiker: oddiy, noyob va afsonaviy
- **Tungi rejim** — telefon sozlamasiga qarab yoki qo‘lda
- **Planshet va yonga burilgan ekran** uchun moslashgan
- **Do‘stlarga ulashish** tugmasi, Android **Orqaga** tugmasi to‘g‘ri ishlaydi
- **Internetsiz** — saqlangan kitoblar internetsiz ochiladi, internet yo‘qligi ekranda ko‘rinadi
- **Oy yulduzlari** — har oy eng ko‘p o‘qigan 3 bola bosh sahifada (faqat ota-ona ruxsati bilan)
- **Ota-onalar bo‘limi** — kunlik o‘qish vaqti, 7 kunlik grafik, kunlik cheklov (misol bilan himoyalangan)
- **61 ta ingliz va rus tilidagi klassika** — Alisa, Piter Pen, Pushkin ertaklari, Kashtanka va boshqalar
- **Lug‘at** — notanish so‘zni bossang, ma’nosi chiqadi
- **Uyqu taymeri** va **tungi rejim**
- **Ingliz va rus tilidagi** bolalar kitoblari (Alisa, Piter Pen, Pushkin ertaklari…)
- **Qidiruv** — kitob yoki muallif nomi bo‘yicha
- **Qayta o‘rnatmasdan yangilanadi** — dizayn, matnlar va yangi kitoblar ilova ochilganda o‘zi keladi
- **Reklama yo‘q**, hech qanday ma’lumot faqat ota-ona reytingga ruxsat bersa yuboriladi (ism, viloyat, kitoblar soni)

## Texnologiyalar

- JavaScript, HTML, CSS — [Vite](https://vitejs.dev)
- Android ilova — [Capacitor](https://capacitorjs.com)
- PDF kitoblarni ko‘rsatish — [pdf.js](https://mozilla.github.io/pdf.js/)
- Yangilanishlar — jsDelivr CDN

## Tuzilishi

```
src/main.js      ekranlar: kirish, bosh sahifa, qidiruv, javon, muallif, ota-onalar
src/stikerlar.js stikerlar albomi
src/cert.js      sertifikat chizish
src/store.js     o‘qish joyini eslab qolish
src/reader.js    PDF o‘quvchi
src/config.js    muallif ma’lumotlari va yosh bo‘limlari
public/catalog.json   kitoblar ro‘yxati
tools/katalog.py      kitoblar ro‘yxatini yasash
tools/live.mjs        qayta o‘rnatmasdan yangilanish
```

Ishga tushirish: `npm install`, keyin `npm run dev`.

Android uchun: `npm run build`, `npx cap add android`, `npx cap sync android`, so‘ng Android Studio'da oching. Tayyor APK va AAB (Play Market uchun) har bir yangilanishda GitHub Actions orqali avtomatik yig‘iladi va imzolanadi.

## Kitoblar manbasi

Kitoblar [Ziyouz.com](https://n.ziyouz.com/kutubxona) elektron kutubxonasining ochiq nusxalaridan olinadi. Ilova fayllarni o‘zida saqlamaydi, faqat ochib beradi. Asarlarga mualliflik huquqi ularning mualliflari va nashriyotlariga tegishli.

## Muallif

**Vahobjonov Abduvahob** — Sahifam va [Darsligim](https://is.gd/darsligimuz) (1–11-sinf darsliklari) ilovalari muallifi.

Telegram: [@Vakhobov47](https://t.me/Vakhobov47) · Telefon: +998 91 911 12 10

