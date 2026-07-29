# 📇 Business Card Generator (Real-time Identity Data Binding)

Aplikasi utilitas instan pembuat kartu nama personalisasi digital (*Business Card Generator*) dua sisi kolom interaktif menggunakan **Vanilla JavaScript**. Fokus utama dari modul edukasi mandiri ini adalah melatih pemula dalam memahami arsitektur sinkronisasi searah data (*One-way Data Binding*) secara *real-time* memanfaatkan trigger sensor ketukan papan ketik (`input` event listener).

Sankat direkomendasikan bagi siswa SMK Jurusan RPL kelas dasar untuk melatih kepekaan mutasi nilai visual DOM (*Dynamic UI Response*).

---

## 🚀 Fitur Utama

* **One-Way Real-time Data Binding:** Sinkronisasi perpindahan data teks murni dari elemen formulir menuju target penampung ID visual kartu nama secara simultan tanpa jeda pemrosesan tunda.
* **Dynamic Class Color Switcher:** Memanipulasi koleksi penamaan kelas gaya CSS lewat instruksi `.classList.remove()` dan `.classList.add()` guna merubah skema atmosfer warna latar belakang secara aman.
* **Component Clamping & Ellipsis:** Memasang perlindungan luapan layout pada properti CSS (`text-overflow: ellipsis`) guna mengunci batas panjang nama pengguna agar tidak menembus garis tepi fisik kartu nama.
* **Native OS Print Bridge:** Menghubungkan fungsi aksi klik tombol menuju gerbang perintah cetak sistem operasi lokal lewat instruksi pintas global `window.print()`.

---

## 📂 Struktur Folder Proyek

```text
├── index.html       # Struktur kolom pengisian profil data diri, drop-down selektor tema, dan boks kanvas kartu
├── style.css        # Komposisi layout Flexbox dua panel, rasio ukuran kartu nama, dan token tema warna
└── script.js        # Fungsi pemicu sensor input, mesin sinkronisasi text, dan jembatan printer cetak
