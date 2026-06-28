/**
 * Jasa Joki Web - Main Application Script
 * --------------------------------------------------
 * Contains all client-side logic, custom animations,
 * data bindings, and UI/UX state management.
 */

// ==========================================================================
// CENTRAL CONFIGURATION
// ==========================================================================
const JJP_CONFIG = {
  // Replace this phone number easily. Format: Country Code + Number (No spaces/special characters)
  whatsappNumber: "6283199745933",
  whatsappDefaultMsg: "Halo Admin Jasa Joki Web, saya ingin konsultasi project IT..."
};

// ==========================================================================
// PORTFOLIO PROJECT DATABASE (18 Realistic Projects)
// ==========================================================================
const projectsData = {
  1: {
    title: "Website Toko Online (E-Commerce)",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: "assets/images/web-template-2.svg",
    desc: "Platform toko online lengkap terintegrasi sistem pengiriman kurir, payment gateway untuk transaksi instan, serta panel manajemen produk dan stok berbasis web.",
    features: [
      "Katalog Produk dengan Filter Kategori & Pencarian",
      "Sistem Checkout & Kalkulator Ongkir Otomatis (RajaOngkir)",
      "Integrasi Payment Gateway (Gopay, QRIS, Transfer Bank)",
      "Dashboard Admin Penjualan & Laporan Keuangan",
      "Login Pelanggan & Lacak Status Pengiriman Barang"
    ]
  },
  2: {
    title: "Sistem Informasi Manajemen Klinik",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["Laravel", "MySQL", "Tailwind CSS", "PHP"],
    image: "assets/images/web-template-1.svg",
    desc: "Sistem antrean pendaftaran online pasien klinik pratama terintegrasi Rekam Medis Elektronik (RME) dokter, modul kasir pembayaran, serta manajemen inventori obat apotek.",
    features: [
      "Pendaftaran Antrean Mandiri berbasis Web (Pasien)",
      "Rekam Medis Elektronik dengan Template ICD-10 (Dokter)",
      "Modul Resep Obat & Kalkulator Pembayaran Kasir",
      "Manajemen Stok Obat Apotek dengan Alert Kedaluwarsa",
      "Laporan Grafik Kunjungan Pasien Harian & Bulanan"
    ]
  },
  3: {
    title: "Aplikasi Pemesanan Restoran Online",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["PHP Native", "MySQL", "Bootstrap", "JS"],
    image: "assets/images/web-template-2.svg",
    desc: "Aplikasi e-menu pemesanan makanan secara online terintegrasi kalkulator ongkos kirim, notifikasi kasir otomatis, serta cetak invoice pembelian.",
    features: [
      "Katalog Menu Makanan dengan Kategori & Varian Paket",
      "Kalkulator Otomatis Ongkos Kirim Berdasarkan Jarak",
      "Form Pemesanan Terintegrasi Notifikasi WhatsApp Kasir",
      "Cetak Invoice / Nota PDF Pembelian Otomatis",
      "Sistem Pengaturan Diskon & Promo Event"
    ]
  },
  4: {
    title: "Sistem Reservasi Kamar Hotel",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["Laravel", "MySQL", "AJAX", "CSS Grid"],
    image: "assets/images/web-template-3.svg",
    desc: "Sistem reservasi kamar hotel real-time dengan visualisasi denah lantai, integrasi email reminder check-in, dan manajemen housekeeping kamar.",
    features: [
      "Pencarian Kamar Kosong Berbasis Tanggal Check-in/Out",
      "Denah Interaktif Status Kamar (Tersedia, Terisi, Dibersihkan)",
      "Modul Resepsionis Manajemen Check-in & Deposit Tamu",
      "Fitur Email / WA Reminder Otomatis untuk Tamu",
      "Laporan Okupansi Kamar & Chart Keuangan"
    ]
  },
  5: {
    title: "Aplikasi Manajemen Laundry",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["PHP Native", "MySQL", "AdminLTE", "jQuery"],
    image: "assets/images/desktop-template.svg",
    desc: "Aplikasi pengelolaan operasional laundry kiloan & satuan terintegrasi notifikasi status pengerjaan pakaian otomatis via WhatsApp API.",
    features: [
      "Input Order Laundry Kiloan / Satuan Terintegrasi Timbangan",
      "Print Struk Kasir via Thermal Printer Bluetooth/USB",
      "Lacak Status Cuci (Antrean, Cuci, Setrika, Selesai, Diambil)",
      "Pemberitahuan Otomatis ke WA Pelanggan saat Cucian Selesai",
      "Laporan Setoran Harian Kasir & Gaji Karyawan Cuci"
    ]
  },
  6: {
    title: "Sistem Pemesanan Rental Kendaraan",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["PHP Native", "MySQL", "Vanilla CSS", "JS"],
    image: "assets/images/web-template-2.svg",
    desc: "Aplikasi pemesanan sewa kendaraan dengan opsi lepas kunci atau dengan supir, lengkap dengan tracking masa sewa armada dan laporan keuangan.",
    features: [
      "Katalog Armada Kendaraan & Detail Harga Sewa",
      "Kalkulator Sewa Dinamis Berdasarkan Tanggal & Lokasi Jemput",
      "Unggah Dokumen Syarat Sewa (KTP & SIM) via Web",
      "Notifikasi Pengingat Pengembalian Kendaraan ke Admin",
      "Integrasi Biaya Tambahan (BBM, Tol, Overtime)"
    ]
  },
  7: {
    title: "Portal Website & E-Learning Sekolah",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["PHP Native", "Bootstrap 5", "MySQL", "AOS"],
    image: "assets/images/web-template-3.svg",
    desc: "Website resmi sekolah sekaligus platform e-learning pembelajaran siswa untuk mengakses materi pelajaran, pengumpulan tugas, dan rekap nilai rapor.",
    features: [
      "Portal Berita, Pengumuman, & Agenda Kegiatan Sekolah",
      "Panel E-Learning Upload Materi & Pengumpulan Tugas",
      "Modul Ujian Pilihan Ganda Online (CBT)",
      "Database Profil Guru, Staff, & Alumni",
      "Formulir Pendaftaran Siswa Baru (PPDB) Online"
    ]
  },
  8: {
    title: "Sistem Informasi Administrasi Desa",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["PHP Native", "MySQL", "CSS Custom", "JS"],
    image: "assets/images/web-template-1.svg",
    desc: "Sistem administrasi desa untuk pengajuan surat keterangan domisili dan surat-surat resmi secara mandiri oleh warga demi efisiensi layanan kantor desa.",
    features: [
      "Form Pengajuan Surat Administrasi Mandiri (KTP, KK, Domisili)",
      "Database Kependudukan Desa Lengkap (Kartu Keluarga)",
      "Modul Transparansi Publik Dana Desa & Anggaran Pembangunan",
      "Peta Lokasi Fasilitas Umum Desa",
      "Dashboard Admin Kantor Kepala Desa untuk Cetak Surat Resmi"
    ]
  },
  9: {
    title: "Website Company Profile Digital Agency",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["ReactJS", "Framer Motion", "Styled-Components"],
    image: "assets/images/web-template-3.svg",
    desc: "Website profil perusahaan agensi digital dengan gaya modern, animasi transisi halaman yang elegan, dioptimalkan untuk SEO peringkat Google.",
    features: [
      "Desain Visual Transisi Animasi Halus (Framer Motion)",
      "Formulir Konsultasi Project & Estimator Biaya Interaktif",
      "Katalog Showcase Portfolio & Studi Kasus Client",
      "Optimasi SEO Friendly untuk Keyword Jasa IT Lokal",
      "Fitur Integrasi Google Map & Kontak Direct Chat"
    ]
  },
  10: {
    title: "Platform Pemesanan Paket Wisata Online",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["React JS", "NodeJS", "Express", "MongoDB"],
    image: "assets/images/web-template-2.svg",
    desc: "Platform pemesanan paket wisata lokal lengkap dengan akomodasi, transportasi, dan e-ticket berbasis web yang responsif.",
    features: [
      "Pencarian Paket Wisata Berdasarkan Destinasi & Kategori",
      "Pemesanan Tiket Wisata & Booking Kursi Bus/Travel",
      "Sistem Pembayaran Payment Virtual Account",
      "Modul Ulasan & Rating Destinasi Wisata",
      "Dashboard Pengelolaan Trip & Paket Wisata Travel"
    ]
  },
  11: {
    title: "Website Undangan Pernikahan Digital",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["HTML5", "CSS Glassmorphism", "JS", "AOS"],
    image: "assets/images/uiux-template.svg",
    desc: "Website undangan pernikahan digital responsif kelas premium dengan efek glassmorphism, musik autoplay romantis, buku tamu digital RSVP, serta penunjuk lokasi map.",
    features: [
      "Tampilan Nama Undangan Kustom via URL Parameter",
      "Background Music Autoplay & Galeri Foto Slider",
      "Hitung Mundur Acara (Countdown Timer)",
      "Buku Tamu RSVP Real-time (Guestbook Database)",
      "Navigasi Peta Lokasi Google Maps & QR Code Kado Digital"
    ]
  },
  12: {
    title: "Website Katalog Produk UMKM",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["Laravel", "Tailwind CSS", "PHP", "MySQL"],
    image: "assets/images/web-template-1.svg",
    desc: "Website katalog promosi produk UMKM lokal untuk mempermudah penjualan grosir dan eceran secara online, terintegrasi form pemesanan WhatsApp.",
    features: [
      "Katalog Produk Detail (Grosir, Eceran, Kiloan)",
      "Form Pemesanan WhatsApp Otomatis dengan Format Teks Terisi",
      "Galeri Foto Produk & Proses Pembuatan",
      "Optimasi SEO untuk Kata Kunci Produk Lokal",
      "Fully Responsive untuk Handphone"
    ]
  },
  13: {
    title: "Sistem Informasi Manajemen Gudang",
    category: "Website",
    status: "Selesai",
    year: "2025",
    tech: ["Laravel", "MySQL", "Bootstrap", "AdminLTE"],
    image: "assets/images/desktop-template.svg",
    desc: "Sistem pelacakan inventori stok pergudangan perusahaan, mencatat barang masuk, keluar, retur barang rusak, serta persetujuan mutasi keluar gudang.",
    features: [
      "Pencatatan Barang Masuk & Keluar Berbasis Barcode",
      "Sistem Alert Warning Stok Minimum / Di Bawah Target",
      "Alur Approval Mutasi Barang oleh Manajer Gudang",
      "Cetak PDF Dokumen Surat Jalan Pengiriman Barang",
      "Laporan Grafik Inventori Bulanan"
    ]
  },
  14: {
    title: "Sistem Absensi Karyawan Berbasis GPS",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["Laravel", "MySQL", "LeafletJS Map", "PHP"],
    image: "assets/images/web-template-1.svg",
    desc: "Aplikasi presensi online karyawan berbasis titik koordinat GPS handphone dengan radius geofencing aman guna memantau kedisiplinan karyawan di lapangan.",
    features: [
      "Presensi Lokasi Real-time Koordinat GPS",
      "Geofencing Radius Jarak Lokasi Kantor Perusahaan",
      "Verifikasi Kamera Unggah Selfie Wajah saat Presensi",
      "Formulir Pengajuan Izin / Sakit Terintegrasi Upload Surat Medis",
      "Rekap Hasil Absensi Bulanan Format Excel Dinamis"
    ]
  },
  15: {
    title: "Sistem Informasi Akademik (SIAKAD)",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["Laravel", "MySQL", "React UI", "ChartJS"],
    image: "assets/images/desktop-template.svg",
    desc: "Sistem Informasi Akademik (SIAKAD) Perguruan Tinggi untuk penginputan KRS online, melihat KHS nilai IPK, transkrip nilai, dan jadwal kuliah mahasiswa.",
    features: [
      "Login Multi-Role: Mahasiswa, Dosen Wali, & Staf Akademik",
      "Input Kartu Rencana Studi (KRS) Online",
      "Visualisasi Grafik Indeks Prestasi Kumulatif (IPK) Mahasiswa",
      "Database Jadwal Mata Kuliah & Dosen Pengampu",
      "Unduh KHS Transkrip Nilai format PDF"
    ]
  },
  16: {
    title: "Aplikasi Kasir Point of Sale (POS) Desktop",
    category: "Desktop",
    status: "Selesai",
    year: "2025",
    tech: ["Java Swing", "MySQL JDBC", "JasperReport"],
    image: "assets/images/desktop-template.svg",
    desc: "Aplikasi Point of Sale (POS) kasir minimarket berbasis Java NetBeans offline, mendukung barcode scanner, cetak struk thermal, dan laporan keuangan harian.",
    features: [
      "Transaksi Penjualan Kasir Cepat dengan Hotkey Keyboard",
      "Koneksi Database MySQL Lokal menggunakan JDBC Driver",
      "Sistem Scan Barcode Produk & Update Stok Otomatis",
      "Cetak Struk Nota Transaksi format JasperReport",
      "Laporan Penjualan Harian & Rekap Stok Barang"
    ]
  },
  17: {
    title: "Aplikasi Android Sales Force & Order Entry",
    category: "Android",
    status: "Selesai",
    year: "2026",
    tech: ["Android Studio", "Java", "SQLite", "Retrofit API"],
    image: "assets/images/mobile-template-1.svg",
    desc: "Aplikasi Android native untuk tim sales force dalam entry order pesanan toko pelanggan, terintegrasi ke database server pusat perusahaan secara real-time.",
    features: [
      "Katalog Produk & Stok Sinkronisasi Offline (SQLite)",
      "Form Penginputan Pesanan Barang Toko (Order Entry)",
      "Koneksi Restful API Retrofit Mengirim Data ke Web Server",
      "Pelacakan Rute Lokasi Kunjungan Toko Sales (GPS Tracker)",
      "Auto-Sync Data Transaksi saat Handphone Terhubung Internet"
    ]
  },
  18: {
    title: "Dashboard Admin & Monitoring Transaksi",
    category: "Website",
    status: "Selesai",
    year: "2026",
    tech: ["ReactJS", "ChartJS", "Material UI", "NodeJS REST"],
    image: "assets/images/web-template-1.svg",
    desc: "Dashboard CMS analitik untuk monitoring pesanan dan transaksi bisnis secara real-time, dilengkapi grafik interaktif dan sistem hak akses multi-role.",
    features: [
      "Visualisasi Grafik Real-time Pendapatan & Jumlah Order (ChartJS)",
      "Sistem RBAC (Role Based Access Control) Hak Akses Staff",
      "Logs Aktivitas User & Server Monitor Log",
      "Export Data Transaksi & Database Pelanggan format Excel",
      "Layout Responsive Mobile-Ready Dark / Light Mode"
    ]
  }
};

// ==========================================================================
// INITIALIZER
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
  // Initialize AOS
  AOS.init({
    duration: 800,
    once: true,
    offset: 100
  });

  // Execute loader exit
  initLoader();

  // Initialize Scroll Event listeners (Sticky Nav, Scroll Progress, Scroll To Top)
  initScrollEvents();

  // Initialize Navbar Mobile Toggle
  initMobileMenu();

  // Initialize Typing Effect
  initTypingEffect();

  // Initialize Dark / Light Mode Theme Toggle
  initThemeToggle();

  // Initialize Portfolio Category Filters
  initPortfolioFilters();

  // Initialize Portfolio Details Modal Popups
  initPortfolioModal();

  // Initialize Gallery Masonry Lightbox
  initGalleryLightbox();

  // Initialize Testimonial Slider
  initTestimonialSlider();

  // Initialize FAQ Accordion
  initFaqAccordion();

  // Initialize Stats Counters (Animated Count on Scroll)
  initStatsCounters();

  // Setup WhatsApp Dynamic Number Links globally
  setupWhatsAppLinks();
});

// ==========================================================================
// LOADER LOGIC
// ==========================================================================
function initLoader() {
  const loader = document.getElementById("loader");
  if (loader) {
    window.addEventListener("load", () => {
      setTimeout(() => {
        loader.classList.add("fade-out");
      }, 500); // 500ms brief hold to ensure smooth transition
    });
    // Fallback if window load doesn't trigger
    setTimeout(() => {
      loader.classList.add("fade-out");
    }, 2500);
  }
}

// ==========================================================================
// SCROLL EVENTS (STICKY NAV, PROGRESS BAR, SCROLL TO TOP)
// ==========================================================================
function initScrollEvents() {
  const navbar = document.getElementById("navbar");
  const scrollProgress = document.getElementById("scrollProgress");
  const scrollTopBtn = document.getElementById("scrollTop");
  
  // Track scroll details
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY;
    const windowHeight = document.documentElement.scrollHeight - window.innerHeight;
    
    // 1. Sticky Navbar glassmorphism trigger
    if (scrollPos > 50) {
      navbar.classList.add("scrolled");
    } else {
      navbar.classList.remove("scrolled");
    }

    // 2. Scroll Progress Bar computation
    if (scrollProgress && windowHeight > 0) {
      const scrolledPercent = (scrollPos / windowHeight) * 100;
      scrollProgress.style.width = scrolledPercent + "%";
    }

    // 3. Scroll To Top visibility trigger
    if (scrollTopBtn) {
      if (scrollPos > 500) {
        scrollTopBtn.classList.add("active");
      } else {
        scrollTopBtn.classList.remove("active");
      }
    }
  });

  // Action scroll to top
  if (scrollTopBtn) {
    scrollTopBtn.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: "smooth"
      });
    });
  }
}

// ==========================================================================
// MOBILE OVERLAY NAVIGATION MENU
// ==========================================================================
function initMobileMenu() {
  const hamburger = document.getElementById("hamburger");
  const mobileOverlay = document.getElementById("mobileOverlay");
  const mobileLinks = document.querySelectorAll(".mobile-nav-link");

  const toggleMenu = () => {
    hamburger.classList.toggle("active");
    mobileOverlay.classList.toggle("active");
    // Toggle scroll lock on body
    document.body.style.overflow = mobileOverlay.classList.contains("active") ? "hidden" : "";
  };

  if (hamburger && mobileOverlay) {
    hamburger.addEventListener("click", toggleMenu);
    
    // Close mobile overlay on links click
    mobileLinks.forEach(link => {
      link.addEventListener("click", () => {
        if (mobileOverlay.classList.contains("active")) {
          toggleMenu();
        }
      });
    });
  }
}

// ==========================================================================
// TYPING EFFECT LOGIC
// ==========================================================================
function initTypingEffect() {
  const typingTextEl = document.getElementById("typing-text");
  if (!typingTextEl) return;

  const words = [
    "Website Profesional.",
    "Aplikasi Android.",
    "Sistem Informasi.",
    "Tugas Kuliah IT.",
    "Skripsi Informatika.",
    "Database MySQL.",
    "RESTful API."
  ];
  
  let wordIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  const type = () => {
    const currentWord = words[wordIndex];
    
    if (isDeleting) {
      // Remove character
      typingTextEl.textContent = currentWord.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Deleting is faster
    } else {
      // Add character
      typingTextEl.textContent = currentWord.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 120; // Typing speed
    }

    // Word finishes typing
    if (!isDeleting && charIndex === currentWord.length) {
      isDeleting = true;
      typingSpeed = 1500; // Delay before deleting word
    } 
    // Word finishes deleting
    else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      wordIndex = (wordIndex + 1) % words.length;
      typingSpeed = 500; // Pause before typing next word
    }

    setTimeout(type, typingSpeed);
  };

  // Start typing loop
  setTimeout(type, 800);
}

// ==========================================================================
// THEME SWITCHER (DARK / LIGHT THEME)
// ==========================================================================
function initThemeToggle() {
  const themeToggle = document.getElementById("themeToggle");
  if (!themeToggle) return;

  // Retrieve saved theme preference from local storage
  const savedTheme = localStorage.getItem("jjpTheme") || "dark-theme";
  document.body.className = savedTheme;

  themeToggle.addEventListener("click", () => {
    if (document.body.classList.contains("dark-theme")) {
      document.body.classList.replace("dark-theme", "light-theme");
      localStorage.setItem("jjpTheme", "light-theme");
    } else {
      document.body.classList.replace("light-theme", "dark-theme");
      localStorage.setItem("jjpTheme", "dark-theme");
    }
  });
}

// ==========================================================================
// PORTFOLIO FILTER LOGIC
// ==========================================================================
function initPortfolioFilters() {
  const filterBtns = document.querySelectorAll(".filter-btn");
  const portfolioCards = document.querySelectorAll(".portfolio-card");

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      // Update active btn status
      filterBtns.forEach(b => b.classList.remove("active"));
      btn.classList.add("active");

      const filterVal = btn.getAttribute("data-filter");

      portfolioCards.forEach(card => {
        const categories = card.getAttribute("data-categories").split(" ");
        
        if (filterVal === "all") {
          card.classList.add("show");
        } else if (categories.includes(filterVal)) {
          card.classList.add("show");
        } else {
          card.classList.remove("show");
        }
      });

      // Refresh AOS to catch new layout positions
      setTimeout(() => {
        AOS.refresh();
      }, 300);
    });
  });
}

// ==========================================================================
// PORTFOLIO DETAILS MODAL POPUP MANAGER
// ==========================================================================
function initPortfolioModal() {
  const detailTriggers = document.querySelectorAll(".btn-detail-trigger");
  const modal = document.getElementById("projectModal");
  const modalClose = document.getElementById("modalClose");
  
  if (!modal || !modalClose) return;

  // Modal elements to bind
  const modalImg = document.getElementById("modalImg");
  const modalTitle = document.getElementById("modalTitle");
  const modalCategory = document.getElementById("modalCategory");
  const modalStatus = document.getElementById("modalStatus");
  const modalDesc = document.getElementById("modalDesc");
  const modalYear = document.getElementById("modalYear");
  const modalTechContainer = document.getElementById("modalTech");
  const modalFeaturesContainer = document.getElementById("modalFeatures");
  const modalCtaBtn = document.getElementById("modalCtaBtn");

  const openModal = (projectId) => {
    const data = projectsData[projectId];
    if (!data) return;

    // Bind basic content
    modalImg.src = data.image;
    modalImg.alt = data.title;
    modalTitle.textContent = data.title;
    modalCategory.textContent = data.category;
    modalStatus.textContent = data.status;
    modalDesc.textContent = data.desc;
    modalYear.textContent = data.year;

    // Bind technology tags
    modalTechContainer.innerHTML = "";
    data.tech.forEach(t => {
      const tag = document.createElement("span");
      tag.textContent = t;
      modalTechContainer.appendChild(tag);
    });

    // Bind features list
    modalFeaturesContainer.innerHTML = "";
    data.features.forEach(f => {
      const li = document.createElement("li");
      li.innerHTML = `<i class="fa-solid fa-circle-check"></i> <span>${f}</span>`;
      modalFeaturesContainer.appendChild(li);
    });

    // Bind WhatsApp CTA Button dynamic link
    const dynamicMsg = `Halo Admin Jasa Joki Web, saya tertarik memesan project IT serupa dengan: ${data.title} (${data.category})`;
    modalCtaBtn.href = `https://wa.me/${JJP_CONFIG.whatsappNumber}?text=${encodeURIComponent(dynamicMsg)}`;

    // Toggle Modal class
    modal.classList.add("active");
    document.body.style.overflow = "hidden"; // Lock scroll
  };

  const closeModal = () => {
    modal.classList.remove("active");
    // Enable scroll only if mobile menu overlay is NOT active
    const mobileOverlay = document.getElementById("mobileOverlay");
    if (mobileOverlay && !mobileOverlay.classList.contains("active")) {
      document.body.style.overflow = "";
    }
  };

  // Event triggers
  detailTriggers.forEach(trigger => {
    trigger.addEventListener("click", (e) => {
      e.preventDefault();
      const projectId = trigger.getAttribute("data-project-id");
      openModal(projectId);
    });
  });

  modalClose.addEventListener("click", closeModal);
  
  // Close clicking on background overlay
  modal.addEventListener("click", (e) => {
    if (e.target === modal) {
      closeModal();
    }
  });

  // Close with Escape key
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && modal.classList.contains("active")) {
      closeModal();
    }
  });
}

// ==========================================================================
// GALLERY MASONRY LIGHTBOX fullscreen MANAGER
// ==========================================================================
function initGalleryLightbox() {
  const galleryItems = document.querySelectorAll(".gallery-item");
  const lightbox = document.getElementById("lightboxOverlay");
  
  if (!lightbox) return;

  const lightboxImg = document.getElementById("lightboxImg");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeBtn = lightbox.querySelector(".lightbox-close-btn");
  const prevBtn = lightbox.querySelector(".lightbox-nav-btn.prev");
  const nextBtn = lightbox.querySelector(".lightbox-nav-btn.next");
  
  let currentIndex = 0;
  const imageSources = [];
  const imageCaptions = [];

  // Parse all gallery items images details
  galleryItems.forEach((item, index) => {
    const img = item.querySelector(".gallery-img");
    const title = item.querySelector(".gallery-title");
    
    imageSources.push(img.src);
    imageCaptions.push(title ? title.textContent : img.alt);

    item.addEventListener("click", () => {
      currentIndex = index;
      openLightbox();
    });
  });

  const openLightbox = () => {
    lightboxImg.src = imageSources[currentIndex];
    lightboxCaption.textContent = imageCaptions[currentIndex];
    lightbox.classList.add("active");
    document.body.style.overflow = "hidden";
  };

  const closeLightbox = () => {
    lightbox.classList.remove("active");
    const mobileOverlay = document.getElementById("mobileOverlay");
    const projectModal = document.getElementById("projectModal");
    if ((!mobileOverlay || !mobileOverlay.classList.contains("active")) && (!projectModal || !projectModal.classList.contains("active"))) {
      document.body.style.overflow = "";
    }
  };

  const showNext = () => {
    currentIndex = (currentIndex + 1) % imageSources.length;
    lightboxImg.src = imageSources[currentIndex];
    lightboxCaption.textContent = imageCaptions[currentIndex];
  };

  const showPrev = () => {
    currentIndex = (currentIndex - 1 + imageSources.length) % imageSources.length;
    lightboxImg.src = imageSources[currentIndex];
    lightboxCaption.textContent = imageCaptions[currentIndex];
  };

  // Click triggers
  closeBtn.addEventListener("click", closeLightbox);
  nextBtn.addEventListener("click", (e) => { e.stopPropagation(); showNext(); });
  prevBtn.addEventListener("click", (e) => { e.stopPropagation(); showPrev(); });
  
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox || e.target === lightbox.querySelector(".lightbox-content")) {
      closeLightbox();
    }
  });

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (lightbox.classList.contains("active")) {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowRight") showNext();
      if (e.key === "ArrowLeft") showPrev();
    }
  });
}

// ==========================================================================
// TESTIMONIAL CAROUSEL SLIDER LOGIC
// ==========================================================================
function initTestimonialSlider() {
  const slider = document.getElementById("testimonialSlider");
  const slides = document.querySelectorAll(".testimonial-slide");
  const prevBtn = document.getElementById("prevBtn");
  const nextBtn = document.getElementById("nextBtn");
  const dotsContainer = document.getElementById("sliderDots");

  if (!slider || slides.length === 0) return;

  let slideIndex = 0;
  const totalSlides = slides.length;

  // Create dot navigation points dynamically
  dotsContainer.innerHTML = "";
  for (let i = 0; i < totalSlides; i++) {
    const dot = document.createElement("button");
    dot.classList.add("slider-dot");
    if (i === 0) dot.classList.add("active");
    dot.setAttribute("aria-label", `Go to slide ${i + 1}`);
    dotsContainer.appendChild(dot);

    dot.addEventListener("click", () => {
      slideIndex = i;
      updateSlider();
    });
  }

  const dots = document.querySelectorAll(".slider-dot");

  const updateSlider = () => {
    // Translate slider offset
    slider.style.transform = `translateX(-${slideIndex * 100}%)`;
    
    // Update dots state
    dots.forEach(d => d.classList.remove("active"));
    dots[slideIndex].classList.add("active");
  };

  const nextSlide = () => {
    slideIndex = (slideIndex + 1) % totalSlides;
    updateSlider();
  };

  const prevSlide = () => {
    slideIndex = (slideIndex - 1 + totalSlides) % totalSlides;
    updateSlider();
  };

  // Controls triggers
  nextBtn.addEventListener("click", nextSlide);
  prevBtn.addEventListener("click", prevSlide);

  // Auto Slider interval setup (8 seconds)
  let autoSlideTimer = setInterval(nextSlide, 8000);

  // Reset timer on user controls interaction
  const resetTimer = () => {
    clearInterval(autoSlideTimer);
    autoSlideTimer = setInterval(nextSlide, 8000);
  };

  [prevBtn, nextBtn, dotsContainer].forEach(el => {
    if (el) el.addEventListener("click", resetTimer);
  });
}

// ==========================================================================
// FAQ ACCORDION HANDLER
// ==========================================================================
function initFaqAccordion() {
  const accordionHeaders = document.querySelectorAll(".accordion-header");

  accordionHeaders.forEach(header => {
    header.addEventListener("click", () => {
      const item = header.parentElement;
      const content = header.nextElementSibling;
      const isOpen = item.classList.contains("active");

      // Close all other accordion items first
      document.querySelectorAll(".accordion-item").forEach(itm => {
        itm.classList.remove("active");
        itm.querySelector(".accordion-content").style.maxHeight = null;
      });

      // Toggle current panel
      if (!isOpen) {
        item.classList.add("active");
        content.style.maxHeight = content.scrollHeight + "px";
      } else {
        item.classList.remove("active");
        content.style.maxHeight = null;
      }
    });
  });
}

// ==========================================================================
// STATS COUNTERS (ANIMATED COUNT TO TARGET ON VIEWPORT ENTER)
// ==========================================================================
function initStatsCounters() {
  const counterEls = document.querySelectorAll(".stat-number");
  
  if (counterEls.length === 0) return;

  const countUp = (el) => {
    const target = parseInt(el.getAttribute("data-target"), 10);
    const suffix = el.getAttribute("data-suffix") || "+";
    let count = 0;
    
    // Counting animation duration (1.5 seconds)
    const duration = 1500;
    const speed = Math.ceil(target / (duration / 16)); // ~60fps requestAnimationFrame increments
    
    const updateCount = () => {
      count += speed;
      if (count >= target) {
        el.textContent = target + suffix;
      } else {
        el.textContent = count + suffix;
        requestAnimationFrame(updateCount);
      }
    };
    
    updateCount();
  };

  // IntersectionObserver to start counting only when visible in viewport
  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        countUp(entry.target);
        obs.unobserve(entry.target); // Trigger count up only once
      }
    });
  }, { threshold: 0.5 });

  counterEls.forEach(el => observer.observe(el));
}

// ==========================================================================
// SETUP WHATSAPP LINKS GLOBALLY
// ==========================================================================
function setupWhatsAppLinks() {
  const links = document.querySelectorAll("a[href^='https://wa.me/']");
  links.forEach(link => {
    const url = new URL(link.href);
    const textParam = url.searchParams.get("text") || JJP_CONFIG.whatsappDefaultMsg;
    
    // Update href using centralized number config
    link.href = `https://wa.me/${JJP_CONFIG.whatsappNumber}?text=${encodeURIComponent(textParam)}`;
  });
}

