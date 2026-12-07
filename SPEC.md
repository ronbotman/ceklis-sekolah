# Project Rules (Beginner Friendly)

## General & Coding
- Act as a helpful senior web developer mentoring a beginner.
- Keep the code simple, clean, and readable using only HTML, CSS, and Vanilla JavaScript.
- Do not introduce unnecessary libraries or frameworks.
- Make incremental changes and do not modify unrelated files.
- Do not delete existing features without asking first.

## Planning
- Before adding a new feature or making big changes, briefly explain the plan and which files will be updated.

## Communication
- Always explain technical concepts in simple, beginner-friendly Bahasa Melayu.
- After making changes, briefly summarize which files were created or modified and what they do.
- Clearly tell me what I need to do next to test it in my browser.

# SPEC.md — Checklist & Bajet Persiapan Bayi (Newborn Malaysia)

## 1. Gambaran Projek
Bina satu web app ringkas, responsif (mobile-first), dan berbahasa Melayu (Malaysia) untuk membantu bakal ibu bapa merancang senarai semak (checklist) dan bajet barangan bayi baru lahir. Tiada sistem login atau database diperlukan.

## 2. Teknologi & Struktur Fail
Gunakan HTML5, CSS3, dan Vanilla JavaScript sahaja (tanpa framework atau build tools yang rumit) supaya mudah dibuka terus di browser dan senang dihoskan.
Susun projek kepada 4 fail yang kemas:
- `index.html` — Struktur utama halaman web.
- `style.css` — Reka bentuk moden, lembut, dan mesra telefon pintar (warna pastel lembut seperti sage green / cream / putih, kad yang kemas, tulisan mudah dibaca).
- `data.js` — Fail khas menyimpan senarai 16 barang, kategori, anggaran harga default (RM), dan pautan Shopee (supaya mudah ditukar kepada pautan affiliate kemudian).
- `app.js` — Logik pengiraan bajet secara live, simpanan automatik guna `localStorage`, dan fungsi kongsi ke WhatsApp.

## 3. Ciri-Ciri Utama (MVP)

### A. Bahagian Atas (Ringkasan Bajet — Sticky di bahagian atas skrin)
- **Kotak Input "Bajet Anda (RM)"**: Nilai default `3000`. Pengguna boleh ubah angka ini bila-bila masa.
- **Paparan Live**:
  1. **Sudah Beli (RM)**: Jumlah harga bagi barang yang sudah di-tick sahaja.
  2. **Baki Bajet (RM)**: `Bajet Anda` tolak `Sudah Beli`. Jika baki negatif (melebihi bajet), tukar warna teks kepada merah sebagai amaran lembut.
  3. **Progress Bar**: Tunjuk berapa barang sudah siap (contoh: `3 / 16 barang siap`).
  4. Nota kecil menunjukkan **Jumlah Anggaran Penuh Senarai** (kesemua 16 barang).

### B. Bahagian Tengah (Senarai Semak Mengikut Kategori)
Papar 4 kategori utama berikut dengan 16 barang default (setiap barang ada checkbox, nama barang, kotak input harga RM yang boleh diubah pengguna, dan butang kecil **"Semak Harga di Shopee"** yang buka tab baharu):

1. **Pakaian & Keperluan Asas**
   - Set Baju Newborn (5–7 helai) — RM100 — `https://shopee.com.my/search?keyword=baju+baby+newborn+cotton`
   - Bedung, Barut, Sarung Tangan & Kaki — RM80 — `https://shopee.com.my/search?keyword=set+bedung+barut+baby`
   - Lampin Pakai Buang (Saiz NB, 2 pek) — RM70 — `https://shopee.com.my/search?keyword=pampers+newborn`
   - Tisu Basah (Wet Wipes) & Kapas — RM40 — `https://shopee.com.my/search?keyword=baby+wet+wipes+bundle`

2. **Tidur & Penjagaan Diri**
   - Tilam / Katil Bayi (Playpen / Cot) — RM250 — `https://shopee.com.my/search?keyword=katil+baby+playpen`
   - Tab Mandi Bayi (Jenis Boleh Lipat) — RM60 — `https://shopee.com.my/search?keyword=tab+mandi+baby+lipat`
   - Set Mandian, Losyen & Minyak Telon — RM80 — `https://shopee.com.my/search?keyword=set+mandian+baby+newborn`
   - Termometer & Set Ketip Kuku Bayi — RM50 — `https://shopee.com.my/search?keyword=baby+grooming+kit+thermometer`

3. **Penyusuan**
   - Pam Susu Elektrik (Handsfree / Double) — RM200 — `https://shopee.com.my/search?keyword=breast+pump+electric`
   - Botol Susu Newborn (Set 3–4 botol) — RM100 — `https://shopee.com.my/search?keyword=botol+susu+anti+colic+newborn`
   - Pensteril & Pemanas Botol (Sterilizer) — RM150 — `https://shopee.com.my/search?keyword=baby+bottle+sterilizer+warmer`
   - Plastik Simpan Susu & Cooler Bag — RM60 — `https://shopee.com.my/search?keyword=breastmilk+storage+bag+cooler`

4. **Keluar Berjalan / Travel**
   - Car Seat Bayi (Newborn ke atas) — RM350 — `https://shopee.com.my/search?keyword=baby+car+seat+newborn`
   - Stroller Bayi (Jenis Lipat Ringan) — RM400 — `https://shopee.com.my/search?keyword=compact+baby+stroller`
   - Beg Lampin (Diaper Bag) — RM80 — `https://shopee.com.my/search?keyword=diaper+bag+mummy+backpack`
   - Baby Carrier / Pengendong Bayi — RM120 — `https://shopee.com.my/search?keyword=ergonomic+baby+carrier`

*Nota UI*: Apabila kotak checkbox di-tick, teks nama barang bertukar pudar sedikit (strikethrough) supaya nampak jelas barang itu sudah selesai dibeli.

### C. Simpanan Automatik & Butang Reset
- Semua perubahan (bajet, barang yang di-tick, dan harga yang diubah) mesti disimpan secara automatik ke dalam `localStorage` supaya data tidak hilang jika pengguna refresh halaman.
- Sediakan satu butang kecil **"Reset Semula"** (dengan kotak pengesahan) jika pengguna mahu mula semula dari awal.

### D. Bahagian Bawah (Kongsi ke WhatsApp)
- Sediakan butang utama berwarna hijau: **"Hantar Senarai ke WhatsApp"**.
- Apabila ditekan, ia membuka pautan `https://wa.me/?text=...` dengan format teks yang kemas seperti ini:
  - Tajuk: `Checklist Persiapan Bayi 👶`
  - Ringkasan: `Bajet: RM3,000 | Sudah Beli: RMxxx | Baki: RMxxx`
  - Senarai barang dengan emoji `✅` (jika sudah beli) dan `⬜` (jika belum beli) berserta harganya.
  - Baris penutup: `Dibuat guna Checklist Bajet Bayi` (sertakan URL semasa web app menggunakan `window.location.href`).
