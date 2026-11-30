# Website Pusat KKN-PM UNM

Website publikasi Pusat KKN dan Pemberdayaan Masyarakat Universitas Negeri Makassar. Paket revisi 29 November 2026 ini merupakan draf pengembangan untuk ditinjau dan diserahkan kepada pengelola server kampus.

## Membuka hasilnya

Ekstrak seluruh paket, lalu klik dua kali **index.html**. Gunakan browser modern. Semua foto dan font sudah disertakan; tautan ke layanan lain membutuhkan internet. Tidak perlu memasang aplikasi tambahan.

Draf online: https://syarifrif.github.io/pusat-kkn-pm-unm/

## Isi website

- Beranda berlatar Menara Pinisi dengan slogan **Bersatu, Bergerak, Berdampak.**
- Foto Rektor, Kepala LP2M, Kepala Pusat KKN-PM, dan empat Wakil Rektor.
- Lima jenis KKN serta sembilan tahapan pelaksanaannya.
- Berita lengkap dalam website, pengumuman, kalender agenda, dan dokumentasi foto.
- Kontak serta Instagram, Facebook, TikTok, dan YouTube Pusat KKN UNM.

## Panduan

| Kebutuhan | File yang dibaca |
| --- | --- |
| Mengganti isi, foto, kontak, pengumuman, dan jadwal | [PANDUAN.md](PANDUAN.md) |
| Menulis berita sendiri dan membagikannya | [PANDUAN_BERITA.md](PANDUAN_BERITA.md) |
| Menyerahkan kode dan hosting di server kampus | [PANDUAN_HOSTING_KAMPUS.md](PANDUAN_HOSTING_KAMPUS.md) |
| Melihat rincian revisi yang sudah digabungkan | [DAFTAR_REVISI.md](DAFTAR_REVISI.md) |
| Memeriksa sumber identitas, berita, dan foto | [SUMBER_KONTEN.md](SUMBER_KONTEN.md) |

## Susunan kode

- `index.html`: halaman utama.
- `content.js`: berita, pengumuman, agenda, dan galeri.
- `app.js` dan `styles.css`: interaksi dan tampilan halaman utama.
- `berita.html`, `berita.js`, `berita.css`: halaman baca berita.
- `berita/`: artikel mandiri dengan isi HTML lengkap; contoh awal adalah artikel pembekalan mahasiswa KKN UNM.
- `article.js`: penyalinan dan berbagi artikel HTML mandiri.
- `news-utils.js`: pengolahan tanggal, tautan, dan teks berita.
- `assets/`: foto, logo, serta font lokal.
- `sitemap.xml`: daftar URL untuk alamat publik yang sedang digunakan.

Website memakai HTML, CSS, dan JavaScript murni. Pengelolaan dilakukan dengan mengedit file; tidak memerlukan database, backend, atau proses build. Alamat server kampus belum ditentukan. Setelah alamat tersebut tersedia, ikuti panduan pemindahan sebelum mengganti alamat publik utama.
