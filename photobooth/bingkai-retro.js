/* Bingkai retro-vintage Gelar Karya Jenjang 5 untuk photobooth.
   Teks acara ada di KORAN (koran) dan langsung di tiap tema (lainnya). Semua digambar di kanvas 1200×1560. */
(() => {
"use strict";
const TEMA = {};
function acakBenih(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const kotakBulat = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
function gambarCover(x, img, X, Y, w, h) { const iw = img.width, ih = img.height, sk = Math.max(w / iw, h / ih), sw = w / sk, sh = h / sk; x.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, X, Y, w, h); }
function bintang(x, cx, cy, r, ujung = 5, dalam = .45, putar = -Math.PI / 2) { x.beginPath(); for (let i = 0; i < ujung * 2; i++) { const rr = i % 2 ? r * dalam : r, a = putar + i * Math.PI / ujung; x[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); }
/* Koran: tema bingkai "Koran": halaman depan surat kabar dengan foto di tengah. Semua teks bisa diubah lewat KORAN. */
const KORAN = {
  atasKiri: "EDISI KHUSUS", atasTengah: "GELAR KARYA JENJANG 5", atasKanan: "JUMAT–SABTU, 18–19 DES 2026",
  judul1: "ANANDA", judulSisip: "kini", judul2: "BERKARYA", lencana: ["EDISI", "01"],
  kotak: ["EKSKLUSIF", "2 HARI", "PAMERAN", "KARYA"],
  subjudul: "WARTA GELAR KARYA JENJANG 5 · SDIT INSAN KAMIL SIDOARJO",
  kutipan: "“Sebaik-baik kalian adalah yang mempelajari Al-Qur'an dan mengajarkannya.” (HR. Bukhari)",
  b1: { judul: "KARYA ANANDA", sub: "Siap dipamerkan, siap dibanggakan", isi: "SIDOARJO — Siswa-siswi jenjang 5 SDIT Insan Kamil Sidoarjo menggelar pameran karya pada 18–19 Desember 2026. Hasil belajar selama satu semester ditampilkan dengan penuh percaya diri. Ayah bunda dan para tamu diajak berkeliling, bertanya langsung kepada ananda, dan mengapresiasi setiap karya yang lahir dari proses belajar yang panjang." },
  b2: { tanya: "Ingin tahu lebih banyak?", ajak: "Kunjungi stan karya ananda →", judul: "GENERASI QUR'ANI", isi: "Gelar Karya menjadi panggung bagi ananda untuk menunjukkan bahwa belajar bukan sekadar nilai di rapor. Mereka belajar bekerja sama, berani tampil, dan bertanggung jawab atas karyanya. Semua dibingkai adab dan akhlak yang ditanamkan setiap hari." },
  b3: { judul: "PAPAN PRESTASI", isi: "Setiap karya adalah prestasi. Di baliknya ada riset sederhana, latihan berulang, revisi, dan doa. Terima kasih ayah bunda yang selalu mendampingi, serta ustadz dan ustadzah yang membimbing dengan sabar.", tangan: "Terus berkarya, Nak!" },
  b4: { kupon: ["TAMU KEHORMATAN", "Terima kasih atas kehadiran", "Ayah Bunda hari ini"], judul: "PESAN UNTUK ANANDA", isi: "Teruslah bertanya, mencoba, dan berkarya. Hari ini memamerkan karya, esok membangun negeri. Kami bangga padamu, semoga Allah meridai langkahmu." },
  bawahKiri: "SDIT INSAN KAMIL SIDOARJO", bawahTengah: "18–19 DESEMBER 2026", bawahKanan: "GRATIS · EDISI KHUSUS",
};
const FO = '"Oswald", "Arial Narrow", sans-serif', FS = '"PT Serif", Georgia, serif', FT = '"Caveat", cursive';
function bungkus(x, teks, maks) { const kata = teks.split(/\s+/), baris = []; let b = ""; for (const k of kata) { const c = b ? b + " " + k : k; if (x.measureText(c).width > maks && b) { baris.push(b); b = k; } else b = c; } if (b) baris.push(b); return baris; }
function paragraf(x, teks, X, Y, w, lh, maksY, rata = true) {
  const br = bungkus(x, teks, w); let y = Y;
  br.forEach((b, i) => {
    if (y > maksY) return;
    const kata = b.split(" "), terakhir = i === br.length - 1;
    if (!rata || terakhir || kata.length < 2) { x.textAlign = "left"; x.fillText(b, X, y); }
    else { const lebarKata = kata.reduce((s, k) => s + x.measureText(k).width, 0), sela = (w - lebarKata) / (kata.length - 1); let xx = X; x.textAlign = "left"; kata.forEach(k => { x.fillText(k, xx, y); xx += x.measureText(k).width + sela; }); }
    y += lh;
  });
  return y;
}
function garis(x, x1, y1, x2, y2, t, w = "#1E1A17") { x.strokeStyle = w; x.lineWidth = t; x.beginPath(); x.moveTo(x1, y1); x.lineTo(x2, y2); x.stroke(); }
function muatTeks(x, t, maks, u, f) { do { x.font = f.replace("@", u + "px"); u -= 1; } while (x.measureText(t).width > maks && u > 8); }

TEMA.koran = {
  nama: "Koran", ukuran: { tunggal: [1200, 1560], grid: [1200, 1560] },
  slotKoran(tata) { const X = 80, Y = 372, w = 1040, h = 640; if (tata !== "grid") return [[X, Y, w, h]]; const g = 14, sw = (w - g) / 2, sh = (h - g) / 2; return [[X, Y, sw, sh], [X + sw + g, Y, sw, sh], [X, Y + sh + g, sw, sh], [X + sw + g, Y + sh + g, sw, sh]].map(a => a.map(Math.round)); },
  gambar(x, L, foto, K = KORAN) {
    const W = 1200, H = 1560, merah = "#B8322A", tinta = "#1E1A17", rnd = acakBenih(21);
    x.fillStyle = "#F4EFE3"; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 9000; i++) { x.fillStyle = `rgba(90,70,40,${rnd() * .06})`; x.fillRect(rnd() * W, rnd() * H, 2, 2); }
    x.strokeStyle = merah; x.lineWidth = 10; x.strokeRect(16, 16, W - 32, H - 32);
    x.strokeStyle = tinta; x.lineWidth = 1.5; x.strokeRect(34, 34, W - 68, H - 68);
    x.textBaseline = "alphabetic"; x.fillStyle = tinta;
    // baris atas
    x.font = `500 21px ${FO}`; x.textAlign = "left"; x.fillText(K.atasKiri, 60, 84); x.textAlign = "center"; x.fillText(K.atasTengah, 520, 84); x.textAlign = "right"; x.fillText(K.atasKanan, 935, 84);
    garis(x, 60, 96, 935, 96, 2);
    // kotak merah kanan
    x.fillStyle = merah; x.fillRect(955, 48, 190, 212);
    x.strokeStyle = "#F4EFE3"; x.lineWidth = 2; x.strokeRect(963, 56, 174, 196);
    x.fillStyle = "#FFF"; x.textAlign = "center";
    K.kotak.forEach((t, i) => { muatTeks(x, t, 160, i ? 40 : 30, `700 @ ${FO}`); x.fillText(t, 1050, 98 + i * 46); });
    // lencana bulat
    const bx = 112, by = 178; x.fillStyle = merah; x.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 52 : 60, a = i * Math.PI / 24; x.lineTo(bx + Math.cos(a) * r, by + Math.sin(a) * r); } x.closePath(); x.fill();
    x.fillStyle = "#FFF"; x.font = `600 18px ${FO}`; x.fillText(K.lencana[0], bx, by - 6); x.font = `700 40px ${FO}`; x.fillText(K.lencana[1], bx, by + 32);
    // nama koran
    x.fillStyle = merah; x.textAlign = "left";
    const ukJ = 118; x.font = `700 ${ukJ}px ${FO}`; const w1 = x.measureText(K.judul1).width, w2 = x.measureText(K.judul2).width;
    x.font = `italic 400 34px ${FS}`; const ws = x.measureText(K.judulSisip).width + 24;
    const tot = w1 + ws + w2, sk = Math.min(1, 760 / tot), X0 = 185 + (760 - tot * sk) / 2;
    x.save(); x.translate(X0, 232); x.scale(sk, 1);
    x.font = `700 ${ukJ}px ${FO}`; x.fillText(K.judul1, 0, 0); x.fillText(K.judul2, w1 + ws, 0);
    x.fillStyle = tinta; x.font = `italic 400 34px ${FS}`; x.fillText(K.judulSisip, w1 + 12, -38); x.restore();
    garis(x, 60, 272, 1140, 272, 5); garis(x, 60, 281, 1140, 281, 1.5);
    // subjudul dengan garis samping
    x.fillStyle = tinta; muatTeks(x, K.subjudul, 860, 34, `700 @ ${FO}`); x.textAlign = "center"; x.fillText(K.subjudul, 600, 330);
    const ws2 = x.measureText(K.subjudul).width / 2 + 24; garis(x, 70, 318, 600 - ws2, 318, 2); garis(x, 600 + ws2, 318, 1130, 318, 2);
    garis(x, 60, 350, 1140, 350, 4);
    // foto
    const slot = this.slotKoran(L.tata);
    slot.forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); x.strokeStyle = tinta; x.lineWidth = 3; x.strokeRect(X, Y, w, h); });
    // kutipan
    x.fillStyle = tinta; muatTeks(x, K.kutipan, 1040, 25, `italic 400 @ ${FS}`); x.textAlign = "center"; x.fillText(K.kutipan, 600, 1058);
    // kolom berita
    const yA = 1082, yZ = 1440, kol = [[60, 300], [380, 250], [650, 240], [910, 230]];
    kol.slice(1).forEach(([X]) => garis(x, X - 10, yA + 6, X - 10, yZ - 6, 1));
    x.textAlign = "left";
    // kolom 1
    let [X, w] = kol[0]; x.fillStyle = tinta; muatTeks(x, K.b1.judul, w, 46, `700 @ ${FS}`); x.fillText(K.b1.judul, X, yA + 42);
    x.font = `italic 400 19px ${FS}`; x.fillText(K.b1.sub, X, yA + 70);
    x.font = `400 17px ${FS}`; paragraf(x, K.b1.isi, X, yA + 98, w, 22, yZ - 8);
    // kolom 2
    [X, w] = kol[1]; x.font = `italic 400 19px ${FS}`; x.fillText(K.b2.tanya, X + 4, yA + 28); garis(x, X, yA + 38, X + w, yA + 38, 1);
    muatTeks(x, K.b2.judul, w, 50, `700 @ ${FO}`); x.textAlign = "center"; x.fillText(K.b2.judul, X + w / 2, yA + 92); x.textAlign = "left";
    x.font = `400 17px ${FS}`; const y2 = paragraf(x, K.b2.isi, X, yA + 122, w, 22, yZ - 40); x.font = `italic 700 17px ${FS}`; x.fillStyle = merah; x.fillText(K.b2.ajak, X, Math.min(y2 + 10, yZ - 12)); x.fillStyle = tinta;
    // kolom 3
    [X, w] = kol[2]; const kata3 = K.b3.judul.split(" "); x.textAlign = "center"; x.font = `700 46px ${FO}`;
    kata3.forEach((k, i) => { muatTeks(x, k, w, 46, `700 @ ${FO}`); x.fillText(k, X + w / 2, yA + 44 + i * 48); });
    x.textAlign = "left"; x.font = `400 17px ${FS}`; const yB = paragraf(x, K.b3.isi, X, yA + 48 + kata3.length * 48, w, 22, yZ - 60);
    x.fillStyle = merah; x.save(); x.translate(X + w / 2, Math.min(yB + 34, yZ - 14)); x.rotate(-.05); x.textAlign = "center"; muatTeks(x, K.b3.tangan, w, 38, `700 @ ${FT}`); x.fillText(K.b3.tangan, 0, 0); x.restore();
    // kolom 4 (kotak)
    [X, w] = kol[3]; x.strokeStyle = tinta; x.lineWidth = 1.5; x.strokeRect(X, yA + 8, w, yZ - yA - 16);
    x.fillStyle = tinta; muatTeks(x, K.b4.judul, w - 24, 20, `700 @ ${FO}`); x.textAlign = "center"; x.fillText(K.b4.judul, X + w / 2, yA + 40); garis(x, X + 14, yA + 50, X + w - 14, yA + 50, 1);
    x.font = `400 17px ${FS}`; x.textAlign = "left"; paragraf(x, K.b4.isi, X + 14, yA + 76, w - 28, 22, yZ - 140, false);
    const ky = yZ - 120, kh = 92; x.setLineDash([6, 5]); x.strokeStyle = merah; x.lineWidth = 2; x.strokeRect(X + 12, ky, w - 24, kh); x.setLineDash([]);
    x.fillStyle = merah; x.textAlign = "center"; muatTeks(x, K.b4.kupon[0], w - 40, 24, `700 @ ${FO}`); x.fillText(K.b4.kupon[0], X + w / 2, ky + 32);
    x.fillStyle = tinta; x.font = `italic 400 15px ${FS}`; x.fillText(K.b4.kupon[1], X + w / 2, ky + 56); x.fillText(K.b4.kupon[2], X + w / 2, ky + 76);
    // kaki
    garis(x, 60, 1452, 1140, 1452, 1.5); garis(x, 60, 1458, 1140, 1458, 4);
    x.fillStyle = tinta; x.font = `500 22px ${FO}`; x.textAlign = "left"; x.fillText(K.bawahKiri, 60, 1494); x.textAlign = "center"; x.fillText(K.bawahTengah, 600, 1494); x.textAlign = "right"; x.fillText(K.bawahKanan, 1140, 1494);
  },
};

/* Bingkai retro-vintage untuk Gelar Karya Jenjang 5. Butuh bingkai.js + koran.js (helper). */
const FA = '"Abril Fatface", Georgia, serif', FAS = '"Alfa Slab One", Georgia, serif', FE = '"Special Elite", "Courier New", monospace', FPD = '"Playfair Display", Georgia, serif', FPS = '"Pinyon Script", cursive';
function bagi(area, tata, g = 14) { const [X, Y, w, h] = area; if (tata !== "grid") return [area]; const sw = (w - g) / 2, sh = (h - g) / 2; return [[X, Y, sw, sh], [X + sw + g, Y, sw, sh], [X, Y + sh + g, sw, sh], [X + sw + g, Y + sh + g, sw, sh]].map(a => a.map(Math.round)); }
function butir(x, W, H, n, warna, rnd) { for (let i = 0; i < n; i++) { x.fillStyle = warna.replace("A", (rnd() * .08).toFixed(3)); x.fillRect(rnd() * W, rnd() * H, 2, 2); } }
function vintage(x, X, Y, w, h, kuat, rnd) {
  x.save(); x.beginPath(); x.rect(X, Y, w, h); x.clip();
  x.globalCompositeOperation = "multiply"; x.fillStyle = `rgba(240,214,170,${kuat})`; x.fillRect(X, Y, w, h);
  x.globalCompositeOperation = "source-over";
  const v = x.createRadialGradient(X + w / 2, Y + h / 2, Math.min(w, h) * .35, X + w / 2, Y + h / 2, Math.max(w, h) * .75); v.addColorStop(0, "rgba(60,35,15,0)"); v.addColorStop(1, `rgba(60,35,15,${kuat * .8})`); x.fillStyle = v; x.fillRect(X, Y, w, h);
  for (let i = 0; i < w * h / 260; i++) { x.fillStyle = rnd() > .5 ? `rgba(255,250,235,${rnd() * .12})` : `rgba(40,25,10,${rnd() * .12})`; x.fillRect(X + rnd() * w, Y + rnd() * h, 2, 2); }
  x.restore();
}
function teksTengah(x, t, cx, y, maks, u, f) { muatTeks(x, t, maks, u, f); x.textAlign = "center"; x.fillText(t, cx, y); }

/* 1. Majalah 70-an */
TEMA.majalah = {
  nama: "Majalah Retro",
  gambar(x, L, foto) {
    const W = 1200, H = 1560, rnd = acakBenih(31), or = "#D9481C", mu = "#E7A33E", tl = "#2E8C86", br = "#6B3F1F", ink = "#2A1C12";
    x.fillStyle = "#F1E4C8"; x.fillRect(0, 0, W, H); butir(x, W, H, 9000, "rgba(90,60,30,A)", rnd);
    x.fillStyle = ink; x.font = `500 22px ${FO}`; x.textAlign = "left"; x.fillText("NO. 05 · DESEMBER 2026", 60, 64); x.textAlign = "right"; x.fillText("EDISI SPESIAL · GRATIS", 1140, 64);
    garis(x, 60, 78, 1140, 78, 2, ink);
    // nama majalah
    muatTeks(x, "KARYA", 700, 250, `400 @ ${FA}`); x.textAlign = "left"; x.fillStyle = mu; x.fillText("KARYA", 68, 312); x.fillStyle = or; x.fillText("KARYA", 58, 302);
    x.fillStyle = ink; x.font = `italic 400 26px ${FS}`; x.fillText("majalah anak hebat", 66, 112);
    // kolom kanan
    x.textAlign = "right"; x.fillStyle = or; x.font = `600 26px ${FO}`; x.fillText("LIPUTAN KHUSUS", 1140, 140);
    x.fillStyle = ink; x.font = `700 52px ${FO}`; x.fillText("GELAR KARYA", 1140, 196); x.fillText("JENJANG 5", 1140, 250);
    x.font = `italic 400 24px ${FS}`; x.fillText("SDIT Insan Kamil Sidoarjo", 1140, 290);
    const pita = y => [or, mu, tl, br].forEach((c, i) => { x.fillStyle = c; x.fillRect(0, y + i * 11, W, 9); });
    pita(330);
    // foto
    const area = [60, 395, 1080, 790];
    bagi(area, L.tata).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .22, rnd); });
    x.strokeStyle = ink; x.lineWidth = 4; x.strokeRect(...area);
    // stiker matahari
    const sx = 132, sy = 440; x.fillStyle = mu; x.beginPath(); for (let i = 0; i < 40; i++) { const r = i % 2 ? 66 : 82, a = i * Math.PI / 20; x.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } x.closePath(); x.fill();
    x.save(); x.translate(sx, sy); x.rotate(-.18); x.fillStyle = ink; x.textAlign = "center"; x.font = `700 26px ${FO}`; x.fillText("EDISI", 0, -6); x.font = `400 32px ${FA}`; x.fillText("Spesial!", 0, 28); x.restore();
    // judul sampul + 3 teaser
    x.fillStyle = ink; teksTengah(x, "Panggung Karya Anak Hebat!", 600, 1262, 1080, 66, `400 @ ${FA}`);
    const tz = [["05", "Rahasia di Balik", "Karya Ananda"], ["12", "Generasi Qur'ani", "Terus Berkarya"], ["20", "Surat Cinta", "untuk Ayah Bunda"]];
    tz.forEach(([n, a, b], i) => { const X = 70 + i * 360; x.textAlign = "left"; x.fillStyle = or; x.font = `400 64px ${FA}`; x.fillText(n, X, 1370); x.fillStyle = ink; x.font = `600 26px ${FO}`; x.fillText(a.toUpperCase(), X + 92, 1336); x.fillText(b.toUpperCase(), X + 92, 1368); x.font = `italic 400 18px ${FS}`; x.fillText(`hlm. ${n}`, X + 92, 1396); });
    x.fillStyle = ink; x.textAlign = "center"; x.font = `500 22px ${FO}`; x.fillText("18–19 DESEMBER 2026 · SDIT INSAN KAMIL SIDOARJO", 600, 1458);
    pita(1484);
  },
};

/* 2. Poster bioskop jadul */
TEMA.bioskop = {
  nama: "Poster Bioskop",
  gambar(x, L, foto) {
    const W = 1200, H = 1560, rnd = acakBenih(41), cr = "#FFF1D6", mr = "#B23A24", cok = "#3B2314";
    x.fillStyle = "#E8B23A"; x.fillRect(0, 0, W, H);
    x.save(); x.translate(600, 770); for (let i = 0; i < 36; i++) { if (i % 2) continue; x.fillStyle = "#F0C55E"; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 1400, i * Math.PI / 18, (i + 1) * Math.PI / 18); x.closePath(); x.fill(); } x.restore();
    for (let yy = 0; yy < H; yy += 14) for (let xx = (yy / 14 % 2) * 7; xx < W; xx += 14) { const d = Math.hypot(xx - 600, yy - 770) / 900; if (d > .55) { x.fillStyle = `rgba(120,60,20,${Math.min(.22, (d - .55) * .5)})`; x.beginPath(); x.arc(xx, yy, 3, 0, 7); x.fill(); } }
    butir(x, W, H, 6000, "rgba(80,40,10,A)", rnd);
    x.strokeStyle = cok; x.lineWidth = 16; x.strokeRect(20, 20, W - 40, H - 40); x.strokeStyle = cr; x.lineWidth = 3; x.strokeRect(42, 42, W - 84, H - 84);
    x.fillStyle = cok; teksTengah(x, "SDIT INSAN KAMIL SIDOARJO", 600, 104, 900, 28, `600 @ ${FO}`); x.font = `italic 400 26px ${FS}`; x.fillText("mempersembahkan", 600, 140);
    // judul 3D
    muatTeks(x, "GELAR KARYA", 1020, 150, `400 @ ${FAS}`); x.textAlign = "center";
    for (let i = 12; i > 0; i--) { x.fillStyle = i > 10 ? cok : mr; x.fillText("GELAR KARYA", 600 + i, 300 + i); }
    x.lineWidth = 6; x.strokeStyle = cok; x.strokeText("GELAR KARYA", 600, 300); x.fillStyle = cr; x.fillText("GELAR KARYA", 600, 300);
    // pita
    x.fillStyle = mr; x.beginPath(); x.moveTo(330, 338); x.lineTo(870, 338); x.lineTo(845, 372); x.lineTo(870, 406); x.lineTo(330, 406); x.lineTo(355, 372); x.closePath(); x.fill(); x.strokeStyle = cok; x.lineWidth = 3; x.stroke();
    x.fillStyle = cr; x.font = `700 50px ${FO}`; x.fillText("JENJANG 5", 600, 392);
    // foto
    const area = [110, 440, 980, 660];
    x.fillStyle = cr; x.fillRect(area[0] - 16, area[1] - 16, area[2] + 32, area[3] + 32); x.strokeStyle = cok; x.lineWidth = 4; x.strokeRect(area[0] - 16, area[1] - 16, area[2] + 32, area[3] + 32);
    bagi(area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .35, rnd); });
    // ulasan + bintang
    x.fillStyle = cok; x.font = `italic 700 32px ${FS}`; x.fillText("“Penuh karya, penuh kejutan!”", 600, 1166);
    x.fillStyle = mr; for (let i = 0; i < 5; i++) { bintang(x, 520 + i * 40, 1200, 16); x.fill(); }
    // blok kredit
    x.fillStyle = cok; const kr = ["DIBINTANGI SISWA-SISWI HEBAT JENJANG 5", "SUTRADARA USTADZ & USTADZAH · PRODUSER AYAH & BUNDA", "DENGAN CINTA DARI KELUARGA BESAR SDIT INSAN KAMIL SIDOARJO"];
    kr.forEach((t, i) => teksTengah(x, t, 600, 1252 + i * 32, 960, 26, `400 @ ${FO}`));
    // tiket
    const tx = 110, ty = 1356, tw = 980, th = 128;
    x.fillStyle = cr; kotakBulat(x, tx, ty, tw, th, 14); x.fill(); x.strokeStyle = cok; x.lineWidth = 3; x.stroke();
    x.fillStyle = "#E8B23A"; [[tx, ty + th / 2], [tx + tw, ty + th / 2]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 18, 0, 7); x.fill(); });
    x.setLineDash([8, 7]); garis(x, 870, ty + 12, 870, ty + th - 12, 2, cok); x.setLineDash([]);
    x.fillStyle = mr; x.textAlign = "left"; x.font = `600 26px ${FO}`; x.fillText("TAYANG", 150, ty + 44);
    x.fillStyle = cok; muatTeks(x, "18–19 DESEMBER 2026", 680, 56, `400 @ ${FAS}`); x.fillText("18–19 DESEMBER 2026", 150, ty + 104);
    x.fillStyle = mr; x.beginPath(); x.arc(980, ty + 54, 34, 0, 7); x.fill(); x.fillStyle = cr; x.textAlign = "center"; x.font = `700 30px ${FO}`; x.fillText("SU", 980, ty + 65);
    x.fillStyle = cok; x.font = `600 17px ${FO}`; x.fillText("SEMUA UMUR", 980, ty + 112);
  },
};

/* 3. Kartu pos */
TEMA.kartupos = {
  nama: "Kartu Pos",
  gambar(x, L, foto) {
    const W = 1200, H = 1560, rnd = acakBenih(51), ink = "#3A2E2A", biru = "#23407A";
    x.fillStyle = "#FFF"; x.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(0, 0, W, H); x.rect(30, 30, W - 60, H - 60); x.clip("evenodd");
    for (let k = -H; k < W + H; k += 40) { x.fillStyle = ["#C8372D", "#FFF", "#2D5DA8", "#FFF"][(k / 40 % 4 + 4) % 4]; x.beginPath(); x.moveTo(k, 0); x.lineTo(k + 40, 0); x.lineTo(k + 40 - H, H); x.lineTo(k - H, H); x.closePath(); x.fill(); }
    x.restore();
    x.fillStyle = "#F5ECD8"; x.fillRect(30, 30, W - 60, H - 60); butir(x, W, H, 8000, "rgba(110,80,40,A)", rnd);
    x.fillStyle = ink; x.textAlign = "left"; x.font = `400 66px ${FE}`; x.fillText("KARTU POS", 80, 128); x.font = `400 24px ${FE}`; x.fillText("POSTCARD · GELAR KARYA JENJANG 5", 82, 168);
    // perangko
    const px = 930, py = 62, pw = 180, ph = 210;
    x.fillStyle = "#FFF"; x.fillRect(px, py, pw, ph); x.fillStyle = "#F5ECD8"; for (let i = 0; i <= 12; i++) { [[px + i * pw / 12, py], [px + i * pw / 12, py + ph]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }); } for (let i = 0; i <= 14; i++) { [[px, py + i * ph / 14], [px + pw, py + i * ph / 14]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }); }
    x.fillStyle = "#2E8C86"; x.fillRect(px + 16, py + 16, pw - 32, ph - 32);
    x.fillStyle = "#F4C64E"; bintang(x, px + pw / 2, py + 88, 42); x.fill();
    x.fillStyle = "#FFF"; x.textAlign = "center"; x.font = `700 20px ${FO}`; x.fillText("GELAR KARYA", px + pw / 2, py + 160); x.font = `400 18px ${FE}`; x.fillText("2026", px + pw / 2, py + 182);
    // cap pos
    const cx = 880, cy = 230; x.strokeStyle = "rgba(40,30,30,.62)"; x.fillStyle = "rgba(40,30,30,.62)"; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 70, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, 56, 0, 7); x.stroke();
    x.font = `400 16px ${FE}`; x.textAlign = "center"; x.fillText("18 DES", cx, cy - 2); x.fillText("2026", cx, cy + 18);
    x.save(); x.translate(cx, cy); "SIDOARJO".split("").forEach((h, i) => { x.save(); x.rotate(-1.15 + i * .33); x.fillText(h, 0, -60); x.restore(); }); x.restore();
    for (let j = 0; j < 4; j++) { x.beginPath(); for (let i = 0; i <= 30; i++) { const xx = cx - 90 - i * 9, yy = cy - 30 + j * 20 + Math.sin(i / 2) * 6; i ? x.lineTo(xx, yy) : x.moveTo(xx, yy); } x.stroke(); }
    // foto dengan tepi bergerigi
    const area = [100, 320, 1000, 660];
    x.save(); x.translate(600, 650); x.rotate(-.012); x.translate(-600, -650);
    x.shadowColor = "rgba(60,40,20,.3)"; x.shadowBlur = 14; x.shadowOffsetY = 6; x.fillStyle = "#FFFDF7";
    const [ax, ay, aw, ah] = [area[0] - 22, area[1] - 22, area[2] + 44, area[3] + 44]; x.beginPath();
    for (let i = 0; i <= 50; i++) x.lineTo(ax + i * aw / 50, ay + (i % 2 ? 4 : 0)); for (let i = 0; i <= 34; i++) x.lineTo(ax + aw - (i % 2 ? 4 : 0), ay + i * ah / 34);
    for (let i = 50; i >= 0; i--) x.lineTo(ax + i * aw / 50, ay + ah - (i % 2 ? 4 : 0)); for (let i = 34; i >= 0; i--) x.lineTo(ax + (i % 2 ? 4 : 0), ay + i * ah / 34); x.closePath(); x.fill(); x.shadowColor = "transparent";
    bagi(area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .3, rnd); });
    x.restore();
    // sisi belakang kartu
    garis(x, 610, 1060, 610, 1440, 2, "rgba(58,46,42,.5)");
    x.fillStyle = biru; x.textAlign = "left"; x.font = `700 36px ${FT}`;
    ["Ayah & Bunda tersayang,", "hari ini kami memamerkan", "karya di Gelar Karya Jenjang 5.", "Terima kasih sudah datang", "dan selalu mendukung kami!", "Peluk sayang, Ananda ♥"].forEach((t, i) => { muatTeks(x, t, 500, 36, `700 @ ${FT}`); x.fillText(t, 84, 1100 + i * 54); });
    x.fillStyle = ink; x.font = `400 26px ${FE}`; x.fillText("Kepada Yth.", 650, 1110);
    [["Ayah & Bunda tercinta", 1176], ["di rumah penuh doa", 1250], ["SIDOARJO", 1324]].forEach(([t, y]) => { x.fillStyle = biru; x.font = `700 38px ${FT}`; x.fillText(t, 660, y - 10); x.setLineDash([3, 6]); garis(x, 650, y + 4, 1110, y + 4, 2, "rgba(58,46,42,.6)"); x.setLineDash([]); });
    x.fillStyle = ink; x.font = `400 19px ${FE}`; x.fillText("SDIT Insan Kamil Sidoarjo · 18–19 Desember 2026", 84, 1470); x.textAlign = "right"; x.fillText("No. 05/GK/XII/2026", 1116, 1470);
  },
};

/* 4. Piagam kenangan */
TEMA.piagam = {
  nama: "Piagam Kenangan",
  gambar(x, L, foto) {
    const W = 1200, H = 1560, rnd = acakBenih(61), emas = "#B8892E", cok = "#5A3E1A", mr = "#7A1E1E";
    const gr = x.createRadialGradient(600, 780, 200, 600, 780, 1000); gr.addColorStop(0, "#F6EBCF"); gr.addColorStop(1, "#E0C894"); x.fillStyle = gr; x.fillRect(0, 0, W, H); butir(x, W, H, 9000, "rgba(100,70,30,A)", rnd);
    x.strokeStyle = cok; x.lineWidth = 7; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 2; x.strokeRect(52, 52, W - 104, H - 104);
    x.setLineDash([2, 8]); x.strokeStyle = emas; x.lineWidth = 3; x.strokeRect(41, 41, W - 82, H - 82); x.setLineDash([]);
    const sudut = (cx, cy, sx, sy) => { x.save(); x.translate(cx, cy); x.scale(sx, sy); x.strokeStyle = emas; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 90); x.bezierCurveTo(0, 30, 30, 0, 90, 0); x.stroke(); x.beginPath(); x.moveTo(18, 60); x.bezierCurveTo(18, 30, 30, 18, 60, 18); x.stroke(); x.fillStyle = emas; x.beginPath(); x.moveTo(30, 14); x.lineTo(44, 30); x.lineTo(30, 46); x.lineTo(16, 30); x.closePath(); x.fill(); x.beginPath(); x.arc(90, 0, 6, 0, 7); x.arc(0, 90, 6, 0, 7); x.fill(); x.restore(); };
    sudut(64, 64, 1, 1); sudut(W - 64, 64, -1, 1); sudut(64, H - 64, 1, -1); sudut(W - 64, H - 64, -1, -1);
    x.fillStyle = cok; teksTengah(x, "SDIT INSAN KAMIL SIDOARJO", 600, 128, 800, 28, `500 @ ${FO}`);
    x.fillStyle = mr; teksTengah(x, "PIAGAM KENANGAN", 600, 214, 900, 88, `700 @ ${FPD}`);
    garis(x, 330, 246, 560, 246, 2, emas); garis(x, 640, 246, 870, 246, 2, emas); x.fillStyle = emas; x.beginPath(); x.moveTo(600, 234); x.lineTo(614, 246); x.lineTo(600, 258); x.lineTo(586, 246); x.closePath(); x.fill();
    x.fillStyle = cok; x.font = `italic 400 28px ${FS}`; x.textAlign = "center"; x.fillText("Diberikan dengan bangga kepada", 600, 296);
    const area = [170, 326, 860, 560];
    x.strokeStyle = emas; x.lineWidth = 12; x.strokeRect(area[0] - 14, area[1] - 14, area[2] + 28, area[3] + 28); x.lineWidth = 2; x.strokeStyle = cok; x.strokeRect(area[0] - 24, area[1] - 24, area[2] + 48, area[3] + 48);
    bagi(area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .3, rnd); });
    x.fillStyle = "#3A2A12"; teksTengah(x, "Ananda Hebat Jenjang 5", 600, 1010, 900, 86, `400 @ ${FPS}`);
    garis(x, 260, 1036, 940, 1036, 1.5, cok);
    x.fillStyle = cok; x.font = `400 27px ${FS}`;
    const isi = bungkus(x, "atas keberanian berkarya dan menampilkan hasil belajarnya dalam Gelar Karya Jenjang 5 SDIT Insan Kamil Sidoarjo, 18–19 Desember 2026. Teruslah berkarya, Nak!", 860);
    isi.forEach((t, i) => { x.textAlign = "center"; x.fillText(t, 600, 1086 + i * 38); });
    // segel
    const sx = 600, sy = 1340;
    x.fillStyle = mr; [[-1], [1]].forEach(([d]) => { x.beginPath(); x.moveTo(sx + d * 20, sy + 40); x.lineTo(sx + d * 70, sy + 150); x.lineTo(sx + d * 45, sy + 138); x.lineTo(sx + d * 30, sy + 160); x.lineTo(sx + d * -5, sy + 50); x.closePath(); x.fill(); });
    x.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 76 : 86, a = i * Math.PI / 24; x.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } x.closePath(); x.fill();
    x.strokeStyle = "#E8C77A"; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy, 62, 0, 7); x.stroke();
    x.fillStyle = "#F3DFA6"; x.font = `700 20px ${FO}`; x.fillText("GELAR KARYA", sx, sy - 6); x.font = `700 30px ${FO}`; x.fillText("2026", sx, sy + 28);
    // tanda tangan
    [[300, "Ayah & Bunda"], [900, "Ustadz & Ustadzah"]].forEach(([X, t]) => { garis(x, X - 150, 1400, X + 150, 1400, 2, cok); x.fillStyle = cok; x.font = `500 24px ${FO}`; x.fillText(t, X, 1436); });
  },
};

TEMA.koran.slot = t => TEMA.koran.slotKoran(t);
TEMA.majalah.slot = t => bagi([60, 395, 1080, 790], t, 14);
TEMA.bioskop.slot = t => bagi([110, 440, 980, 660], t, 10);
TEMA.kartupos.slot = t => bagi([100, 320, 1000, 660], t, 10);
TEMA.piagam.slot = t => bagi([170, 326, 860, 560], t, 10);
const FONT = ['700 40px Oswald', '600 40px Oswald', '500 20px Oswald', '400 20px Oswald', '400 16px "PT Serif"', '700 40px "PT Serif"', 'italic 400 20px "PT Serif"', 'italic 700 20px "PT Serif"', '700 40px Caveat', '400 40px "Abril Fatface"', '400 40px "Alfa Slab One"', '400 40px "Special Elite"', '700 40px "Playfair Display"', '400 40px "Pinyon Script"'];
let fontSiap;
const siapFont = () => fontSiap ||= Promise.race([Promise.all(FONT.map(f => document.fonts.load(f))).catch(() => {}), new Promise(r => setTimeout(r, 6000))]);
window.BINGKAI_RETRO = { TEMA, W: 1200, H: 1560, tata: ["tunggal", "grid"], siapFont };
})();
