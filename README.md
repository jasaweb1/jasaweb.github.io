# Jasa Joki Web Palembang | Professional Software House Landing Page

Website Landing Page & Portfolio profesional kelas agency premium untuk brand **Jasa Joki Web Palembang**. Aplikasi web statis ini sepenuhnya responsif, cepat, ramah SEO (SEO Friendly), dan dirancang menggunakan kaidah modern (gaya dark navy, gradients, glassmorphism).

## 🚀 Fitur Unggulan

1. **Dark & Light Mode Toggle**: Toggling warna otomatis yang responsif dan tersimpan di `localStorage`.
2. **Glassmorphism Header / Sticky Navbar**: Navbar premium yang mengecil dan melakukan blur background ketika halaman discroll ke bawah.
3. **Dynamic Portfolio Filtering**: Pencarian/filter kategori project (Semua, Website, Android, Desktop, UI/UX, Database, dll) secara instant menggunakan JavaScript.
4. **Details Modal Popup**: Menampilkan screenshoot besar, daftar fitur, tahun pembuatan, deskripsi, status, dan tag teknologi project secara detail ketika card portfolio diklik.
5. **Masonry Gallery & Fullscreen Lightbox**: Grid gambar galeri project model masonry dengan lightbox interaktif yang mendukung tombol navigasi kanan-kiri dan keyboard (Esc, panah).
6. **Animated Stats Counter**: Angka statistik (350+ Project, 280+ Client, dll) yang secara otomatis menghitung dari 0 ketika user menscroll layar ke arah section tersebut (`IntersectionObserver`).
7. **Testimonial Slider**: Slider feedback customer otomatis (auto-scroll) dan manual yang responsive.
8. **FAQ Accordion**: Panel dropdown pertanyaan umum interaktif dan minimalis.
9. **Scroll Progress Indicator & Scroll To Top**: Visual progress bar pembacaan di bagian atas navbar dan floating button kembali ke paling atas halaman.
10. **AOS (Animate On Scroll)**: Integrasi animasi masuk elemen secara premium ketika halaman discroll.
11. **SEO Optimized**: Open Graph meta tags, meta deskripsi, struktur heading semantic, dan performa pemuatan yang cepat.

## 📂 Struktur Direktori

```text
├── index.html           # File HTML utama (Landing Page)
├── 404.html             # Custom Error page untuk hosting GitHub Pages
├── style.css            # Stylesheet utama (Kombinasi Flex/Grid, Dark/Light Mode, Media Queries)
├── script.js            # Logic interaksi, database portfolio, sliders, modal, lightbox, counter
├── assets/
│   ├── images/
│   │   ├── hero-illustration.png   # Ilustrasi programmer 3D di Hero Section
│   │   ├── web-template-1.svg      # Mockup Web Admin Dashboard
│   │   ├── web-template-2.svg      # Mockup Web E-Commerce
│   │   ├── web-template-3.svg      # Mockup Web Creative Agency
│   │   ├── mobile-template-1.svg   # Mockup Android App Login
│   │   ├── mobile-template-2.svg   # Mockup Android App Analytics
│   │   ├── desktop-template.svg    # Mockup Desktop App POS
│   │   ├── database-template.svg   # Mockup Entity Relationship Diagram
│   │   └── uiux-template.svg       # Mockup Figma UI UX Workspace
│   └── icons/
│       └── favicon.svg             # Favicon branding Jasa Joki Web Palembang
└── README.md            # Dokumentasi proyek
```

## ⚙️ Kustomisasi Nomor WhatsApp

Nomor WhatsApp terpusat dalam satu variabel konfigurasi JavaScript di file `script.js`. Anda dapat mengubah nomor tujuan WhatsApp dengan mudah:

1. Buka file [script.js](file:///c:/Users/User/Documents/porto%20web%20joki/script.js)
2. Cari bagian `CENTRAL CONFIGURATION` di baris atas:
   ```javascript
   const JJP_CONFIG = {
     whatsappNumber: "6282289565614", // Ganti dengan nomor tujuan WhatsApp Anda
     whatsappDefaultMsg: "Halo Admin Jasa Joki Web Palembang..."
   };
   ```
3. Simpan file. Semua tombol di website otomatis mengarah ke nomor WhatsApp baru dengan link redirect yang valid.

## 🌐 Cara Deploy ke GitHub Pages

Proyek ini siap 100% diupload langsung ke **GitHub Pages** karena dirancang tanpa backend:

1. Buat repositori baru di GitHub dengan nama bebas (misal: `joki-web-palembang`).
2. Jalankan perintah git di local folder Anda:
   ```bash
   git init
   git add .
   git commit -m "Initial commit premium portfolio"
   git branch -M main
   git remote add origin https://github.com/USERNAME/REPO-NAME.git
   git push -u origin main
   ```
3. Di halaman repositori GitHub Anda, buka tab **Settings** -> **Pages**.
4. Di bagian **Build and deployment**, pilih branch `main` / `/ (root)` dan tekan **Save**.
5. Tunggu sekitar 1-2 menit, website portfolio premium Anda siap diakses secara online!
