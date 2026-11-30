# Menyerahkan website untuk hosting di server kampus

Paket ini berisi seluruh kode dan aset website publikasi Pusat KKN-PM UNM. Versi GitHub Pages digunakan sebagai draf yang dapat ditinjau. Penempatan di server kampus merupakan rencana tindak lanjut; paket ini belum menetapkan atau membuat domain kampus.

## 1. Serahkan paket lengkap

Berikan ZIP revisi beserta alamat draf kepada pengelola server kampus. Jelaskan bahwa aplikasi berupa website statis HTML/CSS/JavaScript. Tidak ada kebutuhan database, akun admin aplikasi, Node.js, PHP, instalasi paket, maupun proses build untuk menjalankannya.

Minta pengelola menentukan alamat publik, lokasi folder website, mekanisme unggah pembaruan, dan penanggung jawab akses server. Website dapat ditempatkan pada domain, subdomain, atau subfolder yang disediakan kampus.

Jika kampus hanya menyediakan akun penulis pada WordPress, akun tersebut digunakan untuk menulis konten dalam WordPress. Untuk menjalankan paket HTML ini diperlukan folder hosting statis yang disiapkan pengelola server, atau pengembangan ulang sebagai tema WordPress.

## 2. Tempatkan file pada folder publik

Ekstrak ZIP, kemudian salin **isi folder website** ke document root atau subfolder tujuan. Pastikan `index.html` berada langsung di folder yang dibuka oleh alamat publik. Pertahankan nama file serta susunan folder `assets/`.

File yang perlu dilayani browser adalah seluruh `.html`, `.css`, `.js`, `sitemap.xml`, serta folder `assets/`. File `.md` merupakan dokumentasi untuk pengelola dan boleh disimpan di luar folder publik. Jangan menyertakan folder `.git`, kredensial, catatan internal, atau bahan berita yang belum boleh dipublikasikan.

Tidak diperlukan aturan pengalihan semua URL ke `index.html`. Halaman berita dilayani sebagai file `berita.html` dengan parameter `?id=...`. Aktifkan HTTPS, pastikan nama file cocok termasuk huruf besar-kecil, dan izinkan pemuatan JavaScript serta font lokal.

## 3. Sesuaikan alamat untuk mesin pencari

Sesudah alamat kampus diputuskan dan website dapat dibuka:

1. Pada `index.html` dan setiap artikel di folder `berita/`, ganti alamat di `link rel="canonical"`, `meta property="og:url"`, dan `meta property="og:image"` dari GitHub Pages menjadi alamat kampus yang sebenarnya. URL gambar menunjuk ke foto yang dipakai halaman tersebut pada alamat baru.
2. Pada `sitemap.xml`, ganti awalan `https://syarifrif.github.io/pusat-kkn-pm-unm/` pada setiap `loc` dengan alamat baru. Pertahankan jalur `berita.html?id=...` beserta ID berita. Jika ada lebih dari satu parameter, tulis tanda `&` sebagai `&amp;` di XML.
3. Periksa tautan beranda dan berita. Tautan baca, kembali, serta tombol berbagi mengikuti lokasi hosting secara otomatis; folder website tetap dapat dipindahkan tanpa mengganti tautan aset satu per satu.
4. Tambahkan dan verifikasi properti alamat baru pada Google Search Console menggunakan metode yang dapat dikelola pemilik hosting. Kirim `sitemap.xml` setelah alamat baru aktif. Jika ada file verifikasi atau tag verifikasi yang sudah dipasang untuk alamat lama, pertahankan sesuai kebutuhan properti tersebut; properti alamat baru perlu pengaturan tersendiri.

Sitemap membantu penemuan URL. Pengindeksan dan urutan hasil pencarian ditentukan oleh Google; publikasi serta verifikasi tidak menjamin website langsung tampil pada kata kunci tertentu. Berita menggunakan JavaScript untuk memuat isi. Untuk pratinjau berita khusus di media sosial atau pengambilan berita otomatis oleh web UNM, koordinasikan kebutuhan metadata statis atau integrasi dengan pengelola kampus.

## 4. Periksa sebelum digunakan

- Buka beranda pada laptop dan ponsel; periksa slogan, foto pimpinan, jenis serta tahapan KKN, dan menu navigasi.
- Buka berita melalui tautan langsung, muat ulang, lalu uji kembali ke daftar, pencarian, dan tombol salin.
- Periksa pengumuman, kalender, dokumentasi, email, dan empat media sosial.
- Pastikan foto serta font termuat dari alamat kampus. Cocokkan identitas pimpinan dan informasi kegiatan dengan data yang disetujui pengelola.

## 5. Mengelola pembaruan selanjutnya

Simpan salinan paket yang sedang dipakai sebelum mengubahnya. Edit `content.js` untuk berita, pengumuman, agenda, dan galeri; unggah file yang diubah bersama foto baru. Edit `index.html` untuk identitas, slogan, tahapan, jenis KKN, atau kontak. Periksa hasilnya setelah unggah dan gunakan Ctrl+F5 jika browser masih menyimpan versi lama.

Panduan menulis berita terdapat pada `PANDUAN_BERITA.md`. Website Pusat KKN menyediakan halaman sumber yang dapat dirujuk pengelola web UNM. Pemuatan ulang di web UNM tetap dilakukan oleh pengelola web tersebut atau melalui integrasi yang mereka siapkan.


## Rujukan pengelola

- Properti Search Console: https://support.google.com/webmasters/answer/34592
- Verifikasi kepemilikan: https://support.google.com/webmasters/answer/9008080
- JavaScript dan pengindeksan: https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics
