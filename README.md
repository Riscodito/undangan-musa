# Undangan Pernikahan — Mochammad Musa & Dafina Lulu Hafilah

Undangan digital statis (HTML, CSS, JavaScript murni) dengan tema **Burgundy & Forest Sage**:
latar krem ivory, aksen burgundy, hijau forest, sage, dan sentuhan champagne.
Tidak butuh build tool atau server khusus — cukup buka `index.html` di browser.

- **Font:** Playfair Display (judul), Great Vibes (nama & aksen script), Plus Jakarta Sans (isi/UI), Amiri (ayat Arab).
- **Palet utama:** ivory `#FBF7F0`, burgundy `#6E2233`, forest `#1F3D32`, sage `#9DB498`, champagne `#C9B28A`.
- **Fitur:** nama tamu dari URL `?to=`, pembuka + ayat + hitung mundur, profil mempelai, back story "Kisah Kami" (4 kartu cerita sejajar), kartu jadwal Akad & Resepsi (Maps + Google Calendar), galeri polaroid + lightbox, RSVP & ucapan via WhatsApp, amplop digital + salin nomor + konfirmasi transfer, penutup, musik latar loop, animasi muncul (dengan dukungan `prefers-reduced-motion`).

## Struktur folder

```
undangan/
├── index.html                  # Halaman undangan (tema Burgundy & Forest Sage)
├── css/style.css               # Semua tampilan (warna, layout, animasi)
├── js/data.js                  # ★ Semua data undangan yang bisa diedit
├── js/script.js                # Logika: nama tamu, countdown, galeri, RSVP, musik, dll.
├── README.md
├── assets/
│   ├── img/                    # Foto yang dipakai situs (sudah dioptimasi)
│   │   ├── cover.jpg           # 1200×1800
│   │   ├── opening.jpg         # 1080×1620
│   │   ├── pria.jpg            # 1080×1620
│   │   ├── wanita.jpg          # 1066×1600
│   │   ├── galeri-1.jpg        # 1080×1620
│   │   ├── galeri-2.jpg        # 1080×1620
│   │   ├── galeri-3.jpg        # 1080×1620
│   │   ├── closing.jpg         # 1080×1620
│   │   └── og-image.jpg        # 1200×630 (thumbnail share WhatsApp/Facebook)
│   ├── audio/
│   │   └── music.mp3           # Musik latar (loop)
│   └── original/               # Cadangan file asli beresolusi penuh (tidak dipakai situs)
└── tema/
    └── noir-champagne/         # Arsip tema lama "Noir & Champagne" (berdiri sendiri)
        ├── index.html
        ├── style.css
        ├── data.js
        └── script.js
```

> **Tema arsip:** `tema/noir-champagne/` adalah salinan tema sebelumnya yang masih bisa dibuka
> lewat `tema/noir-champagne/index.html`. Folder ini memakai path `../../assets/...` dan punya
> `data.js` sendiri (disalin dari data utama; jika data utama diubah, salin ulang secara manual
> bila ingin tema arsip ikut berubah). Tema utama ada di root `index.html`.

## Cara mengganti data

Semua data ada di **`js/data.js`**, lalu simpan dan refresh browser. Nilai yang ditandai `// DUMMY`
di kode adalah contoh/contoh awal — ganti dengan data asli.

| Bagian | Properti di `js/data.js` |
|---|---|
| Nama, orang tua, alamat, foto, Instagram | `groom`, `bride` |
| Jadwal & lokasi akad | `akad` (`date`, `end`, `venue`, `address`, `mapsUrl`) |
| Jadwal & lokasi resepsi | `resepsi` |
| Kutipan pembuka | `quote` (`arabic`, `translation`, `source`) |
| Foto utama | `cover`, `opening`, `closing` |
| Back story "Kisah Kami" | `story` (`columns`) |
| Foto & daftar galeri | `gallery` |
| Rekening / e-wallet | `banks` (`type`, `name`, `number`, `holder`) |
| QRIS (opsional) | `qrisImage` — isi `"assets/img/qris.png"` lalu taruh gambarnya |
| Nomor WhatsApp RSVP & konfirmasi transfer | `whatsapp` (format `62...` atau `08...`) |
| Volume musik (0–1) | `musicVolume` |
| Ucapan contoh | `wishes` |

### Nilai yang saat ini terisi di `js/data.js`

- **Mempelai:** Mochammad Musa (putra Bapak Suja'i & Ibu Surati) & Dafina Lulu Hafilah (putri Bapak Basuki Huda & Almarhumah Ibu Tatik Waluyoningsih).
- **Jadwal:** Senin, 22 Maret 2027 — Akad 09.00–11.00 WIB, Resepsi 11.00–14.00 WIB, di Kediaman Mempelai Perempuan, Jalan Kusuma Bangsa Gg. Kertanegara II No. 10B, Kecamatan Lamongan.
- **Rekening:** Mandiri `1780011168917` (a.n. Mochammad Musa) dan DANA `087793456794` (a.n. Dafina Lulu Hafilah).
- **WhatsApp:** `085732248721`.
- **QRIS:** belum diisi (`""`), bagian QRIS otomatis disembunyikan.
- **Instagram:** `@musaccho_17` dan `@dafinalulu` (masih ditandai `DUMMY` di data — cek kembali sebelum dibagikan).
- **Kisah Kami (back story):** 4 kartu cerita asli dari pemilik undangan — "Dua Orang Asing", "Tumbuh Bersama", "Belajar Bersabar", dan "Babak Baru" — berisi 6 paragraf yang bisa disunting di `story.columns`.
- **Ucapan:** 3 ucapan contoh (`wishes`) — ganti/hapus sesuai keinginan.

**Format tanggal:** `YYYY-MM-DDTHH:mm:ss+07:00` (WIB), contoh `"2027-03-22T09:00:00+07:00"`.
Tanggal di cover, judul acara, hitung mundur, dan tombol "Simpan Tanggal" otomatis mengikuti data ini.

### Mengisi back story ("Kisah Kami")

Bagian **Kisah Kami** tampil setelah Mempelai dan sebelum Jadwal Acara sebagai kartu-kartu cerita: **4 kolom sejajar** di desktop (≥ 1000 px), **2×2** di tablet (≥ 620 px), dan **1 kolom** di HP. Datanya ada di `story.columns` pada `js/data.js`:

```js
story: {
  columns: [
    {
      title: "Dua Orang Asing", // opsional; kosongkan ("") bila tidak perlu
      paragraphs: [
        "Paragraf pertama ...",
        "Paragraf kedua ..."
      ]
    }
    // tambah / kurangi kartu di sini
  ]
}
```

- Saat ini berisi 4 kartu: **Dua Orang Asing** (perkenalan), **Tumbuh Bersama** (rasa yang tumbuh), **Belajar Bersabar** (perjuangan dan keraguan), dan **Babak Baru** (syukur dan awal pernikahan) — total 6 paragraf cerita asli.
- `title` = judul kecil di atas isi kartu (opsional).
- `paragraphs` = isi cerita; satu string = satu paragraf. Setiap kartu bisa berisi satu atau beberapa paragraf.
- Nomor kartu (`01`, `02`, …) dibuat otomatis sesuai urutan.
- Teks ditampilkan apa adanya sebagai teks biasa (aman dari HTML/script).
- Kosongkan daftar (`columns: []`) untuk menyembunyikan seluruh bagian ini.

### Menambah / mengganti foto galeri

Saat ini galeri berisi 6 item yang memakai 3 foto galeri khusus (`galeri-1..3.jpg`) ditambah
pengulangan `opening.jpg`, `closing.jpg`, dan `cover.jpg`.

1. Taruh foto baru di `assets/img/` (disarankan lebar ±1080 px, < 300 KB, format JPG/WebP).
2. Tambahkan baris di `gallery`:
   ```js
   { src: "assets/img/galeri-4.jpg", alt: "Keterangan foto", ratio: "4 / 5", pos: "50% 35%" },
   ```
   - `ratio`: bentuk bingkai di grid (`"3 / 4"`, `"4 / 5"`, `"1 / 1"`).
   - `pos`: titik fokus potongan foto (`object-position`), misal `"50% 35%"` agar wajah tidak terpotong.
   - `alt`: keterangan foto (tampil di caption polaroid & lightbox). Jika dikosongkan, caption polaroid memakai teks "Momen Bahagia".

## Nama tamu dari URL

Buka undangan dengan parameter `?to=`:

```
index.html?to=Bapak%20Rizky%20Santoso
index.html?to=Keluarga+Besar+Tanggungan
```

Nama tampil di cover dan aman dari karakter khusus (HTML di-escape). Tanpa parameter, nama yang
tampil adalah `cover.defaultGuest` ("Tamu Undangan"). Untuk berbagi via WhatsApp, cukup buat
tautan berbeda per tamu dengan pola di atas.

## RSVP & ucapan

- Tombol **Kirim RSVP via WhatsApp** membuka WhatsApp (`wa.me/<whatsapp>`) dengan pesan berisi nama, kehadiran, jumlah tamu, dan ucapan.
- Ucapan yang dikirim lewat form juga disimpan di `localStorage` browser pengirim (hanya tampil di perangkat itu) dan digabung dengan `wishes` dari `data.js`.

## Musik

`assets/audio/music.mp3` diputar otomatis saat tombol **Buka Undangan** diklik, dan bisa dijeda/diputar
lewat tombol melayang di kanan bawah. File saat ini adalah lagu "Mencintaimu" (Mahalini) — pastikan Anda
memiliki izin/hak untuk mempublikasikannya, atau ganti dengan musik lain yang bebas hak cipta.
Untuk mengganti lagu, timpa `assets/audio/music.mp3` dengan file MP3 lain (nama file tetap sama).

## Publikasi (hosting)

Unggah seluruh isi folder ini ke hosting statis apa pun:

- **Netlify Drop** — seret folder ke https://app.netlify.com/drop
- **GitHub Pages** — unggah ke repositori, aktifkan Pages di Settings
- **Vercel / Cloudflare Pages / cPanel** — unggah sebagai situs statis

Setelah mendapat alamat (misal `https://undangan-musa-dafina.netlify.app/`), disarankan memperbarui
`index.html`:

```html
<meta property="og:url" content="https://alamat-anda/" />
<meta property="og:image" content="https://alamat-anda/assets/img/og-image.jpg" />
```

agar gambar pratinjau muncul saat tautan dibagikan di WhatsApp/media sosial. Parameter `?to=` bekerja
di hosting statis apa pun (tidak butuh backend).
