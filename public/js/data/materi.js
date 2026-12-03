// Modul Bahan Materi Persiapan TKA Matematika SMP 2027
// Tahap 1: Fokus Mendalam Elemen Bilangan Real + Dasar Aljabar + Ringkasan Rumus Geometri & Data-Peluang

const r = String.raw;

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
    kodeSub: 'ALJ-1',
    judul: 'PLSV, Pertidaksamaan Linear (PtLSV), & SPLDV',
    statusModul: 'lengkap',
    estimasiMenit: 18,
    ringkasan:
      'Memodelkan batas anggaran menggunakan pertidaksamaan linear serta menyelesaikan sistem persamaan linear dua variabel.',
    poinKunci: [
      r`Kata kunci pemodelan PtLSV: *"tidak lebih dari / maksimum / paling banyak"* $\Rightarrow \le$; *"sekurang-kurangnya / minimum / paling sedikit"* $\Rightarrow \ge$.`,
      r`**Aturan penting PtLSV:** jika kedua ruas dikali atau dibagi bilangan **negatif**, tanda ketaksamaan **wajib dibalik** (contoh: $-2x \le 6 \Rightarrow x \ge -3$).`,
      r`Jika $(x_0, y_0)$ diketahui sebagai solusi SPLDV yang memuat parameter (seperti $ax + by = c$), langsung substitusikan nilai $x_0$ dan $y_0$ untuk menemukan nilai parameternya.`,
    ],
    tipsPenalaran:
      r`Pada masalah kontekstual (jumlah barang, jarak km bulat, jumlah penumpang), perhatikan apakah jawaban akhir harus dibulatkan **ke bawah** agar tidak melampaui anggaran!`,
    contohTerbimbing: {
      soal: r`Tarif kurir terdiri atas biaya dasar Rp12.000,00 ditambah Rp4.000,00 per km. Jika anggaran pelanggan paling banyak Rp40.000,00, berapa jarak maksimum pengiriman?`,
      langkah: [
        r`Susun pertidaksamaan dengan $x$ = jarak (km): $4.000x + 12.000 \le 40.000$.`,
        r`Kurangi kedua ruas dengan $12.000$: $4.000x \le 28.000 \Rightarrow x \le 7$. Jarak maksimumnya adalah $7\text{ km}$.`,
      ],
    },
  },
  {
    id: 'alj-fungsi-deret',
    elemenId: 'aljabar',
    elemenNama: 'Aljabar',
    kodeSub: 'ALJ-3 & ALJ-4',
    judul: 'Ringkasan Cepat: Fungsi Linear, Pola Bilangan, Barisan & Deret',
    statusModul: 'ringkasan',
    estimasiMenit: 10,
    ringkasan:
      'Rangkuman rumus inti Relasi-Fungsi serta Barisan & Deret Berhingga sebagai bekal awal (modul interaktif penuh hadir di Tahap 2).',
    poinKunci: [
      r`**Fungsi Linear** $f(x) = ax + b$: substitusikan $x$ pada domain untuk memperoleh nilai hasil (*range*). Jika diketahui dua nilai fungsi, gunakan eliminasi untuk mencari $a$ dan $b$.`,
      r`**Barisan Aritmetika** (beda tetap $b$): suku ke-$n$ adalah $U_n = a + (n - 1)b$, dan jumlah $n$ suku pertama $S_n = \frac{n}{2}(a + U_n) = \frac{n}{2}\big(2a + (n-1)b\big)$.`,
      r`**Barisan Geometri** (rasio tetap $r$): suku ke-$n$ adalah $U_n = a \cdot r^{n-1}$, dan jumlah berhingga $S_n = \frac{a(r^n - 1)}{r - 1}$ untuk $r \neq 1$.`,
      r`Selisih antarsuku pada barisan aritmetika: $U_p - U_q = (p - q)b$.`,
    ],
    tipsPenalaran:
      r`Untuk pola gambar (susunan titik/batang korek api), hitung 3–4 suku pertama lalu cek apakah selisihnya konstan (aritmetika) atau bertambah beraturan seperti bilangan segitiga $\frac{n(n+1)}{2}$.`,
    contohTerbimbing: {
      soal: r`Panjang potongan kayu ke-1 adalah $240\text{ cm}$ dan tiap potongan berikutnya berkurang $12\text{ cm}$. Berapa panjang potongan ke-9?`,
      langkah: [
        r`Diketahui $a = 240$ dan $b = -12$.`,
        r`Maka $U_9 = 240 + (9 - 1)(-12) = 240 - 96 = 144\text{ cm}$.`,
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
