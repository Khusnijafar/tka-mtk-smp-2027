// Modul Bahan Materi Persiapan TKA Matematika SMP 2027
// Tahap 2: Elemen Bilangan Real (Lengkap) + Elemen Aljabar (Lengkap + Diagram SVG) + Ringkasan Rumus Geometri & Data-Peluang

const r = String.raw;

const SVG_MATERI_SPLDV = `
<svg class="soal-svg" viewBox="0 0 390 225" role="img" aria-label="Grafik perpotongan dua garis linear SPLDV di titik (3, 2)">
  <!-- Grid tipis -->
  <g stroke="var(--border)" stroke-width="1">
    <line x1="90" y1="24" x2="90" y2="194" />
    <line x1="140" y1="24" x2="140" y2="194" />
    <line x1="190" y1="24" x2="190" y2="194" />
    <line x1="240" y1="24" x2="240" y2="194" />
    <line x1="290" y1="24" x2="290" y2="194" />
    <line x1="40" y1="44" x2="340" y2="44" />
    <line x1="40" y1="84" x2="340" y2="84" />
    <line x1="40" y1="124" x2="340" y2="124" />
    <line x1="40" y1="164" x2="340" y2="164" />
  </g>
  <!-- Sumbu X & Y (origin di x=90, y=164; skala x: 50px/satuan, y: 40px/satuan) -->
  <line x1="36" y1="164" x2="348" y2="164" stroke="var(--ink)" stroke-width="1.8" />
  <line x1="90" y1="18" x2="90" y2="198" stroke="var(--ink)" stroke-width="1.8" />
  <text x="352" y="168" fill="var(--ink)" font-size="12" font-weight="700">x</text>
  <text x="86" y="14" fill="var(--ink)" font-size="12" font-weight="700">y</text>
  <!-- Garis 1: x + y = 5 -> (0,5) tidak muat, pakai (1,4)=(140,4) sampai (5,0)=(340,164) -->
  <line x1="150" y1="12" x2="340" y2="164" stroke="var(--accent)" stroke-width="2.4" />
  <!-- Garis 2: x - y = 1 -> (0,-1)=(90,204) sampai (4.5,3.5)=(315,24) -->
  <line x1="105" y1="192" x2="315" y2="24" stroke="var(--gold)" stroke-width="2.4" />
  <!-- Garis proyeksi titik potong (3,2) = (240, 84) -->
  <line x1="240" y1="84" x2="240" y2="164" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="4 4" />
  <line x1="90" y1="84" x2="240" y2="84" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="4 4" />
  <circle cx="240" cy="84" r="5.5" fill="var(--emerald)" stroke="var(--surface)" stroke-width="2" />
  <!-- Label -->
  <text x="252" y="79" fill="var(--emerald)" font-size="12.5" font-weight="700">Solusi (3, 2)</text>
  <text x="278" y="148" fill="var(--accent)" font-size="11.5" font-weight="700">x + y = 5</text>
  <text x="270" y="37" fill="var(--gold)" font-size="11.5" font-weight="700">x − y = 1</text>
  <text x="236" y="180" fill="var(--ink-muted)" font-size="11">3</text>
  <text x="74" y="88" fill="var(--ink-muted)" font-size="11">2</text>
  <text x="76" y="178" fill="var(--ink-muted)" font-size="11">O</text>
</svg>
`;

const SVG_MATERI_FUNGSI = `
<svg class="soal-svg" viewBox="0 0 410 198" role="img" aria-label="Diagram panah pemetaan fungsi f(x) = 2x + 1 dari Domain A ke Kodomain B">
  <defs>
    <marker id="arrowGold" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1.5 L 9 5 L 0 8.5 z" fill="var(--gold)" />
    </marker>
  </defs>
  <!-- Himpunan A (Domain) -->
  <ellipse cx="95" cy="108" rx="52" ry="70" fill="var(--accent-soft)" stroke="var(--accent)" stroke-width="1.8" />
  <text x="95" y="26" text-anchor="middle" fill="var(--accent)" font-size="12.5" font-weight="700">Domain (A)</text>
  <!-- Himpunan B (Kodomain) -->
  <ellipse cx="305" cy="108" rx="60" ry="74" fill="var(--gold-soft)" stroke="var(--gold)" stroke-width="1.8" />
  <text x="305" y="24" text-anchor="middle" fill="var(--gold)" font-size="12.5" font-weight="700">Kodomain (B)</text>
  <!-- Sub-area Range -->
  <ellipse cx="305" cy="96" rx="44" ry="48" fill="var(--emerald-soft)" stroke="var(--emerald)" stroke-width="1.4" stroke-dasharray="4 3" />
  <text x="305" y="162" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">9 (bukan range)</text>
  <!-- Elemen A -->
  <text x="86" y="75" fill="var(--ink)" font-size="13" font-weight="700">1</text>
  <circle cx="106" cy="70" r="3.5" fill="var(--accent)" />
  <text x="86" y="112" fill="var(--ink)" font-size="13" font-weight="700">2</text>
  <circle cx="106" cy="107" r="3.5" fill="var(--accent)" />
  <text x="86" y="149" fill="var(--ink)" font-size="13" font-weight="700">3</text>
  <circle cx="106" cy="144" r="3.5" fill="var(--accent)" />
  <!-- Elemen B -->
  <circle cx="282" cy="68" r="3.5" fill="var(--emerald)" />
  <text x="294" y="73" fill="var(--ink)" font-size="13" font-weight="700">3</text>
  <circle cx="282" cy="97" r="3.5" fill="var(--emerald)" />
  <text x="294" y="102" fill="var(--ink)" font-size="13" font-weight="700">5</text>
  <circle cx="282" cy="126" r="3.5" fill="var(--emerald)" />
  <text x="294" y="131" fill="var(--ink)" font-size="13" font-weight="700">7</text>
  <!-- Panah pemetaan -->
  <line x1="112" y1="70" x2="274" y2="68" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#arrowGold)" />
  <line x1="112" y1="107" x2="274" y2="97" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#arrowGold)" />
  <line x1="112" y1="144" x2="274" y2="126" stroke="var(--gold)" stroke-width="1.8" marker-end="url(#arrowGold)" />
  <!-- Label aturan fungsi -->
  <rect x="155" y="42" width="90" height="24" rx="12" fill="var(--surface)" stroke="var(--border-strong)" />
  <text x="200" y="58" text-anchor="middle" fill="var(--ink)" font-size="11.5" font-weight="700">f(x) = 2x + 1</text>
  <text x="355" y="99" fill="var(--emerald)" font-size="11" font-weight="700">Range</text>
</svg>
`;

const SVG_MATERI_POLA = `
<svg class="soal-svg" viewBox="0 0 420 150" role="img" aria-label="Pola noktah bilangan segitiga dari U1 sampai U4">
  <!-- Pola 1: 1 titik -->
  <circle cx="48" cy="98" r="6" fill="var(--accent)" />
  <text x="48" y="128" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">U₁ = 1</text>
  <!-- Pola 2: 3 titik -->
  <circle cx="132" cy="78" r="6" fill="var(--accent)" />
  <circle cx="122" cy="98" r="6" fill="var(--gold)" />
  <circle cx="142" cy="98" r="6" fill="var(--gold)" />
  <text x="132" y="128" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">U₂ = 3</text>
  <text x="132" y="143" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(+2)</text>
  <!-- Pola 3: 6 titik -->
  <circle cx="232" cy="58" r="6" fill="var(--accent)" />
  <circle cx="222" cy="78" r="6" fill="var(--accent)" />
  <circle cx="242" cy="78" r="6" fill="var(--accent)" />
  <circle cx="212" cy="98" r="6" fill="var(--gold)" />
  <circle cx="232" cy="98" r="6" fill="var(--gold)" />
  <circle cx="252" cy="98" r="6" fill="var(--gold)" />
  <text x="232" y="128" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">U₃ = 6</text>
  <text x="232" y="143" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(+3)</text>
  <!-- Pola 4: 10 titik -->
  <circle cx="348" cy="38" r="6" fill="var(--accent)" />
  <circle cx="338" cy="58" r="6" fill="var(--accent)" />
  <circle cx="358" cy="58" r="6" fill="var(--accent)" />
  <circle cx="328" cy="78" r="6" fill="var(--accent)" />
  <circle cx="348" cy="78" r="6" fill="var(--accent)" />
  <circle cx="368" cy="78" r="6" fill="var(--accent)" />
  <circle cx="318" cy="98" r="6" fill="var(--gold)" />
  <circle cx="338" cy="98" r="6" fill="var(--gold)" />
  <circle cx="358" cy="98" r="6" fill="var(--gold)" />
  <circle cx="378" cy="98" r="6" fill="var(--gold)" />
  <text x="348" y="128" text-anchor="middle" fill="var(--ink)" font-size="12" font-weight="700">U₄ = 10</text>
  <text x="348" y="143" text-anchor="middle" fill="var(--ink-muted)" font-size="10.5">(+4)</text>
</svg>
`;

export const DAFTAR_MATERI = [
  {
    id: 'bil-sifat',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1A',
    judul: 'Sifat Bilangan Real, Pangkat Bulat, Akar, & Notasi Ilmiah',
    statusModul: 'lengkap',
    estimasiMenit: 15,
    ringkasan:
      'Memahami himpunan bilangan bulat, rasional, irasional, sifat eksponen bulat, penyederhanaan bentuk akar, serta penulisan notasi ilmiah.',
    poinKunci: [
      r`Bilangan **rasional** dapat dinyatakan sebagai pecahan $\frac{a}{b}$ dengan $a, b$ bilangan bulat dan $b \neq 0$ (contoh: $-3$; $0,75$; $0,333\dots$). Bilangan **irasional** desimalnya tak berulang dan tak berhenti (contoh: $\sqrt{2}, \sqrt{5}, \pi$).`,
      r`Sifat pangkat bulat untuk $a \neq 0$: $a^m \times a^n = a^{m+n}$, $\frac{a^m}{a^n} = a^{m-n}$, $(a^m)^n = a^{mn}$, $a^0 = 1$, dan $a^{-n} = \frac{1}{a^n}$.`,
      r`Sifat bentuk akar ($a, b \ge 0$): $\sqrt{a \times b} = \sqrt{a}\times\sqrt{b}$ dan $p\sqrt{a} \pm q\sqrt{a} = (p \pm q)\sqrt{a}$.`,
      r`**Notasi ilmiah (bentuk baku)** ditulis $a \times 10^n$ dengan $1 \le a < 10$ dan $n$ bilangan bulat. Contoh: $0,00042 = 4,2 \times 10^{-4}$ dan $36.000.000 = 3,6 \times 10^7$.`,
    ],
    tipsPenalaran:
      r`Saat mengurutkan pecahan, desimal, persen, dan akar sekaligus: ubah ke bentuk desimal hingga 2 angka di belakang koma atau kuadratkan bilangan positif untuk membandingkan bentuk akar (misalnya membandingkan $3\sqrt{2} = \sqrt{18}$ dengan $2\sqrt{5} = \sqrt{20}$, terlihat jelas $\sqrt{18} < \sqrt{20}$).`,
    contohTerbimbing: {
      soal: r`Urutkan bilangan berikut dari yang terkecil ke terbesar: $\frac{7}{5}$; $1,38$; $145\%$; dan $\sqrt{2}$!`,
      langkah: [
        r`Ubah masing-masing ke pendekatan desimal: $\frac{7}{5} = 1,40$; lalu $1,38$ tetap; $145\% = 1,45$; dan $\sqrt{2} \approx 1,414$.`,
        r`Bandingkan nilai desimalnya: $1,38 < 1,40 < 1,414 < 1,45$.`,
        r`Kembalikan ke bentuk semula: $1,38\;;\;\frac{7}{5}\;;\;\sqrt{2}\;;\;145\%$.`,
      ],
    },
  },
  {
    id: 'bil-operasi',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1B',
    judul: 'Operasi Aritmetika Kontekstual & Promo Jual-Beli',
    statusModul: 'lengkap',
    estimasiMenit: 15,
    ringkasan:
      'Menyelesaikan operasi campuran bilangan bulat/pecahan pada masalah nyata: diskon toko, promo paket barang, untung-rugi, dan perubahan suhu.',
    poinKunci: [
      r`Urutan prioritas operasi: **Tanda Kurung** $\rightarrow$ **Pangkat/Akar** $\rightarrow$ **Kali/Bagi** (kiri ke kanan) $\rightarrow$ **Tambah/Kurang** (kiri ke kanan).`,
      r`Harga setelah diskon $d\%$ adalah $(100\% - d\%) \times \text{Harga Awal}$.`,
      r`Waspadai syarat promo bersyarat seperti *"Beli 4 gratis 1 barang termurah"* atau *"Diskon 20% dengan potongan maksimum Rp15.000,00"*. Selalu cek apakah syarat minimum terpenuhi.`,
    ],
    tipsPenalaran:
      r`Diskon bertingkat $50\% + 20\%$ **bukan** diskon $70\%$! Harga dibayar sebesar $50\% \times 80\% = 40\%$ dari harga awal, sehingga total diskon efektifnya adalah $60\%$.`,
    contohTerbimbing: {
      soal: r`Sebuah jaket seharga Rp250.000,00 mendapat diskon $20\%$, lalu pembeli memakai voucer potongan tambahan $10\%$ dari harga setelah diskon pertama. Berapa yang harus dibayar?`,
      langkah: [
        r`Harga setelah diskon pertama ($20\%$): $80\% \times \text{Rp}250.000,00 = \text{Rp}200.000,00$.`,
        r`Harga setelah potongan tambahan ($10\%$): $90\% \times \text{Rp}200.000,00 = \text{Rp}180.000,00$.`,
      ],
    },
  },
  {
    id: 'bil-estimasi',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1C',
    judul: 'Estimasi & Penaksiran Hasil Perhitungan',
    statusModul: 'lengkap',
    estimasiMenit: 12,
    ringkasan:
      'Menentukan taksiran wajar, batas bawah, dan batas atas suatu perhitungan tanpa harus menghitung desimal rumit secara penuh.',
    poinKunci: [
      r`**Taksiran bawah (batas bawah):** bulatkan semua faktor positif ke bawah. Contoh: $19,6 \times 12.750 > 19 \times 12.000 = 228.000$.`,
      r`**Taksiran atas (batas atas):** bulatkan semua faktor positif ke atas. Contoh: $19,6 \times 12.750 < 20 \times 13.000 = 260.000$.`,
      r`**Taksiran terdekat:** bulatkan ke bilangan yang mudah dihitung di kepala, misalnya $19,6 \approx 20$ dan $12.750 \approx 12.500$ atau $12.800$, sehingga hasilnya sekitar $\text{Rp}250.000,00$.`,
    ],
    tipsPenalaran:
      r`Pada soal TKA tipe **PGK MCMA**, Anda sering diminta memilih beberapa pernyataan rentang harga sekaligus (misal *"lebih dari X"* dan *"kurang dari Y"*). Bila angka desimalnya pendek (1–2 angka), mengecek perkalian cepat dengan sifat distributif $19,6 = 20 - 0,4$ memberi kepastian $100\%$.`,
    contohTerbimbing: {
      soal: r`Tanpa kalkulator, tentukan apakah hasil $29,8 \times \text{Rp}15.200,00$ berada di antara Rp440.000,00 dan Rp460.000,00!`,
      langkah: [
        r`Tulis $29,8 = 30 - 0,2$, lalu kalikan dengan $15.200$: $(30 \times 15.200) - (0,2 \times 15.200)$.`,
        r`Diperoleh $456.000 - 3.040 = \text{Rp}452.960,00$, yang benar berada di antara Rp440.000,00 dan Rp460.000,00.`,
      ],
    },
  },
  {
    id: 'bil-faktorisasi',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1D',
    judul: 'Faktorisasi Prima, FPB, dan KPK Level Penalaran',
    statusModul: 'lengkap',
    estimasiMenit: 18,
    ringkasan:
      'Menguraikan bilangan besar atau ekspresi kuadrat menjadi faktor prima untuk menentukan faktor persekutuan, FPB, dan KPK.',
    poinKunci: [
      r`Setiap bilangan asli $> 1$ memiliki faktorisasi prima tunggal: $N = p_1^{a_1} \times p_2^{a_2} \times \dots$`,
      r`**FPB** mengambil faktor prima yang **sama** dengan pangkat **terkecil**; **KPK** mengambil **semua** faktor prima dengan pangkat **terbesar**.`,
      r`Suatu bilangan $d$ adalah **faktor persekutuan** dari tiga bilangan jika dan hanya jika $d$ habis membagi $\text{FPB}$ ketiga bilangan tersebut.`,
      r`Gunakan identitas selisih kuadrat $a^2 - b^2 = (a - b)(a + b)$ agar tidak perlu menghitung kuadrat besar secara manual!`,
    ],
    tipsPenalaran:
      r`Contoh trik TKA: untuk memfaktorkan $33^2 - 3^2$, jangan hitung $1.089 - 9$. Langsung ubah menjadi $(33 - 3)(33 + 3) = 30 \times 36 = (2 \times 3 \times 5) \times (2^2 \times 3^2) = 2^3 \times 3^3 \times 5$. Cepat dan bebas salah hitung!`,
    contohTerbimbing: {
      soal: r`Tentukan faktorisasi prima dari $\text{FPB}$ dua bilangan $A = 28^2 - 8^2$ dan $B = 18 \times 40$!`,
      langkah: [
        r`Uraikan $A = (28 - 8)(28 + 8) = 20 \times 36 = (2^2 \times 5) \times (2^2 \times 3^2) = 2^4 \times 3^2 \times 5$.`,
        r`Uraikan $B = 18 \times 40 = (2 \times 3^2) \times (2^3 \times 5) = 2^4 \times 3^2 \times 5$.`,
        r`Karena keduanya memiliki faktorisasi identik, maka $\text{FPB}(A, B) = 2^4 \times 3^2 \times 5 = 720$.`,
      ],
    },
  },
  {
    id: 'bil-rasio',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1E',
    judul: 'Rasio: Skala, Proporsi Campuran, & Laju Perubahan',
    statusModul: 'lengkap',
    estimasiMenit: 18,
    ringkasan:
      'Menyelesaikan masalah skala peta/denah, batas bahan dalam campuran larutan, serta laju pelayanan/antrean berbasis waktu.',
    poinKunci: [
      r`**Skala** $= \frac{\text{Ukuran pada Peta/Model}}{\text{Ukuran Sebenarnya}}$ (dalam satuan panjang yang sama). Perbandingan **luas** sebanding dengan **kuadrat skala**!`,
      r`Pada campuran bahan $A : B = m : n$ dengan stok terbatas, cek rasio ketersediaan $\frac{\text{Stok } A}{m}$ dan $\frac{\text{Stok } B}{n}$. Nilai yang **lebih kecil** menjadi **pembatas** volume maksimum campuran.`,
      r`**Laju perubahan** membandingkan perubahan besaran terhadap waktu (kecepatan, debit air, durasi layanan tiap pos antrean).`,
    ],
    tipsPenalaran:
      r`Untuk soal **alur pelayanan berurutan** (seperti donor darah atau klinik), buat **garis waktu (timeline)** menit demi menit untuk tiap orang. Perhatikan kapan seseorang selesai di Tahap 1 tetapi harus menunggu karena Tahap 2 masih dipakai orang di depannya!`,
    contohTerbimbing: {
      soal: r`Campuran cat hijau membutuhkan cat biru dan kuning dengan rasio $3 : 5$. Jika tersedia $2,4\text{ L}$ cat biru dan $3,5\text{ L}$ cat kuning, berapa liter maksimum cat hijau yang dapat dibuat?`,
      langkah: [
        r`Cek jatah per bagian rasio: dari biru $\frac{2,4}{3} = 0,8\text{ L/bagian}$; dari kuning $\frac{3,5}{5} = 0,7\text{ L/bagian}$.`,
        r`Karena $0,7 < 0,8$, cat kuning menjadi pembatas ($1\text{ bagian} = 0,7\text{ L}$).`,
        r`Total bagian campuran $= 3 + 5 = 8\text{ bagian}$, sehingga volume maksimum $= 8 \times 0,7 = 5,6\text{ liter}$.`,
      ],
    },
  },
  {
    id: 'bil-perbandingan',
    elemenId: 'bilangan',
    elemenNama: 'Bilangan',
    kodeSub: 'BIL-1F',
    judul: 'Perbandingan Senilai & Berbalik Nilai (Proyek Kerja)',
    statusModul: 'lengkap',
    estimasiMenit: 20,
    ringkasan:
      'Membedakan situasi senilai dan berbalik nilai, serta menganalisis jadwal proyek yang berubah pekerja atau berhenti sementara.',
    poinKunci: [
      r`**Perbandingan Senilai:** satu besaran naik $\Rightarrow$ besaran lain ikut naik secara proporsional: $\frac{y_1}{x_1} = \frac{y_2}{x_2}$ (contoh: berat barang vs total harga, jarak tempuh vs bensin).`,
      r`**Perbandingan Berbalik Nilai:** satu besaran naik $\Rightarrow$ besaran lain turun: $x_1 \times y_1 = x_2 \times y_2$ (contoh: jumlah pekerja vs waktu penyelesaian, kecepatan vs waktu tempuh).`,
      r`**Rumus Emas Proyek Terhenti:** hitung dalam satuan **orang-hari**! $\text{Beban Total} = \text{Pekerja Awal} \times \text{Target Hari}$. Kurangi beban yang sudah selesai, lalu bagi sisa beban dengan **sisa hari efektif**.`,
    ],
    tipsPenalaran:
      r`Jangan membagi beban awal dengan sisa hari! Yang dibagi dengan sisa hari efektif hanyalah **sisa beban pekerjaan** yang belum tersentuh.`,
    contohTerbimbing: {
      soal: r`Proyek taman direncanakan selesai 40 hari oleh 15 pekerja. Setelah dikerjakan 12 hari, proyek libur 7 hari karena hujan. Berapa tambahan pekerja agar tetap selesai tepat waktu?`,
      langkah: [
        r`Beban total $= 15 \times 40 = 600$ orang-hari. Beban selesai 12 hari $= 15 \times 12 = 180$ orang-hari.`,
        r`Sisa beban $= 600 - 180 = 420$ orang-hari. Sisa hari efektif $= 40 - 12 - 7 = 21$ hari.`,
        r`Pekerja dibutuhkan $= \frac{420}{21} = 20$ orang $\Rightarrow$ tambahan pekerja $= 20 - 15 = 5$ orang.`,
      ],
    },
  },
  {
    id: 'alj-bentuk',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-2',
    judul: 'Bentuk Aljabar & Sifat Operasinya (Distributif Cerdik)',
    statusModul: 'lengkap',
    estimasiMenit: 15,
    ringkasan:
      'Menyederhanakan dan memfaktorkan bentuk aljabar menggunakan sifat komutatif, asosiatif, dan distributif secara efisien.',
    poinKunci: [
      r`**Sifat Distributif:** $a(b + c) = ab + ac$. Dibaca terbalik (pemfaktoran): $A \cdot B + A \cdot C = A(B + C)$, di mana $A$ bisa berupa kurung aljabar seperti $(x + 2)$!`,
      r`Hanya **suku sejenis** (variabel dan pangkat persis sama) yang boleh dijumlahkan atau dikurangkan, misalnya $5x^2y - 2x^2y = 3x^2y$.`,
      r`Bentuk kuadrat penting: $(a + b)^2 = a^2 + 2ab + b^2$, $(a - b)^2 = a^2 - 2ab + b^2$, dan $a^2 - b^2 = (a - b)(a + b)$.`,
    ],
    tipsPenalaran:
      r`Jika menjumpai bentuk $(x + 2)(3 + y) + (x + 2)(1 - y)$, jangan dikali pelangi satu per satu! Tarik faktor persekutuan $(x + 2)$ keluar: $(x + 2)[(3 + y) + (1 - y)] = (x + 2)(4) = 4(x + 2)$. Hemat waktu hingga 80%!`,
    contohTerbimbing: {
      soal: r`Sederhanakan bentuk aljabar $(3a - 1)(2 + b) - (3a - 1)(b - 3)$!`,
      langkah: [
        r`Keluarkan faktor yang sama, yaitu $(3a - 1)$: $(3a - 1)\big[(2 + b) - (b - 3)\big]$.`,
        r`Hati-hati tanda minus di depan kurung: $(2 + b - b + 3) = 5$.`,
        r`Hasil akhirnya adalah $5(3a - 1) = 15a - 5$.`,
      ],
    },
  },
  {
    id: 'alj-plsv',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-1A',
    judul: 'Persamaan & Pertidaksamaan Linear Satu Variabel (PLSV & PtLSV)',
    statusModul: 'lengkap',
    estimasiMenit: 16,
    ringkasan:
      'Memodelkan batas anggaran, kapasitas angkut, dan target skor menggunakan persamaan serta pertidaksamaan linear satu variabel.',
    poinKunci: [
      r`Bentuk umum PLSV adalah $ax + b = c$ ($a \neq 0$) dengan solusi tunggal $x = \frac{c - b}{a}$. Jika memuat pecahan, kalikan kedua ruas dengan **KPK penyebut** agar bebas pecahan.`,
      r`Kata kunci pemodelan PtLSV: *"tidak lebih dari / maksimum / paling banyak"* $\Rightarrow \le$; *"sekurang-kurangnya / minimum / paling sedikit"* $\Rightarrow \ge$; *"kurang dari"* $\Rightarrow <$; *"lebih dari"* $\Rightarrow >$.`,
      r`**Aturan emas PtLSV:** jika kedua ruas dikali atau dibagi bilangan **negatif**, tanda ketaksamaan **wajib dibalik** (contoh: $-3x \le 12 \Rightarrow x \ge -4$).`,
    ],
    tipsPenalaran:
      r`Pada soal kontekstual dengan jawaban bilangan bulat (misal banyak kotak barang, jarak km bulat, atau banyak penumpang): jika batasnya $x \le 7,8$, ambil pembulatan **ke bawah** ($7$); jika batas minimal $x \ge 7,2$, ambil pembulatan **ke atas** ($8$)!`,
    contohTerbimbing: {
      soal: r`Sebuah mobil boks berdaya angkut maksimum $1.200\text{ kg}$ dinaiki sopir bermassa $70\text{ kg}$. Jika tiap kardus logistik bermassa $25\text{ kg}$, berapa banyak kardus maksimum yang boleh diangkut sekali jalan?`,
      langkah: [
        r`Misalkan $n$ = banyak kardus. Model pertidaksamaannya: $25n + 70 \le 1.200$.`,
        r`Kurangi $70$: $25n \le 1.130 \Rightarrow n \le \frac{1.130}{25} = 45,2$.`,
        r`Karena banyak kardus harus bilangan bulat dan tidak boleh melebihi batas, maksimumnya adalah $45$ kardus.`,
      ],
    },
  },
  {
    id: 'alj-spldv',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-1B',
    judul: 'Sistem Persamaan Linear Dua Variabel (SPLDV) & Grafik Potong',
    statusModul: 'lengkap',
    estimasiMenit: 20,
    visualSvg: SVG_MATERI_SPLDV,
    ringkasan:
      'Menyelesaikan SPLDV kontekstual (harga paket, selisih usia, tarif campuran) dan SPLDV berparameter dengan metode eliminasi, substitusi, serta pembacaan titik potong grafik.',
    poinKunci: [
      r`Bentuk umum SPLDV: $\begin{cases} a_1x + b_1y = c_1 \\ a_2x + b_2y = c_2 \end{cases}$. Secara geometris, solusi $(x_0, y_0)$ adalah **titik potong** kedua garis lurus pada bidang Kartesius.`,
      r`**Metode Campuran (tercepat di ujian):** samakan koefisien satu variabel untuk **eliminasi**, lalu **substitusikan** nilai yang diperoleh ke salah satu persamaan awal.`,
      r`**Trik Penjumlahan/Pengurangan Langsung:** terkadang soal tidak menanyakan $x$ dan $y$ terpisah, melainkan $x + y$ atau $2x + 2y$. Cek apakah menjumlahkan atau mengurangkan kedua persamaan langsung menghasilkan nilai yang ditanya!`,
      r`**SPLDV Berparameter:** jika solusi $(x_0, y_0)$ sudah diketahui, langsung substitusikan ke persamaan untuk memperoleh nilai parameter seperti $p$ atau $q$.`,
    ],
    tipsPenalaran:
      r`Selalu cek tiga kemungkinan grafik SPLDV: jika $\frac{a_1}{a_2} \neq \frac{b_1}{b_2}$ maka berpotongan di **tepat 1 solusi**; jika $\frac{a_1}{a_2} = \frac{b_1}{b_2} \neq \frac{c_1}{c_2}$ garis sejajar (**tidak ada solusi**); jika ketiganya sama, garis berimpit (**tak hingga solusi**).`,
    contohTerbimbing: {
      soal: r`Di bazar sekolah, harga **3 paket nasi kotak dan 2 botol jus** adalah Rp82.000,00, sedangkan **2 paket nasi kotak dan 4 botol jus** adalah Rp84.000,00. Berapa harga **1 paket nasi kotak dan 1 botol jus**?`,
      langkah: [
        r`Misalkan $x$ = harga nasi kotak dan $y$ = harga jus: $3x + 2y = 82.000$ dan $2x + 4y = 84.000$.`,
        r`Sederhanakan persamaan kedua (bagi 2): $x + 2y = 42.000$.`,
        r`Eliminasi $y$ dengan mengurangkan $(3x + 2y) - (x + 2y) = 82.000 - 42.000 \Rightarrow 2x = 40.000 \Rightarrow x = 20.000$.`,
        r`Substitusikan $x = 20.000$ ke $x + 2y = 42.000 \Rightarrow 2y = 22.000 \Rightarrow y = 11.000$. Jadi $x + y = \text{Rp}31.000,00$.`,
      ],
    },
  },
  {
    id: 'alj-fungsi',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-3',
    judul: 'Relasi, Fungsi (Domain, Kodomain, Range), & Fungsi Linear',
    statusModul: 'lengkap',
    estimasiMenit: 18,
    visualSvg: SVG_MATERI_FUNGSI,
    ringkasan:
      'Membedakan relasi dan fungsi, membaca domain–kodomain–range dari berbagai penyajian, serta menyusun rumus fungsi linear dari tabel atau grafik.',
    poinKunci: [
      r`**Syarat mutlak Fungsi** dari $A$ ke $B$: **setiap** anggota domain $A$ harus memiliki **tepat satu** pasangan di kodomain $B$ (tidak boleh jomblo dan tidak boleh bercabang dua).`,
      r`**Domain** = himpunan daerah asal ($A$); **Kodomain** = himpunan daerah kawan ($B$); **Range** = himpunan semua nilai hasil di $B$ yang benar-benar terkena panah ($\text{Range} \subseteq \text{Kodomain}$).`,
      r`**Fungsi Linear $f(x) = ax + b$:** koefisien $a$ adalah **laju perubahan (gradien)**, sedangkan $b = f(0)$ adalah **nilai awal (titik potong sumbu-$Y$)**.`,
      r`Jika diketahui dua nilai $f(x_1) = y_1$ dan $f(x_2) = y_2$, langsung hitung $a = \frac{y_2 - y_1}{x_2 - x_1}$, lalu cari $b = y_1 - a \cdot x_1$.`,
    ],
    tipsPenalaran:
      r`Pada soal tarif bertahap (taksi online, cetak 3D, tagihan air), kenali mana **biaya tetap** ($b$) dan mana **biaya variabel per satuan** ($a$). Jika $x$ yang diminta tepat di tengah antara $x_1$ dan $x_2$, nilai $f(x)$ juga tepat merupakan rata-rata $\frac{f(x_1) + f(x_2)}{2}$!`,
    contohTerbimbing: {
      soal: r`Diketahui fungsi linear $f(x) = ax + b$ memenuhi $f(3) = 11$ dan $f(7) = 23$. Tentukan rumus $f(x)$ dan nilai $f(-2)$!`,
      langkah: [
        r`Hitung laju perubahan $a = \frac{23 - 11}{7 - 3} = \frac{12}{4} = 3$.`,
        r`Cari nilai $b$ menggunakan $f(3) = 11$: $3(3) + b = 11 \Rightarrow b = 2$, sehingga $f(x) = 3x + 2$.`,
        r`Substitusikan $x = -2$: $f(-2) = 3(-2) + 2 = -6 + 2 = -4$.`,
      ],
    },
  },
  {
    id: 'alj-barisan-deret',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-4',
    judul: 'Pola Bilangan, Barisan, & Deret Berhingga (Aritmetika & Geometri)',
    statusModul: 'lengkap',
    estimasiMenit: 20,
    visualSvg: SVG_MATERI_POLA,
    ringkasan:
      'Menggeneralisasi pola gambar/bilangan, menghitung suku ke-n dan jumlah berhingga barisan aritmetika maupun geometri dalam konteks nyata.',
    poinKunci: [
      r`**Pola Konfigurasi Objek Penting:** bilangan persegi $U_n = n^2$; persegi panjang $U_n = n(n+1)$; bilangan segitiga $U_n = \frac{n(n+1)}{2}$.`,
      r`**Barisan & Deret Aritmetika (beda tetap $b$):** $U_n = a + (n - 1)b$, hubungan dua suku $U_p - U_q = (p - q)b$, dan jumlah $n$ suku $S_n = \frac{n}{2}(a + U_n) = \frac{n}{2}\big(2a + (n-1)b\big)$.`,
      r`**Barisan & Deret Geometri Berhingga (rasio tetap $r$):** $U_n = a \cdot r^{n-1}$ dengan $r = \frac{U_{n+1}}{U_n}$; jumlah $n$ suku $S_n = \frac{a(r^n - 1)}{r - 1}$ (untuk $r > 1$) atau $S_n = \frac{a(1 - r^n)}{1 - r}$ (untuk $r < 1$).`,
    ],
    tipsPenalaran:
      r`Hati-hati membedakan soal **pertumbuhan bakteri / pembelahan sel** yang dimulai saat $t = 0$ (awal)! Jika bakteri membelah 2 setiap 20 menit selama 2 jam ($120 \div 20 = 6$ kali pembelahan), jumlah akhirnya adalah $a \times 2^6$ (bukan $2^{6-1}$), karena $a$ berada pada tahap ke-0!`,
    contohTerbimbing: {
      soal: r`Seutas tali dipotong menjadi $5$ bagian yang panjangnya membentuk barisan geometri. Bagian terpendek $4\text{ cm}$ dan bagian terpanjang $64\text{ cm}$. Berapa panjang tali semula?`,
      langkah: [
        r`Diketahui $a = 4$, $n = 5$, dan $U_5 = 64$. Gunakan $U_5 = a \cdot r^4 \Rightarrow 4r^4 = 64 \Rightarrow r^4 = 16 \Rightarrow r = 2$.`,
        r`Panjang tali semula adalah jumlah $5$ suku: $S_5 = \frac{4(2^5 - 1)}{2 - 1} = 4 \times (32 - 1) = 4 \times 31 = 124\text{ cm}$.`,
      ],
    },
  },
  {
    id: 'geo-ringkasan',
    elemenId: 'geometri',
    elemenNama: 'Geometri dan Pengukuran',
    kodeSub: 'GEO-1 s.d. GEO-3',
    judul: 'Ringkasan Rumus Esensial: Geometri, Transformasi, & Pengukuran',
    statusModul: 'ringkasan',
    estimasiMenit: 12,
    ringkasan:
      'Kumpulan konsep wajib Sudut, Pythagoras, Kesebangunan, Transformasi Bidang, serta Luas & Volume (modul visual penuh hadir di Tahap 3).',
    poinKunci: [
      r`**Garis Sejajar & Sudut:** sudut sehadap, dalam berseberangan, dan luar berseberangan **sama besar**; sudut dalam sepihak dan berpelurus berjumlah $180^\circ$. Jumlah sudut dalam segitiga $= 180^\circ$.`,
      r`**Teorema Pythagoras** ($c$ sisi miring): $c^2 = a^2 + b^2$. Hafalkan tripel populer: $(3,4,5)$, $(5,12,13)$, $(8,15,17)$, $(7,24,25)$ beserta kelipatannya.`,
      r`**Kesebangunan:** sudut bersesuaian sama besar dan perbandingan sisi bersesuaian senilai $\frac{AB}{DE} = \frac{BC}{EF} = \frac{AC}{DF}$.`,
      r`**Transformasi Koordinat $(x, y)$:** Translasi $T(a,b) \to (x+a, y+b)$; Refleksi sumbu-$X \to (x, -y)$, sumbu-$Y \to (-x, y)$, garis $y=x \to (y, x)$; Rotasi pusat $O(0,0)$ sebesar $+90^\circ \to (-y, x)$, sebesar $-90^\circ \to (y, -x)$, sebesar $180^\circ \to (-x, -y)$; Dilatasi $[O, k] \to (kx, ky)$.`,
      r`**Volume Bangun Ruang TKA:** Prisma $= L_{\text{alas}} \times t$; Limas $= \frac{1}{3} \times L_{\text{alas}} \times t$; Bola $= \frac{4}{3}\pi r^3$.`,
    ],
    tipsPenalaran:
      r`Pada soal optimasi bahan (memilih merek cat atau menyusun jaring-jaring pada karton), perhatikan batasan ukuran kemasan utuh—Anda tidak bisa membeli setengah kaleng cat atau memotong jaring-jaring terpisah jika syaratnya utuh!`,
    contohTerbimbing: {
      soal: r`Bayangan titik $P(4, -3)$ setelah dirotasikan $90^\circ$ berlawanan arah jarum jam terhadap titik asal $O(0,0)$ adalah ....`,
      langkah: [
        r`Gunakan rumus rotasi $+90^\circ$ pusat $O(0,0)$: $(x, y) \to (-y, x)$.`,
        r`Substitusikan $x = 4$ dan $y = -3$: diperoleh $(-(-3), 4) = P'(3, 4)$.`,
      ],
    },
  },
  {
    id: 'dat-ringkasan',
    elemenId: 'data-peluang',
    elemenNama: 'Data dan Peluang',
    kodeSub: 'DAT-1 & DAT-2',
    judul: 'Ringkasan Rumus Esensial: Statistika Data & Peluang Kejadian',
    statusModul: 'ringkasan',
    estimasiMenit: 10,
    ringkasan:
      'Kumpulan rumus Ukuran Pemusatan/Penyebaran, Interpretasi Grafik, dan Frekuensi Relatif (modul penuh hadir di Tahap 4).',
    poinKunci: [
      r`**Ukuran Pemusatan:** Rerata ($\bar{x}$) $= \frac{\text{Jumlah seluruh nilai}}{\text{Banyak data}}$; **Median** = nilai tengah setelah data **diurutkan**; **Modus** = nilai yang paling sering muncul.`,
      r`**Ukuran Penyebaran:** Jangkauan (*range*) $= x_{\text{maks}} - x_{\text{min}}$. Semakin kecil jangkauan, semakin merata/konsisten kelompok data tersebut.`,
      r`**Peluang Teoretis** kejadian $A$: $P(A) = \frac{n(A)}{n(S)}$ dengan $0 \le P(A) \le 1$, serta peluang komplemen $P(A^c) = 1 - P(A)$.`,
      r`**Frekuensi Relatif (Peluang Empiris):** $f_{\text{rel}} = \frac{\text{Banyak kemunculan dari percobaan}}{\text{Total percobaan}}$. Taksiran kemunculan pada $N$ percobaan berikutnya adalah $f_{\text{rel}} \times N$.`,
    ],
    tipsPenalaran:
      r`Jika diketahui rata-rata target untuk $n$ benda (misal 10 telur dengan rata-rata $55\text{ g}$), ubah langsung menjadi **total nilai target** ($10 \times 55 = 550\text{ g}$), lalu kurangi dengan jumlah yang sudah ada!`,
    contohTerbimbing: {
      soal: r`Rata-rata nilai 8 siswa adalah $78$. Agar rata-rata setelah ditambah 2 siswa susulan naik menjadi $80$, berapa jumlah nilai kedua siswa susulan tersebut?`,
      langkah: [
        r`Total nilai awal 8 siswa $= 8 \times 78 = 624$. Total nilai target 10 siswa $= 10 \times 80 = 800$.`,
        r`Jumlah nilai 2 siswa susulan yang diperlukan $= 800 - 624 = 176$.`,
      ],
    },
  },
];
