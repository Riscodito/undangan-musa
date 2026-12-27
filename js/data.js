/* =========================================================
   DATA UNDANGAN — Mochammad Musa & Dafina Lulu Hafilah
   ---------------------------------------------------------
   Semua data yang bisa diganti ada di file ini.
   Nilai bertanda "DUMMY" silakan diganti dengan data asli.
   ========================================================= */

const INVITATION_DATA = {
  /* ---------- Mempelai laki-laki ---------- */
  groom: {
    name: "Mochammad Musa",
    nickname: "Musa",
    role: "Putra dari",
    parents: "Bapak Suja'i & Ibu Surati",
    address: "RT 2 RW 5, Desa Tanggungan, Kecamatan Pucuk, Lamongan",
    photo: "assets/img/pria.jpg",
    instagram: "https://www.instagram.com/musaccho_17/", // DUMMY
    instagramLabel: "@musaccho_17"                    // DUMMY
  },

  /* ---------- Mempelai perempuan ---------- */
  bride: {
    name: "Dafina Lulu Hafilah",
    nickname: "Dafina",
    role: "Putri dari",
    parents: "Bapak Basuki Huda & Almh Ibu Tatik Waluyoningsih",
    address: "Jalan Kusuma Bangsa Gg. Kertanegara II No 10B, Kecamatan Lamongan",
    photo: "assets/img/wanita.jpg",
    instagram: "https://instagram.com/dafinalulu", // DUMMY
    instagramLabel: "@dafinalulu"                   // DUMMY
  },

  /* ---------- Jadwal acara (format: YYYY-MM-DDTHH:mm:ss+07:00) ---------- */
  timezone: "WIB",

  akad: {
    title: "Akad Nikah",
    date: "2027-03-22T09:00:00+07:00", // DUMMY — tanggal & jam akad
    end: "2027-03-22T11:00:00+07:00",  // DUMMY — jam selesai
    venue: "Kediaman Mempelai Perempuan", // DUMMY
    address: "Jalan Kusuma Bangsa Gg. Kertanegara II No 10B, Kecamatan Lamongan", // DUMMY
    mapsUrl: "https://maps.app.goo.gl/whyKmWpN7iTNT3tn7" // DUMMY
  },

  resepsi: {
    title: "Resepsi Pernikahan",
    date: "2027-03-22T11:00:00+07:00", // DUMMY
    end: "2027-03-22T14:00:00+07:00",  // DUMMY
    venue: "Kediaman Mempelai Perempuan", // DUMMY
    address: "Jalan Kusuma Bangsa Gg. Kertanegara II No 10B, Kecamatan Lamongan", // DUMMY
    mapsUrl: "https://maps.app.goo.gl/whyKmWpN7iTNT3tn7" // DUMMY
  },

  /* ---------- Foto utama ---------- */
  cover: {
    photo: "assets/img/cover.jpg",
    defaultGuest: "Tamu Undangan" // dipakai jika URL tidak memiliki ?to=Nama
  },
  opening: { photo: "assets/img/opening.jpg" },
  closing: { photo: "assets/img/closing.jpg" },

  /* ---------- Back story / Kisah Kami ----------
     columns    = daftar kartu cerita; di desktop tampil 4 kolom sejajar.
     title      = judul singkat kartu (opsional; kosongkan "" bila tidak perlu).
     paragraphs = isi cerita; satu string = satu paragraf.
     Nomor kartu (01, 02, ...) dibuat otomatis sesuai urutan.
     Tambah / hapus kartu sesuai keinginan. Kosongkan daftar ("columns: []")
     untuk menyembunyikan bagian ini. */
  story: {
    columns: [
      {
        title: "Dua Orang Asing",
        paragraphs: [
          "Kami tidak memulai dengan cerita yang sempurna. Semuanya berawal dari sebuah perkenalan, dua orang asing yang dikenalkan oleh sebuah niat baik, dan tanpa menyangka bahwa pertemuan sederhana itu akan menjadi awal dari perjalanan yang mengubah hidup kami. Waktu mempertemukan kami dalam keadaan yang tidak sempurna. Namun dari situlah kami belajar bahwa Allah tidak pernah mempertemukan dua insan tanpa alasan."
        ]
      },
      {
        title: "Tumbuh Bersama",
        paragraphs: [
          "Hari demi hari berlalu, dan tanpa kami sadari, yang awalnya hanya percakapan sederhana berubah menjadi kenyamanan. Perlahan, rasa itu tumbuh bukan tanpa alasan: kami selalu menemukan alasan untuk tetap tinggal dan saling mengusahakan. Dari sanalah kami belajar bahwa cinta sejati bukan hanya tentang jatuh hati, akan tetapi tentang bertumbuh bersama."
        ]
      },
      {
        title: "Belajar Bersabar",
        paragraphs: [
          "Perjalanan kami tidak selalu berjalan mulus. Ada masanya ketika kami harus belajar bersabar, mempercayai waktu, dan menyerahkan banyak hal kepada Allah.",
          "Di tengah berbagai keraguan dan rintangan, kami tidak memilih untuk menyerah dan percaya bahwa apa yang ditakdirkan untuk bersama akan menemukan jalannya."
        ]
      },
      {
        title: "Babak Baru",
        paragraphs: [
          "Kami menyadari bahwa setiap pertemuan, penantian, dan perjuangan adalah bagian dari cerita yang sedang Allah tuliskan untuk kami.",
          "Kini, dengan rasa syukur, kami berdiri di hadapan keluarga dan orang-orang yang kami cintai untuk memulai babak baru dalam hidup kami. Karena bagi kami, rumah bukanlah sebuah tempat, melainkan seseorang yang dipilih hati untuk dicintai, diperjuangkan, dan dijadikan teman seumur hidup. Dan hari ini, perjalanan itu dimulai."
        ]
      }
    ]
  },

  /* ---------- Kutipan pembuka ---------- */
  quote: {
    arabic: "وَمِنْ آيَاتِهِ أَنْ خَلَقَ لَكُم مِّنْ أَنفُسِكُمْ أَزْوَاجًا لِّتَسْكُنُوا إِلَيْهَا وَجَعَلَ بَيْنَكُم مَّوَدَّةً وَرَحْمَةً ۚ إِنَّ فِي ذَٰلِكَ لَآيَاتٍ لِّقَوْمٍ يَتَفَكَّرُونَ",
    translation: "Dan di antara tanda-tanda (kebesaran)-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang. Sungguh, pada yang demikian itu benar-benar terdapat tanda-tanda (kebesaran Allah) bagi kaum yang berpikir.",
    source: "QS. Ar-Rum: 21"
  },

  /* ---------- Galeri ----------
     ratio = bentuk bingkai di grid (contoh "4 / 5", "3 / 4", "1 / 1")
     pos   = fokus potongan foto (object-position), contoh "50% 35%"
     Tambah / kurangi item di sini. Foto bisa ditaruh di assets/img/. */
  gallery: [
    { src: "assets/img/galeri-1.jpg", alt: "", ratio: "4 / 5", pos: "50% 42%" },
    { src: "assets/img/galeri-2.jpg", alt: "", ratio: "3 / 4", pos: "50% 32%" },
    { src: "assets/img/galeri-3.jpg", alt: "", ratio: "4 / 5", pos: "50% 32%" },
    { src: "assets/img/opening.jpg", alt: "", ratio: "3 / 4", pos: "50% 28%" },
    { src: "assets/img/closing.jpg", alt: "", ratio: "4 / 5", pos: "50% 34%" },
    { src: "assets/img/cover.jpg", alt: "", ratio: "3 / 4", pos: "50% 44%" }
  ],

  /* ---------- Amplop digital (DUMMY — ganti semua) ---------- */
  banks: [
    { type: "Bank", name: "Mandiri", number: "1780011168917", holder: "Mochammad Musa" },
    { type: "E-Wallet", name: "DANA", number: "087793456794", holder: "Dafina Lulu Hafilah" }
  ],

  /* QRIS opsional: isi path gambar, contoh "assets/img/qris.png".
     Biarkan kosong ("") jika tidak ingin menampilkan QRIS. */
  qrisImage: "",

  /* Nomor WhatsApp tujuan RSVP & konfirmasi transfer (format 62..., DUMMY) */
  whatsapp: "6285732248721",

  /* Volume musik latar (0.0 – 1.0) */
  musicVolume: 0.7,

  /* ---------- Ucapan & doa contoh (DUMMY) ---------- */
  wishes: [
    { name: "Rizky & Anisa", attendance: "Hadir", message: "Selamat menempuh hidup baru, Musa & Dafina. Semoga menjadi keluarga yang sakinah, mawaddah, warahmah." },
    { name: "Keluarga Tanggungan", attendance: "Hadir", message: "Barakallahu lakuma wa baraka 'alaikuma wa jama'a bainakuma fii khair. Insya Allah kami hadir." },
    { name: "Sahabat Kerja", attendance: "Masih Ragu", message: "Selamat ya! Semoga acaranya lancar dan penuh berkah. Doa terbaik dari jauh." }
  ]
};
