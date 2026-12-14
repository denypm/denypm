# denypm.id · Digital Teacher Club

Situs denypm.id — https://denypm.pages.dev (rencana domain: denypm.app)

- `index.html` — halaman pembuka (profil Deny + 2 tombol: Buka Ruang GuruSiap, Digital Teacher Club)
- `ruang.html` — Ruang GuruSiap & komunitas Digital Teacher Club

GuruSiap Umum (https://gurusiap.pages.dev) dan GuruSiap Terpadu (https://gurusiap-terpadu.pages.dev)
tetap situs terpisah di repo sendiri. Situs ini hanya menautkan/mengalihkan ke sana.

## Cara mengubah isi
Semua teks, link, layanan, produk, dan mitra ada di `index.html`, di bagian
`const DATA = { ... }` di `index.html` dan `ruang.html` (cari tulisan "UBAH ISI DI SINI SAJA").

- Produk andalan: isi `produk: [ ... ]` (contoh formatnya ada di komentar tepat di atasnya).
- Toko Lynk: `tokoLynk`.
- Gambar: taruh di folder `img/`.

Setiap perubahan yang di-commit ke branch `main` otomatis tayang di Cloudflare Pages dalam ±1 menit.

## Photobooth (`/photobooth/`)
Buka https://denypm.pages.dev/photobooth/ di laptop/tablet yang punya kamera.
Ambil foto (1 foto, strip 3, strip 4, atau grid 2×2), lalu tamu memindai QR code
untuk membuka halaman unduh (`/photobooth/unduh?id=…`) di HP mereka.

- Foto diunggah lewat `functions/api/foto/` dan disimpan di KV `FOTO` (bila tidak ada, memakai `KONTEN`).
- Foto terhapus otomatis setelah `FOTO_HARI` hari (bawaan 7, maks 30).
- Opsional: isi secret `PHOTOBOOTH_KEY` agar hanya booth yang tahu kuncinya yang boleh mengunggah
  (kuncinya dimasukkan di ⚙ Pengaturan booth).
- Nama acara, kamera, hitung mundur, dan lainnya diatur lewat tombol ⚙ di booth (tersimpan di perangkat itu).
- Bingkai: Polos (pilih warna) atau 5 bingkai retro Gelar Karya Jenjang 5 (Koran, Majalah Retro, Poster Bioskop,
  Kartu Pos, Piagam Kenangan) di `photobooth/bingkai-retro.js`. Bingkai retro untuk tata letak 1 Foto dan Grid 2×2;
  teks acaranya diubah langsung di file tersebut.
