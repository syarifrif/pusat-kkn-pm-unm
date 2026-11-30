# Website Pusat KKN-PM UNM

Buka `index.html` di browser untuk menjalankan website di laptop. Foto dan font disertakan. Tautan sumber, email, dan peta membutuhkan koneksi internet.

## Mengganti isi

- Ubah judul, jenis-jenis KKN, tahapan KKN, foto/nama/jabatan pimpinan, slogan, dan kontak di `index.html`.
- Ubah ringkasan berita, pengumuman, agenda, dan keterangan foto galeri di `content.js`. Isi artikel mandiri diedit pada file HTML di folder `berita/`; isi berita dengan alamat `berita.html?id=...` tetap berada di `content.js`.
- Simpan foto di `assets/`, lalu tulis lokasi file yang sesuai pada `src` gambar di HTML atau kolom `image` di `content.js`.
- Ubah warna dan tampilan di `styles.css`.

Foto latar beranda menggunakan `assets/menara-pinisi.jpg`. Foto pimpinan menggunakan `farida-patittingi.png`, `oslan-jumadi.jpeg`, `suarlin.png`, `andi-aslinda.jpg`, `hartati.png`, `arifin-manggau.jpg`, dan `syahruddin.jpg` di folder `assets/`. Saat mengganti foto, perbarui juga nama, jabatan, teks alternatif `alt`, dan tautan sumber. Slogan utama berada pada judul beranda dengan `id="hero-heading"`. Tautan Instagram, Facebook, TikTok, dan YouTube berada pada bagian `contact-socials` di `index.html`. Perbarui alamat `href`, nama akun, dan label aksesibilitas `aria-label` bersama-sama jika akun berubah.

Setiap berita mempunyai `id` unik, kategori, tanggal terbit, judul, ringkasan, dan foto. Kolom `page` mengarahkan kartu berita ke artikel HTML mandiri, misalnya `berita/pembekalan-mahasiswa-kkn-unm.html`. Jika `page` tidak diisi, isi menggunakan `paragraphs` dan dibaca melalui `berita.html?id=...`. Kategori pada daftar berita mengikuti isi `content.js` secara otomatis. Tulisan sendiri dapat mencantumkan `authorName` tanpa tautan ke website lain. Kredit foto dan rujukan digunakan jika memang ada sumbernya.

Berita dibaca lengkap di `berita.html?id=ID-BERITA`. Tersedia tombol Salin isi berita, Salin tautan, dan Bagikan ke WhatsApp. Dua tombol tautan tersedia ketika website dibuka dari hosting. Panduan beserta contoh penulisan kegiatan yang sudah berlalu terdapat di [PANDUAN_BERITA.md](PANDUAN_BERITA.md).

Gunakan tanggal berformat `YYYY-MM-DD`. Untuk berita, `date` berarti tanggal terbit dan `eventDate` berarti tanggal kegiatan. Entri dengan `draft: true` tidak ditampilkan pada daftar maupun tautan langsung; seluruh isi file tetap publik setelah diunggah, jadi simpan catatan yang belum boleh dipublikasikan di luar website. Pengumuman dengan `expires` sebelum tanggal hari ini ditampilkan sebagai arsip. Jika `expires` dikosongkan, pengumuman terus aktif. Berita dan pengumuman bertanggal mendatang baru ditampilkan pada tanggal tersebut. Agenda bertanggal mendatang langsung terlihat pada kalender. Perhitungan hari menggunakan WITA.

## Memublikasikan perubahan

Simpan perubahan dan muat ulang browser untuk memeriksa hasilnya. Untuk GitHub Pages, unggah atau commit file yang diubah ke branch `main` repositori `syarifrif/pusat-kkn-pm-unm`. Tunggu proses GitHub Pages selesai, lalu muat ulang alamat publik. Jika masih melihat tampilan lama, tekan Ctrl+F5.

Untuk penyerahan seluruh kode dan pemindahan ke server kampus, ikuti [PANDUAN_HOSTING_KAMPUS.md](PANDUAN_HOSTING_KAMPUS.md). Website tetap berupa draf sampai proses peninjauan dan penetapan alamat kampus diselesaikan.

## Menambah dokumentasi sendiri

Simpan foto di `assets/`, kemudian tambahkan objek di dalam `gallery: [` pada `content.js`. Gunakan nama file tanpa spasi dan pertahankan koma antarobjek.

```javascript
    {
      image: 'assets/nama-foto-kegiatan.jpg',
      title: 'Judul dokumentasi',
      caption: 'Nama kegiatan, tanggal, dan lokasi. Foto: nama fotografer atau dokumentasi Pusat KKN-PM UNM.',
      alt: 'Deskripsi singkat yang terlihat pada foto'
    },
```

Foto milik sendiri tidak memerlukan tautan ke website lain. Tambahkan `source: 'https://alamat-sumber-foto'` hanya jika ada rujukan yang perlu dicantumkan. Tombol Sumber foto otomatis disembunyikan ketika kolom itu kosong; keterangan dan kredit pada `caption` tetap ditampilkan.

## Sumber konten

Profil dan identitas pimpinan dirujuk dari laman resmi UNM dan LP2M. Foto Kepala LP2M diambil dari profil publik PERMI. Sembilan tahapan KKN diringkas dari poster Alur Pelaksanaan KKN UNM yang diberikan pengelola. Jadwal dan ketentuan mengikuti pengumuman resmi yang berlaku. Rincian rujukan tersedia di `SUMBER_KONTEN.md`.

Berita dan foto galeri dirujuk dari publikasi UNM dan Prodi Kewirausahaan. Pengumuman awal merupakan arsip. Agenda awal mencatat 18 Februari dan 3 September 2026. Tambahkan jadwal berikutnya setelah tersedia.

Bagian jenis-jenis KKN berada pada elemen `id="jenis-kkn"` di `index.html`. Ubah judul dan paragraf pada kartu Reguler, Terpadu, Tematik, Kebangsaan, atau Internasional sesuai informasi program yang sudah dikonfirmasi. Tautan bagian ini tersedia pada menu utama dan bagian bawah halaman.


## Memastikan pembaruan langsung tampil

File CSS dan JavaScript dimuat dengan penanda versi `?v=20261129-1` pada `index.html` serta `berita.html`. Penanda ini membantu browser mengambil revisi terbaru. Saat menerbitkan pembaruan berikutnya, ubah penanda pada berkas yang diperbarui, misalnya menjadi `?v=20261201-1`, dan unggah kedua file HTML bersama file yang berubah. Khusus perubahan `content.js`, samakan penandanya pada kedua halaman. Jangan mengganti nama file fisiknya menjadi nama yang memakai tanda tanya.
