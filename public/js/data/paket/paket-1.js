// Bank Soal Paket 1 — Persiapan TKA Matematika SMP 2027 (25 Butir Soal)
// Mencakup seluruh 4 Elemen & 10 Sub-elemen resmi Pusmendik (Perkaban BSKAP No. 047/H/AN/2025)
// Format: 14 PG Sederhana, 5 PGK MCMA, 6 PGK Kategori (Benar/Salah) — termasuk 3 Stimulus Soal Grup

const r = String.raw;

const SVG_SUDUT_SEJAJAR = `
<svg class="soal-svg" viewBox="0 0 390 212" role="img" aria-label="Diagram garis sejajar k dan m membentuk segitiga ABC">
  <!-- Garis sejajar k dan m -->
  <line x1="22" y1="46" x2="368" y2="46" stroke="var(--ink)" stroke-width="2" />
  <line x1="22" y1="170" x2="368" y2="170" stroke="var(--ink)" stroke-width="2" />
  <!-- Tanda sejajar -->
  <path d="M336 41 l7 5 l-7 5 M344 41 l7 5 l-7 5" fill="none" stroke="var(--gold)" stroke-width="1.8" />
  <path d="M336 165 l7 5 l-7 5 M344 165 l7 5 l-7 5" fill="none" stroke="var(--gold)" stroke-width="1.8" />
  <!-- Segitiga ABC -->
  <polygon points="190,46 96,170 250,170" fill="var(--gold-soft)" stroke="var(--accent)" stroke-width="2.2" />
  <!-- Busur sudut 52 derajat (DAB) -->
  <path d="M150 46 A40 40 0 0 0 166 78" fill="none" stroke="var(--gold)" stroke-width="2.2" />
  <!-- Busur sudut 64 derajat (EAC) -->
  <path d="M230 46 A40 40 0 0 1 208 82" fill="none" stroke="var(--emerald)" stroke-width="2.2" />
  <!-- Titik -->
  <circle cx="66" cy="46" r="3.5" fill="var(--ink)" />
  <circle cx="190" cy="46" r="4" fill="var(--accent)" />
  <circle cx="314" cy="46" r="3.5" fill="var(--ink)" />
  <circle cx="96" cy="170" r="4" fill="var(--accent)" />
  <circle cx="250" cy="170" r="4" fill="var(--accent)" />
  <!-- Label -->
  <text x="26" y="37" fill="var(--ink-muted)" font-size="13" font-style="italic" font-family="Georgia,serif">k</text>
  <text x="26" y="161" fill="var(--ink-muted)" font-size="13" font-style="italic" font-family="Georgia,serif">m</text>
  <text x="61" y="34" fill="var(--ink)" font-size="13" font-weight="700">D</text>
  <text x="186" y="33" fill="var(--ink)" font-size="14" font-weight="700">A</text>
  <text x="310" y="34" fill="var(--ink)" font-size="13" font-weight="700">E</text>
  <text x="89" y="191" fill="var(--ink)" font-size="14" font-weight="700">B</text>
  <text x="246" y="191" fill="var(--ink)" font-size="14" font-weight="700">C</text>
  <text x="122" y="73" fill="var(--gold)" font-size="13" font-weight="700">52°</text>
  <text x="234" y="73" fill="var(--emerald)" font-size="13" font-weight="700">64°</text>
</svg>
`;

const SVG_PYTHAGORAS_TIANG = `
<svg class="soal-svg" viewBox="0 0 420 210" role="img" aria-label="Sketsa kesebangunan bayangan tiang bendera dan siswa">
  <!-- Permukaan tanah -->
  <line x1="20" y1="176" x2="400" y2="176" stroke="var(--ink)" stroke-width="2" />
  <!-- Tiang bendera -->
  <line x1="70" y1="36" x2="70" y2="176" stroke="var(--accent)" stroke-width="3.5" />
  <polygon points="72,36 106,46 72,56" fill="var(--gold)" />
  <!-- Tali kawat baja (sisi miring) -->
  <line x1="70" y1="36" x2="205" y2="176" stroke="var(--gold)" stroke-width="2.2" stroke-dasharray="6 4" />
  <!-- Siku-siku tiang -->
  <polyline points="70,162 84,162 84,176" fill="none" stroke="var(--ink-muted)" stroke-width="1.5" />
  <!-- Siswa & bayangan -->
  <line x1="304" y1="124" x2="304" y2="176" stroke="var(--emerald)" stroke-width="3.2" />
  <circle cx="304" cy="117" r="6" fill="var(--emerald)" />
  <line x1="304" y1="124" x2="352" y2="176" stroke="var(--ink-muted)" stroke-width="1.6" stroke-dasharray="4 4" />
  <polyline points="304,166 314,166 314,176" fill="none" stroke="var(--ink-muted)" stroke-width="1.4" />
  <!-- Label ukuran -->
  <text x="28" y="112" fill="var(--accent)" font-size="13" font-weight="700">t = ?</text>
  <text x="115" y="196" fill="var(--ink)" font-size="13" font-weight="600">Bayangan = 9 m</text>
  <text x="145" y="96" fill="var(--gold)" font-size="13" font-weight="700">Tali kawat = ?</text>
  <text x="260" y="154" fill="var(--emerald)" font-size="12" font-weight="700">1,6 m</text>
  <text x="310" y="196" fill="var(--ink)" font-size="12" font-weight="600">1,2 m</text>
</svg>
`;

const SVG_JARING_PRISMA = `
<svg class="soal-svg" viewBox="0 0 380 230" role="img" aria-label="Jaring-jaring utuh prisma segitiga siku-siku dalam petak 24 cm kali 25 cm">
  <!-- Petak potong luar 24 x 25 -->
  <rect x="64" y="20" width="216" height="175" rx="4" fill="none" stroke="var(--gold)" stroke-width="1.6" stroke-dasharray="6 4" />
  <!-- Tiga sisi tegak: 6cm (54px), 8cm (72px), 10cm (90px), tinggi 13cm (91px) -->
  <rect x="64" y="62" width="54" height="91" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" />
  <rect x="118" y="62" width="72" height="91" fill="var(--gold-soft)" stroke="var(--accent)" stroke-width="1.8" />
  <rect x="190" y="62" width="90" height="91" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" />
  <!-- Dua tutup segitiga siku-siku (alas 8cm = 72px, tinggi 6cm = 42px) -->
  <polygon points="118,62 190,62 118,20" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8" />
  <polygon points="118,153 190,153 118,195" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.8" />
  <!-- Label ukuran -->
  <text x="80" y="112" fill="var(--ink)" font-size="12" font-weight="700">6 cm</text>
  <text x="142" y="112" fill="var(--ink)" font-size="12" font-weight="700">8 cm</text>
  <text x="220" y="112" fill="var(--ink)" font-size="12" font-weight="700">10 cm</text>
  <text x="122" y="54" fill="var(--emerald)" font-size="11" font-weight="700">6 cm</text>
  <text x="122" y="172" fill="var(--emerald)" font-size="11" font-weight="700">6 cm</text>
  <text x="22" y="112" fill="var(--ink-muted)" font-size="12" font-weight="600">13 cm</text>
  <text x="290" y="112" fill="var(--gold)" font-size="12" font-weight="700">Total 25 cm</text>
  <text x="136" y="216" fill="var(--gold)" font-size="12" font-weight="700">Lebar petak = 24 cm</text>
</svg>
`;

const SVG_DIAGRAM_KOPERASI = `
<svg class="soal-svg" viewBox="0 0 430 220" role="img" aria-label="Diagram batang penjualan buku tulis Koperasi SMP Cendekia Senin sampai Sabtu">
  <!-- Garis bantu horizontal (skala y: 0 di y=178, 50 di y=28 -> 3px per buku) -->
  <line x1="48" y1="178" x2="404" y2="178" stroke="var(--ink)" stroke-width="1.6" />
  <line x1="48" y1="148" x2="404" y2="148" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="48" y1="118" x2="404" y2="118" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="48" y1="88" x2="404" y2="88" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="48" y1="58" x2="404" y2="58" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
  <line x1="48" y1="28" x2="404" y2="28" stroke="var(--border-strong)" stroke-width="1" stroke-dasharray="3 3" />
  <!-- Label sumbu Y -->
  <text x="38" y="182" text-anchor="end" fill="var(--ink-muted)" font-size="11">0</text>
  <text x="38" y="152" text-anchor="end" fill="var(--ink-muted)" font-size="11">10</text>
  <text x="38" y="122" text-anchor="end" fill="var(--ink-muted)" font-size="11">20</text>
  <text x="38" y="92" text-anchor="end" fill="var(--ink-muted)" font-size="11">30</text>
  <text x="38" y="62" text-anchor="end" fill="var(--ink-muted)" font-size="11">40</text>
  <text x="38" y="32" text-anchor="end" fill="var(--ink-muted)" font-size="11">50</text>
  <!-- Batang: Senin 24 (72px), Selasa 30 (90px), Rabu 42 (126px), Kamis 28 (84px), Jumat 36 (108px), Sabtu 20 (60px) -->
  <rect x="64" y="106" width="36" height="72" rx="4" fill="var(--accent)" />
  <rect x="122" y="88" width="36" height="90" rx="4" fill="var(--accent)" />
  <rect x="180" y="52" width="36" height="126" rx="4" fill="var(--gold)" />
  <rect x="238" y="94" width="36" height="84" rx="4" fill="var(--accent)" />
  <rect x="296" y="70" width="36" height="108" rx="4" fill="var(--accent)" />
  <rect x="354" y="118" width="36" height="60" rx="4" fill="var(--accent)" opacity="0.8" />
  <!-- Angka nilai di atas batang -->
  <text x="82" y="99" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">24</text>
  <text x="140" y="81" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">30</text>
  <text x="198" y="45" text-anchor="middle" fill="var(--gold)" font-size="12" font-weight="700">42</text>
  <text x="256" y="87" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">28</text>
  <text x="314" y="63" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">36</text>
  <text x="372" y="111" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">20</text>
  <!-- Label hari -->
  <text x="82" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Senin</text>
  <text x="140" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Selasa</text>
  <text x="198" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Rabu</text>
  <text x="256" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Kamis</text>
  <text x="314" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Jumat</text>
  <text x="372" y="198" text-anchor="middle" fill="var(--ink-secondary)" font-size="11.5" font-weight="600">Sabtu</text>
</svg>
`;

export const PAKET_1 = {
  id: 'paket-1',
  nomor: 1,
  kode: 'Paket 1',
  judul: 'Paket 1 — Komprehensif Standar TKA (25 Soal)',
  judulSingkat: 'Komprehensif Lintas Elemen',
  status: 'tersedia',
  tahapLabel: 'Tahap 1 • Aktif',
  durasiMenit: 60,
  deskripsi:
    '25 butir soal setara format TKA Matematika SMP asli: mencakup keempat elemen (Bilangan, Aljabar, Geometri & Pengukuran, Data & Peluang), seluruh 10 sub-elemen resmi, 3 bentuk soal (PG, PGK MCMA, PGK Kategori), serta 3 paket Soal Grup.',
  soal: [
    {
      id: 's1',
      nomor: 1,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Operasi aritmetika pada bilangan',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Sebuah toko alat tulis mengadakan promo **"Beli 4 Gratis Termurah"** dengan aturan: *setiap pembelian 4 barang sekaligus (boleh campur) mendapat potongan harga sebesar harga 1 barang paling murah yang dibeli*. Raka membeli **2 buku catatan** dengan harga satuan Rp15.000,00 dan **2 spidol warna** dengan harga satuan Rp9.500,00 dalam satu transaksi. Berapa total uang yang harus dibayar Raka?`,
      opsi: [
        { id: 'A', teks: r`Rp34.500,00` },
        { id: 'B', teks: r`Rp39.500,00` },
        { id: 'C', teks: r`Rp40.000,00` },
        { id: 'D', teks: r`Rp49.000,00` },
      ],
      kunci: 'B',
      pembahasan: r`Total barang yang dibeli Raka adalah $2 + 2 = 4$ barang sehingga memenuhi syarat promo.
1. Harga normal keempat barang $= (2 \times \text{Rp}15.000,00) + (2 \times \text{Rp}9.500,00) = \text{Rp}30.000,00 + \text{Rp}19.000,00 = \text{Rp}49.000,00$.
2. Barang termurah di antara keempat barang tersebut adalah 1 spidol warna seharga $\text{Rp}9.500,00$.
3. Total yang harus dibayar $= \text{Rp}49.000,00 - \text{Rp}9.500,00 = \text{Rp}39.500,00$.`,
    },
    {
      id: 's2',
      nomor: 2,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Estimasi/perkiraan hasil perhitungan',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Menginterpretasikan',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Sebuah koperasi tani menjual pupuk organik seharga **Rp14.850,00 per kilogram**. Pak Budi membeli **20,2 kg** pupuk organik tersebut. Manakah pernyataan mengenai perkiraan total harga pembelian yang **benar**? *(Pilih semua jawaban yang benar!)*`,
      opsi: [
        { id: 'p1', teks: r`Total harga sebenarnya kurang dari Rp305.000,00.` },
        { id: 'p2', teks: r`Total harga sebenarnya lebih dari Rp290.000,00.` },
        { id: 'p3', teks: r`Nilai total harga dapat ditaksir secara wajar menggunakan $20 \times \text{Rp}15.000,00$.` },
        { id: 'p4', teks: r`Total harga sebenarnya mendekati Rp270.000,00.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`Mari kita periksa menggunakan taksiran dan sifat distributif cepat:
- Karena $20,2 \approx 20$ dan $\text{Rp}14.850,00 \approx \text{Rp}15.000,00$, taksiran wajarnya adalah $20 \times \text{Rp}15.000,00 = \text{Rp}300.000,00$ (**Pernyataan 3 benar**).
- Nilai eksaknya: $(20 + 0,2) \times 14.850 = 297.000 + 2.970 = \text{Rp}299.970,00$.
- Terlihat jelas bahwa $\text{Rp}290.000,00 < \text{Rp}299.970,00 < \text{Rp}305.000,00$, sehingga **Pernyataan 1 dan 2 benar**, sedangkan Pernyataan 4 salah.`,
    },
    {
      id: 's3',
      nomor: 3,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Faktorisasi prima bilangan asli',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Terdapat tiga bilangan asli yang dinyatakan dengan:
$$P = 25^2 - 5^2, \quad Q = 12^2 + 336, \quad \text{dan} \quad R = 24 \times 35$$
Manakah bilangan di bawah ini yang merupakan **faktor persekutuan** dari ketiga bilangan $P$, $Q$, dan $R$? *(Pilih semua jawaban yang benar!)*`,
      opsi: [
        { id: 'p1', teks: r`$2^3 \times 3 \times 5$` },
        { id: 'p2', teks: r`$2^2 \times 3 \times 5$` },
        { id: 'p3', teks: r`$2^3 \times 3^2 \times 5$` },
        { id: 'p4', teks: r`$2^2 \times 3 \times 7$` },
      ],
      kunci: ['p1', 'p2'],
      pembahasan: r`Uraikan ketiga bilangan ke bentuk faktorisasi prima:
1. $P = 25^2 - 5^2 = (25 - 5)(25 + 5) = 20 \times 30 = 600 = 2^3 \times 3 \times 5^2$.
2. $Q = 144 + 336 = 480 = 48 \times 10 = 2^5 \times 3 \times 5$.
3. $R = 24 \times 35 = (2^3 \times 3) \times (5 \times 7) = 2^3 \times 3 \times 5 \times 7$.

Maka $\text{FPB}(P, Q, R) = 2^3 \times 3 \times 5$. Setiap bilangan yang membagi habis $\text{FPB}$ merupakan faktor persekutuan ketiganya.
- $2^3 \times 3 \times 5$ dan $2^2 \times 3 \times 5$ keduanya membagi habis $\text{FPB}$ (**Pilihan 1 dan 2 benar**).
- Pilihan 3 memuat $3^2$ dan Pilihan 4 memuat $7$, sehingga bukan faktor persekutuan ketiganya.`,
    },
    {
      id: 's4',
      nomor: 4,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Rasio (skala, proporsi, dan laju perubahan)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Memecahkan masalah',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Untuk meracik minuman sari jeruk dengan rasa standar, dibutuhkan **sirup jeruk** dan **air matang** dengan perbandingan volume $2 : 5$. Saat ini di dapur tersedia **1,8 liter sirup jeruk** dan **3,5 liter air matang**. Volume maksimum minuman sari jeruk standar yang dapat dibuat adalah ....`,
      opsi: [
        { id: 'A', teks: r`$4,2\text{ liter}$` },
        { id: 'B', teks: r`$4,9\text{ liter}$` },
        { id: 'C', teks: r`$5,3\text{ liter}$` },
        { id: 'D', teks: r`$6,3\text{ liter}$` },
      ],
      kunci: 'B',
      pembahasan: r`Periksa bahan mana yang menjadi pembatas (habis lebih dulu):
- Rasio sirup : air $= 2 : 5$ (total $7$ bagian).
- Dari sirup: $\frac{1,8\text{ L}}{2} = 0,9\text{ L}$ per bagian.
- Dari air matang: $\frac{3,5\text{ L}}{5} = 0,7\text{ L}$ per bagian.

Karena $0,7 < 0,9$, maka **air matang menjadi pembatas** ($1\text{ bagian} = 0,7\text{ L}$).
Sirup yang terpakai $= 2 \times 0,7 = 1,4\text{ L}$ (masih bersisa $0,4\text{ L}$), dan air terpakai seluruhnya $3,5\text{ L}$.
Jadi volume maksimum minuman $= 1,4 + 3,5 = 4,9\text{ liter}$.`,
    },
    {
      id: 's5',
      nomor: 5,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Perbandingan senilai dan berbalik nilai',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: {
        kode: 'GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Proyek Renovasi Perpustakaan Sekolah',
        wacana: r`Panitia pembangunan SMP Tunas Bangsa merencanakan renovasi ruang perpustakaan serta pengadaan paket ensiklopedia baru. Berdasarkan perhitungan awal, seluruh pekerjaan fisik renovasi dapat diselesaikan tepat dalam waktu **45 hari** oleh **16 orang pekerja** dengan kecepatan kerja tiap pekerja dianggap sama.`,
      },
      pertanyaan: r`Jika kepala sekolah menginginkan renovasi ruang perpustakaan selesai lebih cepat dalam waktu **30 hari** agar siap dipakai awal semester, berapa banyak **tambahan pekerja** yang harus didatangkan?`,
      opsi: [
        { id: 'A', teks: r`$6\text{ orang}$` },
        { id: 'B', teks: r`$8\text{ orang}$` },
        { id: 'C', teks: r`$12\text{ orang}$` },
        { id: 'D', teks: r`$24\text{ orang}$` },
      ],
      kunci: 'B',
      pembahasan: r`Jumlah pekerja dan waktu penyelesaian merupakan **perbandingan berbalik nilai**:
1. Total beban kerja $= 16\text{ orang} \times 45\text{ hari} = 720\text{ orang-hari}$.
2. Banyak pekerja agar selesai dalam $30\text{ hari}$ adalah $\frac{720}{30} = 24\text{ orang}$.
3. Tambahan pekerja yang diperlukan $= 24 - 16 = 8\text{ orang}$.`,
    },
    {
      id: 's6',
      nomor: 6,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Perbandingan senilai dan berbalik nilai',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Mengevaluasi',
      bentuk: 'kategori',
      grup: {
        kode: 'GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Proyek Renovasi Perpustakaan Sekolah',
        wacana: r`Panitia pembangunan SMP Tunas Bangsa merencanakan renovasi ruang perpustakaan serta pengadaan paket ensiklopedia baru. Berdasarkan perhitungan awal, seluruh pekerjaan fisik renovasi dapat diselesaikan tepat dalam waktu **45 hari** oleh **16 orang pekerja** dengan kecepatan kerja tiap pekerja dianggap sama.`,
      },
      pertanyaan: r`Misalkan proyek tetap dimulai oleh **16 pekerja** dengan target **45 hari**. Setelah berjalan normal selama **15 hari**, pekerjaan terpaksa **dihentikan total selama 6 hari** karena keterlambatan pengiriman keramik. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        {
          id: 's1',
          teks: r`Sisa beban pekerjaan setelah hari ke-15 setara dengan pekerjaan 1 orang selama 480 hari.`,
        },
        {
          id: 's2',
          teks: r`Sisa waktu efektif yang masih tersedia untuk menyelesaikan renovasi tepat waktu adalah 30 hari.`,
        },
        {
          id: 's3',
          teks: r`Agar renovasi tetap selesai tepat pada hari ke-45, panitia perlu menambah 4 orang pekerja pada sisa waktu yang ada.`,
        },
      ],
      kunci: { s1: 'Benar', s2: 'Salah', s3: 'Benar' },
      pembahasan: r`Mari kita hitung bertahap menggunakan konsep **orang-hari**:
- Beban total $= 16 \times 45 = 720\text{ orang-hari}$.
- Pekerjaan selesai dalam 15 hari pertama $= 16 \times 15 = 240\text{ orang-hari}$.
- **Sisa beban kerja** $= 720 - 240 = 480\text{ orang-hari}$ $\rightarrow$ **Pernyataan 1 Benar**.
- **Sisa hari efektif** $= 45 - 15 - 6 = 24\text{ hari}$ (bukan 30 hari) $\rightarrow$ **Pernyataan 2 Salah**.
- Pekerja yang dibutuhkan selama 24 hari terakhir $= \frac{480}{24} = 20\text{ orang}$, sehingga perlu tambahan $20 - 16 = 4\text{ orang}$ $\rightarrow$ **Pernyataan 3 Benar**.`,
    },
    {
      id: 's7',
      nomor: 7,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Perbandingan dan sifat-sifat bilangan (Notasi Ilmiah)',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Menghitung',
      bentuk: 'pg',
      grup: {
        kode: 'GRUP-1',
        judul: 'Stimulus Soal Nomor 5–7: Proyek Renovasi Perpustakaan Sekolah',
        wacana: r`Panitia pembangunan SMP Tunas Bangsa merencanakan renovasi ruang perpustakaan serta pengadaan paket ensiklopedia baru. Berdasarkan perhitungan awal, seluruh pekerjaan fisik renovasi dapat diselesaikan tepat dalam waktu **45 hari** oleh **16 orang pekerja** dengan kecepatan kerja tiap pekerja dianggap sama.`,
      },
      pertanyaan: r`Setelah renovasi usai, sekolah menyiapkan anggaran pengadaan buku sebesar $\text{Rp}3,6 \times 10^7$. Jika harga satu paket buku ensiklopedia sains adalah $\text{Rp}4,5 \times 10^5$, banyak paket ensiklopedia yang dapat dibeli apabila seluruh anggaran tersebut digunakan adalah ....`,
      opsi: [
        { id: 'A', teks: r`$8\text{ paket}$` },
        { id: 'B', teks: r`$75\text{ paket}$` },
        { id: 'C', teks: r`$80\text{ paket}$` },
        { id: 'D', teks: r`$800\text{ paket}$` },
      ],
      kunci: 'C',
      pembahasan: r`Gunakan sifat pembagian bilangan berpangkat berbasis $10$:
$$\text{Banyak paket} = \frac{3,6 \times 10^7}{4,5 \times 10^5} = \frac{3,6}{4,5} \times 10^{7-5} = 0,8 \times 10^2 = 80\text{ paket.}$$`,
    },
    {
      id: 's8',
      nomor: 8,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Rasio (laju perubahan & alur waktu)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: {
        kode: 'GRUP-2',
        judul: 'Stimulus Soal Nomor 8–9: Alur Pemeriksaan Kesehatan UKS',
        wacana: r`UKS SMP Nusantara mengadakan pemeriksaan kesehatan dengan **3 pos berurutan**:
• **Pos 1 (Registrasi & Antropometri):** durasi 4 menit per siswa
• **Pos 2 (Pemeriksaan Mata & Gigi):** durasi 10 menit per siswa
• **Pos 3 (Konsultasi Dokter):** durasi 6 menit per siswa

Setiap pos hanya dapat melayani **1 siswa** pada satu waktu. Jika pos berikutnya masih terisi siswa sebelumnya, siswa yang baru selesai harus menunggu di kursi tunggu.`,
      },
      pertanyaan: r`Dinda tiba pertama kali tepat pukul **08.00** saat semua pos kosong dan langsung dilayani di Pos 1. Rafi tiba pukul **08.02** tepat di urutan kedua setelah Dinda. Pada pukul berapakah **Rafi selesai** menjalani seluruh pemeriksaan hingga keluar dari Pos 3?`,
      opsi: [
        { id: 'A', teks: r`08.22` },
        { id: 'B', teks: r`08.26` },
        { id: 'C', teks: r`08.30` },
        { id: 'D', teks: r`08.34` },
      ],
      kunci: 'C',
      pembahasan: r`Susun jadwal waktu untuk Dinda dan Rafi:
- **Dinda:** Pos 1 (08.00–08.04) $\rightarrow$ Pos 2 (08.04–08.14) $\rightarrow$ Pos 3 (08.14–08.20).
- **Rafi:**
  - Tiba pukul 08.02, menunggu Pos 1 kosong hingga 08.04.
  - Pos 1: 08.04–08.08. Saat 08.08, Pos 2 masih dipakai Dinda sampai 08.14 (Rafi menunggu 6 menit).
  - Pos 2: Rafi masuk 08.14–08.24 (saat 08.24, Pos 3 sudah kosong karena Dinda selesai pukul 08.20).
  - Pos 3: 08.24–08.30.

Jadi Rafi selesai seluruh pemeriksaan tepat pukul **08.30**.`,
    },
    {
      id: 's9',
      nomor: 9,
      elemenId: 'bilangan',
      elemen: 'Bilangan',
      subElemen: 'Rasio (laju perubahan & alur waktu)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menyimpulkan',
      bentuk: 'kategori',
      grup: {
        kode: 'GRUP-2',
        judul: 'Stimulus Soal Nomor 8–9: Alur Pemeriksaan Kesehatan UKS',
        wacana: r`UKS SMP Nusantara mengadakan pemeriksaan kesehatan dengan **3 pos berurutan**:
• **Pos 1 (Registrasi & Antropometri):** durasi 4 menit per siswa
• **Pos 2 (Pemeriksaan Mata & Gigi):** durasi 10 menit per siswa
• **Pos 3 (Konsultasi Dokter):** durasi 6 menit per siswa

Setiap pos hanya dapat melayani **1 siswa** pada satu waktu. Jika pos berikutnya masih terisi siswa sebelumnya, siswa yang baru selesai harus menunggu di kursi tunggu.`,
      },
      pertanyaan: r`Berdasarkan jadwal kedatangan Dinda (pukul 08.00) dan Rafi (pukul 08.02) pada kasus sebelumnya, tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        {
          id: 's1',
          teks: r`Dinda menghabiskan total waktu 20 menit sejak mulai registrasi hingga selesai konsultasi dokter.`,
        },
        {
          id: 's2',
          teks: r`Setelah selesai dari Pos 1, Rafi harus menunggu selama 6 menit sebelum dapat masuk ke Pos 2.`,
        },
        {
          id: 's3',
          teks: r`Rafi juga harus menunggu di kursi tunggu sebelum masuk ke Pos 3 karena Dinda belum selesai konsultasi.`,
        },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`Evaluasi berdasarkan garis waktu:
1. Dinda tidak pernah antre: $4 + 10 + 6 = 20\text{ menit}$ (08.00 s.d. 08.20) $\rightarrow$ **Benar**.
2. Rafi selesai Pos 1 pukul 08.08, sedangkan Pos 2 baru kosong pukul 08.14, sehingga menunggu $14 - 8 = 6\text{ menit}$ $\rightarrow$ **Benar**.
3. Rafi selesai Pos 2 pukul 08.24, sedangkan Dinda sudah meninggalkan Pos 3 sejak pukul 08.20, sehingga Rafi langsung masuk tanpa menunggu $\rightarrow$ **Salah**.`,
    },
    {
      id: 's10',
      nomor: 10,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Bentuk aljabar dan sifat-sifat operasinya',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Menghitung',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Bentuk paling sederhana dari ekspresi aljabar berikut:
$$(2x - 3)(4 + y) + (2x - 3)(1 - y)$$
adalah ....`,
      opsi: [
        { id: 'A', teks: r`$10x - 15$` },
        { id: 'B', teks: r`$10x - 3$` },
        { id: 'C', teks: r`$6x - 9 + 2xy$` },
        { id: 'D', teks: r`$4x - 6y + 5$` },
      ],
      kunci: 'A',
      pembahasan: r`Gunakan sifat distributif dengan menarik faktor persekutuan $(2x - 3)$:
$$(2x - 3)\big[(4 + y) + (1 - y)\big] = (2x - 3)(5) = 10x - 15.$$`,
    },
    {
      id: 's11',
      nomor: 11,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Pertidaksamaan linear satu variabel',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Tempat wisata menyediakan penyewaan sepeda listrik dengan tarif dasar **Rp10.000,00** ditambah biaya pemakaian **Rp3.500,00 per jam** (dihitung bulat dalam jam penuh). Nabila memiliki anggaran **paling banyak Rp35.000,00** untuk menyewa satu sepeda listrik. Jika $t$ menyatakan durasi sewa dalam jam ($t$ bilangan asli), pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Permasalahan tersebut dapat dimodelkan dengan pertidaksamaan $3.500t + 10.000 \le 35.000$.` },
        { id: 'p2', teks: r`Durasi penyewaan maksimum yang dapat dipilih Nabila adalah 7 jam.` },
        { id: 'p3', teks: r`Jika menyewa selama durasi maksimum tersebut, Nabila masih memiliki sisa uang Rp500,00.` },
        { id: 'p4', teks: r`Anggaran Nabila masih mencukupi untuk menyewa sepeda listrik selama 8 jam.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Biaya total untuk $t$ jam adalah $3.500t + 10.000$. Karena anggaran paling banyak $\text{Rp}35.000,00$, modelnya $3.500t + 10.000 \le 35.000$ (**Pernyataan 1 benar**).
2. Selesaikan pertidaksamaan: $3.500t \le 25.000 \Rightarrow t \le \frac{250}{35} = 7\frac{1}{7}$. Karena $t$ bilangan asli, durasi maksimum adalah $7\text{ jam}$ (**Pernyataan 2 benar**, **Pernyataan 4 salah**).
3. Biaya 7 jam $= 3.500(7) + 10.000 = \text{Rp}34.500,00$, sehingga sisa uang $= \text{Rp}35.000,00 - \text{Rp}34.500,00 = \text{Rp}500,00$ (**Pernyataan 3 benar**).`,
    },
    {
      id: 's12',
      nomor: 12,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Sistem persamaan linear dua variabel (SPLDV)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'kategori',
      grup: null,
      pertanyaan: r`Diketahui $p$ dan $q$ adalah bilangan real sehingga sistem persamaan linear dua variabel:
$$\begin{cases} px + 3y = 5 \\ 2x - qy = 12 \end{cases}$$
mempunyai penyelesaian $(x, y) = (4, -1)$. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Nilai $p$ merupakan bilangan prima genap.` },
        { id: 's2', teks: r`Nilai $q$ lebih kecil daripada nilai $p$.` },
        { id: 's3', teks: r`Nilai dari $3p + 2q$ sama dengan $14$.` },
      ],
      kunci: { s1: 'Benar', s2: 'Salah', s3: 'Benar' },
      pembahasan: r`Substitusikan $x = 4$ dan $y = -1$ ke masing-masing persamaan:
- Persamaan pertama: $p(4) + 3(-1) = 5 \Rightarrow 4p - 3 = 5 \Rightarrow 4p = 8 \Rightarrow p = 2$.
- Persamaan kedua: $2(4) - q(-1) = 12 \Rightarrow 8 + q = 12 \Rightarrow q = 4$.

Evaluasi pernyataan:
1. $p = 2$ adalah satu-satunya bilangan prima genap $\rightarrow$ **Benar**.
2. $q = 4$ sedangkan $p = 2$, sehingga $q > p$ $\rightarrow$ **Salah**.
3. $3p + 2q = 3(2) + 2(4) = 6 + 8 = 14$ $\rightarrow$ **Benar**.`,
    },
    {
      id: 's13',
      nomor: 13,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Barisan dan deret berhingga bilangan',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Seorang pengrajin memotong sebatang bambu utuh menjadi **8 ruas**. Panjang ruas terpendek adalah **18 cm**, dan setiap ruas berikutnya selalu **4 cm lebih panjang** daripada ruas sebelumnya. Jika tebal mata gergaji diabaikan, panjang total bambu semula sebelum dipotong adalah ....`,
      opsi: [
        { id: 'A', teks: r`$224\text{ cm}$` },
        { id: 'B', teks: r`$240\text{ cm}$` },
        { id: 'C', teks: r`$256\text{ cm}$` },
        { id: 'D', teks: r`$272\text{ cm}$` },
      ],
      kunci: 'C',
      pembahasan: r`Ukuran potongan membentuk deret aritmetika dengan suku pertama $a = 18$, beda $b = 4$, dan banyak suku $n = 8$:
1. Ruas terpanjang ($U_8$) $= a + 7b = 18 + 7(4) = 18 + 28 = 46\text{ cm}$.
2. Panjang bambu semula ($S_8$) $= \frac{8}{2}(a + U_8) = 4 \times (18 + 46) = 4 \times 64 = 256\text{ cm}$.`,
    },
    {
      id: 's14',
      nomor: 14,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Keliling dan luas bangun datar gabungan',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Mengevaluasi',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Dinding latar panggung berbentuk gabungan **persegi panjang** (lebar $8\text{ m}$ dan tinggi $4\text{ m}$) dengan **segitiga** tepat di atasnya (alas $8\text{ m}$ dan tinggi $3\text{ m}$). Seluruh permukaan depan dinding akan dicat satu lapis. Tersedia 4 merek cat dengan rincian:
• **Merek A:** daya sebar $6\text{ m}^2/\text{kg}$, dijual dalam kaleng $5\text{ kg}$
• **Merek B:** daya sebar $7\text{ m}^2/\text{kg}$, dijual dalam kaleng $4\text{ kg}$
• **Merek C:** daya sebar $8\text{ m}^2/\text{kg}$, dijual dalam kaleng $3\text{ kg}$
• **Merek D:** daya sebar $9\text{ m}^2/\text{kg}$, dijual dalam kaleng $3\text{ kg}$

Agar seluruh dinding tertutup cat dan **sisa cat dalam kaleng (dalam kg) paling sedikit**, merek apa yang sebaiknya dipilih?`,
      opsi: [
        { id: 'A', teks: r`Merek A` },
        { id: 'B', teks: r`Merek B` },
        { id: 'C', teks: r`Merek C` },
        { id: 'D', teks: r`Merek D` },
      ],
      kunci: 'C',
      pembahasan: r`1. Hitung luas total dinding:
$$L = L_{\text{persegi panjang}} + L_{\text{segitiga}} = (8 \times 4) + \left(\frac{1}{2} \times 8 \times 3\right) = 32 + 12 = 44\text{ m}^2.$$
2. Evaluasi pembelian kaleng utuh minimum tiap merek untuk menutupi $44\text{ m}^2$:
- **Merek A** ($30\text{ m}^2$/kaleng): butuh 2 kaleng ($10\text{ kg}$), terpakai $\frac{44}{6} = 7\frac{1}{3}\text{ kg} \Rightarrow$ sisa $2\frac{2}{3}\text{ kg}$.
- **Merek B** ($28\text{ m}^2$/kaleng): butuh 2 kaleng ($8\text{ kg}$), terpakai $\frac{44}{7} = 6\frac{2}{7}\text{ kg} \Rightarrow$ sisa $1\frac{5}{7}\text{ kg}$.
- **Merek C** ($24\text{ m}^2$/kaleng): butuh 2 kaleng ($6\text{ kg}$), terpakai $\frac{44}{8} = 5,5\text{ kg} \Rightarrow$ **sisa hanya $0,5\text{ kg}$**.
- **Merek D** ($27\text{ m}^2$/kaleng): butuh 2 kaleng ($6\text{ kg}$), terpakai $\frac{44}{9} = 4\frac{8}{9}\text{ kg} \Rightarrow$ sisa $1\frac{1}{9}\text{ kg}$.

Sisa cat paling sedikit diperoleh jika memilih **Merek C**.`,
    },
    {
      id: 's15',
      nomor: 15,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Transformasi tunggal pada bidang koordinat',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Titik $A(3, -5)$ ditranslasikan oleh $T = (-5, 7)$ menghasilkan bayangan $A'$. Apabila posisi titik $A'$ tersebut ingin dicapai langsung dari titik $P(-2, -2)$ menggunakan **satu kali rotasi** berpusat di titik asal $O(0, 0)$, rotasi manakah yang tepat?`,
      opsi: [
        { id: 'A', teks: r`Rotasi $90^\circ$ berlawanan arah jarum jam dengan pusat $O(0,0)$` },
        { id: 'B', teks: r`Rotasi $90^\circ$ searah jarum jam dengan pusat $O(0,0)$` },
        { id: 'C', teks: r`Rotasi $180^\circ$ dengan pusat $O(0,0)$` },
        { id: 'D', teks: r`Rotasi $270^\circ$ searah jarum jam dengan pusat $O(0,0)$` },
      ],
      kunci: 'B',
      pembahasan: r`1. Tentukan koordinat $A'$ hasil translasi $A(3, -5)$ oleh $T(-5, 7)$:
$$A' = (3 + (-5),\; -5 + 7) = (-2, 2).$$
2. Kita mencari rotasi berpusat di $O(0,0)$ yang memetakan $P(-2, -2) \to A'(-2, 2)$.
- Rumus rotasi $90^\circ$ searah jarum jam ($-90^\circ$) adalah $(x, y) \to (y, -x)$.
- Uji pada $P(-2, -2)$: bayangannya $(-2, -(-2)) = (-2, 2) = A'$. Cocok!`,
    },
    {
      id: 's16',
      nomor: 16,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Peluang dan frekuensi relatif kejadian tunggal',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menyimpulkan',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Tim robotik SMP menguji keandalan sensor garis pada lintasan lomba dalam dua sesi pengujian:
• **Sesi I:** dilakukan $120$ kali deteksi, tercatat **$18$ kali gagal**.
• **Sesi II:** dilakukan $80$ kali deteksi, tercatat **$6$ kali gagal**.

Berdasarkan gabungan data pengujian tersebut, pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Frekuensi relatif kegagalan sensor dari gabungan kedua sesi adalah $0,12$.` },
        { id: 'p2', teks: r`Frekuensi relatif kegagalan pada Sesi II lebih rendah dibandingkan pada Sesi I.` },
        { id: 'p3', teks: r`Jika dilakukan $500$ pengujian tambahan pada kondisi serupa, diperkirakan sensor gagal sekitar $60$ kali.` },
        { id: 'p4', teks: r`Peluang empiris sensor berhasil mendeteksi garis dengan benar adalah $0,82$.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Total pengujian $= 120 + 80 = 200$ kali, dan total gagal $= 18 + 6 = 24$ kali.
   Frekuensi relatif gagal gabungan $= \frac{24}{200} = 0,12$ (**Pernyataan 1 benar**).
2. Bandingkan tiap sesi: Sesi I $= \frac{18}{120} = 0,15$; Sesi II $= \frac{6}{80} = 0,075$. Karena $0,075 < 0,15$, Sesi II lebih rendah tingkat kegagalannya (**Pernyataan 2 benar**).
3. Taksiran gagal untuk $500$ uji tambahan $= 0,12 \times 500 = 60$ kali (**Pernyataan 3 benar**).
4. Peluang empiris berhasil $= 1 - 0,12 = 0,88$ (bukan $0,82$, sehingga **Pernyataan 4 salah**).`,
    },
    {
      id: 's17',
      nomor: 17,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Relasi dan fungsi (domain, kodomain, range)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memodelkan',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Sebuah bengkel cetak 3D menentukan biaya cetak komponen robotik mengikuti fungsi linear $f(x) = ax + b$ (dalam rupiah), dengan $x$ menyatakan berat filamen dalam gram. Diketahui biaya cetak untuk filamen **$20\text{ gram}$** adalah **Rp23.000,00**, sedangkan untuk **$50\text{ gram}$** adalah **Rp44.000,00**. Berapakah biaya cetak untuk komponen dengan berat filamen **$35\text{ gram}$**?`,
      opsi: [
        { id: 'A', teks: r`Rp31.500,00` },
        { id: 'B', teks: r`Rp33.500,00` },
        { id: 'C', teks: r`Rp35.000,00` },
        { id: 'D', teks: r`Rp36.500,00` },
      ],
      kunci: 'B',
      pembahasan: r`Susun dua persamaan dari $f(x) = ax + b$:
1. $f(20) = 20a + b = 23.000$ dan $f(50) = 50a + b = 44.000$.
2. Kurangkan kedua persamaan: $30a = 21.000 \Rightarrow a = 700$.
3. Substitusikan ke persamaan pertama: $20(700) + b = 23.000 \Rightarrow b = 9.000$, sehingga $f(x) = 700x + 9.000$.
4. Untuk $x = 35$: $f(35) = 700(35) + 9.000 = 24.500 + 9.000 = \text{Rp}33.500,00$.`,
    },
    {
      id: 's18',
      nomor: 18,
      elemenId: 'aljabar',
      elemen: 'Aljabar',
      subElemen: 'Barisan dan deret berhingga bilangan',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'kategori',
      grup: null,
      pertanyaan: r`Di sebuah aula sekolah, kursi penonton ditata rapi dalam **10 baris** dari depan ke belakang. Baris ke-1 memuat **14 kursi**, baris ke-2 memuat **18 kursi**, baris ke-3 memuat **22 kursi**, dan seterusnya dengan pertambahan tetap pada setiap baris berikutnya. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Banyak kursi pada baris ke-6 adalah 34 kursi.` },
        { id: 's2', teks: r`Baris paling belakang (baris ke-10) memuat tepat 54 kursi.` },
        { id: 's3', teks: r`Kapasitas total seluruh kursi di dalam aula tersebut adalah 320 kursi.` },
      ],
      kunci: { s1: 'Benar', s2: 'Salah', s3: 'Benar' },
      pembahasan: r`Susunan kursi membentuk barisan aritmetika dengan $a = 14$, $b = 4$, dan $n = 10$:
1. $U_6 = a + 5b = 14 + 5(4) = 14 + 20 = 34$ kursi $\rightarrow$ **Pernyataan 1 Benar**.
2. $U_{10} = a + 9b = 14 + 9(4) = 14 + 36 = 50$ kursi (bukan 54) $\rightarrow$ **Pernyataan 2 Salah**.
3. $S_{10} = \frac{10}{2}(a + U_{10}) = 5 \times (14 + 50) = 5 \times 64 = 320$ kursi $\rightarrow$ **Pernyataan 3 Benar**.`,
    },
    {
      id: 's19',
      nomor: 19,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Hubungan antar-sudut pada garis sejajar & segitiga',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengidentifikasi',
      bentuk: 'kategori',
      grup: null,
      visualSvg: SVG_SUDUT_SEJAJAR,
      pertanyaan: r`Perhatikan sketsa rangka jembatan pada gambar di atas! Garis $k$ sejajar dengan garis $m$ ($k \parallel m$). Titik $D, A, E$ segaris pada garis $k$, sedangkan sisi $BC$ terletak pada garis $m$. Diketahui $\angle DAB = 52^\circ$ dan $\angle EAC = 64^\circ$. Tentukan **Benar** atau **Salah** untuk setiap pernyataan berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Besar $\angle ABC = 52^\circ$ karena merupakan sudut dalam berseberangan dengan $\angle DAB$.` },
        { id: 's2', teks: r`Besar sudut puncak $\angle BAC$ di dalam segitiga adalah $74^\circ$.` },
        { id: 's3', teks: r`Segitiga $ABC$ merupakan segitiga sama kaki karena memiliki dua sudut yang sama besar.` },
      ],
      kunci: { s1: 'Benar', s2: 'Salah', s3: 'Benar' },
      pembahasan: r`Gunakan sifat garis sejajar ($k \parallel m$) dan sudut berpelurus:
1. $\angle ABC$ dan $\angle DAB$ adalah pasangan sudut dalam berseberangan, sehingga $\angle ABC = 52^\circ$ $\rightarrow$ **Pernyataan 1 Benar**.
2. Demikian pula $\angle ACB = \angle EAC = 64^\circ$ (dalam berseberangan). Karena $\angle DAB + \angle BAC + \angle EAC = 180^\circ$, maka $\angle BAC = 180^\circ - 52^\circ - 64^\circ = 64^\circ$ (bukan $74^\circ$) $\rightarrow$ **Pernyataan 2 Salah**.
3. Karena $\angle BAC = \angle ACB = 64^\circ$, dua sisi di hadapannya sama panjang ($BC = AB$), sehingga $\triangle ABC$ adalah segitiga sama kaki $\rightarrow$ **Pernyataan 3 Benar**.`,
    },
    {
      id: 's20',
      nomor: 20,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Teorema Pythagoras & kesebangunan bangun datar',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Mengaplikasikan',
      bentuk: 'pg',
      grup: null,
      visualSvg: SVG_PYTHAGORAS_TIANG,
      pertanyaan: r`Pada suatu pagi, sebatang tiang bendera berdiri tegak lurus terhadap tanah datar dan menghasilkan bayangan sepanjang **$9\text{ m}$**. Pada waktu yang sama, seorang siswa setinggi **$1,6\text{ m}$** berdiri di dekatnya dengan panjang bayangan **$1,2\text{ m}$**. Jika seutas tali kawat baja ditarik lurus dari **puncak tiang bendera** menuju **ujung bayangan tiang di tanah**, berapakah panjang tali kawat baja tersebut?`,
      opsi: [
        { id: 'A', teks: r`$12\text{ m}$` },
        { id: 'B', teks: r`$14\text{ m}$` },
        { id: 'C', teks: r`$15\text{ m}$` },
        { id: 'D', teks: r`$18\text{ m}$` },
      ],
      kunci: 'C',
      pembahasan: r`1. Gunakan **kesebangunan segitiga** sinar matahari untuk mencari tinggi tiang ($t$):
$$\frac{t}{9} = \frac{1,6}{1,2} = \frac{4}{3} \Rightarrow t = \frac{4}{3} \times 9 = 12\text{ m}.$$
2. Panjang tali kawat baja adalah sisi miring segitiga siku-siku dengan sisi tegak $12\text{ m}$ dan alas $9\text{ m}$. Dengan **Teorema Pythagoras**:
$$L = \sqrt{12^2 + 9^2} = \sqrt{144 + 81} = \sqrt{225} = 15\text{ m}.$$`,
    },
    {
      id: 's21',
      nomor: 21,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Jaring-jaring bangun ruang (prisma, tabung, limas, kerucut)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Memecahkan masalah',
      bentuk: 'pg',
      grup: null,
      visualSvg: SVG_JARING_PRISMA,
      pertanyaan: r`Sebuah usaha rumahan memproduksi kotak makanan berbentuk **prisma segitiga siku-siku** (sisi alas $6\text{ cm}, 8\text{ cm}, 10\text{ cm}$ dan panjang kotak $13\text{ cm}$). Agar mudah dipotong mesin tanpa menyambung bagian, setiap jaring-jaring utuh dicetak dalam satu petak persegi panjang berukuran **$24\text{ cm} \times 25\text{ cm}$** seperti ilustrasi di atas. Jika tersedia selembar karton berukuran **$50\text{ cm} \times 100\text{ cm}$**, banyak kemasan maksimum yang dapat dibuat dari lembaran karton tersebut adalah ....`,
      opsi: [
        { id: 'A', teks: r`$6\text{ kemasan}$` },
        { id: 'B', teks: r`$8\text{ kemasan}$` },
        { id: 'C', teks: r`$10\text{ kemasan}$` },
        { id: 'D', teks: r`$13\text{ kemasan}$` },
      ],
      kunci: 'B',
      pembahasan: r`Perhatikan bahwa jaring-jaring tidak boleh dipotong terpisah, sehingga kita menyusun petak utuh $24\text{ cm} \times 25\text{ cm}$ di atas karton $50\text{ cm} \times 100\text{ cm}$:
- **Posisi 1:** sisi $25\text{ cm}$ sejajar sisi $50\text{ cm}$ ($\frac{50}{25} = 2$ baris) dan sisi $24\text{ cm}$ sejajar sisi $100\text{ cm}$ ($\lfloor\frac{100}{24}\rfloor = 4$ kolom, sisa pinggir $4\text{ cm}$) $\Rightarrow 2 \times 4 = 8$ kemasan.
- **Posisi 2:** sisi $24\text{ cm}$ sejajar sisi $50\text{ cm}$ ($\lfloor\frac{50}{24}\rfloor = 2$ baris) dan sisi $25\text{ cm}$ sejajar sisi $100\text{ cm}$ ($\frac{100}{25} = 4$ kolom) $\Rightarrow 2 \times 4 = 8$ kemasan.

*(Catatan: membagi luas karton $5.000\text{ cm}^2$ dengan luas permukaan $360\text{ cm}^2$ menghasilkan $13$, tetapi itu keliru karena mengabaikan bentuk utuh jaring-jaring.)* Jadi maksimumnya adalah **8 kemasan**.`,
    },
    {
      id: 's22',
      nomor: 22,
      elemenId: 'geometri',
      elemen: 'Geometri dan Pengukuran',
      subElemen: 'Volume bangun ruang (prisma, limas, dan bola)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menganalisis',
      bentuk: 'mcma',
      grup: null,
      pertanyaan: r`Sebuah bak penampungan air berbentuk **balok (prisma segi empat)** berukuran panjang $120\text{ cm}$, lebar $80\text{ cm}$, dan tinggi $75\text{ cm}$ saat ini terisi air setinggi $\frac{2}{3}$ bagian dari tinggi bak. Diketahui $1\text{ liter} = 1.000\text{ cm}^3$. Pilih semua pernyataan yang **benar**!`,
      opsi: [
        { id: 'p1', teks: r`Volume air yang sudah berada di dalam bak adalah $480\text{ liter}$.` },
        { id: 'p2', teks: r`Untuk mengisi sisa ruang kosong bak hingga penuh memakai wadah berbentuk **limas persegi** (alas $40\text{ cm} \times 40\text{ cm}$, tinggi $30\text{ cm}$), diperlukan tepat $15$ kali tuangan penuh.` },
        { id: 'p3', teks: r`Jika sebuah **bola pejal** berjari-jari $21\text{ cm}$ ($\pi = \frac{22}{7}$) ditenggelamkan seluruhnya ke dalam bak tersebut, tinggi permukaan air akan naik lebih dari $4\text{ cm}$.` },
        { id: 'p4', teks: r`Kapasitas volume penuh bak penampungan tersebut adalah $640\text{ liter}$.` },
      ],
      kunci: ['p1', 'p2', 'p3'],
      pembahasan: r`1. Volume penuh bak $= 120 \times 80 \times 75 = 720.000\text{ cm}^3 = 720\text{ liter}$ (**Pernyataan 4 salah**).
2. Volume air saat ini ($\frac{2}{3}$ bagian) $= \frac{2}{3} \times 720 = 480\text{ liter}$ (**Pernyataan 1 benar**), sehingga ruang kosong $= 720 - 480 = 240\text{ liter}$.
3. Volume 1 wadah limas $= \frac{1}{3} \times 40 \times 40 \times 30 = 16.000\text{ cm}^3 = 16\text{ liter}$. Banyak tuangan $= \frac{240}{16} = 15$ kali (**Pernyataan 2 benar**).
4. Volume bola pejal $= \frac{4}{3} \times \frac{22}{7} \times 21^3 = 4 \times 22 \times 441 = 38.808\text{ cm}^3$. Kenaikan tinggi air $= \frac{38.808}{120 \times 80} = \frac{38.808}{9.600} \approx 4,04\text{ cm} > 4\text{ cm}$ (**Pernyataan 3 benar**).`,
    },
    {
      id: 's23',
      nomor: 23,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Penyajian dan penginterpretasian data',
      level: 'L1',
      levelNama: 'Pengetahuan dan Pemahaman',
      prosesBerpikir: 'Memahami informasi',
      bentuk: 'pg',
      grup: {
        kode: 'GRUP-3',
        judul: 'Stimulus Soal Nomor 23–24: Penjualan Buku Tulis Koperasi SMP Cendekia',
        wacana: r`Pengurus Koperasi SMP Cendekia merekap jumlah **buku tulis yang terjual setiap hari** selama satu pekan sekolah (Senin s.d. Sabtu) ke dalam diagram batang berikut:`,
        visualSvg: SVG_DIAGRAM_KOPERASI,
      },
      pertanyaan: r`Berdasarkan diagram batang penjualan buku tulis Koperasi SMP Cendekia selama 6 hari tersebut, pernyataan manakah yang **tepat**?`,
      opsi: [
        { id: 'A', teks: r`Jumlah penjualan buku tulis selalu mengalami kenaikan dari hari Senin hingga hari Jumat.` },
        { id: 'B', teks: r`Kenaikan penjualan harian tertinggi terjadi dari hari Kamis ke hari Jumat.` },
        { id: 'C', teks: r`Total seluruh buku tulis yang terjual selama enam hari tersebut adalah 180 buku.` },
        { id: 'D', teks: r`Selisih penjualan antara hari Senin dan hari Jumat kurang dari 10 buku.` },
      ],
      kunci: 'C',
      pembahasan: r`Periksa masing-masing pilihan berdasarkan data (Senin 24, Selasa 30, Rabu 42, Kamis 28, Jumat 36, Sabtu 20):
- **A salah:** pada hari Kamis penjualan turun dari $42$ menjadi $28$.
- **B salah:** kenaikan Kamis $\to$ Jumat sebesar $+8$, lebih kecil daripada Selasa $\to$ Rabu yang naik sebesar $+12$.
- **C benar:** total $= 24 + 30 + 42 + 28 + 36 + 20 = 180$ buku.
- **D salah:** selisih Jumat dan Senin $= 36 - 24 = 12$ buku (lebih dari $10$).`,
    },
    {
      id: 's24',
      nomor: 24,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Rerata (mean), median, modus, dan jangkauan (range)',
      level: 'L3',
      levelNama: 'Penalaran',
      prosesBerpikir: 'Menyimpulkan',
      bentuk: 'kategori',
      grup: {
        kode: 'GRUP-3',
        judul: 'Stimulus Soal Nomor 23–24: Penjualan Buku Tulis Koperasi SMP Cendekia',
        wacana: r`Pengurus Koperasi SMP Cendekia merekap jumlah **buku tulis yang terjual setiap hari** selama satu pekan sekolah (Senin s.d. Sabtu) ke dalam diagram batang berikut:`,
        visualSvg: SVG_DIAGRAM_KOPERASI,
      },
      pertanyaan: r`Berdasarkan data penjualan buku tulis selama 6 hari pada diagram di atas, tentukan **Benar** atau **Salah** untuk setiap pernyataan statistik berikut!`,
      pernyataan: [
        { id: 's1', teks: r`Rata-rata (mean) penjualan buku tulis per hari selama enam hari tersebut adalah 30 buku.` },
        { id: 's2', teks: r`Nilai tengah (median) data penjualan harian tersebut adalah 29 buku.` },
        { id: 's3', teks: r`Jangkauan (range) penjualan selama enam hari tersebut adalah 24 buku.` },
      ],
      kunci: { s1: 'Benar', s2: 'Benar', s3: 'Salah' },
      pembahasan: r`Urutkan data dari terkecil ke terbesar terlebih dahulu: $20,\; 24,\; 28,\; 30,\; 36,\; 42$ ($n = 6$):
1. **Rata-rata (mean):** $\bar{x} = \frac{180}{6} = 30$ buku $\rightarrow$ **Pernyataan 1 Benar**.
2. **Median:** rata-rata data ke-3 dan ke-4 yaitu $\frac{28 + 30}{2} = 29$ buku $\rightarrow$ **Pernyataan 2 Benar**.
3. **Jangkauan (range):** $x_{\text{maks}} - x_{\text{min}} = 42 - 20 = 22$ buku (bukan 24) $\rightarrow$ **Pernyataan 3 Salah**.`,
    },
    {
      id: 's25',
      nomor: 25,
      elemenId: 'data-peluang',
      elemen: 'Data dan Peluang',
      subElemen: 'Penentuan dan penaksiran rerata (mean)',
      level: 'L2',
      levelNama: 'Aplikasi',
      prosesBerpikir: 'Memecahkan masalah',
      bentuk: 'pg',
      grup: null,
      pertanyaan: r`Seorang petani buah mengelompokkan apel panen berdasarkan ukuran dengan berat rata-rata: **apel kecil $110\text{ g}$**, **apel sedang $140\text{ g}$**, dan **apel besar $170\text{ g}$**. Setiap keranjang wajib berisi tepat **10 buah apel** dengan rata-rata berat per apel tepat **$140\text{ g}$**. Jika sebuah keranjang sudah terisi **1 apel besar, 5 apel sedang, dan 2 apel kecil**, maka **2 buah apel tambahan** yang harus dipilih agar sesuai ketentuan adalah ....`,
      opsi: [
        { id: 'A', teks: r`2 apel sedang` },
        { id: 'B', teks: r`2 apel besar` },
        { id: 'C', teks: r`1 apel besar dan 1 apel kecil` },
        { id: 'D', teks: r`1 apel besar dan 1 apel sedang` },
      ],
      kunci: 'D',
      pembahasan: r`1. Target berat total untuk $10$ apel $= 10 \times 140\text{ g} = 1.400\text{ g}$.
2. Berat $8$ apel yang sudah ada $= 1(170) + 5(140) + 2(110) = 170 + 700 + 220 = 1.090\text{ g}$.
3. Kekurangan berat untuk $2$ apel tambahan $= 1.400 - 1.090 = 310\text{ g}$.
4. Kombinasi $2$ apel yang beratnya $310\text{ g}$ adalah **1 apel besar ($170\text{ g}$) dan 1 apel sedang ($140\text{ g}$)** ($170 + 140 = 310\text{ g}$).`,
    },
  ],
  soalToMateri: {
    s1: 'bil-operasi',
    s2: 'bil-estimasi',
    s3: 'bil-faktorisasi',
    s4: 'bil-rasio',
    s5: 'bil-perbandingan',
    s6: 'bil-perbandingan',
    s7: 'bil-sifat',
    s8: 'bil-rasio',
    s9: 'bil-rasio',
    s10: 'alj-bentuk',
    s11: 'alj-plsv',
    s12: 'alj-plsv',
    s13: 'alj-fungsi-deret',
    s14: 'geo-ringkasan',
    s15: 'geo-ringkasan',
    s16: 'dat-ringkasan',
    s17: 'alj-fungsi-deret',
    s18: 'alj-fungsi-deret',
    s19: 'geo-ringkasan',
    s20: 'geo-ringkasan',
    s21: 'geo-ringkasan',
    s22: 'geo-ringkasan',
    s23: 'dat-ringkasan',
    s24: 'dat-ringkasan',
    s25: 'dat-ringkasan',
  },
};
