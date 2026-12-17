/**
 * MHR Studio — Data Terpusat Landing Page
 * ---------------------------------------------------------------------------
 * Semua data apps, skills, profil, FAQ, dan kontak disimpan di file ini agar
 * mudah ditambah atau diperbarui tanpa menyentuh struktur HTML/JS utama.
 *
 * Catatan: Kolom kosong ('') atau bertanda "[isi: ...]" adalah placeholder
 * yang dapat Anda lengkapi kapan saja.
 */

window.MHR_DATA = {
  site: {
    brandName: 'MHR Studio',
    tagline: 'Smart Tools, Easy Life!',
    domain: 'mhrstudio.my.id',
    logoPath: 'assets/logo-mhr.webp',
    year: 2026
  },

  hero: {
    eyebrow: 'MHR Studio · Mobile Apps & Digital Craft',
    title: 'Smart Tools, Easy Life!',
    subtitle:
      'Studio independen oleh Muhammad Hafizh Ramadani yang merancang aplikasi Android praktis di Google Play Store, didukung keahlian web, motion graphic, dan jaringan.',
    primaryCta: {
      label: 'Lihat Apps',
      href: '#apps'
    },
    secondaryCta: {
      label: 'Hubungi Saya',
      href: '#kontak'
    },
    stats: [
      {
        value: '4',
        label: 'Aplikasi Live di Play Store',
        mobileLabel: 'app rilis',
        isPlaceholder: false
      },
      {
        value: '6',
        label: 'Total Aplikasi di Katalog',
        mobileLabel: 'total aplikasi',
        isPlaceholder: false
      },
      {
        value: '4',
        label: 'Kategori Keahlian',
        mobileLabel: 'bidang keahlian',
        isPlaceholder: false
      }
    ]
  },

  /* Strip tools — ikon monokrom + label di bawahnya, tampil diam tanpa gerak sesuai PRD */
  tools: [
    { name: 'Flutter', icon: 'flutter' },
    { name: 'Dart', icon: 'dart' },
    { name: 'Android', icon: 'android' },
    { name: 'AdMob', iconImg: 'assets/tool-admob.webp' },
    { name: 'In-App Purchase', icon: 'iap' },
    { name: 'Google Play ASO', icon: 'play' },
    { name: 'WordPress', icon: 'wordpress' },
    { name: 'Hermes Agent', iconImg: 'assets/tool-hermes.webp' },
    { name: '9 Router', iconImg: 'assets/tool-9router.webp' },
    { name: 'VPS', icon: 'vps' },
    { name: 'Tailscale', icon: 'tailscale' },
    { name: 'Firebase', iconImg: 'assets/tool-firebase.webp' },
    { name: 'TrueNAS', icon: 'truenas' },
    { name: 'CorelDRAW', icon: 'coreldraw' },
    { name: 'After Effects', icon: 'aftereffects' },
    { name: 'Premiere Pro', icon: 'premiere' },
    { name: 'Network Topology', icon: 'network' }
  ],

  /* Katalog Apps — tambah objek baru di sini untuk menambah kartu app */
  apps: [
    {
      id: 'kumpulan-kuis-un-smp',
      name: 'Kumpulan Kuis Soal UN SMP/MTs',
      // TODO: isi deskripsi singkat aplikasi
      description: 'Aplikasi latihan Ujian Nasional SMP/MTs terbaru dan dilengkapi materi pelajaran',
      status: 'Sudah di Play Store',
      statusType: 'live',
      icon: 'assets/app-kuis-un-smp.webp',
      iconAlt: 'Ikon placeholder aplikasi Kumpulan Kuis Soal UN SMP/MTs',
      playStoreUrl:
        'https://play.google.com/store/apps/details?id=com.mhrstudio.kumpulansoalunsmp&hl=en',
      // TODO: isi tautan kebijakan privasi khusus app ini
      privacyPolicyUrl: ''
    },
    {
      id: 'pas-foto-kilat',
      name: 'Pas Foto Kilat: Resize 3x4',
      // TODO: isi deskripsi singkat aplikasi
      description: 'Aplikasi pas foto ringan ukuran 3x4, 4x6, 2x3 dengan fitur kompres KB untuk lamar kerja',
      status: 'Sudah di Play Store',
      statusType: 'live',
      icon: 'assets/app-pas-foto-kilat.webp',
      iconAlt: 'Ikon placeholder aplikasi Pas Foto Kilat: Resize 3x4',
      playStoreUrl:
        'https://play.google.com/store/apps/details?id=com.pasfoto.resizer&hl=en',
      privacyPolicyUrl:
        'https://hpt2109.github.io/pas-foto-kilat/privacy-policy'
    },
    {
      id: 'alarm-from-hell',
      name: 'Alarm From Hell: Mission',
      description: 'Alarm prank yang baru berhenti setelah misi selesai',
      status: 'Sudah di Play Store',
      statusType: 'live',
      icon: 'assets/app-alarm-from-hell.webp',
      iconAlt: 'Ikon placeholder aplikasi Alarm From Hell: Mission',
      playStoreUrl:
        'https://play.google.com/store/apps/details?id=com.mhrstudio.alarmpushlock.mission&hl=en',
      privacyPolicyUrl:
        'https://mhrstudio.github.io/alarm-from-hell-privacy/'
    },
    {
      id: 'hijab-cartoon-parallax',
      name: 'Hijab Cartoon Parallax Effects',
      // TODO: isi deskripsi singkat aplikasi
      description: 'Koleksi wallpaper gambar kartun muslimah berjilbab dengan efek paralaks',
      status: 'Sudah di Play Store',
      statusType: 'live',
      icon: 'assets/app-hijab-parallax.webp',
      iconAlt: 'Ikon placeholder aplikasi Hijab Cartoon Parallax Effects',
      playStoreUrl:
        'https://play.google.com/store/apps/details?id=com.mhrstudio.cutehijabcartoonwallpapers4k&hl=en',
      // TODO: isi tautan kebijakan privasi khusus app ini
      privacyPolicyUrl: ''
    },
    {
      id: 'resiku',
      name: 'ResiKu: Pengelola Screenshot',
      description: 'Auto-clean, OCR offline, pengelompokan otomatis',
      status: 'Segera',
      statusType: 'placeholder',
      icon: 'assets/app-resiku.webp',
      iconAlt: 'Ikon placeholder aplikasi ResiKu: Pengelola Screenshot',
      // TODO: isi tautan Play Store setelah rilis
      playStoreUrl: '',
      // TODO: isi tautan kebijakan privasi khusus app ini
      privacyPolicyUrl: ''
    },
    {
      id: 'stiker-suara-wa',
      name: 'Stiker Suara WA',
      description: 'Stiker bersuara untuk WhatsApp',
      status: 'Segera',
      statusType: 'placeholder',
      icon: 'assets/app-stiker-suara-wa.webp',
      iconAlt: 'Ikon placeholder aplikasi Stiker Suara WA',
      // TODO: isi tautan Play Store setelah rilis
      playStoreUrl: '',
      // TODO: isi tautan kebijakan privasi khusus app ini
      privacyPolicyUrl: ''
    }
  ],

  /* Skills — 4 kartu kategori sesuai Bagian 3 PRD */
  skills: [
    {
      id: 'mobile-app',
      category: 'Mobile App',
      icon: 'mobile',
      items: [
        'Flutter dan Dart',
        'Android',
        'AdMob',
        'in-app purchase',
        'ASO Google Play'
      ]
    },
    {
      id: 'web',
      category: 'Web',
      icon: 'web',
      items: ['WordPress developer']
    },
    {
      id: 'desain-video',
      category: 'Desain dan Video',
      icon: 'design',
      items: ['CorelDRAW', 'Adobe After Effects', 'Adobe Premiere Pro']
    },
    {
      id: 'network-engineering',
      category: 'Network Engineering',
      icon: 'network',
      items: ['Desain Topology dan implementasi jaringan']
    }
  ],

  /* Bagian Tentang */
  about: {
    eyebrow: 'Tentang Pembuat',
    heading: 'Di Balik MHR Studio',
    photo: 'assets/founder-profile.webp',
    photoAlt: 'Foto profil Muhammad Hafizh Ramadani, pendiri MHR Studio',
    name: 'Muhammad Hafizh Ramadani',
    role: 'Indie Developer · Motion Graphic Designer · Network Engineer',
    bio: [
      'Hai, aku Muhammad Hafizh Ramadani, indie developer di balik MHR Studio. Bisa dibilang IT enthusiast juga, soalnya hobiku ngulik AI automation dan teknologi baru sampai jadi sesuatu yang kepakai. Ya, Smart Tools, Easy Life!',
      'Selain bikin app Android, aku juga garap website WordPress, desain pakai CorelDRAW, sampai edit video di After Effects dan Premiere Pro. Urusan jaringan? Dari gambar topologi sampai jaringan kantornya jalan, gas.',
      'Punya ide atau lagi butuh bantuan digital? Ngobrol aja, yuk.'
    ],
    placeholderNote: '',
    isPlaceholder: false
  },

  /* FAQ — Akordeon 5 pertanyaan */
  faqs: [
    {
      question: 'Apa fokus utama MHR Studio?',
      answer:
        'MHR Studio berfokus pada pengembangan aplikasi Android yang ringkas dan fungsional, didukung keahlian lintas bidang di pengembangan web WordPress, desain grafis dan motion graphic/video, serta network engineering.'
    },
    {
      question: 'Di mana saya bisa mengunduh aplikasi buatan MHR Studio?',
      answer:
        'Aplikasi yang sudah dirilis dapat diunduh langsung melalui Google Play Store. Klik tombol Buka di Play Store pada setiap kartu aplikasi yang berstatus Sudah di Play Store di bagian Katalog Apps.'
    },
    {
      question: 'Apakah MHR Studio terbuka untuk proyek klien atau kolaborasi?',
      answer:
        'Ya. Anda dapat menghubungi melalui email atau WhatsApp di bagian Kontak untuk mendiskusikan kebutuhan proyek aplikasi mobile, WordPress, motion graphic/video, maupun desain dan implementasi jaringan.'
    },
    {
      question: 'Bagaimana cara melaporkan kendala atau memberi saran fitur?',
      answer:
        'Pengguna aplikasi dapat menyampaikan laporan bug atau ide fitur baru melalui email mhrstudio.project@gmail.com atau WhatsApp yang tersedia di bagian Kontak.'
    },
    {
      question: 'Di mana saya bisa melihat kebijakan privasi tiap aplikasi?',
      answer:
        'Tautan kebijakan privasi untuk masing-masing aplikasi MHR Studio tersedia secara terpisah pada bagian footer di paling bawah halaman ini.'
    }
  ],

  /* CTA Penutup & Kontak */
  contact: {
    eyebrow: 'Mulai Percakapan',
    title: 'Tertarik mencoba aplikasi kami atau butuh kolaborasi?',
    subtitle:
      'Jelajahi aplikasi MHR Studio di Google Play Store atau hubungi langsung Muhammad Hafizh Ramadani untuk diskusi proyek, kerja sama, maupun peluang rekrutmen.',
    email: 'mhrstudio.project@gmail.com',
    emailPlaceholder: '[isi: email@mhrstudio.my.id]',
    whatsappNumber: '6285867337101',
    whatsappDisplay: '+62 858-6733-7101',
    whatsappDisplayPlaceholder: '[isi: nomor WhatsApp]',
    whatsappMessage:
      'Halo MHR Studio, saya melihat portofolio di mhrstudio.my.id dan ingin berdiskusi.',
    // TODO: isi URL halaman developer MHR Studio di Google Play Store jika ingin diarahkan langsung
    playStoreDeveloperUrl: ''
  }
};
