// Bank Soal Latihan & Simulasi CBT TKA Matematika SMP 2027 — Paket Tahap 1
// Mencakup 3 format soal resmi Pusmendik: PG, PGK-MCMA, dan PGK-Kategori, serta Soal Tunggal & Soal Grup.

const r = String.raw;

export const PAKET_SOAL_TAHAP_1 = {
  id: 'paket-1-fondasi',
  judul: 'Paket Simulasi Tahap 1 — Lintas Format TKA SMP',
  deskripsi:
    '16 butir soal terkurasi dengan komposisi kuat pada Bilangan Real & Aljabar serta pengenalan Geometri & Data-Peluang sesuai format resmi Pusmendik.',
  durasiMenit: 40,
};

export const DAFTAR_SOAL = [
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
  - Pos 2: 08.04 selesai Dinda $\rightarrow$ Rafi masuk 08.14–08.24. Saat 08.24, Pos 3 sudah kosong (Dinda selesai pukul 08.20).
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
];

export const SOAL_TO_MATERI = {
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
};
