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
