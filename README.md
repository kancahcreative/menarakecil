# Menara Kecil — Website

Website statis untuk menarakecil.id. Dibangun dari nol menggunakan HTML, CSS, JavaScript, dan SVG inline; tidak membutuhkan framework atau proses build.

## Isi paket

- `index.html` — homepage, serial, poster part, pemilih part bergaya kursi bioskop, countdown WIB, kanal sosial, CTA kolaborasi.
- `kerja-sama.html` — halaman kerja sama dengan tombol WhatsApp.
- `privasi.html` — kebijakan privasi yang disesuaikan dengan fitur website saat ini.
- `styles.css` — seluruh styling responsif, memakai hitam brand `#151515`, kuning `#ffc91f`, Anton/Bebas Neue untuk display, dan DM Sans untuk isi.
- `script.js` — navigasi mobile, pergantian episode, dan countdown.
- Tautan Instagram, YouTube, dan TikTok berada di hero dan bagian kanal, bukan di navbar. Bagian serial menampilkan poster di kiri dan informasi, countdown, pemilih part, serta tombol tontonan di kanan.
- `assets/` — logo Menara Kecil, thumbnail Part 1/2, favicon.

## Publikasi

Unggah seluruh isi folder ini ke document root hosting (misalnya `public_html/`). Pastikan `index.html` berada langsung di root domain. Tidak ada dependensi Node.js atau database.

## Jadwal episode

Countdown menghitung rilis berikutnya setiap hari pukul 18.00 WIB menggunakan zona waktu `Asia/Jakarta`, bukan waktu lokal perangkat. Target rilis berikutnya dihitung ulang saat waktu tayang terlewati.

## Kanal sosial

- Instagram: `https://www.instagram.com/menarakecil/`
- YouTube: `https://www.youtube.com/@menarakecilid`
- TikTok pada saat ini diset ke `@menarakecil.id`; konfirmasi handle resmi sebelum publikasi bila berbeda.

## Kontak

WhatsApp kerja sama: `0895 2468 7866` (`https://wa.me/6289524687866`).

## Catatan privasi dan operasional

Website memuat font Anton, Bebas Neue, Barlow Condensed, dan DM Sans melalui Google Fonts. Homepage menggunakan tautan keluar ke platform sosial, bukan pemutar yang disematkan. Kebijakan privasi perlu diperbarui jika analitik, formulir, akun, pembayaran, embed, atau layanan baru ditambahkan. Pastikan pengaturan hosting sesuai praktik penyimpanan log yang sebenarnya.
