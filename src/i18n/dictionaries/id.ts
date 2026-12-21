import type { DeepPartial } from "../locale";
import { en } from "./en";

export const id: DeepPartial<typeof en> = {
  metadata: {
    title: "Erfan Eka Maulana — Web Developer & UI/UX Designer",
    description:
      "Portofolio Erfan Eka Maulana, Web Developer dan UI/UX Designer dari Ciamis, Jawa Barat, Indonesia.",
  },
  navigation: {
    mainNavigation: "Navigasi utama",
    home: "Beranda",
    about: "Tentang",
    journey: "Perjalanan",
    projects: "Proyek",
    contact: "Kontak",
    languageSwitcher: "Pilih bahasa",
    switchToEnglish: "Ganti bahasa ke Inggris",
    switchToIndonesian: "Ganti bahasa ke Indonesia",
  },
  preloader: {
    title: "Intro portofolio",
    skip: "Lewati",
    loading: "Memuat pengalaman",
    phases: ["Rancang", "Kode", "Bangun"],
  },
  hero: {
    eyebrow: "PORTOFOLIO · 2026",
    portraitAlt: "Foto Erfan Eka Maulana",
    noteLeft:
      "Mahasiswa Informatika yang senang membangun website dan merancang pengalaman digital yang mudah digunakan.",
    noteRight:
      "Berangkat dari ide, dirancang dengan teliti, lalu diwujudkan menjadi produk yang bermanfaat.",
    location: "Ciamis, Jawa Barat, Indonesia",
    scroll: "Gulir untuk mengenal saya",
  },
  about: {
    eyebrow: "TENTANG SAYA",
    title: "Merancang dengan rasa ingin tahu. Membangun dengan tujuan.",
    cta: "Lihat perjalanan saya",
    photoCaption: "ERFAN EKA MAULANA · DEVELOPER",
    photoAlt: "Foto profil Erfan Eka Maulana",
    paragraphs: [
      "Saya Erfan, mahasiswa Informatika Universitas Siliwangi yang tertarik pada web development dan UI/UX design. Saya menikmati proses mengubah kebutuhan menjadi sistem dan antarmuka yang terasa jelas, rapi, serta nyaman digunakan.",
      "Saya pernah mengerjakan proyek dengan Laravel, merancang antarmuka di Figma, dan berkolaborasi dalam tim. Saat ini saya terus memperdalam kemampuan frontend maupun backend untuk tumbuh sebagai web developer.",
    ],
    values: [
      { number: "01", text: "Berpikir sistematis" },
      { number: "02", text: "Berorientasi pada pengguna" },
      { number: "03", text: "Terbuka untuk berkolaborasi" },
    ],
  },
  path: {
    eyebrow: "PERJALANAN SEJAUH INI",
    title: "Dari proses belajar menjadi karya.",
    description:
      "Ringkasan perjalanan, pendidikan, dan fokus yang membentuk karya saya.",
    metrics: {
      projectLabel: "Proyek terdokumentasi",
      projectDescription:
        "Pilihan proyek web yang dikerjakan melalui proses belajar dan kolaborasi.",
      studentValue: "2026",
      studentLabel: "Mahasiswa Informatika",
      studentDescription: "Universitas Siliwangi · Tasikmalaya",
      focusValue: "UI/UX + Web",
      focusLabel: "Fokus saat ini",
      focusDescription:
        "Merancang antarmuka yang jelas dan membangun pengalaman web yang bermanfaat.",
    },
    timelineEyebrow: "TONGGAK PERJALANAN",
    timeline: [
      {
        label: "FONDASI",
        title: "SMK",
        description:
          "Membangun fondasi awal dalam perjalanan menuju Informatika dan pengembangan web.",
      },
      {
        label: "PROYEK TIM",
        title: "LSP SMKN 1 Ciamis",
        description:
          "Mengoordinasikan pekerjaan tim dan mengimplementasikan halaman penting untuk website sertifikasi kompetensi.",
      },
      {
        label: "INFORMATIKA · 2026",
        title: "Universitas Siliwangi",
        description:
          "Menempuh pendidikan sarjana dan terus mengembangkan kemampuan web development serta UI/UX.",
      },
      {
        label: "KOMUNITAS KAMPUS",
        title: "PPKM Informatika",
        description:
          "Berpartisipasi dalam kegiatan dan kolaborasi di lingkungan Informatika.",
      },
    ],
  },
  journey: {
    eyebrow: "PENGALAMAN & PENDIDIKAN",
    title: "Belajar, bekerja, dan terus bertumbuh.",
    description:
      "Setiap pengalaman menjadi kesempatan untuk berkontribusi dan memahami bagaimana teknologi membantu orang.",
    experience: {
      eyebrow: "PENGALAMAN",
      title: "IT Support",
      place: "SAKATA Innovation Center · Tasikmalaya",
      period: "2025 — 2026",
      responsibilities: [
        "Mengelola data peserta pelatihan Koding dan Kecerdasan Artifisial.",
        "Membantu fasilitator dalam kegiatan pelatihan.",
        "Membuat website katalog produk.",
      ],
      toolsLabel: "Tools yang digunakan",
    },
    education: {
      eyebrow: "PENDIDIKAN",
      title: "Informatika",
      place: "Universitas Siliwangi · Tasikmalaya",
      period: "2026 — sekarang",
      description:
        "Menempuh pendidikan Sarjana dengan minat pada pengembangan aplikasi web, perancangan sistem, serta desain antarmuka.",
      tags: ["Web Development", "UI/UX", "Figma"],
    },
  },
  skills: {
    eyebrow: "YANG SAYA KERJAKAN",
    title: "Dari ide awal hingga siap digunakan.",
    description:
      "Saya memadukan kemampuan teknis dan perhatian pada pengalaman pengguna untuk membangun solusi yang utuh.",
    groups: [
      {
        title: "Frontend",
        icon: "</>",
        items: ["HTML", "CSS", "JavaScript", "Desain Responsif"],
      },
      {
        title: "Backend",
        icon: "{ }",
        items: ["Laravel", "PHP", "REST API"],
      },
      {
        title: "Database",
        icon: "01",
        items: ["MySQL", "Perancangan ERD"],
      },
      {
        title: "Tools & Design",
        icon: "✳",
        items: ["Figma", "Git & GitHub", "VS Code", "Canva"],
      },
    ],
    workStyle: "CARA SAYA BEKERJA",
    workStyleItems: [
      "Problem solving",
      "Logika pemrograman",
      "Perancangan sistem",
      "Kolaborasi",
    ],
  },
  techStack: {
    eyebrow: "TECH STACK",
    title: "Tools untuk karya digital yang bermanfaat.",
    description:
      "Filter ekosistem berdasarkan bidang. Jumlah proyek mengikuti teknologi yang tercatat pada proyek portofolio.",
    filterLabel: "Filter teknologi",
    filters: {
      all: "Semua",
      frontend: "Frontend & UI",
      backend: "Backend & Database",
      tools: "Tools & Design",
    },
    categories: {
      frontend: "FRONTEND & UI",
      backend: "BACKEND & DATA",
      tools: "TOOLS & DESIGN",
    },
    projectSingular: "proyek",
    projectPlural: "proyek",
    ecosystemLabel: "Ekosistem",
    items: [
      {
        name: "React",
        category: "frontend",
        description: "Antarmuka berbasis komponen",
      },
      {
        name: "Next.js",
        category: "frontend",
        description: "Aplikasi React full-stack",
      },
      {
        name: "TypeScript",
        category: "frontend",
        description: "Pengembangan JavaScript bertipe",
      },
      {
        name: "Tailwind CSS",
        category: "frontend",
        description: "Styling antarmuka berbasis utility",
      },
      {
        name: "HTML",
        category: "frontend",
        description: "Struktur halaman semantik",
      },
      {
        name: "CSS",
        category: "frontend",
        description: "Sistem visual responsif",
      },
      {
        name: "JavaScript",
        category: "frontend",
        description: "Pengalaman web interaktif",
      },
      {
        name: "PHP",
        category: "backend",
        description: "Pengembangan web sisi server",
      },
      {
        name: "Laravel",
        category: "backend",
        description: "Aplikasi web dan REST API",
      },
      {
        name: "Python",
        category: "backend",
        description: "Scripting dan pengembangan serbaguna",
      },
      {
        name: "Node.js",
        category: "backend",
        description: "Runtime JavaScript untuk tools server",
      },
      {
        name: "Supabase",
        category: "backend",
        description: "Database dan layanan aplikasi terkelola",
      },
      {
        name: "MySQL",
        category: "backend",
        description: "Penyimpanan data relasional",
      },
      {
        name: "REST API",
        category: "backend",
        description: "Integrasi layanan web terstruktur",
      },
      {
        name: "Figma",
        category: "tools",
        description: "Desain antarmuka dan prototipe",
      },
      {
        name: "Canva",
        category: "tools",
        description: "Komunikasi visual dan desain grafis",
      },
      {
        name: "Git & GitHub",
        category: "tools",
        description: "Kontrol versi dan kolaborasi",
      },
      {
        name: "VS Code",
        category: "tools",
        description: "Alur kerja pengeditan kode",
      },
    ],
  },
  projects: {
    eyebrow: "KARYA PILIHAN",
    title: "Proyek yang saya bangun.",
    description:
      "Beberapa karya yang memberi ruang untuk belajar, bekerja sama, dan membuat proses sehari-hari menjadi lebih mudah.",
    filterLabel: "Filter proyek",
    technologiesLabel: "Teknologi",
    filters: {
      all: "Semua",
      web: "Web",
      uiUx: "UI/UX",
    },
    imageAlt: "Pratinjau proyek:",
    viewProject: "Lihat proyek:",
    openCaseStudy: "Buka studi kasus",
    caseStudyLabel: "STUDI KASUS PROYEK",
    previewLabel: "TAMPILAN PROYEK",
    challengeTitle: "Tantangan",
    solutionTitle: "Solusi",
    close: "Tutup studi kasus",
    fallbackChallenge:
      "Proyek ini menjawab kebutuhan praktis yang ditemukan saat perencanaan. Tambahkan masalah pengguna dan batasannya di sini.",
    fallbackSolution:
      "Solusi digital dikembangkan untuk proyek ini. Tambahkan detail implementasi dan hasilnya di sini.",
    live: "Live",
    github: "GitHub",
    items: {
      "lsp-smkn-1-ciamis": {
        role: "Project Manager & Frontend Developer",
        description:
          "Sistem berbasis web untuk mengelola proses sertifikasi kompetensi, data asesi dan asesor, skema, serta informasi penilaian secara terpusat.",
        challenge:
          "Data sertifikasi asesi, asesor, skema kompetensi, dan penilaian masih dikelola secara manual atau terpisah. Proses ini memperlambat pekerjaan, meningkatkan risiko kesalahan pencatatan, dan menyulitkan akses informasi.",
        solution:
          "Platform web terpusat menyatukan data sertifikasi dan informasi publik. Saya mengoordinasikan proyek serta mengimplementasikan halaman Beranda, Kompetensi & Data Skema, dan Kontak.",
      },
      "cafe-engineering": {
        role: "Full Stack Developer",
        description:
          "Website POS dan pemesanan online untuk membantu pelanggan memesan makanan dan minuman serta mengurangi antrean di Cafe Engineering.",
        challenge:
          "Pemesanan langsung dapat menimbulkan antrean dan menyulitkan pelanggan saat memesan makanan maupun minuman.",
        solution:
          "Website POS dan pemesanan delivery online dikembangkan agar pelanggan lebih mudah memesan dan alur layanan lebih efisien.",
      },
    },
    uiUxSlot: {
      imageAlt: "Slot untuk proyek UI/UX berikutnya",
      caption: "STUDI KASUS · SEGERA",
      title: "Studi kasus berikutnya",
      role: "Slot proyek UI/UX",
      description:
        "Ruang untuk menampilkan proses dan hasil desain setelah detail proyek serta dokumentasinya siap dibagikan.",
      categoryLabel: "Kategori proyek",
    },
  },
  highlights: {
    eyebrow: "HIGHLIGHT KOLABORASI",
    title: "Kontribusi nyata, dibangun bersama.",
    previous: "Highlight sebelumnya",
    next: "Highlight berikutnya",
    regionLabel: "Highlight kolaborasi",
    cards: [
      {
        eyebrow: "MANAJEMEN PROYEK",
        title: "Menyatukan arah tim.",
        description:
          "Membagi tugas, menyusun timeline, dan memantau progres tim untuk proyek LSP SMKN 1 Ciamis.",
        index: "01",
      },
      {
        eyebrow: "PENGEMBANGAN FRONTEND",
        title: "Mewujudkan desain ke web.",
        description:
          "Mengimplementasikan halaman Beranda, Kompetensi & Data Skema, dan Kontak dengan HTML dan CSS.",
        index: "02",
      },
      {
        eyebrow: "DUKUNGAN PENDIDIKAN",
        title: "Mendukung proses belajar.",
        description:
          "Mengelola data peserta dan mendampingi fasilitator dalam pelatihan Koding dan Kecerdasan Artifisial.",
        index: "03",
      },
      {
        eyebrow: "PENGEMBANGAN FULL STACK",
        title: "Membantu pemesanan lebih mudah.",
        description:
          "Mengembangkan website POS Cafe Engineering untuk mendukung pemesanan makanan dan minuman.",
        index: "04",
      },
    ],
  },
  credentials: {
    eyebrow: "SERTIFIKAT & PENCAPAIAN",
    title: "Pembelajaran, pengalaman, dan pencapaian.",
    description:
      "Ruang untuk sertifikat dan pencapaian. Item tanpa scan ditandai dengan jelas sebagai placeholder.",
    filterLabel: "Filter kredensial",
    filters: {
      all: "Semua",
      certificates: "Sertifikat",
      achievements: "Pencapaian",
    },
    categories: {
      certificate: "SERTIFIKAT",
      achievement: "PENCAPAIAN",
    },
    previewPlaceholder: "PRATINJAU AKAN DITAMBAHKAN",
    previewEyebrow: "PRATINJAU KREDENSIAL",
    editNote:
      "Pratinjau placeholder — ganti kartu ini dengan gambar sertifikat atau pencapaian asli saat sudah siap.",
    close: "Tutup pratinjau kredensial",
    items: [
      {
        id: "sakata-internship",
        category: "certificate",
        title: "Sertifikat Magang",
        issuer: "SAKATA Innovation Center",
        date: "2025 — 2026",
        description:
          "Pengalaman magang di bidang IT Support. Tambahkan scan sertifikat asli untuk melengkapi pratinjau ini.",
      },
      {
        id: "certificate-placeholder",
        category: "certificate",
        title: "Tambahkan nama sertifikat",
        issuer: "Tambahkan lembaga penerbit",
        date: "Tahun",
        description:
          "Ganti placeholder ini dengan sertifikat asli dan file gambarnya.",
      },
      {
        id: "achievement-placeholder",
        category: "achievement",
        title: "Tambahkan nama pencapaian",
        issuer: "Tambahkan penyelenggara atau institusi",
        date: "Tahun",
        description:
          "Ganti placeholder ini dengan pencapaian terverifikasi beserta detail pendukung.",
      },
    ],
  },
  faq: {
    eyebrow: "FAQ",
    title: "Beberapa hal yang mungkin ingin kamu tahu.",
    intro: "Belum menemukan jawaban? Silakan hubungi saya secara langsung.",
    contactLinkLabel: "Email Erfan",
    items: [
      {
        question: "Apa fokus utama Erfan saat ini?",
        answer:
          "Saya mahasiswa Informatika Universitas Siliwangi yang berfokus mengembangkan kemampuan web development dan UI/UX design.",
      },
      {
        question: "Proyek apa saja yang pernah dikerjakan?",
        answer:
          "Saya pernah berkontribusi pada website LSP SMKN 1 Ciamis dan mengembangkan website POS Cafe Engineering.",
      },
      {
        question: "Teknologi dan tools apa yang digunakan?",
        answer:
          "Beberapa tools yang saya gunakan antara lain Laravel, HTML, CSS, JavaScript, MySQL, Figma, Git, dan Visual Studio Code.",
      },
      {
        question: "Bagaimana memulai diskusi kolaborasi?",
        answer:
          "Silakan hubungi saya untuk membicarakan ide atau kesempatan yang ingin kamu diskusikan.",
      },
    ],
  },
  contact: {
    eyebrow: "ADA IDE YANG INGIN DIWUJUDKAN?",
    titleLineOne: "Mari buat sesuatu",
    titleLineTwo: "yang bermakna.",
    description:
      "Saya terbuka untuk berbincang tentang proyek, kesempatan, atau kolaborasi baru.",
    button: "Hubungi saya",
    copyEmail: "Salin email",
    copied: "Disalin!",
    copyError: "Tidak dapat menyalin. Silakan salin alamat email secara manual.",
    viewResume: "Lihat CV",
  },
  marquee: {
    phrases: ["Membangun masa depan", "Terbuka untuk kolaborasi"],
  },
  footer: {
    role: "Web Developer & UI/UX Designer",
    location: "Ciamis, Jawa Barat, Indonesia",
    socialLabels: {
      github: "GitHub",
      linkedin: "LinkedIn",
      instagram: "Instagram",
      email: "Email Erfan",
    },
    socialLinksLabel: "Tautan media sosial",
    copyright: "© 2026 Erfan Eka Maulana",
    downloadCv: "Unduh CV",
    backToTop: "Kembali ke atas",
  },
};
