# 🚗 Mening Mashina Do'konim

AutoScout24 uslubidagi avtomobil savdo platformasi maketi. Foydalanuvchilarga Yevropa va mahalliy bozordagi turli avtomobillarni ko'rish, qidirish va ularning tafsilotlari bilan tanishish imkonini beradi.

🔗 **Live demo:** [muxiddin19861107-code.github.io/Mening-mashina-do-konim](https://muxiddin19861107-code.github.io/Mening-mashina-do-konim/)

---

## 📋 Mundarija

- [Loyiha haqida](#-loyiha-haqida)
- [Xususiyatlar](#-xususiyatlar)
- [Texnologiyalar](#-texnologiyalar)
- [Loyiha strukturasi](#-loyiha-strukturasi)
- [O'rnatish va ishga tushirish](#-ornatish-va-ishga-tushirish)
- [Foydalanish](#-foydalanish)
- [Kontribyutsiya qilish](#-kontribyutsiya-qilish)
- [Rejalar](#-rejalar)
- [Muallif](#-muallif)

---

## 📖 Loyiha haqida

Bu loyiha — avtomobil savdosi bilan shug'ullanuvchi onlayn-do'kon uchun frontend maketi. Sayt tuzilishi mashhur AutoScout24 platformasidan ilhomlangan bo'lib, quyidagi bo'limlarni o'z ichiga oladi:

- Bosh sahifa banneri va qidiruv paneli
- Transport turlari bo'yicha filtrlash (avtomobil, mototsikl, yuk mashinasi va h.k.)
- Mashhur brendlar ro'yxati (Mercedes, BMW, Audi, Volkswagen, Ford)
- Tavsiya etilgan xorijiy va mahalliy avtomobil modellari kartochkalari

## ✨ Xususiyatlar

- 📱 **Responsive dizayn** — turli ekran o'lchamlariga moslashadi
- 🌍 **Ko'p tillilik interfeysi** — O'zbekcha, Ruscha, Inglizcha, Nemischa tanlovi
- 🔍 **Qidiruv paneli** — marka, model va transport turi bo'yicha filtrlash imkoniyati
- 🚘 **Mahsulot kartochkalari** — narx, rasm va qisqa tavsif bilan
- 🕒 **"Yangilandi" belgisi** — har bir e'lon uchun yangilanish vaqti

## 🛠 Texnologiyalar

Loyiha quyidagi texnologiyalar asosida qurilgan:

| Texnologiya | Vazifasi |
|---|---|
| **HTML5** | Sahifa strukturasi va markup |
| **CSS3** | Dizayn, layout va responsive uslublar |
| **JavaScript** | Interaktivlik (menyu, filtrlash, tugmalar) |
| **GitHub Pages** | Loyihani hosting qilish |

## 📁 Loyiha strukturasi

```
Mening-mashina-do-konim/
├── index.html          # Bosh sahifa
├── css/
│   └── style.css       # Asosiy uslublar fayli
├── js/
│   └── script.js       # Interaktiv funksiyalar
├── images/              # Avtomobil rasmlari va logotiplar
└── README.md            # Loyiha haqida ma'lumot
```

> ℹ️ Eslatma: Yuqoridagi struktura taxminiy ko'rsatilgan — haqiqiy fayl nomlari va joylashuvi loyihangizdagi asl tuzilmaga qarab farq qilishi mumkin.

## ⚙️ O'rnatish va ishga tushirish

1. Repozitoriyani klonlang:
   ```bash
   git clone https://github.com/muxiddin19861107-code/Mening-mashina-do-konim.git
   ```

2. Loyiha papkasiga o'ting:
   ```bash
   cd Mening-mashina-do-konim
   ```

3. `index.html` faylini brauzerda oching — shunchaki fayl ustiga ikki marta bosing yoki quyidagi kabi lokal server orqali ishga tushiring:
   ```bash
   # Python o'rnatilgan bo'lsa
   python -m http.server 8000
   ```
   So'ngra brauzerda `http://localhost:8000` manzilini oching.

## 💡 Foydalanish

- Bosh sahifadagi qidiruv paneli orqali kerakli **transport turi** va **markani** tanlang
- **"Batafsil"** tugmasi orqali mashina haqida qo'shimcha ma'lumot ko'ring
- Til tugmasi orqali interfeys tilini o'zgartiring (O'zbekcha / Ruscha / Inglizcha / Nemischa)

## 🤝 Kontribyutsiya qilish

Loyihaga hissa qo'shmoqchi bo'lsangiz:

1. Repozitoriyani **fork** qiling
2. Yangi branch yarating (`git checkout -b yangi-xususiyat`)
3. O'zgarishlaringizni committing qiling (`git commit -m "Yangi xususiyat qo'shildi"`)
4. Branchni push qiling (`git push origin yangi-xususiyat`)
5. **Pull Request** oching

Xatoliklar yoki takliflar uchun **Issues** bo'limidan foydalaning.

## 🚧 Rejalar

- [ ] Backend qo'shish (ma'lumotlar bazasi bilan bog'lash)
- [ ] Haqiqiy qidiruv va filtrlash logikasi
- [ ] Foydalanuvchi ro'yxatdan o'tishi va shaxsiy kabinet
- [ ] Elon joylashtirish funksiyasi
- [ ] Mobil ilova versiyasi

## 👤 Muallif

**Muxiddin**
GitHub: [@muxiddin19861107-code](https://github.com/muxiddin19861107-code)

---

<p align="center">⭐ Agar loyiha yoqqan bo'lsa, GitHub'da yulduzcha bosishni unutmang!</p>
