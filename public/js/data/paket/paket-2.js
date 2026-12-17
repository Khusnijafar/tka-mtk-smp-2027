// Bank Soal Paket 2 — Persiapan TKA Matematika SMP 2027 (25 Butir Soal)
// Tema Tahap 2: Pendalaman Aljabar (SPLDV, Relasi & Fungsi, Barisan & Deret) + Keseimbangan Lintas 4 Elemen
// Format: 14 PG Sederhana, 6 PGK MCMA, 5 PGK Kategori (Benar/Salah) — termasuk 3 Stimulus Soal Grup & 4 Diagram SVG

const r = String.raw;

const SVG_P2_SPLDV = `
<svg class="soal-svg" viewBox="0 0 400 245" role="img" aria-label="Grafik dua garis lurus g1 dan g2 berpotongan di koordinat (4, 2)">
  <!-- Grid 0..7 pada x (x=54 + 44*u), -2..7 pada y (y=186 - 22*v) -->
  <g stroke="var(--border)" stroke-width="1">
    <line x1="98" y1="24" x2="98" y2="230" />
    <line x1="142" y1="24" x2="142" y2="230" />
    <line x1="186" y1="24" x2="186" y2="230" />
    <line x1="230" y1="24" x2="230" y2="230" />
    <line x1="274" y1="24" x2="274" y2="230" />
    <line x1="318" y1="24" x2="318" y2="230" />
    <line x1="362" y1="24" x2="362" y2="230" />
    <line x1="34" y1="32" x2="372" y2="32" />
    <line x1="34" y1="54" x2="372" y2="54" />
    <line x1="34" y1="76" x2="372" y2="76" />
    <line x1="34" y1="98" x2="372" y2="98" />
    <line x1="34" y1="120" x2="372" y2="120" />
    <line x1="34" y1="142" x2="372" y2="142" />
    <line x1="34" y1="164" x2="372" y2="164" />
    <line x1="34" y1="208" x2="372" y2="208" />
    <line x1="34" y1="230" x2="372" y2="230" />
  </g>
  <!-- Sumbu X (y=186) dan Sumbu Y (x=54) -->
  <line x1="28" y1="186" x2="376" y2="186" stroke="var(--ink)" stroke-width="1.8" />
  <line x1="54" y1="20" x2="54" y2="234" stroke="var(--ink)" stroke-width="1.8" />
  <text x="380" y="190" fill="var(--ink)" font-size="12" font-weight="700">x</text>
  <text x="50" y="15" fill="var(--ink)" font-size="12" font-weight="700">y</text>
  <!-- Garis g1: x + y = 6 -> (0,6)=(54,54) sampai (6,0)=(318,186) -->
  <line x1="40" y1="47" x2="340" y2="197" stroke="var(--accent)" stroke-width="2.4" />
  <!-- Garis g2: x - y = 2 -> (0,-2)=(54,230) sampai (6,4)=(318,98) -->
  <line x1="42" y1="236" x2="346" y2="84" stroke="var(--gold)" stroke-width="2.4" />
  <!-- Proyeksi titik potong (4,2) = (230, 142) -->
  <line x1="230" y1="142" x2="230" y2="186" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="4 4" />
  <line x1="54" y1="142" x2="230" y2="142" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="4 4" />
  <!-- Titik-titik penting -->
  <circle cx="54" cy="54" r="3.8" fill="var(--accent)" />
  <circle cx="318" cy="186" r="3.8" fill="var(--accent)" />
  <circle cx="54" cy="230" r="3.8" fill="var(--gold)" />
  <circle cx="142" cy="186" r="3.8" fill="var(--gold)" />
  <circle cx="230" cy="142" r="5.2" fill="var(--emerald)" stroke="var(--surface)" stroke-width="2" />
  <!-- Label angka -->
  <text x="41" y="58" text-anchor="end" fill="var(--ink)" font-size="11" font-weight="600">6</text>
  <text x="41" y="146" text-anchor="end" fill="var(--emerald)" font-size="11" font-weight="700">2</text>
  <text x="41" y="233" text-anchor="end" fill="var(--gold)" font-size="11" font-weight="600">-2</text>
  <text x="142" y="201" text-anchor="middle" fill="var(--gold)" font-size="11" font-weight="600">2</text>
  <text x="230" y="201" text-anchor="middle" fill="var(--emerald)" font-size="11" font-weight="700">4</text>
  <text x="318" y="201" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="600">6</text>
  <text x="88" y="64" fill="var(--accent)" font-size="12" font-weight="700">g₁</text>
  <text x="336" y="79" fill="var(--gold)" font-size="12" font-weight="700">g₂</text>
  <text x="242" y="136" fill="var(--emerald)" font-size="12" font-weight="700">Titik Potong</text>
</svg>
`;

const SVG_P2_FUNGSI = `
<svg class="soal-svg" viewBox="0 0 400 205" role="img" aria-label="Diagram panah pemetaan dari himpunan P ke himpunan Q">
  <defs>
    <marker id="p2Arrow" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--gold)" />
    </marker>
  </defs>
  <ellipse cx="95" cy="112" rx="54" ry="74" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" />
  <ellipse cx="305" cy="112" rx="58" ry="80" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.8" />
  <text x="95" y="26" text-anchor="middle" fill="var(--accent)" font-size="13" font-weight="700">Himpunan P</text>
  <text x="305" y="22" text-anchor="middle" fill="var(--gold)" font-size="13" font-weight="700">Himpunan Q</text>
  <!-- Elemen P: 1, 2, 3, 4 -->
  <text x="82" y="68" fill="var(--ink)" font-size="13" font-weight="700">1</text>
  <circle cx="104" cy="64" r="3.5" fill="var(--accent)" />
  <text x="82" y="100" fill="var(--ink)" font-size="13" font-weight="700">2</text>
  <circle cx="104" cy="96" r="3.5" fill="var(--accent)" />
  <text x="82" y="132" fill="var(--ink)" font-size="13" font-weight="700">3</text>
  <circle cx="104" cy="128" r="3.5" fill="var(--accent)" />
  <text x="82" y="164" fill="var(--ink)" font-size="13" font-weight="700">4</text>
  <circle cx="104" cy="160" r="3.5" fill="var(--accent)" />
  <!-- Elemen Q: 2, 5, 8, 11, 13 -->
  <circle cx="284" cy="56" r="3.5" fill="var(--emerald)" />
  <text x="298" y="60" fill="var(--ink)" font-size="13" font-weight="700">2</text>
  <circle cx="284" cy="84" r="3.5" fill="var(--emerald)" />
  <text x="298" y="88" fill="var(--ink)" font-size="13" font-weight="700">5</text>
  <circle cx="284" cy="112" r="3.5" fill="var(--emerald)" />
  <text x="298" y="116" fill="var(--ink)" font-size="13" font-weight="700">8</text>
  <circle cx="284" cy="140" r="3.5" fill="var(--emerald)" />
  <text x="298" y="144" fill="var(--ink)" font-size="13" font-weight="700">11</text>
  <circle cx="284" cy="168" r="3.5" fill="var(--ink-muted)" />
  <text x="298" y="172" fill="var(--ink-muted)" font-size="13" font-weight="600">13</text>
  <!-- Panah -->
  <line x1="110" y1="64" x2="276" y2="56" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#p2Arrow)" />
  <line x1="110" y1="96" x2="276" y2="84" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#p2Arrow)" />
  <line x1="110" y1="128" x2="276" y2="112" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#p2Arrow)" />
  <line x1="110" y1="160" x2="276" y2="140" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#p2Arrow)" />
</svg>
`;

const SVG_P2_POLA = `
<svg class="soal-svg" viewBox="0 0 420 155" role="img" aria-label="Pola ubin persegi berbingkai: Pola 1 (3x3), Pola 2 (4x4), Pola 3 (5x5)">
  <!-- Pola 1: 3x3 (ubin 18px) mulai x=28, y=54 -->
  <g stroke="var(--surface)" stroke-width="1.4">
    <rect x="28" y="54" width="54" height="54" fill="var(--accent)" />
    <rect x="46" y="72" width="18" height="18" fill="var(--gold-soft)" stroke="var(--gold)" />
    <line x1="46" y1="54" x2="46" y2="108" /><line x1="64" y1="54" x2="64" y2="108" />
    <line x1="28" y1="72" x2="82" y2="72" /><line x1="28" y1="90" x2="82" y2="90" />
  </g>
  <text x="55" y="132" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Pola ke-1</text>
  <text x="55" y="147" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(8 gelap)</text>
  <!-- Pola 2: 4x4 (ubin 18px) mulai x=132, y=36 -->
  <g stroke="var(--surface)" stroke-width="1.4">
    <rect x="132" y="36" width="72" height="72" fill="var(--accent)" />
    <rect x="150" y="54" width="36" height="36" fill="var(--gold-soft)" stroke="var(--gold)" />
    <line x1="150" y1="36" x2="150" y2="108" /><line x1="168" y1="36" x2="168" y2="108" /><line x1="186" y1="36" x2="186" y2="108" />
    <line x1="132" y1="54" x2="204" y2="54" /><line x1="132" y1="72" x2="204" y2="72" /><line x1="132" y1="90" x2="204" y2="90" />
  </g>
  <text x="168" y="132" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Pola ke-2</text>
  <text x="168" y="147" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(12 gelap)</text>
  <!-- Pola 3: 5x5 (ubin 18px) mulai x=262, y=18 -->
  <g stroke="var(--surface)" stroke-width="1.4">
    <rect x="262" y="18" width="90" height="90" fill="var(--accent)" />
    <rect x="280" y="36" width="54" height="54" fill="var(--gold-soft)" stroke="var(--gold)" />
    <line x1="280" y1="18" x2="280" y2="108" /><line x1="298" y1="18" x2="298" y2="108" /><line x1="316" y1="18" x2="316" y2="108" /><line x1="334" y1="18" x2="334" y2="108" />
    <line x1="262" y1="36" x2="352" y2="36" /><line x1="262" y1="54" x2="352" y2="54" /><line x1="262" y1="72" x2="352" y2="72" /><line x1="262" y1="90" x2="352" y2="90" />
  </g>
  <text x="307" y="132" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">Pola ke-3</text>
  <text x="307" y="147" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(16 gelap)</text>
</svg>
`;

const SVG_P2_GARIS = `
<svg class="soal-svg" viewBox="0 0 435 235" role="img" aria-label="Diagram garis kunjungan perpustakaan digital Kelas VIII dan Kelas IX dari Januari sampai Juni">
  <!-- Skala Y: 30 di y=182, 100 di y=42 (2px per kunjungan; y = 182 - (val - 30)*2) -->
  <!-- Grid horizontal -->
  <g stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3">
    <line x1="48" y1="162" x2="404" y2="162" />
    <line x1="48" y1="142" x2="404" y2="142" />
    <line x1="48" y1="122" x2="404" y2="122" />
    <line x1="48" y1="102" x2="404" y2="102" />
    <line x1="48" y1="82" x2="404" y2="82" />
    <line x1="48" y1="62" x2="404" y2="62" />
    <line x1="48" y1="42" x2="404" y2="42" />
  </g>
  <line x1="48" y1="182" x2="404" y2="182" stroke="var(--ink)" stroke-width="1.6" />
  <line x1="48" y1="36" x2="48" y2="182" stroke="var(--ink)" stroke-width="1.6" />
  <!-- Label Y -->
  <text x="40" y="186" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">30</text>
  <text x="40" y="166" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">40</text>
  <text x="40" y="146" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">50</text>
  <text x="40" y="126" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">60</text>
  <text x="40" y="106" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">70</text>
  <text x="40" y="86" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">80</text>
  <text x="40" y="66" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">90</text>
  <text x="40" y="46" text-anchor="end" fill="var(--ink-muted)" font-size="10.5">100</text>
  <!-- X coords: Jan=78, Feb=138, Mar=198, Apr=258, Mei=318, Jun=378 -->
  <!-- Kelas VIII (40, 50, 45, 60, 90, 75) -> y: 162, 142, 152, 122, 62, 92 -->
  <polyline points="78,162 138,142 198,152 258,122 318,62 378,92" fill="none" stroke="var(--accent)" stroke-width="2.4" />
  <!-- Kelas IX (50, 54, 62, 60, 64, 70) -> y: 142, 134, 118, 122, 114, 102 -->
  <polyline points="78,142 138,134 198,118 258,122 318,114 378,102" fill="none" stroke="var(--gold)" stroke-width="2.4" stroke-dasharray="6 3" />
  <!-- Titik & label Kelas VIII -->
  <g fill="var(--accent)">
    <circle cx="78" cy="162" r="3.8" /><circle cx="138" cy="142" r="3.8" /><circle cx="198" cy="152" r="3.8" />
    <circle cx="258" cy="122" r="3.8" /><circle cx="318" cy="62" r="4.2" /><circle cx="378" cy="92" r="3.8" />
  </g>
  <text x="78" y="176" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">40</text>
  <text x="138" y="156" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">50</text>
  <text x="198" y="166" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">45</text>
  <text x="258" y="137" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">60</text>
  <text x="318" y="53" text-anchor="middle" fill="var(--accent)" font-size="11" font-weight="700">90</text>
  <text x="378" y="83" text-anchor="middle" fill="var(--accent)" font-size="10.5" font-weight="700">75</text>
  <!-- Titik & label Kelas IX -->
  <g fill="var(--gold)">
    <circle cx="78" cy="142" r="3.8" /><circle cx="138" cy="134" r="3.8" /><circle cx="198" cy="118" r="3.8" />
    <circle cx="258" cy="122" r="3.8" /><circle cx="318" cy="114" r="3.8" /><circle cx="378" cy="102" r="3.8" />
  </g>
  <text x="78" y="133" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">50</text>
  <text x="138" y="125" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">54</text>
  <text x="198" y="109" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">62</text>
  <text x="258" y="113" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">60</text>
  <text x="318" y="128" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">64</text>
  <text x="378" y="116" text-anchor="middle" fill="var(--gold)" font-size="10.5" font-weight="700">70</text>
  <!-- Bulan -->
  <text x="78" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Jan</text>
  <text x="138" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Feb</text>
  <text x="198" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Mar</text>
  <text x="258" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Apr</text>
  <text x="318" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Mei</text>
  <text x="378" y="200" text-anchor="middle" fill="var(--ink-secondary)" font-size="11" font-weight="600">Jun</text>
  <!-- Legenda -->
  <line x1="110" y1="220" x2="136" y2="220" stroke="var(--accent)" stroke-width="2.4" />
  <text x="142" y="224" fill="var(--ink)" font-size="11" font-weight="600">Kelas VIII</text>
  <line x1="234" y1="220" x2="260" y2="220" stroke="var(--gold)" stroke-width="2.4" stroke-dasharray="6 3" />
  <text x="266" y="224" fill="var(--ink)" font-size="11" font-weight="600">Kelas IX</text>
</svg>
`;

export const PAKET_2 = {
  id: 'paket-2',
  nomor: 2,
  kode: 'Paket 2',
  judul: 'Paket 2 — Pendalaman Aljabar, Fungsi, & Barisan-Deret (25 Soal)',
  judulSingkat: 'Fokus Aljabar & Penalaran',
  status: 'tersedia',
  tahapLabel: 'Tahap 2 • Aktif',
  durasiMenit: 60,
  deskripsi:
    '25 butir soal baru dengan penekanan kuat pada Elemen Aljabar (Bentuk Aljabar, PLSV/PtLSV, SPLDV kontekstual & grafik, Relasi & Fungsi, serta Barisan & Deret Berhingga), tetap seimbang dengan Bilangan, Geometri, dan Data–Peluang.',
  soal: [
    {
      id: 'p2_s1',
      nomor: 1,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Operasi pada bilangan akar',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Menghitung',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Hasil paling sederhana dari operasi bentuk akar berikut:
$$3\sqrt{12} + 2\sqrt{27} - \sqrt{75}$$
adalah ....`,
      opsi: [
        { id: 'A', teks: r`$5\sqrt{3}$` },
        { id: 'B', teks: r`$7\sqrt{3}$` },
        { id: 'C', teks: r`$9\sqrt{3}$` },
        { id: 'D', teks: r`$12\sqrt{3}$` },
      ],
      kunci: 'B',
      pembahasan: r`Sederhanakan tiap bentuk akar ke kelipatan $\sqrt{3}$:
1. $3\sqrt{12} = 3\sqrt{4 \times 3} = 3(2\sqrt{3}) = 6\sqrt{3}$.
2. $2\sqrt{27} = 2\sqrt{9 \times 3} = 2(3\sqrt{3}) = 6\sqrt{3}$.
3. $\sqrt{75} = \sqrt{25 \times 3} = 5\sqrt{3}$.

Maka $6\sqrt{3} + 6\sqrt{3} - 5\sqrt{3} = (6 + 6 - 5)\sqrt{3} = 7\sqrt{3}$.`,
    },
    {
      id: 'p2_s2',
      nomor: 2,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Operasi aritmetika kontekstual (diskon bertingkat)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Menginterpretasikan',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Sebuah toko aksesori komputer menjual *headset* dengan harga label **Rp400.000,00**. Pada promo akhir pekan diberikan **diskon 25%**, lalu khusus anggota klub pelajar diberikan **potongan tambahan 10%** dari harga setelah diskon pertama. Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Harga *headset* setelah diskon pertama (25%) adalah Rp300.000,00.` },
        { id: 'p2', teks: r`Harga akhir yang harus dibayar anggota klub pelajar adalah Rp270.000,00.` },
        { id: 'p3', teks: r`Persentase diskon efektif keseluruhan yang diterima anggota klub pelajar adalah $32,5\%$.` },
        { id: 'p4', teks: r`Total potongan tersebut sama besarnya dengan diskon tunggal $35\%$ dari harga label.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Setelah diskon $25\%$: $75\% \times \text{Rp}400.000,00 = \text{Rp}300.000,00$ (**Pernyataan 1 benar**).
2. Setelah potongan tambahan $10\%$: $90\% \times \text{Rp}300.000,00 = \text{Rp}270.000,00$ (**Pernyataan 2 benar**).
3. Total potongan $= \text{Rp}400.000,00 - \text{Rp}270.000,00 = \text{Rp}130.000,00$. Persentase diskon efektif $= \frac{130.000}{400.000} \times 100\% = 32,5\%$ (**Pernyataan 3 benar**, **Pernyataan 4 salah**).`,
    },
    {
      id: 'p2_s3',
      nomor: 3,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Faktorisasi prima (KPK pada jadwal berulang)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Tiga lampu hias di taman kota menyala berkedip secara berkala: lampu merah setiap **12 detik**, lampu kuning setiap **18 detik**, dan lampu hijau setiap **24 detik**. Jika pada pukul **19.15.00** ketiga lampu menyala bersamaan untuk **pertama kalinya**, pada pukul berapakah ketiganya menyala bersamaan untuk **keempat kalinya**?`,
      opsi: [
        { id: 'A', teks: r`19.17.24` },
        { id: 'B', teks: r`19.18.36` },
        { id: 'C', teks: r`19.19.48` },
        { id: 'D', teks: r`19.20.00` },
      ],
      kunci: 'B',
      pembahasan: r`1. Cari $\text{KPK}(12, 18, 24)$:
   $12 = 2^2 \times 3$, $18 = 2 \times 3^2$, $24 = 2^3 \times 3 \Rightarrow \text{KPK} = 2^3 \times 3^2 = 72\text{ detik}$.
2. Dari kali ke-1 hingga kali ke-4 terdapat $4 - 1 = 3$ selang waktu:
   $3 \times 72\text{ detik} = 216\text{ detik} = 3\text{ menit } 36\text{ detik}$.
3. Jadi menyala bersama keempat kalinya pukul $19.15.00 + 00.03.36 = \text{19.18.36}$.`,
    },
    {
      id: 'p2_s4',
      nomor: 4,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Rasio dan laju perubahan (debit pengisian)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Memecahkan masalah',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Sebuah tandon air berkapasitas **600 liter** mula-mula kosong. Keran A dapat mengisi penuh tandon sendirian dalam waktu **20 menit**, sedangkan Keran B dapat mengisi penuh tandon sendirian dalam waktu **30 menit**. Mula-mula kedua keran dibuka bersamaan; namun setelah **6 menit**, Keran B ditutup sehingga hanya Keran A yang tetap mengalir. Berapa **total waktu** yang dibutuhkan hingga tandon terisi penuh?`,
      opsi: [
        { id: 'A', teks: r`$10\text{ menit}$` },
        { id: 'B', teks: r`$12\text{ menit}$` },
        { id: 'C', teks: r`$16\text{ menit}$` },
        { id: 'D', teks: r`$18\text{ menit}$` },
      ],
      kunci: 'C',
      pembahasan: r`1. Hitung debit masing-masing keran:
   $\text{Debit A} = \frac{600}{20} = 30\text{ L/menit}$ dan $\text{Debit B} = \frac{600}{30} = 20\text{ L/menit}$.
2. Selama $6$ menit pertama, debit gabungan $= 30 + 20 = 50\text{ L/menit}$, sehingga air masuk $= 6 \times 50 = 300\text{ liter}$.
3. Sisa kapasitas $= 600 - 300 = 300\text{ liter}$, diisi Keran A saja dalam $\frac{300}{30} = 10\text{ menit}$.
4. Total waktu seluruhnya $= 6 + 10 = 16\text{ menit}$.`,
    },
    {
      id: 'p2_s5',
      nomor: 5,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Sistem persamaan linear dua variabel (SPLDV)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: {
        kode: 'P2-GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Stan Bazar Wirausaha OSIS',
        wacana: r`Pada bazar sekolah, stan OSIS menjual dua menu favorit, yaitu **Roti Panggang** dan **Es Susu Cokelat**, dengan harga satuan tetap sepanjang pagi. Dua transaksi tercatat sebagai berikut:
• **Kelas VIII-A** membeli **4 Roti Panggang** dan **3 Es Susu Cokelat** dengan total bayar **Rp75.000,00**.
• **Kelas IX-B** membeli **2 Roti Panggang** dan **5 Es Susu Cokelat** dengan total bayar **Rp69.000,00**.`,
      },
      pertanyaan: r`Berdasarkan catatan transaksi tersebut, berapakah total harga satuan untuk **1 Roti Panggang dan 1 Es Susu Cokelat**?`,
      opsi: [
        { id: 'A', teks: r`Rp19.000,00` },
        { id: 'B', teks: r`Rp20.000,00` },
        { id: 'C', teks: r`Rp21.000,00` },
        { id: 'D', teks: r`Rp24.000,00` },
      ],
      kunci: 'C',
      pembahasan: r`Misalkan $x$ = harga 1 Roti Panggang dan $y$ = harga 1 Es Susu Cokelat:
$$\begin{cases} 4x + 3y = 75.000 \\ 2x + 5y = 69.000 \end{cases}$$
1. Kalikan persamaan kedua dengan $2$: $4x + 10y = 138.000$.
2. Eliminasi $x$: $(4x + 10y) - (4x + 3y) = 138.000 - 75.000 \Rightarrow 7y = 63.000 \Rightarrow y = 9.000$.
3. Substitusikan ke persamaan kedua: $2x + 5(9.000) = 69.000 \Rightarrow 2x = 24.000 \Rightarrow x = 12.000$.
4. Jadi $x + y = 12.000 + 9.000 = \text{Rp}21.000,00$.`,
    },
    {
      id: 'p2_s6',
      nomor: 6,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Sistem persamaan linear dua variabel (SPLDV)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Mengevaluasi',
      bentuk: 'kategori',
      grup: {
        kode: 'P2-GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Stan Bazar Wirausaha OSIS',
        wacana: r`Pada bazar sekolah, stan OSIS menjual dua menu favorit, yaitu **Roti Panggang** dan **Es Susu Cokelat**, dengan harga satuan tetap sepanjang pagi. Dua transaksi tercatat sebagai berikut:
• **Kelas VIII-A** membeli **4 Roti Panggang** dan **3 Es Susu Cokelat** dengan total bayar **Rp75.000,00**.
• **Kelas IX-B** membeli **2 Roti Panggang** dan **5 Es Susu Cokelat** dengan total bayar **Rp69.000,00**.`,
      },
      pertanyaan: r`Pada siang hari, OSIS menawarkan **Paket Hemat** berisi **2 Roti Panggang dan 2 Es Susu Cokelat** seharga **Rp38.000,00**. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Harga satuan Roti Panggang lebih mahal Rp3.000,00 dibandingkan Es Susu Cokelat.` },
        { id: 's2', teks: r`Pembeli yang memilih 1 Paket Hemat menghemat tepat Rp6.000,00 dibanding harga satuan normal.` },
        { id: 's3', teks: r`Total harga 3 Roti Panggang dan 4 Es Susu Cokelat secara satuan adalah Rp72.000,00.` },
      ],
      kunci: { s1: 'Benar', s2: 'Salah', s3: 'Benar' },
      pembahasan: r`Dari hasil sebelumnya diketahui $x = \text{Rp}12.000,00$ dan $y = \text{Rp}9.000,00$:
1. Selisih harga $= 12.000 - 9.000 = \text{Rp}3.000,00$ $\rightarrow$ **Pernyataan 1 Benar**.
2. Harga normal 2 Roti + 2 Es Susu $= 2(12.000) + 2(9.000) = \text{Rp}42.000,00$, sehingga penghematannya $42.000 - 38.000 = \text{Rp}4.000,00$ (bukan Rp6.000,00) $\rightarrow$ **Pernyataan 2 Salah**.
3. Harga 3 Roti + 4 Es Susu $= 3(12.000) + 4(9.000) = 36.000 + 36.000 = \text{Rp}72.000,00$ $\rightarrow$ **Pernyataan 3 Benar**.`,
    },
    {
      id: 'p2_s7',
      nomor: 7,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Pertidaksamaan linear satu variabel (PtLSV)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: {
        kode: 'P2-GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Stan Bazar Wirausaha OSIS',
        wacana: r`Pada bazar sekolah, stan OSIS menjual dua menu favorit, yaitu **Roti Panggang** dan **Es Susu Cokelat**, dengan harga satuan tetap sepanjang pagi. Dua transaksi tercatat sebagai berikut:
• **Kelas VIII-A** membeli **4 Roti Panggang** dan **3 Es Susu Cokelat** dengan total bayar **Rp75.000,00**.
• **Kelas IX-B** membeli **2 Roti Panggang** dan **5 Es Susu Cokelat** dengan total bayar **Rp69.000,00**.`,
      },
      pertanyaan: r`Bendahara kelas VII-C membawa anggaran paling banyak **Rp150.000,00**. Ia sudah pasti membeli **6 gelas Es Susu Cokelat** dengan harga satuan normal, lalu sisa uangnya dipakai membeli Roti Panggang sebanyak mungkin dengan harga satuan normal. Berapa banyak maksimum Roti Panggang yang dapat dibeli?`,
      opsi: [
        { id: 'A', teks: r`$6\text{ buah}$` },
        { id: 'B', teks: r`$7\text{ buah}$` },
        { id: 'C', teks: r`$8\text{ buah}$` },
        { id: 'D', teks: r`$9\text{ buah}$` },
      ],
      kunci: 'C',
      pembahasan: r`Biaya 6 Es Susu Cokelat $= 6 \times \text{Rp}9.000,00 = \text{Rp}54.000,00$.
Misalkan $n$ = banyak Roti Panggang, maka:
$$12.000n + 54.000 \le 150.000 \Rightarrow 12.000n \le 96.000 \Rightarrow n \le 8.$$
Jadi maksimum Roti Panggang yang dapat dibeli adalah **8 buah**.`,
    },
    {
      id: 'p2_s8',
      nomor: 8,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Bentuk aljabar dan sifat-sifat operasinya',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Sebuah taman berbentuk persegi panjang memiliki panjang $(3x + 5)\text{ meter}$ dan lebar $(2x - 1)\text{ meter}$. Di bagian tengah taman dibuat kolam berbentuk persegi dengan panjang sisi $(x + 1)\text{ meter}$. Bentuk aljabar paling sederhana yang menyatakan **luas area taman di luar kolam** (dalam $\text{m}^2$) adalah ....`,
      opsi: [
        { id: 'A', teks: r`$5x^2 + 5x - 6$` },
        { id: 'B', teks: r`$5x^2 + 9x - 4$` },
        { id: 'C', teks: r`$5x^2 + 5x - 4$` },
        { id: 'D', teks: r`$7x^2 + 9x - 4$` },
      ],
      kunci: 'A',
      pembahasan: r`1. Luas taman $= (3x + 5)(2x - 1) = 6x^2 - 3x + 10x - 5 = 6x^2 + 7x - 5$.
2. Luas kolam $= (x + 1)^2 = x^2 + 2x + 1$.
3. Luas area di luar kolam $= (6x^2 + 7x - 5) - (x^2 + 2x + 1) = 5x^2 + 5x - 6$.`,
    },
    {
      id: 'p2_s9',
      nomor: 9,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Bentuk aljabar dan identitas operasi',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Diketahui dua bilangan real $a$ dan $b$ memenuhi hubungan $a + b = 10$ dan $ab = 21$. Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Nilai dari $a^2 + b^2$ adalah $58$.` },
        { id: 'p2', teks: r`Nilai dari $(a - b)^2$ adalah $16$.` },
        { id: 'p3', teks: r`Nilai dari $\frac{1}{a} + \frac{1}{b}$ adalah $\frac{10}{21}$.` },
        { id: 'p4', teks: r`Nilai dari $a^2 + 2ab + b^2$ adalah $121$.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`Gunakan identitas aljabar tanpa perlu menebak nilai satu per satu:
1. $a^2 + b^2 = (a + b)^2 - 2ab = 10^2 - 2(21) = 100 - 42 = 58$ (**Pernyataan 1 benar**).
2. $(a - b)^2 = (a + b)^2 - 4ab = 100 - 84 = 16$ (**Pernyataan 2 benar**).
3. $\frac{1}{a} + \frac{1}{b} = \frac{a + b}{ab} = \frac{10}{21}$ (**Pernyataan 3 benar**).
4. $a^2 + 2ab + b^2 = (a + b)^2 = 10^2 = 100$ (bukan $121$, sehingga **Pernyataan 4 salah**).`,
    },
    {
      id: 'p2_s10',
      nomor: 10,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Persamaan linear satu variabel (PLSV)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Empat tahun yang lalu, usia kakak tepat **dua kali** usia adik saat itu. Jika jumlah usia kakak dan adik **sekarang** adalah **29 tahun**, berapakah usia kakak sekarang?`,
      opsi: [
        { id: 'A', teks: r`$15\text{ tahun}$` },
        { id: 'B', teks: r`$16\text{ tahun}$` },
        { id: 'C', teks: r`$18\text{ tahun}$` },
        { id: 'D', teks: r`$20\text{ tahun}$` },
      ],
      kunci: 'C',
      pembahasan: r`Misalkan usia adik sekarang $= x$ tahun, maka usia kakak sekarang $= (29 - x)$ tahun.
Empat tahun yang lalu: usia adik $= x - 4$ dan usia kakak $= (29 - x) - 4 = 25 - x$.
$$25 - x = 2(x - 4) \Rightarrow 25 - x = 2x - 8 \Rightarrow 3x = 33 \Rightarrow x = 11.$$
Jadi usia kakak sekarang $= 29 - 11 = 18\text{ tahun}$.`,
    },
    {
      id: 'p2_s11',
      nomor: 11,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'SPLDV dan interpretasi grafik titik potong',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'kategori',
      grup: null,
      visualSvg: SVG_P2_SPLDV,
      pertanyaan: r`Perhatikan grafik dua garis lurus $g_1$ dan $g_2$ pada bidang koordinat Kartesius di atas! Garis $g_1$ melalui $(0, 6)$ dan $(6, 0)$, sedangkan garis $g_2$ melalui $(0, -2)$ dan $(2, 0)$. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Persamaan garis $g_1$ dapat dituliskan sebagai $x + y = 6$.` },
        { id: 's2', teks: r`Titik potong kedua garis sekaligus solusi SPLDV-nya adalah $(4, 2)$.` },
        { id: 's3', teks: r`Jika ditambahkan garis ketiga $g_3: 2x + 2y = 10$, maka $g_3$ akan memotong garis $g_1$ di satu titik.` },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`1. Garis $g_1$ memotong $(0,6)$ dan $(6,0)$ sehingga memenuhi $x + y = 6$ $\rightarrow$ **Pernyataan 1 Benar**.
2. Garis $g_2$ memotong $(0,-2)$ dan $(2,0)$ sehingga persamaannya $x - y = 2$. Gabungan $(x+y) + (x-y) = 6 + 2 \Rightarrow 2x = 8 \Rightarrow x = 4$ dan $y = 2$, jadi titik potongnya $(4, 2)$ $\rightarrow$ **Pernyataan 2 Benar**.
3. Persamaan $2x + 2y = 10$ ekuivalen dengan $x + y = 5$, yang memiliki gradien sama (sejajar) dengan $g_1: x + y = 6$, sehingga **tidak pernah berpotongan** $\rightarrow$ **Pernyataan 3 Salah**.`,
    },
    {
      id: 'p2_s12',
      nomor: 12,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Relasi dan fungsi (domain, kodomain, range, penyajian)',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Mengidentifikasi',
      bentuk: 'mcma',
      grup: null,
      visualSvg: SVG_P2_FUNGSI,
      pertanyaan: r`Perhatikan diagram panah pemetaan dari himpunan $P = \{1, 2, 3, 4\}$ ke himpunan $Q = \{2, 5, 8, 11, 13\}$ pada gambar di atas! Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Relasi dari $P$ ke $Q$ tersebut merupakan fungsi karena setiap anggota $P$ memiliki tepat satu pasangan di $Q$.` },
        { id: 'p2', teks: r`Daerah hasil (*range*) dari pemetaan tersebut adalah $\{2, 5, 8, 11\}$.` },
        { id: 'p3', teks: r`Aturan rumus fungsi yang tepat untuk pemetaan tersebut adalah $f(x) = 3x - 1$.` },
        { id: 'p4', teks: r`Bilangan $13$ termasuk anggota daerah hasil (*range*) pemetaan tersebut.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Setiap anggota domain $P$ mengeluarkan tepat satu anak panah ke $Q$, sehingga memenuhi syarat fungsi (**Pernyataan 1 benar**).
2. Anggota $Q$ yang terkena panah hanyalah $\{2, 5, 8, 11\}$, sedangkan $13$ tidak memiliki pasangan di $P$, sehingga $13$ hanya anggota kodomain (**Pernyataan 2 benar**, **Pernyataan 4 salah**).
3. Uji rumus $f(x) = 3x - 1$: $f(1)=2$, $f(2)=5$, $f(3)=8$, $f(4)=11$ (**Pernyataan 3 benar**).`,
    },
    {
      id: 'p2_s13',
      nomor: 13,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Fungsi linear kontekstual',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: {
        kode: 'P2-GRUP-2',
        judul: 'Stimulus Soal Nomor 13–15: Program Pelatihan Klub Coding SMP Merdeka',
        wacana: r`Klub Coding SMP Merdeka membuka program persiapan olimpiade dengan dua ketentuan:
• **Skema Biaya:** Setiap peserta membayar biaya pendaftaran awal tetap sebesar **Rp50.000,00** ditambah iuran bulanan tetap **Rp35.000,00 per bulan**. Total biaya setelah $n$ bulan dinyatakan oleh fungsi $B(n)$.
• **Pola Pendaftar Mingguan:** Pada minggu ke-1 tercatat **6 peserta** baru, minggu ke-2 bertambah **9 peserta** baru, minggu ke-3 bertambah **12 peserta** baru, dan seterusnya selalu bertambah **3 peserta** lebih banyak dari minggu sebelumnya selama **8 minggu** masa pendaftaran.`,
      },
      pertanyaan: r`Jika seorang siswa telah mengeluarkan total biaya pelatihan sebesar **Rp365.000,00** mengikuti skema fungsi $B(n)$, berapa lama siswa tersebut mengikuti pelatihan?`,
      opsi: [
        { id: 'A', teks: r`$7\text{ bulan}$` },
        { id: 'B', teks: r`$8\text{ bulan}$` },
        { id: 'C', teks: r`$9\text{ bulan}$` },
        { id: 'D', teks: r`$10\text{ bulan}$` },
      ],
      kunci: 'C',
      pembahasan: r`Rumus fungsi total biaya adalah $B(n) = 35.000n + 50.000$.
$$35.000n + 50.000 = 365.000 \Rightarrow 35.000n = 315.000 \Rightarrow n = \frac{315.000}{35.000} = 9\text{ bulan.}$$`,
    },
    {
      id: 'p2_s14',
      nomor: 14,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Barisan dan deret aritmetika berhingga',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menyimpulkan',
      bentuk: 'kategori',
      grup: {
        kode: 'P2-GRUP-2',
        judul: 'Stimulus Soal Nomor 13–15: Program Pelatihan Klub Coding SMP Merdeka',
        wacana: r`Klub Coding SMP Merdeka membuka program persiapan olimpiade dengan dua ketentuan:
• **Skema Biaya:** Setiap peserta membayar biaya pendaftaran awal tetap sebesar **Rp50.000,00** ditambah iuran bulanan tetap **Rp35.000,00 per bulan**. Total biaya setelah $n$ bulan dinyatakan oleh fungsi $B(n)$.
• **Pola Pendaftar Mingguan:** Pada minggu ke-1 tercatat **6 peserta** baru, minggu ke-2 bertambah **9 peserta** baru, minggu ke-3 bertambah **12 peserta** baru, dan seterusnya selalu bertambah **3 peserta** lebih banyak dari minggu sebelumnya selama **8 minggu** masa pendaftaran.`,
      },
      pertanyaan: r`Berdasarkan pola pertambahan peserta baru selama 8 minggu masa pendaftaran pada stimulus di atas, tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Pada minggu ke-8, banyak peserta baru yang mendaftar adalah 27 orang.` },
        { id: 's2', teks: r`Selisih banyak pendaftar baru antara minggu ke-7 dan minggu ke-2 adalah 15 orang.` },
        { id: 's3', teks: r`Total seluruh peserta yang mendaftar selama 8 minggu tersebut kurang dari 125 orang.` },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`Pola pendaftar membentuk barisan aritmetika dengan $a = 6$, $b = 3$, dan $n = 8$:
1. $U_8 = 6 + (8 - 1)(3) = 6 + 21 = 27$ peserta $\rightarrow$ **Pernyataan 1 Benar**.
2. $U_7 - U_2 = (7 - 2)b = 5 \times 3 = 15$ peserta $\rightarrow$ **Pernyataan 2 Benar**.
3. Total 8 minggu: $S_8 = \frac{8}{2}(6 + 27) = 4 \times 33 = 132$ peserta (lebih dari 125) $\rightarrow$ **Pernyataan 3 Salah**.`,
    },
    {
      id: 'p2_s15',
      nomor: 15,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Evaluasi strategi fungsi linear',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Mengevaluasi',
      bentuk: 'pg',
      grup: {
        kode: 'P2-GRUP-2',
        judul: 'Stimulus Soal Nomor 13–15: Program Pelatihan Klub Coding SMP Merdeka',
        wacana: r`Klub Coding SMP Merdeka membuka program persiapan olimpiade dengan dua ketentuan:
• **Skema Biaya:** Setiap peserta membayar biaya pendaftaran awal tetap sebesar **Rp50.000,00** ditambah iuran bulanan tetap **Rp35.000,00 per bulan**. Total biaya setelah $n$ bulan dinyatakan oleh fungsi $B(n)$.
• **Pola Pendaftar Mingguan:** Pada minggu ke-1 tercatat **6 peserta** baru, minggu ke-2 bertambah **9 peserta** baru, minggu ke-3 bertambah **12 peserta** baru, dan seterusnya selalu bertambah **3 peserta** lebih banyak dari minggu sebelumnya selama **8 minggu** masa pendaftaran.`,
      },
      pertanyaan: r`Pengurus juga menawarkan alternatif **Paket Semester (6 bulan)** bayar di muka sebesar **Rp235.000,00** (sudah termasuk pendaftaran awal). Jika ada **12 siswa** memilih Paket Semester dibanding membayar bulanan normal sesuai fungsi $B(6)$, berapa total penghematan seluruh 12 siswa tersebut?`,
      opsi: [
        { id: 'A', teks: r`Rp240.000,00` },
        { id: 'B', teks: r`Rp275.000,00` },
        { id: 'C', teks: r`Rp300.000,00` },
        { id: 'D', teks: r`Rp360.000,00` },
      ],
      kunci: 'C',
      pembahasan: r`1. Biaya normal 6 bulan: $B(6) = 35.000(6) + 50.000 = 210.000 + 50.000 = \text{Rp}260.000,00$.
2. Penghematan tiap siswa $= \text{Rp}260.000,00 - \text{Rp}235.000,00 = \text{Rp}25.000,00$.
3. Total penghematan untuk $12$ siswa $= 12 \times \text{Rp}25.000,00 = \text{Rp}300.000,00$.`,
    },
    {
      id: 'p2_s16',
      nomor: 16,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Generalisasi pola bilangan konfigurasi objek',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Melakukan generalisasi',
      bentuk: 'pg',
      grup: null,
      visualSvg: SVG_P2_POLA,
      pertanyaan: r`Perhatikan pola susunan ubin persegi pada gambar di atas! Pada pola ke-$n$, bagian tengah berupa persegi ubin terang berukuran $n \times n$ yang dikelilingi tepat satu lapis ubin gelap di sekelilingnya. Jika pola tersebut dilanjutkan, banyak **ubin gelap** pada **Pola ke-10** adalah ....`,
      opsi: [
        { id: 'A', teks: r`$40\text{ buah}$` },
        { id: 'B', teks: r`$44\text{ buah}$` },
        { id: 'C', teks: r`$48\text{ buah}$` },
        { id: 'D', teks: r`$100\text{ buah}$` },
      ],
      kunci: 'B',
      pembahasan: r`Perhatikan barisan banyak ubin gelap:
- Pola 1: $8$, Pola 2: $12$, Pola 3: $16$ (barisan aritmetika dengan $a = 8$ dan $b = 4$).
- Secara aljabar, persegi luar berukuran $(n+2) \times (n+2)$ dan bagian tengah $n \times n$, sehingga:
  $$U_n = (n + 2)^2 - n^2 = 4n + 4.$$
- Untuk $n = 10$: $U_{10} = 4(10) + 4 = 44\text{ buah}$.`,
    },
    {
      id: 'p2_s17',
      nomor: 17,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Barisan geometri pada pertumbuhan berhingga',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Pada praktikum biologi, sebuah cawan petri mula-mula berisi **50 bakteri** tepat pukul **08.00**. Setiap **30 menit**, setiap bakteri membelah diri menjadi **2 bakteri** (tidak ada bakteri yang mati selama pengamatan). Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Pada pukul 09.30, banyak bakteri menjadi $400$ ekor.` },
        { id: 'p2', teks: r`Tepat setelah 2 jam (pukul 10.00), banyak bakteri adalah $800$ ekor.` },
        { id: 'p3', teks: r`Untuk mencapai $3.200$ bakteri, dibutuhkan waktu tepat $3$ jam sejak pukul 08.00.` },
        { id: 'p4', teks: r`Pada pukul 10.30, banyak bakteri baru mencapai $1.200$ ekor.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`Jika terjadi $k$ kali pembelahan (setiap 30 menit), banyak bakteri adalah $N(k) = 50 \times 2^k$:
1. Pukul 09.30 ($90\text{ menit} \Rightarrow k = 3$): $50 \times 2^3 = 400$ (**Pernyataan 1 benar**).
2. Pukul 10.00 ($120\text{ menit} \Rightarrow k = 4$): $50 \times 2^4 = 800$ (**Pernyataan 2 benar**).
3. $3.200 = 50 \times 64 = 50 \times 2^6 \Rightarrow k = 6$ kali $= 6 \times 30 = 180\text{ menit} = 3\text{ jam}$ (**Pernyataan 3 benar**).
4. Pukul 10.30 ($k = 5$): $50 \times 2^5 = 1.600$ (bukan $1.200$, sehingga **Pernyataan 4 salah**).`,
    },
    {
      id: 'p2_s18',
      nomor: 18,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Kesebangunan bangun datar',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Selembar foto berukuran lebar **$20\text{ cm}$** dan tinggi **$30\text{ cm}$** ditempelkan pada selembar karton yang **sebangun** dengan foto tersebut. Di sisi kiri, kanan, dan atas foto tersisa bingkai karton masing-masing selebar **$2\text{ cm}$**. Berapakah lebar karton yang tersisa di **bagian bawah** foto?`,
      opsi: [
        { id: 'A', teks: r`$2\text{ cm}$` },
        { id: 'B', teks: r`$3\text{ cm}$` },
        { id: 'C', teks: r`$4\text{ cm}$` },
        { id: 'D', teks: r`$6\text{ cm}$` },
      ],
      kunci: 'C',
      pembahasan: r`1. Lebar karton $= 20 + 2 + 2 = 24\text{ cm}$.
2. Karena foto dan karton sebangun, perbandingan tingginya sama dengan perbandingan lebarnya:
$$\frac{t_{\text{karton}}}{30} = \frac{24}{20} = \frac{6}{5} \Rightarrow t_{\text{karton}} = \frac{6}{5} \times 30 = 36\text{ cm}.$$
3. Sisa karton bagian bawah $= 36 - (2 + 30) = 4\text{ cm}$.`,
    },
    {
      id: 'p2_s19',
      nomor: 19,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Keliling dan luas bangun datar gabungan (lingkaran)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'kategori',
      grup: null,
      pertanyaan: r`Sebuah lintasan lari mini berbentuk persegi panjang berukuran panjang **$50\text{ m}$** dan lebar **$28\text{ m}$**, dengan dua buah **setengah lingkaran** menempel penuh pada kedua sisi lebarnya (sehingga $28\text{ m}$ adalah diameter lingkaran). Gunakan $\pi = \frac{22}{7}$, lalu tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Panjang lintasan tepi luar untuk satu kali putaran penuh adalah $188\text{ m}$.` },
        { id: 's2', teks: r`Luas seluruh area di dalam lintasan adalah $2.016\text{ m}^2$.` },
        { id: 's3', teks: r`Siswa yang berlari 5 putaran penuh pada lintasan tersebut telah menempuh jarak lebih dari $1\text{ km}$.` },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`Gabungan dua setengah lingkaran membentuk 1 lingkaran penuh dengan $d = 28\text{ m}$ ($r = 14\text{ m}$):
1. Keliling lintasan $= 2(50) + \pi d = 100 + \frac{22}{7}(28) = 100 + 88 = 188\text{ m}$ $\rightarrow$ **Pernyataan 1 Benar**.
2. Luas total $= (50 \times 28) + \pi r^2 = 1.400 + \frac{22}{7}(14)(14) = 1.400 + 616 = 2.016\text{ m}^2$ $\rightarrow$ **Pernyataan 2 Benar**.
3. Jarak 5 putaran $= 5 \times 188 = 940\text{ m} < 1.000\text{ m}$ ($1\text{ km}$) $\rightarrow$ **Pernyataan 3 Salah**.`,
    },
    {
      id: 'p2_s20',
      nomor: 20,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Transformasi geometri (refleksi & dilatasi)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Diketahui segitiga siku-siku $KLM$ pada bidang koordinat dengan titik sudut $K(2, -1)$, $L(6, -1)$, dan $M(2, 3)$. Pilih semua pernyataan yang **benar** mengenai hasil **transformasi tunggal** terhadap $\triangle KLM$ tersebut!`,
      opsi: [
        { id: 'p1', teks: r`Bayangan titik $L(6, -1)$ jika direfleksikan terhadap sumbu-$Y$ adalah $(-6, -1)$.` },
        { id: 'p2', teks: r`Bayangan titik $M(2, 3)$ jika direfleksikan terhadap garis $y = x$ adalah $(3, 2)$.` },
        { id: 'p3', teks: r`Jika $\triangle KLM$ didilatasi pusat $O(0,0)$ dengan faktor skala $k = 3$, luas bayangannya adalah $72\text{ satuan luas}$.` },
        { id: 'p4', teks: r`Jika $\triangle KLM$ didilatasi pusat $O(0,0)$ dengan faktor skala $k = 3$, luas bayangannya adalah $24\text{ satuan luas}$.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Refleksi sumbu-$Y$: $(x, y) \to (-x, y)$, maka $L(6, -1) \to (-6, -1)$ (**Pernyataan 1 benar**).
2. Refleksi garis $y = x$: $(x, y) \to (y, x)$, maka $M(2, 3) \to (3, 2)$ (**Pernyataan 2 benar**).
3. Segitiga $KLM$ siku-siku di $K$ dengan alas $KL = 4$ dan tinggi $KM = 4$, sehingga $L_{\text{awal}} = \frac{1}{2} \times 4 \times 4 = 8$. Pada dilatasi skala $k = 3$, luas dikalikan $k^2 = 9$: $L' = 9 \times 8 = 72\text{ satuan luas}$ (**Pernyataan 3 benar**, **Pernyataan 4 salah**).`,
    },
    {
      id: 'p2_s21',
      nomor: 21,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Teorema Pythagoras & keliling segi banyak',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Menghitung',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Sebuah lahan kebun berbentuk **trapesium siku-siku** $PQRS$ dengan sisi sejajar $PQ = 26\text{ m}$ dan $RS = 14\text{ m}$, serta tinggi $PS = 9\text{ m}$ (siku-siku di $P$ dan $S$). Jika sekeliling lahan tersebut akan dipagari kawat satu lapis, berapakah panjang total pagar yang dibutuhkan?`,
      opsi: [
        { id: 'A', teks: r`$58\text{ m}$` },
        { id: 'B', teks: r`$64\text{ m}$` },
        { id: 'C', teks: r`$70\text{ m}$` },
        { id: 'D', teks: r`$74\text{ m}$` },
      ],
      kunci: 'B',
      pembahasan: r`1. Selisih kedua sisi sejajar $= 26 - 14 = 12\text{ m}$.
2. Panjang sisi miring $QR$ dicari dengan Teorema Pythagoras:
$$QR = \sqrt{9^2 + 12^2} = \sqrt{81 + 144} = \sqrt{225} = 15\text{ m}.$$
3. Keliling lahan $= PQ + QR + RS + PS = 26 + 15 + 14 + 9 = 64\text{ m}$.`,
    },
    {
      id: 'p2_s22',
      nomor: 22,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Penyajian dan penginterpretasian diagram garis',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Memahami informasi',
      bentuk: 'pg',
      grup: {
        kode: 'P2-GRUP-3',
        judul: 'Stimulus Soal Nomor 22–23: Kunjungan Perpustakaan Digital 6 Bulan',
        wacana: r`Pengelola perpustakaan digital sekolah membandingkan jumlah kunjungan bulanan siswa **Kelas VIII** dan **Kelas IX** dari Januari hingga Juni pada diagram garis berikut:`,
        visualSvg: SVG_P2_GARIS,
      },
      pertanyaan: r`Berdasarkan diagram garis kunjungan perpustakaan digital tersebut, pada periode manakah terjadi **lonjakan kenaikan kunjungan paling tajam** untuk **Kelas VIII**?`,
      opsi: [
        { id: 'A', teks: r`Januari ke Februari` },
        { id: 'B', teks: r`Maret ke April` },
        { id: 'C', teks: r`April ke Mei` },
        { id: 'D', teks: r`Mei ke Juni` },
      ],
      kunci: 'C',
      pembahasan: r`Periksa perubahan bulanan Kelas VIII ($40, 50, 45, 60, 90, 75$):
- Januari $\to$ Februari: $+10$
- Maret $\to$ April: $+15$
- **April $\to$ Mei: $90 - 60 = +30$** (lonjakan paling tajam!)
- Mei $\to$ Juni: $-15$ (mengalami penurunan).`,
    },
    {
      id: 'p2_s23',
      nomor: 23,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Perbandingan ukuran pemusatan & penyebaran kelompok data',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menyimpulkan',
      bentuk: 'kategori',
      grup: {
        kode: 'P2-GRUP-3',
        judul: 'Stimulus Soal Nomor 22–23: Kunjungan Perpustakaan Digital 6 Bulan',
        wacana: r`Pengelola perpustakaan digital sekolah membandingkan jumlah kunjungan bulanan siswa **Kelas VIII** dan **Kelas IX** dari Januari hingga Juni pada diagram garis berikut:`,
        visualSvg: SVG_P2_GARIS,
      },
      pertanyaan: r`Bandingkan ukuran pemusatan dan penyebaran data kunjungan **Kelas VIII** ($40, 50, 45, 60, 90, 75$) dengan **Kelas IX** ($50, 54, 62, 60, 64, 70$), lalu tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Rata-rata (mean) kunjungan bulanan Kelas VIII sama besar dengan Kelas IX, yaitu 60 kunjungan.` },
        { id: 's2', teks: r`Jangkauan (range) kunjungan Kelas IX lebih kecil daripada Kelas VIII, sehingga kunjungan Kelas IX lebih stabil.` },
        { id: 's3', teks: r`Nilai tengah (median) kunjungan bulanan Kelas VIII lebih tinggi daripada Kelas IX.` },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`Urutkan kedua kelompok data ($n = 6$):
- **Kelas VIII:** $40, 45, 50, 60, 75, 90 \Rightarrow$ Total $= 360$, $\text{Mean} = 60$, $\text{Median} = \frac{50+60}{2} = 55$, $\text{Range} = 90 - 40 = 50$.
- **Kelas IX:** $50, 54, 60, 62, 64, 70 \Rightarrow$ Total $= 360$, $\text{Mean} = 60$, $\text{Median} = \frac{60+62}{2} = 61$, $\text{Range} = 70 - 50 = 20$.

Evaluasi:
1. Kedua kelas memiliki mean sama ($60$) $\rightarrow$ **Benar**.
2. Range IX ($20$) lebih kecil daripada Range VIII ($50$) sehingga lebih konsisten/stabil $\rightarrow$ **Benar**.
3. Median VIII ($55$) lebih rendah daripada Median IX ($61$) $\rightarrow$ **Salah**.`,
    },
    {
      id: 'p2_s24',
      nomor: 24,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Penentuan rerata gabungan',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Pada uji coba TKA Matematika di kelas IX-A, rata-rata nilai **18 siswa putra** adalah **76**, sedangkan rata-rata nilai **12 siswa putri** adalah **86**. Berapakah rata-rata nilai **gabungan seluruh 30 siswa** kelas IX-A?`,
      opsi: [
        { id: 'A', teks: r`$79$` },
        { id: 'B', teks: r`$80$` },
        { id: 'C', teks: r`$81$` },
        { id: 'D', teks: r`$82$` },
      ],
      kunci: 'B',
      pembahasan: r`Hitung total nilai masing-masing kelompok:
- Jumlah nilai putra $= 18 \times 76 = 1.368$.
- Jumlah nilai putri $= 12 \times 86 = 1.032$.
- Rata-rata gabungan $= \frac{1.368 + 1.032}{18 + 12} = \frac{2.400}{30} = 80$.`,
    },
    {
      id: 'p2_s25',
      nomor: 25,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Peluang kejadian tunggal dan komplemen',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Di dalam sebuah kotak undian terdapat **20 bola identik bernomor $1$ sampai $20$**. Satu bola diambil secara acak dari dalam kotak. Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Peluang terambil bola bernomor bilangan prima adalah $\frac{2}{5}$.` },
        { id: 'p2', teks: r`Peluang terambil bola bernomor kelipatan $4$ adalah $0,25$.` },
        { id: 'p3', teks: r`Peluang terambil bola bernomor **bukan** kelipatan $4$ adalah $0,75$.` },
        { id: 'p4', teks: r`Peluang terambil bola bernomor bilangan kuadrat sempurna adalah $0,25$.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`Banyak ruang sampel $n(S) = 20$:
1. Bilangan prima: $\{2, 3, 5, 7, 11, 13, 17, 19\}$ ($8$ bola) $\Rightarrow P = \frac{8}{20} = \frac{2}{5}$ (**Pernyataan 1 benar**).
2. Kelipatan $4$: $\{4, 8, 12, 16, 20\}$ ($5$ bola) $\Rightarrow P = \frac{5}{20} = 0,25$ (**Pernyataan 2 benar**).
3. Peluang komplemen (bukan kelipatan $4$) $= 1 - 0,25 = 0,75$ (**Pernyataan 3 benar**).
4. Kuadrat sempurna: $\{1, 4, 9, 16\}$ ($4$ bola) $\Rightarrow P = \frac{4}{20} = 0,20$ (bukan $0,25$, sehingga **Pernyataan 4 salah**).`,
    },
  ],
  soalToMateri: {
    p2_s1: 'bil-sifat',
    p2_s2: 'bil-operasi',
    p2_s3: 'bil-faktorisasi',
    p2_s4: 'bil-rasio',
    p2_s5: 'alj-spldv',
    p2_s6: 'alj-spldv',
    p2_s7: 'alj-plsv',
    p2_s8: 'alj-bentuk',
    p2_s9: 'alj-bentuk',
    p2_s10: 'alj-plsv',
    p2_s11: 'alj-spldv',
    p2_s12: 'alj-fungsi',
    p2_s13: 'alj-fungsi',
    p2_s14: 'alj-barisan-deret',
    p2_s15: 'alj-fungsi',
    p2_s16: 'alj-barisan-deret',
    p2_s17: 'alj-barisan-deret',
    p2_s18: 'geo-ringkasan',
    p2_s19: 'geo-ringkasan',
    p2_s20: 'geo-ringkasan',
    p2_s21: 'geo-ringkasan',
    p2_s22: 'dat-ringkasan',
    p2_s23: 'dat-ringkasan',
    p2_s24: 'dat-ringkasan',
    p2_s25: 'dat-ringkasan',
  },
};
