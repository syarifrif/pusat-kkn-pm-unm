# Menulis berita sendiri di website Pusat KKN-PM UNM

Berita mempunyai halaman baca di dalam website. Pengunjung dapat membaca seluruh tulisan, menyalin isi beserta kredit, menyalin tautan berita, dan membagikannya melalui WhatsApp. Pengelolaan tetap melalui file HTML/CSS/JavaScript, tanpa database atau akun admin.

Contoh yang sudah dapat dibaca adalah `berita.html?id=pembekalan-genap-2026`. Tulisan tersebut disusun ulang berdasarkan publikasi Humas UNM dengan kredit informasi dan foto tetap dicantumkan. Tanggal terbit versi website ini adalah 29 November 2026, sedangkan tanggal kegiatan ditampilkan terpisah. Untuk berita hasil liputan sendiri, ikuti contoh pengisian berikut dan gunakan data serta dokumentasi milik pengelola.

## Model artikel mandiri dengan halaman sendiri

Contoh baru: `berita/pembekalan-mahasiswa-kkn-unm.html`, berjudul **Pembekalan KKN UNM: Menyiapkan Mahasiswa untuk Pengabdian yang Berdampak**. Naskah ini ditulis untuk website Pusat KKN-PM UNM sebagai artikel pembekalan umum. Foto diberi keterangan sebagai arsip. Rincian acara khusus ditambahkan setelah bahan liputan tersedia.

Beranda menampilkan gambar, judul, tanggal terbit, dan cuplikan. Klik judul, gambar, atau **Baca selengkapnya** untuk membuka artikel lengkap di website sendiri. Artikel mandiri ini sudah memuat isi pada HTML, sehingga tetap dapat dibaca ketika JavaScript tidak aktif.

Untuk menambah artikel dengan model yang sama:

1. Salin file `berita/pembekalan-mahasiswa-kkn-unm.html`, lalu ganti namanya memakai huruf kecil dan tanda hubung, misalnya `berita/kegiatan-kkn-di-desa.html`.
2. Ganti judul pada `<title>`, `og:title`, dan `<h1 id="news-title">`. Ganti cuplikan pada meta description, `og:description`, dan `id="news-summary"`.
3. Ganti tanggal terbit pada `<time datetime="YYYY-MM-DD">` beserta teks tanggalnya. Jika ingin mencantumkan penulis, tambahkan `<p>Penulis: <span id="news-author">Nama penulis</span></p>` dalam `id="news-byline"`.
4. Ganti isi dalam `id="news-paragraphs"`. Gunakan `<p>Isi paragraf.</p>` dan `<h2>Subjudul</h2>`. Untuk liputan acara, tulis tanggal kegiatan yang sebenarnya di dalam naskah dan isi dengan informasi yang sudah diperiksa.
5. Ganti foto, alt, keterangan, dan `id="news-photo-credit"`. Jalur foto pada artikel di folder `berita/` dimulai dengan `../assets/`.
6. Ganti `canonical` dan `og:url` sesuai alamat artikel baru, serta `og:image` sesuai alamat publik fotonya.
7. Tambahkan ringkasan pada `news: [` di `content.js`, seperti contoh berikut. `page` menunjuk file artikel; `image` pada kartu beranda dimulai dari `assets/`.

```javascript
    {
      id: 'kegiatan-kkn-di-desa',
      page: 'berita/kegiatan-kkn-di-desa.html',
      category: 'Kegiatan',
      date: 'YYYY-MM-DD',
      title: 'Judul berita kegiatan',
      summary: 'Ringkasan singkat untuk beranda.',
      image: 'assets/nama-foto.jpg',
      imageAlt: 'Deskripsi foto kegiatan'
    },
```

8. Tambahkan URL artikel ke `sitemap.xml`, lalu unggah HTML artikel, foto, `content.js`, serta pembaruan penanda versi pada kedua halaman utama sesuai `PANDUAN.md`.

Isi artikel mandiri diedit pada file HTML-nya; `content.js` menyimpan ringkasannya untuk beranda. Siapkan file HTML yang belum boleh dipublikasikan di luar folder hosting sampai siap diunggah, karena file HTML yang sudah diunggah dapat dibuka langsung.

## Menambahkan berita melalui content.js

1. Buka `content.js`. Cari `news: [`.
2. Salin contoh objek di bawah tepat setelah tanda `[` tersebut, sebelum berita yang sudah ada. Pertahankan koma setelah `},` untuk memisahkan berita.
3. Ganti seluruh teks di dalam tanda `[ ... ]` dengan informasi kegiatan yang sudah dikonfirmasi. Ganti tanggal dengan format `YYYY-MM-DD`.
4. Simpan foto di `assets/`. Cocokkan `image` dengan nama file; isi `imageAlt`, keterangan, dan kredit fotonya. Jika belum memakai foto, hapus baris `image` dan baris keterangan foto.
5. Setelah tulisan siap, ubah `draft: true` menjadi `draft: false`. Muat ulang `index.html` untuk memeriksa berita.
6. Unggah file yang diubah beserta foto ke hosting. Pada GitHub Pages, commit ke branch yang digunakan untuk publikasi dan tunggu proses publikasinya selesai.

Contoh untuk berita pembekalan; ini adalah pola pengisian, bukan berita kegiatan yang sudah diverifikasi:

```javascript
    {
      id: 'pembekalan-kkn-contoh',
      draft: true,
      category: 'Kegiatan',
      date: 'YYYY-MM-DD',       // Tanggal tulisan benar-benar diterbitkan.
      eventDate: 'YYYY-MM-DD',  // Tanggal kegiatan berlangsung.
      title: '[Judul berita pembekalan]',
      summary: '[Ringkasan satu atau dua kalimat]',
      authorName: '[Nama penulis]',
      location: '[Lokasi kegiatan]',
      image: 'assets/[nama-foto].jpg',
      imageAlt: '[Deskripsi yang terlihat dalam foto]',
      imageCaption: '[Keterangan foto]',
      photoSourceName: 'Dokumentasi Pusat KKN-PM UNM',
      paragraphs: [
        '[Paragraf pembuka: kegiatan apa, kapan, di mana, dan siapa yang terlibat.]',
        '[Uraian jalannya kegiatan dan materi yang disampaikan.]',
        '[Hasil, pesan, atau tindak lanjut yang benar-benar diketahui.]'
      ]
    },
```

`id` harus unik. Gunakan huruf kecil, angka, dan tanda hubung; pertahankan ID setelah tautannya dibagikan. Gunakan kategori yang sesuai; tombol kategori muncul otomatis.

## Menulis kegiatan yang sudah berlalu

Isi `eventDate` dengan tanggal kegiatan yang sebenarnya dan `date` dengan tanggal terbit tulisan. Kedua tanggal ditampilkan terpisah pada halaman berita. Berita diurutkan berdasarkan tanggal terbit. Kegiatan lama tetap dapat diberitakan sekarang dengan konteks waktu yang jelas pada paragraf pembuka.

Entri awal yang berasal dari publikasi lain mempertahankan tanggal berita dan rujukan yang sudah ada. Penambahan berita mandiri tidak mengubah asal berita atau hak atas foto lama.

`draft: true` dan tanggal terbit mendatang menyembunyikan berita dari tampilan dan akses halaman baca langsung. Keduanya bukan pembatas akses ke file sumber: seluruh `content.js` dapat dibaca publik setelah diunggah. Simpan bahan yang belum boleh dipublikasikan di luar folder website, lalu tambahkan saat sudah siap.

## Tulisan sendiri dan rujukan

Untuk liputan yang ditulis sendiri, isi nama penulis dan isi berita. `source` serta `sourceName` boleh tidak dicantumkan. Tidak ada tombol yang mewajibkan pembaca membuka UNM untuk membaca isi tulisan.

Jika menggunakan informasi atau foto dari pihak lain, cantumkan kredit dan rujukan yang benar. Contoh baris tambahan di dalam objek berita:

```javascript
      sourceName: '[Nama sumber informasi]',
      source: 'https://[alamat-halaman-sumber]',
      photoSourceName: '[Pemilik atau fotografer]',
      photoSource: 'https://[alamat-sumber-foto]',
```

Isi berita menggunakan teks biasa. Tulis paragraf sebagai beberapa string di dalam `paragraphs`; tag HTML tidak dijalankan. Perhatikan tanda petik dan koma; kesalahan sintaks pada `content.js` dapat menghentikan pemuatan konten.

## Membagikan ke pengelola web UNM

1. Buka berita pada website yang sudah diterbitkan.
2. Tekan **Salin tautan** atau **Bagikan ke WhatsApp**. Gunakan **Salin isi berita** jika membutuhkan naskah beserta tanggal, kredit, dan tautan asalnya. Jika browser tidak mengizinkan penyalinan otomatis, kolom teks muncul agar dapat disalin manual.
3. Berikan tautan dan naskah tersebut kepada pengelola web UNM. Mereka dapat menjadikannya rujukan dan mencantumkan sumber Pusat KKN-PM UNM ketika memuat ulang berita. Kredit informasi dan foto dari pihak lain yang sudah tercantum tetap disertakan.

Contoh format tautan: `berita.html?id=pembekalan-kkn-contoh`, dengan alamat website di depannya. Tautan mengikuti domain dan subfolder tempat website diterbitkan. Saat dibuka dari file di laptop, tautannya masih berupa file lokal; unggah website sebelum membagikannya kepada orang lain.

Pengambilan otomatis oleh web UNM memerlukan integrasi dan pengaturan pada sisi web UNM. Perubahan pada website Pusat KKN ini menyediakan halaman sumber dan tautan yang dapat dirujuk. Judul dan isi berita dirender oleh JavaScript; tampilan pratinjau media sosial dan pengindeksan tiap berita bergantung pada layanan yang membaca halaman. Bila nantinya dibutuhkan pengambilan otomatis atau metadata berita yang dapat dibaca tanpa JavaScript, mekanismenya perlu disesuaikan bersama pengelola hosting.

## Setelah berita diterbitkan

Uji tautan berita langsung dan muat ulang halaman tersebut. Pertahankan `id` agar tautan lama tetap dapat dipakai. Tambahkan URL berita yang sudah terbit ke `sitemap.xml`; gunakan alamat publik yang aktif. Jangan masukkan draf atau berita bertanggal mendatang ke sitemap.
