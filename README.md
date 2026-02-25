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

Keyingi ishlar / takliflar:

- Ko'proq savollar va toifalar qo'shish (JSON yoki admin interfeys orqali).
- Ball tizimi, foydalanuvchi statistikasi, va saqlash (localStorage).
- Chiroyli confetti animatsiyasi yoki tovush effektlari.

Muallif: demo
