/* Bingkai bertema untuk photobooth (versi umum, tidak terikat satu acara).
   Tanggal diisi otomatis hari ini. Semua digambar di kanvas 1200×1560. */
(() => {
"use strict";
const TEMA = {};
const BULAN = ["JANUARI", "FEBRUARI", "MARET", "APRIL", "MEI", "JUNI", "JULI", "AGUSTUS", "SEPTEMBER", "OKTOBER", "NOVEMBER", "DESEMBER"], HARI = ["MINGGU", "SENIN", "SELASA", "RABU", "KAMIS", "JUMAT", "SABTU"];
const ROMAWI = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
function tgl() { const d = new Date(), dd = String(d.getDate()).padStart(2, "0"), mm = String(d.getMonth() + 1).padStart(2, "0"), th = d.getFullYear(), bl = BULAN[d.getMonth()], hr = HARI[d.getDay()];
  const judul = s => s.charAt(0) + s.slice(1).toLowerCase();
  return { th, panjang: `${d.getDate()} ${bl} ${th}`, hariPanjang: `${hr}, ${d.getDate()} ${bl} ${th}`, judul: `${d.getDate()} ${judul(bl)} ${th}`, singkat: `${dd}.${mm}.${th}`, pendek: `${d.getDate()} ${bl.slice(0, 3)} ${th}`, hariPendek: `${hr.slice(0, 3)} ${dd}.${mm}`, romawi: ROMAWI[d.getMonth()], bulanTahun: `${bl} ${th}`, nomor: String(Math.floor(Date.now() / 60000) % 1000).padStart(3, "0") }; }
function acakBenih(s) { return () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
const kotakBulat = (x, X, Y, w, h, r) => { x.beginPath(); x.roundRect ? x.roundRect(X, Y, w, h, r) : x.rect(X, Y, w, h); };
function gambarCover(x, img, X, Y, w, h) { const iw = img.width, ih = img.height, sk = Math.max(w / iw, h / ih), sw = w / sk, sh = h / sk; x.drawImage(img, (iw - sw) / 2, (ih - sh) / 2, sw, sh, X, Y, w, h); }
function bintang(x, cx, cy, r, ujung = 5, dalam = .45, putar = -Math.PI / 2) { x.beginPath(); for (let i = 0; i < ujung * 2; i++) { const rr = i % 2 ? r * dalam : r, a = putar + i * Math.PI / ujung; x[i ? "lineTo" : "moveTo"](cx + Math.cos(a) * rr, cy + Math.sin(a) * rr); } x.closePath(); }
/* Koran: tema bingkai "Koran": halaman depan surat kabar dengan foto di tengah. Semua teks bisa diubah lewat KORAN. */
const KORAN = () => { const t = tgl(); return {
  atasKiri: "EDISI SORE · CETAK ULANG", atasTengah: "TERBIT SETIAP ADA YANG SENYUM", atasKanan: t.hariPanjang,
  judul1: "WARTA", judulSisip: "harian", judul2: "KRIMINIL", lencana: ["KASUS", t.nomor],
  kotak: ["BREAKING", "PELAKU", "TERTANGKAP", "KAMERA"],
  subjudul: "HEBOH! PELAKU TERSENYUM TANPA IZIN DI TKP",
  kutipan: "“Saya cuma bergaya sedikit, Pak,” ujar terduga pelaku sambil terus berpose.",
  b1: { judul: "BURONAN GAYA", sub: "Pelaku diduga terlalu fotogenik", isi: "TKP — Seorang pelaku tertangkap basah tersenyum lebar di depan kamera hari ini. Saksi mata menyebut pelaku sempat berpose beberapa kali sebelum lampu kilat menyala. Barang bukti berupa foto beresolusi tinggi telah diamankan dan kini beredar luas di grup keluarga." },
  b2: { tanya: "Kenal wajah ini?", ajak: "Lapor ke grup WA terdekat →", judul: "DICARI", isi: "Warga diimbau tetap tenang. Pelaku dikenal ramah, hobi foto, dan tak pernah menolak ajakan selfie. Ciri-ciri: senyum mencurigakan, pose percaya diri, dan aura tokoh utama yang sulit disembunyikan." },
  b3: { judul: "BARANG BUKTI", isi: "Diamankan dari TKP: satu senyum lebar, dua jari bentuk V, tiga gaya andalan, dan kenangan yang tidak bisa dihapus. Seluruh barang bukti dinyatakan sah.", tangan: "Kasus ditutup: kamu keren!" },
  b4: { kupon: ["SURAT BEBAS", "Berlaku untuk", "senyum tanpa batas"], judul: "PUTUSAN HAKIM", isi: "Pelaku dijatuhi hukuman seumur hidup: wajib tetap bahagia, terus berkarya, dan datang lagi ke photobooth berikutnya. Putusan bersifat final." },
  bawahKiri: `BERKAS NO. ${t.nomor}/TKP/${t.romawi}/${t.th}`, bawahTengah: t.panjang, bawahKanan: "HARGA: SATU SENYUM",
}; };
function garisPolisi(x, cx, cy, w, h, rot) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.shadowColor = "rgba(0,0,0,.3)"; x.shadowBlur = 8; x.shadowOffsetY = 3; x.fillStyle = "#F2C230"; x.fillRect(-w / 2, -h / 2, w, h); x.shadowColor = "transparent";
  x.beginPath(); x.rect(-w / 2, -h / 2, w, h); x.clip(); x.fillStyle = "#1E1A17"; x.fillRect(-w / 2, -h / 2, w, 4); x.fillRect(-w / 2, h / 2 - 4, w, 4);
  x.font = `700 ${Math.round(h * .5)}px ${FO}`; x.textAlign = "left"; x.textBaseline = "middle"; const t = "GARIS POLISI · DILARANG MELINTAS · "; const tw = x.measureText(t).width;
  for (let xx = -w / 2 - 20; xx < w / 2; xx += tw) x.fillText(t, xx, 2); x.restore(); x.textBaseline = "alphabetic"; }
function capStempel(x, t, cx, cy, rot, warna) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.globalAlpha = .85; x.font = `700 40px ${FO}`; const w = x.measureText(t).width + 56;
  x.strokeStyle = warna; x.lineWidth = 6; x.strokeRect(-w / 2, -32, w, 64); x.lineWidth = 2; x.strokeRect(-w / 2 + 8, -24, w - 16, 48);
  x.fillStyle = warna; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, 0, 3); x.restore(); x.textBaseline = "alphabetic"; }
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
  nama: "Koran Kriminal", ukuran: { tunggal: [1200, 1560], grid: [1200, 1560] },
  slotKoran(tata) { return bagi([80, 372, 1040, 640], tata, 14); },
  gambar(x, L, foto, K = KORAN()) {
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
    garisPolisi(x, 600, 994, 1180, 44, -.018);
    capStempel(x, "TERSANGKA", 1000, 384, .1, merah);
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

/* Tema retro-vintage lain. */
const FA = '"Abril Fatface", Georgia, serif', FAS = '"Alfa Slab One", Georgia, serif', FE = '"Special Elite", "Courier New", monospace', FPD = '"Playfair Display", Georgia, serif', FPS = '"Pinyon Script", cursive';
// Pola pembagian area foto untuk setiap tata letak: [kolom, baris, sel[[x0,y0,x1,y1]]] dalam satuan sel.
const kol = k => Array.from({ length: k }, (_, i) => [i, 0, i + 1, 1]);
const POLA = {
  tunggal: [1, 1, [[0, 0, 1, 1]]], lanskap: [1, 1, [[0, 0, 1, 1]]],
  strip2: [2, 1, kol(2)], duo: [2, 1, kol(2)], strip3: [3, 1, kol(3)], strip4: [4, 1, kol(4)],
  grid: [2, 2, [[0, 0, 1, 1], [1, 0, 2, 1], [0, 1, 1, 2], [1, 1, 2, 2]]],
  grid6: [3, 2, [0, 1].flatMap(b => [0, 1, 2].map(k => [k, b, k + 1, b + 1]))],
  besar3: [2, 2, [[0, 0, 2, 1], [0, 1, 1, 2], [1, 1, 2, 2]]],
};
function bagi(area, tata, g = 14) {
  const [X, Y, w, h] = area, [k, b, sel] = POLA[tata] || POLA.tunggal, cw = (w - g * (k - 1)) / k, ch = (h - g * (b - 1)) / b;
  return sel.map(([a, c, d, e]) => [X + a * (cw + g), Y + c * (ch + g), (d - a) * cw + (d - a - 1) * g, (e - c) * ch + (e - c - 1) * g].map(Math.round));
}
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
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(31), or = "#D9481C", mu = "#E7A33E", tl = "#2E8C86", br = "#6B3F1F", ink = "#2A1C12";
    x.fillStyle = "#F1E4C8"; x.fillRect(0, 0, W, H); butir(x, W, H, 9000, "rgba(90,60,30,A)", rnd);
    x.fillStyle = ink; x.font = `500 22px ${FO}`; x.textAlign = "left"; x.fillText(`NO. ${t.nomor} · ${t.bulanTahun}`, 60, 64); x.textAlign = "right"; x.fillText("EDISI SPESIAL · GRATIS", 1140, 64);
    garis(x, 60, 78, 1140, 78, 2, ink);
    // nama majalah
    muatTeks(x, "GAYA", 700, 250, `400 @ ${FA}`); x.textAlign = "left"; x.fillStyle = mu; x.fillText("GAYA", 68, 312); x.fillStyle = or; x.fillText("GAYA", 58, 302);
    x.fillStyle = ink; x.font = `italic 400 26px ${FS}`; x.fillText("majalah orang-orang keren", 66, 112);
    // kolom kanan
    x.textAlign = "right"; x.fillStyle = or; x.font = `600 26px ${FO}`; x.fillText("LIPUTAN KHUSUS", 1140, 140);
    x.fillStyle = ink; x.font = `700 52px ${FO}`; x.fillText("WAJAH", 1140, 196); x.fillText("PALING DICARI", 1140, 250);
    x.font = `italic 400 24px ${FS}`; x.fillText("edisi hari ini, cuma di sini", 1140, 290);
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
    x.fillStyle = ink; teksTengah(x, "Bintang Sampul Hari Ini!", 600, 1262, 1080, 66, `400 @ ${FA}`);
    const tz = [["05", "Rahasia di Balik", "Senyum Itu"], ["12", "Pose Andalan", "Anti Gagal"], ["20", "Momen yang", "Bikin Kangen"]];
    tz.forEach(([n, a, b], i) => { const X = 70 + i * 360; x.textAlign = "left"; x.fillStyle = or; x.font = `400 64px ${FA}`; x.fillText(n, X, 1370); x.fillStyle = ink; x.font = `600 26px ${FO}`; x.fillText(a.toUpperCase(), X + 92, 1336); x.fillText(b.toUpperCase(), X + 92, 1368); x.font = `italic 400 18px ${FS}`; x.fillText(`hlm. ${n}`, X + 92, 1396); });
    x.fillStyle = ink; x.textAlign = "center"; x.font = `500 22px ${FO}`; x.fillText(`EDISI SPESIAL · ${t.hariPanjang}`, 600, 1458);
    pita(1484);
  },
};

/* 2. Poster bioskop jadul */
TEMA.bioskop = {
  nama: "Poster Bioskop",
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(41), cr = "#FFF1D6", mr = "#B23A24", cok = "#3B2314";
    x.fillStyle = "#E8B23A"; x.fillRect(0, 0, W, H);
    x.save(); x.translate(600, 770); for (let i = 0; i < 36; i++) { if (i % 2) continue; x.fillStyle = "#F0C55E"; x.beginPath(); x.moveTo(0, 0); x.arc(0, 0, 1400, i * Math.PI / 18, (i + 1) * Math.PI / 18); x.closePath(); x.fill(); } x.restore();
    for (let yy = 0; yy < H; yy += 14) for (let xx = (yy / 14 % 2) * 7; xx < W; xx += 14) { const d = Math.hypot(xx - 600, yy - 770) / 900; if (d > .55) { x.fillStyle = `rgba(120,60,20,${Math.min(.22, (d - .55) * .5)})`; x.beginPath(); x.arc(xx, yy, 3, 0, 7); x.fill(); } }
    butir(x, W, H, 6000, "rgba(80,40,10,A)", rnd);
    x.strokeStyle = cok; x.lineWidth = 16; x.strokeRect(20, 20, W - 40, H - 40); x.strokeStyle = cr; x.lineWidth = 3; x.strokeRect(42, 42, W - 84, H - 84);
    x.fillStyle = cok; teksTengah(x, "KAMU & TEMAN-TEMAN", 600, 104, 900, 28, `600 @ ${FO}`); x.font = `italic 400 26px ${FS}`; x.fillText("mempersembahkan", 600, 140);
    // judul 3D
    const jd = "MOMEN KITA"; muatTeks(x, jd, 1020, 150, `400 @ ${FAS}`); x.textAlign = "center";
    for (let i = 12; i > 0; i--) { x.fillStyle = i > 10 ? cok : mr; x.fillText(jd, 600 + i, 300 + i); }
    x.lineWidth = 6; x.strokeStyle = cok; x.strokeText(jd, 600, 300); x.fillStyle = cr; x.fillText(jd, 600, 300);
    // pita
    x.fillStyle = mr; x.beginPath(); x.moveTo(330, 338); x.lineTo(870, 338); x.lineTo(845, 372); x.lineTo(870, 406); x.lineTo(330, 406); x.lineTo(355, 372); x.closePath(); x.fill(); x.strokeStyle = cok; x.lineWidth = 3; x.stroke();
    x.fillStyle = cr; x.font = `700 50px ${FO}`; x.fillText("TAYANG PERDANA", 600, 392);
    // foto
    const area = [110, 440, 980, 660];
    x.fillStyle = cr; x.fillRect(area[0] - 16, area[1] - 16, area[2] + 32, area[3] + 32); x.strokeStyle = cok; x.lineWidth = 4; x.strokeRect(area[0] - 16, area[1] - 16, area[2] + 32, area[3] + 32);
    bagi(area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .35, rnd); });
    // ulasan + bintang
    x.fillStyle = cok; x.font = `italic 700 32px ${FS}`; x.fillText("“Penuh tawa, penuh kejutan!”", 600, 1166);
    x.fillStyle = mr; for (let i = 0; i < 5; i++) { bintang(x, 520 + i * 40, 1200, 16); x.fill(); }
    // blok kredit
    x.fillStyle = cok; const kr = ["DIBINTANGI KAMU DAN ORANG-ORANG TERBAIKMU", "SUTRADARA SENYUM · PRODUSER KENANGAN · MUSIK TAWA", "DIPERSEMBAHKAN UNTUK SEMUA YANG HADIR HARI INI"];
    kr.forEach((t, i) => teksTengah(x, t, 600, 1252 + i * 32, 960, 26, `400 @ ${FO}`));
    // tiket
    const tx = 110, ty = 1356, tw = 980, th = 128;
    x.fillStyle = cr; kotakBulat(x, tx, ty, tw, th, 14); x.fill(); x.strokeStyle = cok; x.lineWidth = 3; x.stroke();
    x.fillStyle = "#E8B23A"; [[tx, ty + th / 2], [tx + tw, ty + th / 2]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 18, 0, 7); x.fill(); });
    x.setLineDash([8, 7]); garis(x, 870, ty + 12, 870, ty + th - 12, 2, cok); x.setLineDash([]);
    x.fillStyle = mr; x.textAlign = "left"; x.font = `600 26px ${FO}`; x.fillText("TAYANG", 150, ty + 44);
    x.fillStyle = cok; muatTeks(x, t.panjang, 680, 56, `400 @ ${FAS}`); x.fillText(t.panjang, 150, ty + 104);
    x.fillStyle = mr; x.beginPath(); x.arc(980, ty + 54, 34, 0, 7); x.fill(); x.fillStyle = cr; x.textAlign = "center"; x.font = `700 30px ${FO}`; x.fillText("SU", 980, ty + 65);
    x.fillStyle = cok; x.font = `600 17px ${FO}`; x.fillText("SEMUA UMUR", 980, ty + 112);
  },
};

/* 3. Kartu pos */
TEMA.kartupos = {
  nama: "Kartu Pos",
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(51), ink = "#3A2E2A", biru = "#23407A";
    x.fillStyle = "#FFF"; x.fillRect(0, 0, W, H);
    x.save(); x.beginPath(); x.rect(0, 0, W, H); x.rect(30, 30, W - 60, H - 60); x.clip("evenodd");
    for (let k = -H; k < W + H; k += 40) { x.fillStyle = ["#C8372D", "#FFF", "#2D5DA8", "#FFF"][(k / 40 % 4 + 4) % 4]; x.beginPath(); x.moveTo(k, 0); x.lineTo(k + 40, 0); x.lineTo(k + 40 - H, H); x.lineTo(k - H, H); x.closePath(); x.fill(); }
    x.restore();
    x.fillStyle = "#F5ECD8"; x.fillRect(30, 30, W - 60, H - 60); butir(x, W, H, 8000, "rgba(110,80,40,A)", rnd);
    x.fillStyle = ink; x.textAlign = "left"; x.font = `400 66px ${FE}`; x.fillText("KARTU POS", 80, 128); x.font = `400 24px ${FE}`; x.fillText("POSTCARD · SALAM HANGAT DARI SINI", 82, 168);
    // perangko
    const px = 930, py = 62, pw = 180, ph = 210;
    x.fillStyle = "#FFF"; x.fillRect(px, py, pw, ph); x.fillStyle = "#F5ECD8"; for (let i = 0; i <= 12; i++) { [[px + i * pw / 12, py], [px + i * pw / 12, py + ph]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }); } for (let i = 0; i <= 14; i++) { [[px, py + i * ph / 14], [px + pw, py + i * ph / 14]].forEach(([a, b]) => { x.beginPath(); x.arc(a, b, 6, 0, 7); x.fill(); }); }
    x.fillStyle = "#2E8C86"; x.fillRect(px + 16, py + 16, pw - 32, ph - 32);
    x.fillStyle = "#F4C64E"; bintang(x, px + pw / 2, py + 88, 42); x.fill();
    x.fillStyle = "#FFF"; x.textAlign = "center"; x.font = `700 20px ${FO}`; x.fillText("KENANGAN", px + pw / 2, py + 160); x.font = `400 18px ${FE}`; x.fillText(String(t.th), px + pw / 2, py + 182);
    // cap pos
    const cx = 880, cy = 230; x.strokeStyle = "rgba(40,30,30,.62)"; x.fillStyle = "rgba(40,30,30,.62)"; x.lineWidth = 3; x.beginPath(); x.arc(cx, cy, 70, 0, 7); x.stroke(); x.beginPath(); x.arc(cx, cy, 56, 0, 7); x.stroke();
    x.font = `400 16px ${FE}`; x.textAlign = "center"; x.fillText(t.pendek.split(" ").slice(0, 2).join(" "), cx, cy - 2); x.fillText(String(t.th), cx, cy + 18);
    x.save(); x.translate(cx, cy); "INDONESIA".split("").forEach((h, i) => { x.save(); x.rotate(-1.25 + i * .31); x.fillText(h, 0, -60); x.restore(); }); x.restore();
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
    ["Halo, kamu yang di rumah!", "Hari ini seru sekali:", "ada foto, ada tawa,", "ada banyak cerita.", "Nanti kuceritakan semua.", "Peluk hangat, aku ♥"].forEach((t, i) => { muatTeks(x, t, 500, 36, `700 @ ${FT}`); x.fillText(t, 84, 1100 + i * 54); });
    x.fillStyle = ink; x.font = `400 26px ${FE}`; x.fillText("Kepada Yth.", 650, 1110);
    [["Orang tersayang", 1176], ["di mana pun berada", 1250], ["INDONESIA", 1324]].forEach(([t, y]) => { x.fillStyle = biru; x.font = `700 38px ${FT}`; x.fillText(t, 660, y - 10); x.setLineDash([3, 6]); garis(x, 650, y + 4, 1110, y + 4, 2, "rgba(58,46,42,.6)"); x.setLineDash([]); });
    x.fillStyle = ink; x.font = `400 19px ${FE}`; x.fillText(`Dikirim dengan senyum · ${t.judul}`, 84, 1470); x.textAlign = "right"; x.fillText(`No. ${t.nomor}/KP/${t.romawi}/${t.th}`, 1116, 1470);
  },
};

/* 4. Piagam kenangan */
TEMA.piagam = {
  nama: "Piagam Kenangan",
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(61), emas = "#B8892E", cok = "#5A3E1A", mr = "#7A1E1E";
    const gr = x.createRadialGradient(600, 780, 200, 600, 780, 1000); gr.addColorStop(0, "#F6EBCF"); gr.addColorStop(1, "#E0C894"); x.fillStyle = gr; x.fillRect(0, 0, W, H); butir(x, W, H, 9000, "rgba(100,70,30,A)", rnd);
    x.strokeStyle = cok; x.lineWidth = 7; x.strokeRect(30, 30, W - 60, H - 60); x.lineWidth = 2; x.strokeRect(52, 52, W - 104, H - 104);
    x.setLineDash([2, 8]); x.strokeStyle = emas; x.lineWidth = 3; x.strokeRect(41, 41, W - 82, H - 82); x.setLineDash([]);
    const sudut = (cx, cy, sx, sy) => { x.save(); x.translate(cx, cy); x.scale(sx, sy); x.strokeStyle = emas; x.lineWidth = 4; x.beginPath(); x.moveTo(0, 90); x.bezierCurveTo(0, 30, 30, 0, 90, 0); x.stroke(); x.beginPath(); x.moveTo(18, 60); x.bezierCurveTo(18, 30, 30, 18, 60, 18); x.stroke(); x.fillStyle = emas; x.beginPath(); x.moveTo(30, 14); x.lineTo(44, 30); x.lineTo(30, 46); x.lineTo(16, 30); x.closePath(); x.fill(); x.beginPath(); x.arc(90, 0, 6, 0, 7); x.arc(0, 90, 6, 0, 7); x.fill(); x.restore(); };
    sudut(64, 64, 1, 1); sudut(W - 64, 64, -1, 1); sudut(64, H - 64, 1, -1); sudut(W - 64, H - 64, -1, -1);
    x.fillStyle = cok; teksTengah(x, "PENGHARGAAN TERTINGGI", 600, 128, 800, 28, `500 @ ${FO}`);
    x.fillStyle = mr; teksTengah(x, "PIAGAM KENANGAN", 600, 214, 900, 88, `700 @ ${FPD}`);
    garis(x, 330, 246, 560, 246, 2, emas); garis(x, 640, 246, 870, 246, 2, emas); x.fillStyle = emas; x.beginPath(); x.moveTo(600, 234); x.lineTo(614, 246); x.lineTo(600, 258); x.lineTo(586, 246); x.closePath(); x.fill();
    x.fillStyle = cok; x.font = `italic 400 28px ${FS}`; x.textAlign = "center"; x.fillText("Diberikan dengan bangga kepada", 600, 296);
    const area = [170, 326, 860, 560];
    x.strokeStyle = emas; x.lineWidth = 12; x.strokeRect(area[0] - 14, area[1] - 14, area[2] + 28, area[3] + 28); x.lineWidth = 2; x.strokeStyle = cok; x.strokeRect(area[0] - 24, area[1] - 24, area[2] + 48, area[3] + 48);
    bagi(area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .3, rnd); });
    x.fillStyle = "#3A2A12"; teksTengah(x, "Orang Paling Keren Hari Ini", 600, 1010, 900, 86, `400 @ ${FPS}`);
    garis(x, 260, 1036, 940, 1036, 1.5, cok);
    x.fillStyle = cok; x.font = `400 27px ${FS}`;
    const isi = bungkus(x, `atas senyum terbaik, gaya paling percaya diri, dan kehadiran yang membuat hari ini lebih berwarna. Ditetapkan pada ${t.judul}. Teruslah bersinar!`, 860);
    isi.forEach((t, i) => { x.textAlign = "center"; x.fillText(t, 600, 1086 + i * 38); });
    // segel
    const sx = 600, sy = 1340;
    x.fillStyle = mr; [[-1], [1]].forEach(([d]) => { x.beginPath(); x.moveTo(sx + d * 20, sy + 40); x.lineTo(sx + d * 70, sy + 150); x.lineTo(sx + d * 45, sy + 138); x.lineTo(sx + d * 30, sy + 160); x.lineTo(sx + d * -5, sy + 50); x.closePath(); x.fill(); });
    x.beginPath(); for (let i = 0; i < 48; i++) { const r = i % 2 ? 76 : 86, a = i * Math.PI / 24; x.lineTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r); } x.closePath(); x.fill();
    x.strokeStyle = "#E8C77A"; x.lineWidth = 3; x.beginPath(); x.arc(sx, sy, 62, 0, 7); x.stroke();
    x.fillStyle = "#F3DFA6"; x.font = `700 20px ${FO}`; x.fillText("KENANGAN", sx, sy - 6); x.font = `700 30px ${FO}`; x.fillText(String(t.th), sx, sy + 28);
    // tanda tangan
    [[300, "Juri Senyum"], [900, "Saksi Bahagia"]].forEach(([X, t]) => { garis(x, X - 150, 1400, X + 150, 1400, 2, cok); x.fillStyle = cok; x.font = `500 24px ${FO}`; x.fillText(t, X, 1436); });
  },
};

/* ---------- Tema baru: Scrapbook Gen Z + gaya musik (poster konser, sampul album, kaset) ---------- */
const FPM = '"Permanent Marker", "Caveat", cursive', FBN = '"Bebas Neue", "Oswald", sans-serif', FSH = '"Shrikhand", Georgia, serif', FSM = '"Space Mono", "Courier New", monospace';
function kilau(x, cx, cy, r, warna) { x.fillStyle = warna; x.beginPath(); x.moveTo(cx, cy - r); x.quadraticCurveTo(cx, cy, cx + r, cy); x.quadraticCurveTo(cx, cy, cx, cy + r); x.quadraticCurveTo(cx, cy, cx - r, cy); x.quadraticCurveTo(cx, cy, cx, cy - r); x.fill(); }
function hati(x, cx, cy, s) { x.beginPath(); x.moveTo(cx, cy + s * .9); x.bezierCurveTo(cx - s * 1.4, cy, cx - s * .9, cy - s * 1.1, cx, cy - s * .45); x.bezierCurveTo(cx + s * .9, cy - s * 1.1, cx + s * 1.4, cy, cx, cy + s * .9); x.closePath(); }
function selotip(x, cx, cy, w, h, rot, warna) {
  x.save(); x.translate(cx, cy); x.rotate(rot); x.fillStyle = warna; x.beginPath(); x.moveTo(-w / 2, -h / 2);
  for (let i = 0; i <= 6; i++) x.lineTo(-w / 2 + (i % 2 ? 5 : 0), -h / 2 + i * h / 6); x.lineTo(w / 2, h / 2);
  for (let i = 6; i >= 0; i--) x.lineTo(w / 2 - (i % 2 ? 5 : 0), -h / 2 + i * h / 6); x.closePath(); x.fill();
  x.clip(); x.fillStyle = "rgba(255,255,255,.35)"; for (let k = -w; k < w; k += 22) { x.beginPath(); x.moveTo(k, -h / 2); x.lineTo(k + 10, -h / 2); x.lineTo(k + 10 + h, h / 2); x.lineTo(k + h, h / 2); x.closePath(); x.fill(); }
  x.restore();
}
function pil(x, t, cx, cy, rot, bg, fg, u, f) { x.save(); x.translate(cx, cy); x.rotate(rot); x.font = f.replace("@", u + "px"); const w = x.measureText(t).width + u * 1.2, h = u * 1.7; x.fillStyle = bg; kotakBulat(x, -w / 2, -h / 2, w, h, h / 2); x.fill(); x.fillStyle = fg; x.textAlign = "center"; x.textBaseline = "middle"; x.fillText(t, 0, 2); x.restore(); x.textBaseline = "alphabetic"; }

/* 5. Scrapbook Gen Z */
TEMA.scrapbook = {
  nama: "Scrapbook Gen Z", area: [130, 330, 940, 740],
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(71), ink = "#1F1B2E", pink = "#FF9EC4", kuning = "#FFE066", ungu = "#C3B1FF", hijau = "#9BE7BE", biru = "#8ECDFF";
    x.fillStyle = "#FBF7EE"; x.fillRect(0, 0, W, H);
    for (let i = 0; i <= W; i += 40) garis(x, i, 0, i, H, 1.5, "rgba(124,160,220,.28)");
    for (let j = 0; j <= H; j += 40) garis(x, 0, j, W, j, 1.5, "rgba(124,160,220,.28)");
    butir(x, W, H, 5000, "rgba(80,60,40,A)", rnd);
    const kertas = (cx, cy, w, h, r, c) => { x.save(); x.translate(cx, cy); x.rotate(r); x.fillStyle = c; x.shadowColor = "rgba(0,0,0,.12)"; x.shadowBlur = 10; x.shadowOffsetY = 4; x.beginPath(); x.moveTo(-w / 2, -h / 2); for (let i = 0; i <= 24; i++) x.lineTo(-w / 2 + i * w / 24, -h / 2 + (rnd() - .5) * 12); for (let i = 24; i >= 0; i--) x.lineTo(-w / 2 + i * w / 24, h / 2 + (rnd() - .5) * 12); x.closePath(); x.fill(); x.restore(); };
    kertas(360, 720, 720, 860, -.05, pink); kertas(860, 760, 640, 820, .06, ungu); kertas(980, 1370, 360, 300, -.08, kuning);
    // judul
    x.save(); x.translate(560, 170); x.rotate(-.035); x.textAlign = "center";
    muatTeks(x, "core memory", 860, 150, `400 @ ${FPM}`); x.fillStyle = pink; x.fillText("core memory", 6, 8); x.fillStyle = ink; x.fillText("core memory", 0, 0);
    x.restore();
    pil(x, "unlocked ✦", 900, 240, .08, ink, kuning, 34, `400 @ ${FPM}`);
    selotip(x, 250, 70, 380, 56, -.06, hijau); x.fillStyle = ink; x.save(); x.translate(250, 72); x.rotate(-.06); x.textAlign = "center"; x.textBaseline = "middle"; muatTeks(x, `PHOTO DUMP · ${t.singkat}`, 340, 28, `400 @ ${FBN}`); x.fillText(`PHOTO DUMP · ${t.singkat}`, 0, 2); x.restore(); x.textBaseline = "alphabetic";
    // polaroid
    const [aX, aY, aW, aH] = this.area;
    x.save(); x.shadowColor = "rgba(30,20,40,.25)"; x.shadowBlur = 24; x.shadowOffsetY = 10; x.fillStyle = "#FFF"; x.fillRect(aX - 26, aY - 26, aW + 52, aH + 150); x.restore();
    bagi(this.area, L.tata, 12).forEach(([X, Y, w, h], i) => gambarCover(x, foto[i], X, Y, w, h));
    x.fillStyle = ink; x.save(); x.translate(600, aY + aH + 80); x.rotate(-.015); x.textAlign = "center"; muatTeks(x, "kita & cerita kita ♡", 800, 58, `700 @ ${FT}`); x.fillText("kita & cerita kita ♡", 0, 0); x.restore();
    selotip(x, aX - 6, aY - 10, 210, 58, -.7, biru); selotip(x, aX + aW + 6, aY - 10, 210, 58, .7, pink);
    // stiker
    x.fillStyle = "#FFF"; bintang(x, 1080, 330, 86); x.fill(); x.fillStyle = kuning; bintang(x, 1080, 330, 70); x.fill(); x.strokeStyle = ink; x.lineWidth = 3; x.stroke();
    x.fillStyle = "#FFF"; x.beginPath(); x.arc(110, 1060, 74, 0, 7); x.fill(); x.fillStyle = kuning; x.beginPath(); x.arc(110, 1060, 62, 0, 7); x.fill(); x.strokeStyle = ink; x.lineWidth = 3; x.stroke();
    x.fillStyle = ink; [[-22], [22]].forEach(([d]) => { x.beginPath(); x.ellipse(110 + d, 1042, 7, 11, 0, 0, 7); x.fill(); }); x.lineWidth = 5; x.beginPath(); x.arc(110, 1064, 30, .2, Math.PI - .2); x.stroke();
    x.fillStyle = "#FFF"; hati(x, 1090, 1110, 62); x.fill(); x.fillStyle = "#FF5C8A"; hati(x, 1090, 1110, 50); x.fill();
    [[70, 300, 26], [1140, 520, 22], [60, 760, 20], [640, 300, 0], [1120, 900, 18], [560, 1260, 16]].forEach(([a, b, r]) => r && kilau(x, a, b, r, ink));
    // label & catatan
    pil(x, "main character era ✦", 320, 1320, -.05, ink, "#FFF", 36, `400 @ ${FPM}`);
    pil(x, "bestie selamanya ♡", 300, 1400, .04, hijau, ink, 32, `400 @ ${FPM}`);
    x.save(); x.translate(980, 1360); x.rotate(-.08); x.fillStyle = ink; x.textAlign = "center"; x.font = `400 40px ${FPM}`; x.fillText("no cap,", 0, -30); x.fillText("kita keren!", 0, 24); x.font = `700 30px ${FT}`; x.fillText("— kita", 20, 80); x.restore();
    // tiket
    const tx = 80, ty = 1444, tw = 620, th = 92;
    x.save(); x.translate(tx + tw / 2, ty + th / 2); x.rotate(.02); x.translate(-tx - tw / 2, -ty - th / 2);
    x.fillStyle = "#FFF"; kotakBulat(x, tx, ty, tw, th, 10); x.fill(); x.strokeStyle = ink; x.lineWidth = 3; x.stroke();
    x.setLineDash([6, 6]); garis(x, tx + 150, ty + 10, tx + 150, ty + th - 10, 2, ink); x.setLineDash([]);
    x.fillStyle = ink; x.textAlign = "center"; x.font = `400 34px ${FBN}`; x.fillText("ADMIT", tx + 75, ty + 44); x.fillText("ONE", tx + 75, ty + 76);
    x.textAlign = "left"; muatTeks(x, `PHOTOBOOTH · ${t.pendek}`, 440, 38, `400 @ ${FBN}`); x.fillText(`PHOTOBOOTH · ${t.pendek}`, tx + 172, ty + 46);
    x.font = `400 16px ${FSM}`; x.fillText("SIMPAN SAMPAI TUA", tx + 172, ty + 74); x.restore();
  },
};

/* 6. Poster konser (indie gig poster) */
TEMA.konser = {
  nama: "Poster Konser", area: [90, 440, 1020, 680],
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(81), hit = "#0F0F12", lime = "#D7FF3A", merah = "#FF3B2F", putih = "#F4F1EA";
    x.fillStyle = hit; x.fillRect(0, 0, W, H);
    for (let yy = 0; yy < H; yy += 18) for (let xx = (yy / 18 % 2) * 9; xx < W; xx += 18) { const d = Math.hypot(xx - 1050, yy - 160) / 760, r = (1 - d) * 8; if (r > .6) { x.fillStyle = merah; x.beginPath(); x.arc(xx, yy, r, 0, 7); x.fill(); } }
    butir(x, W, H, 9000, "rgba(255,255,255,A)", rnd);
    x.fillStyle = putih; x.font = `400 30px ${FBN}`; x.textAlign = "left"; x.fillText("LIVE PHOTO SESSION PRESENTS", 70, 84); x.textAlign = "right"; x.fillText(`VOL. ${t.nomor}`, 1130, 84);
    garis(x, 70, 100, 1130, 100, 3, putih);
    x.textAlign = "left"; muatTeks(x, "MOMEN KITA", 1060, 250, `400 @ ${FBN}`); x.fillStyle = lime; x.fillText("MOMEN KITA", 66, 320);
    x.fillStyle = lime; x.fillRect(70, 344, 1060, 66); x.fillStyle = hit; x.font = `400 52px ${FBN}`; x.fillText("LIVE!", 88, 395); x.textAlign = "right"; x.fillText(`TUR SENYUM ${t.th}`, 1112, 395);
    const [aX, aY, aW, aH] = this.area;
    x.fillStyle = putih; x.fillRect(aX - 12, aY - 12, aW + 24, aH + 24);
    bagi(this.area, L.tata, 10).forEach(([X, Y, w, h], i) => gambarCover(x, foto[i], X, Y, w, h));
    // stempel SOLD OUT
    x.save(); x.translate(985, 1050); x.rotate(-.18); x.strokeStyle = merah; x.lineWidth = 8; kotakBulat(x, -150, -52, 300, 104, 12); x.stroke(); x.lineWidth = 3; kotakBulat(x, -138, -40, 276, 80, 8); x.stroke();
    x.fillStyle = merah; x.textAlign = "center"; x.font = `400 70px ${FBN}`; x.fillText("SOLD OUT", 0, 26); x.restore();
    x.fillStyle = putih; x.textAlign = "left"; x.font = `italic 400 30px ${FS}`; x.fillText("feat.", 70, 1200);
    muatTeks(x, "KAMU & TEMAN-TEMAN TERBAIK", 990, 86, `400 @ ${FBN}`); x.fillText("KAMU & TEMAN-TEMAN TERBAIK", 140, 1204);
    const baris = [[t.hariPendek, "PANGGUNG UTAMA"], ["ENCORE", "GALERI HP-MU"]];
    baris.forEach(([a, b], i) => { const y = 1278 + i * 76; garis(x, 70, y - 54, 1130, y - 54, 2, "rgba(244,241,234,.35)"); x.fillStyle = lime; x.font = `400 54px ${FBN}`; x.textAlign = "left"; x.fillText(a, 70, y); x.fillStyle = putih; x.font = `400 44px ${FBN}`; x.fillText(b, 330, y); x.fillStyle = merah; x.textAlign = "right"; x.fillText("SOLD OUT", 1130, y); });
    garis(x, 70, 1376, 1130, 1376, 2, "rgba(244,241,234,.35)");
    for (let i = 0, xx = 70; xx < 380; i++) { const w = [3, 6, 2, 4, 8][Math.floor(rnd() * 5)]; x.fillStyle = putih; x.fillRect(xx, 1410, w, 90); xx += w + [3, 5, 2][i % 3]; }
    x.fillStyle = putih; x.textAlign = "right"; x.font = `400 34px ${FBN}`; x.fillText("SEMUA UMUR · MASUK GRATIS", 1130, 1446); x.font = `400 20px ${FSM}`; x.fillText("bawa senyum terbaikmu", 1130, 1490);
  },
};

/* 7. Sampul album pop */
TEMA.album = {
  nama: "Sampul Album", area: [150, 260, 900, 780],
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(91), ink = "#2A1F45", pink = "#FF6FAE";
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, "#C9B6FF"); g.addColorStop(.5, "#FFB8D9"); g.addColorStop(1, "#A8E1FF"); x.fillStyle = g; x.fillRect(0, 0, W, H);
    for (let i = 0; i < 260; i++) { x.fillStyle = `rgba(255,255,255,${.2 + rnd() * .5})`; x.beginPath(); x.arc(rnd() * W, rnd() * H, 2 + rnd() * 5, 0, 7); x.fill(); }
    [[90, 120, 34], [1110, 110, 28], [1120, 640, 40], [70, 760, 30], [1100, 1150, 24], [100, 1500, 26], [620, 1520, 18]].forEach(([a, b, r]) => kilau(x, a, b, r, "#FFF"));
    x.textAlign = "center"; muatTeks(x, "Main Character", 1000, 150, `400 @ ${FSH}`); x.fillStyle = pink; x.fillText("Main Character", 606, 176); x.fillStyle = "#FFF"; x.fillText("Main Character", 600, 170);
    x.fillStyle = ink; x.font = `600 26px ${FO}`; x.fillText(`T H E   A L B U M   ·   V O L .   1   ·   ${String(t.th).split("").join(" ")}`, 600, 226);
    const [aX, aY, aW, aH] = this.area;
    x.save(); x.shadowColor = "rgba(60,30,90,.35)"; x.shadowBlur = 30; x.shadowOffsetY = 12; x.fillStyle = "#FFF"; x.fillRect(aX - 16, aY - 16, aW + 32, aH + 32); x.restore();
    bagi(this.area, L.tata, 10).forEach(([X, Y, w, h], i) => gambarCover(x, foto[i], X, Y, w, h));
    // label "advisory"
    const lx = 870, ly = 960, lw = 230, lh = 118; x.fillStyle = "#000"; x.fillRect(lx, ly, lw, lh); x.fillStyle = "#FFF"; x.fillRect(lx + 8, ly + 8, lw - 16, lh - 16); x.fillStyle = "#000"; x.fillRect(lx + 12, ly + 40, lw - 24, 40);
    x.textAlign = "center"; x.font = `700 22px ${FO}`; x.fillText("SENYUM", lx + lw / 2, ly + 33); x.fillStyle = "#FFF"; x.font = `700 32px ${FO}`; x.fillText("EKSPLISIT", lx + lw / 2, ly + 73); x.fillStyle = "#000"; x.font = `600 15px ${FO}`; x.fillText("DIJAMIN BIKIN KANGEN", lx + lw / 2, ly + 102);
    // gelang manik-manik
    const teks = `BESTIE ♡ ${t.th}`.split(""), y = 1130, wM = 50; let xx = 600 - (teks.length * wM) / 2 + wM / 2;
    x.strokeStyle = ink; x.lineWidth = 3; x.beginPath(); x.moveTo(110, y); x.quadraticCurveTo(600, y + 30, 1090, y); x.stroke();
    const warnaM = ["#FF6FAE", "#8FD3FF", "#FFD966", "#B69CFF", "#9BE7BE"];
    teks.forEach((h, i) => { const yy = y + 10 * (1 - ((xx - 600) / 500) ** 2); if (h === " ") { x.fillStyle = warnaM[i % 5]; x.beginPath(); x.arc(xx, yy, 14, 0, 7); x.fill(); } else { x.fillStyle = "#FFF"; kotakBulat(x, xx - 22, yy - 22, 44, 44, 10); x.fill(); x.strokeStyle = "rgba(42,31,69,.25)"; x.lineWidth = 2; x.stroke(); x.fillStyle = h === "♡" ? pink : ink; x.textAlign = "center"; x.textBaseline = "middle"; x.font = `700 26px ${FO}`; x.fillText(h, xx, yy + 1); x.textBaseline = "alphabetic"; } xx += wM; });
    // tracklist
    x.fillStyle = ink; x.textAlign = "left"; x.font = `400 40px ${FSH}`; x.fillText("tracklist", 110, 1236);
    const lagu = [["Intro: Siap-Siap", "0:45"], ["Tiga, Dua, Satu", "2:45"], ["Bestie Seumur Hidup", "3:02"], ["Pose Andalan", "3:19"], ["Candid Gagal (Live)", "2:58"], ["Simpan Sampai Tua", "3:33"]];
    lagu.forEach(([t, d], i) => { const X = i < 3 ? 110 : 620, Y = 1292 + (i % 3) * 52; x.fillStyle = pink; x.font = `700 28px ${FO}`; x.textAlign = "left"; x.fillText(String(i + 1).padStart(2, "0"), X, Y); x.fillStyle = ink; muatTeks(x, t, 360, 28, `500 @ ${FO}`); x.fillText(t, X + 48, Y); x.font = `400 22px ${FSM}`; x.textAlign = "right"; x.fillText(d, X + 470, Y); });
    x.fillStyle = ink; x.textAlign = "center"; x.font = `500 22px ${FO}`; x.fillText(`DIRILIS ${t.hariPanjang}`, 600, 1500);
  },
};

/* 8. Kaset indie lo-fi */
TEMA.kaset = {
  nama: "Kaset Indie", area: [90, 260, 1020, 680],
  gambar(x, L, foto) {
    const t = tgl(), W = 1200, H = 1560, rnd = acakBenih(101), ink = "#2B2A2E", warna = ["#C1502E", "#D9A441", "#7E9C7A", "#2F3E5C"];
    x.fillStyle = "#EDE6D6"; x.fillRect(0, 0, W, H); butir(x, W, H, 10000, "rgba(70,50,30,A)", rnd);
    warna.forEach((c, i) => { x.fillStyle = c; x.fillRect(0, 40 + i * 16, W, 12); });
    x.fillStyle = ink; x.textAlign = "left"; muatTeks(x, "MOMEN KITA", 760, 96, `700 @ ${FSM}`); x.fillText("MOMEN KITA", 86, 214);
    x.textAlign = "right"; x.font = `700 30px ${FSM}`; x.fillText("C-60", 1114, 170); x.font = `400 22px ${FSM}`; x.fillText("STEREO · VOL. 1", 1114, 206);
    const [aX, aY, aW, aH] = this.area;
    bagi(this.area, L.tata, 10).forEach(([X, Y, w, h], i) => { gambarCover(x, foto[i], X, Y, w, h); vintage(x, X, Y, w, h, .16, rnd); });
    x.strokeStyle = ink; x.lineWidth = 4; x.strokeRect(aX, aY, aW, aH);
    x.fillStyle = ink; x.font = `400 22px ${FSM}`; x.textAlign = "left"; x.fillText("SIDE A: TAWA", 90, 990); x.textAlign = "right"; x.fillText("SIDE B: CERITA", 1110, 990);
    // kaset
    const kx = 150, ky = 1030, kw = 900, kh = 440;
    x.save(); x.shadowColor = "rgba(0,0,0,.3)"; x.shadowBlur = 20; x.shadowOffsetY = 8; x.fillStyle = ink; kotakBulat(x, kx, ky, kw, kh, 30); x.fill(); x.restore();
    [[kx + 24, ky + 24], [kx + kw - 24, ky + 24], [kx + 24, ky + kh - 24], [kx + kw - 24, ky + kh - 24]].forEach(([a, b]) => { x.fillStyle = "#8C8A86"; x.beginPath(); x.arc(a, b, 9, 0, 7); x.fill(); });
    x.fillStyle = "#F6EFDD"; kotakBulat(x, kx + 50, ky + 40, kw - 100, 300, 14); x.fill();
    warna.forEach((c, i) => { x.fillStyle = c; x.fillRect(kx + 50, ky + 260 + i * 14, kw - 100, 10); });
    x.fillStyle = "#2F3E5C"; x.textAlign = "left"; muatTeks(x, "Momen kita — mixtape", 700, 52, `700 @ ${FT}`); x.fillText("Momen kita — mixtape", kx + 80, ky + 100);
    [ky + 130, ky + 178].forEach(y => garis(x, kx + 80, y, kx + kw - 80, y, 1.5, "rgba(47,62,92,.35)"));
    x.font = `700 36px ${FT}`; x.fillText(`direkam ${t.judul}`, kx + 80, ky + 168);
    // jendela pita + gulungan
    const jx = kx + 230, jy = ky + 180, jw = kw - 460, jh = 110;
    x.fillStyle = "#3D3B40"; kotakBulat(x, jx, jy, jw, jh, jh / 2); x.fill(); x.fillStyle = "#6B4A33"; x.fillRect(jx + 110, jy + 30, jw - 220, jh - 60);
    [jx + 55, jx + jw - 55].forEach(cx => { x.fillStyle = "#F6EFDD"; x.beginPath(); x.arc(cx, jy + jh / 2, 40, 0, 7); x.fill(); x.fillStyle = "#3D3B40"; x.beginPath(); x.arc(cx, jy + jh / 2, 18, 0, 7); x.fill(); x.fillStyle = "#F6EFDD"; for (let i = 0; i < 6; i++) { const a = i * Math.PI / 3; x.fillRect(cx + Math.cos(a) * 14 - 3, jy + jh / 2 + Math.sin(a) * 14 - 3, 6, 6); } });
    x.fillStyle = "#3D3B40"; x.beginPath(); x.moveTo(kx + 200, ky + kh); x.lineTo(kx + 250, ky + kh - 80); x.lineTo(kx + kw - 250, ky + kh - 80); x.lineTo(kx + kw - 200, ky + kh); x.closePath(); x.fill();
    [kx + 330, kx + 450, kx + kw - 450, kx + kw - 330].forEach(a => { x.fillStyle = ink; x.beginPath(); x.arc(a, ky + kh - 40, 12, 0, 7); x.fill(); });
    x.fillStyle = ink; x.textAlign = "center"; x.font = `400 20px ${FSM}`; x.fillText(`RECORDED LIVE · ${t.singkat}`, 600, 1520);
  },
};
for (const k of ["scrapbook", "konser", "album", "kaset"]) TEMA[k].slot = t => bagi(TEMA[k].area, t, k === "scrapbook" ? 12 : 10);

TEMA.koran.slot = t => TEMA.koran.slotKoran(t);
TEMA.majalah.slot = t => bagi([60, 395, 1080, 790], t, 14);
TEMA.bioskop.slot = t => bagi([110, 440, 980, 660], t, 10);
TEMA.kartupos.slot = t => bagi([100, 320, 1000, 660], t, 10);
TEMA.piagam.slot = t => bagi([170, 326, 860, 560], t, 10);
const FONT = ['400 40px "Permanent Marker"', '400 40px "Bebas Neue"', '400 40px Shrikhand', '400 20px "Space Mono"', '700 40px "Space Mono"', '700 40px Oswald', '600 40px Oswald', '500 20px Oswald', '400 20px Oswald', '400 16px "PT Serif"', '700 40px "PT Serif"', 'italic 400 20px "PT Serif"', 'italic 700 20px "PT Serif"', '700 40px Caveat', '400 40px "Abril Fatface"', '400 40px "Alfa Slab One"', '400 40px "Special Elite"', '700 40px "Playfair Display"', '400 40px "Pinyon Script"'];
let fontSiap;
const siapFont = () => fontSiap ||= Promise.race([Promise.all(FONT.map(f => document.fonts.load(f))).catch(() => {}), new Promise(r => setTimeout(r, 6000))]);
window.BINGKAI_RETRO = { TEMA, W: 1200, H: 1560, tata: Object.keys(POLA), siapFont };
})();
