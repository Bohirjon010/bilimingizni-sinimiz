# Qiyin Savol-Javob — Lokal demo

Bu kichik loyiha — qiyin savollar beradigan va animatsiyalar bilan javoblarni ko'rsatadigan statik veb-sayt demo.

Fayllar:

- `index.html` — bosh sahifa
- `css/styles.css` — uslublar va animatsiyalar
- `js/script.js` — savollarni yuklash va UI logikasi
- `questions.json` — savollar va javoblar

Qanday ishlatish:

1. Oddiygina `index.html` faylni brauzerda oching (ko'p holatda fayl to'g'ridan-to'g'ri ochish yetarli).
2. Agar brauzer local fetch cheklovlari bo'lsa, kichik HTTP server ishga tushiring (Python o'rnatilgan bo'lsa):

```powershell
# PowerShell (Windows)
python -m http.server 8000; Start-Process "http://localhost:8000"
```

3. Brauzerda sahifa yuklang, savollar tasodifiy yoki navbatcha ko'rsatiladi. "Javobni ko'rsat" bilan orqa tomon (javob) ochiladi.

Mobile (telefon)da sinash:

- Agar telefon va kompyuteringiz bir xil Wi‑Fi tarmog'ida bo'lsa, kichik HTTP server ishga tushirib, brauzerda kompyuterning lokal IP manzilini ochishingiz mumkin.
- PowerShellda joriy papkada serverni ishga tushiring va IPni toping:

```powershell
# 1) loyihaning papkasiga o'ting
cd C:\fayl\savol-javob

# 2) oddiy HTTP serverni ishga tushiring
python -m http.server 8000

# 3) boshqa oynada IPv4 manzilingizni toping (Wi‑Fi/Local):
ipconfig
# brauzerda telefoningizdan http://<YOUR_PC_IPV4>:8000 ni oching
```

- Maslahat: telefon va kompyuterni bitta Wi‑Fi ga ulang, brauzerda http://192.168.x.y:8000 kabi manzilni yozing (ipconfig natijasidagi IPv4). Agar sahifa yuklanmasa, Windows firewall sozlamasini tekshiring yoki serverni terminalni administrator sifatida ishga tushiring.


Keyingi ishlar / takliflar:

- Ko'proq savollar va toifalar qo'shish (JSON yoki admin interfeys orqali).
- Ball tizimi, foydalanuvchi statistikasi, va saqlash (localStorage).
- Chiroyli confetti animatsiyasi yoki tovush effektlari.

Muallif: demo
