// Data Kerangka Asesmen Resmi TKA Matematika SMP/MTs/Sederajat
// Acuan: Peraturan Kepala BSKAP Kemendikdasmen Nomor 047/H/AN/2025

export const INFO_TKA = {
  namaProgram: 'SiapTKA Matematika SMP 2027',
  targetTahun: 2027,
  dasarHukum: 'Perkaban BSKAP Kemendikdasmen Nomor 047/H/AN/2025',
  kurikulumAcuan: 'Irisan Kurikulum 2013 & Kurikulum Merdeka',
  ringkasanTujuan:
    'Mengukur kemampuan murid memahami fakta, konsep, prinsip, dan prosedur matematika serta menerapkannya untuk menyelesaikan masalah (problem solving) baik dalam konteks matematika murni maupun keseharian.',
  limaKemampuan: [
    'Pengetahuan matematika',
    'Representasi matematis',
    'Penalaran dan penggunaan logika matematis',
    'Pemecahan masalah matematis',
    'Koneksi matematis',
  ],
  bentukSoal: [
    {
      kode: 'PG',
      nama: 'Pilihan Ganda Sederhana',
      deskripsi: 'Memilih tepat satu jawaban paling benar dari empat pilihan (A, B, C, atau D).',
      ikon: 'pg',
    },
    {
      kode: 'PGK-MCMA',
      nama: 'Pilihan Ganda Kompleks (MCMA)',
      deskripsi: 'Memilih lebih dari satu pernyataan/jawaban yang benar (centang semua yang tepat).',
      ikon: 'mcma',
    },
    {
      kode: 'PGK-Kategori',
      nama: 'Pilihan Ganda Kompleks Kategori',
      deskripsi: 'Menentukan kategori Benar atau Salah untuk setiap baris pernyataan secara terpisah.',
      ikon: 'kategori',
    },
  ],
};

export const LEVEL_KOGNITIF = [
  {
    level: 1,
    kode: 'L1',
    nama: 'Pengetahuan dan Pemahaman',
    istilahAsing: 'Knowing and Understanding',
    warna: 'emerald',
    ringkasan: 'Menguasai prosedur hitung dasar, membaca grafik/tabel, serta mengenali konsep dan sifat objek matematika.',
    prosesBerpikir: [
      {
        nama: 'Menghitung',
        deskripsi: 'Melakukan perhitungan berdasarkan prosedur operasi aritmetika (+, −, ×, ÷, atau kombinasinya), operasi aljabar, atau operasi matematika lainnya.',
      },
      {
        nama: 'Memahami informasi',
        deskripsi: 'Memahami informasi dari grafik fungsi, tabel, diagram, infografis, atau bentuk visual lainnya.',
      },
      {
        nama: 'Mengelompokkan',
        deskripsi: 'Mengelompokkan objek berdasarkan fakta, konsep, dan prinsip matematika dalam cakupan sub-elemen.',
      },
      {
        nama: 'Mengidentifikasi',
        deskripsi: 'Melakukan identifikasi terhadap objek menggunakan konsep, fakta, dan prinsip matematika.',
      },
    ],
  },
  {
    level: 2,
    kode: 'L2',
    nama: 'Aplikasi',
    istilahAsing: 'Applying',
    warna: 'blue',
    ringkasan: 'Mengubah soal cerita menjadi model matematika dan menyelesaikan masalah kontekstual yang rutin.',
    prosesBerpikir: [
      {
        nama: 'Memodelkan',
        deskripsi: 'Memodelkan permasalahan kontekstual terkait cakupan sub-elemen ke dalam kalimat matematika.',
      },
      {
        nama: 'Mengaplikasikan',
        deskripsi: 'Mengaplikasikan strategi dan operasi matematika untuk menyelesaikan permasalahan yang familiar dan rutin.',
      },
      {
        nama: 'Menginterpretasikan',
        deskripsi: 'Memahami dan menjelaskan makna dari berbagai situasi, kejadian, pernyataan, representasi, atau masalah matematika.',
      },
    ],
  },
  {
    level: 3,
    kode: 'L3',
    nama: 'Penalaran',
    istilahAsing: 'Reasoning',
    warna: 'amber',
    ringkasan: 'Mengaitkan berbagai konsep untuk masalah baru/tidak rutin, mengevaluasi strategi, dan menarik kesimpulan logis.',
    prosesBerpikir: [
      {
        nama: 'Menganalisis',
        deskripsi: 'Menentukan, menjelaskan, dan menggunakan hubungan beberapa konsep, fakta, prinsip, atau prosedur matematika.',
      },
      {
        nama: 'Memecahkan masalah',
        deskripsi: 'Mengaitkan beberapa konsep, prosedur, dan representasi matematika untuk menyelesaikan masalah dalam situasi baru atau tidak rutin.',
      },
      {
        nama: 'Mengevaluasi',
        deskripsi: 'Mengevaluasi alternatif strategi dan solusi dari suatu pemecahan masalah.',
      },
      {
        nama: 'Menyimpulkan',
        deskripsi: 'Menarik kesimpulan yang valid dari informasi, data, atau bukti menggunakan konsep dan prinsip matematika.',
      },
      {
        nama: 'Melakukan generalisasi',
        deskripsi: 'Menyusun pernyataan matematis yang menggambarkan hubungan yang lebih umum.',
      },
    ],
  },
];

export const MATRIKS_ASESMEN = [
  {
    id: 'bilangan',
    nomor: 1,
    elemen: 'Bilangan',
    ikon: 'numbers',
    tahapRilis: 'Tahap 1 • Lengkap',
    statusTahap: 'lengkap',
    subElemen: [
      {
        kode: 'BIL-1',
        nama: 'Bilangan Real',
        kompetensi: [
          'Perbandingan dan sifat-sifat bilangan',
          'Operasi aritmetika pada bilangan',
          'Estimasi/perkiraan hasil perhitungan',
          'Faktorisasi prima bilangan asli (KPK & FPB)',
          'Rasio (skala, proporsi, dan laju perubahan)',
          'Perbandingan senilai dan berbalik nilai',
        ],
        batasan:
          'Bilangan mencakup bilangan bulat, bilangan rasional dan irasional, bilangan berpangkat bulat, bilangan akar, dan bilangan dalam notasi ilmiah.',
      },
    ],
  },
  {
    id: 'aljabar',
    nomor: 2,
    elemen: 'Aljabar',
    ikon: 'algebra',
    tahapRilis: 'Tahap 2 • Lengkap',
    statusTahap: 'lengkap',
    subElemen: [
      {
        kode: 'ALJ-1',
        nama: 'Persamaan dan Pertidaksamaan Linier',
        kompetensi: [
          'Persamaan linear satu variabel (PLSV)',
          'Pertidaksamaan linear satu variabel (PtLSV)',
          'Sistem persamaan linear dua variabel (SPLDV)',
        ],
        batasan: null,
      },
      {
        kode: 'ALJ-2',
        nama: 'Bentuk Aljabar',
        kompetensi: [
          'Bentuk aljabar dan sifat-sifat operasinya (komutatif, asosiatif, dan distributif)',
        ],
        batasan: null,
      },
      {
        kode: 'ALJ-3',
        nama: 'Fungsi',
        kompetensi: [
          'Relasi dan fungsi (domain, kodomain, range), serta penyajiannya',
        ],
        batasan: null,
      },
      {
        kode: 'ALJ-4',
        nama: 'Barisan dan Deret',
        kompetensi: [
          'Barisan berhingga bilangan',
          'Deret berhingga bilangan',
        ],
        batasan: null,
      },
    ],
  },
  {
    id: 'geometri',
    nomor: 3,
    elemen: 'Geometri dan Pengukuran',
    ikon: 'geometry',
    tahapRilis: 'Tahap 1 • Ringkasan',
    statusTahap: 'ringkasan',
    subElemen: [
      {
        kode: 'GEO-1',
        nama: 'Objek Geometri',
        kompetensi: [
          'Hubungan antar-sudut pada dua garis berpotongan dan dua garis sejajar dipotong transversal (termasuk sudut segitiga)',
          'Teorema Pythagoras',
          'Kekongruenan dan kesebangunan bangun datar',
          'Jaring-jaring bangun ruang (prisma, tabung, limas, dan kerucut)',
        ],
        batasan: null,
      },
      {
        kode: 'GEO-2',
        nama: 'Transformasi Geometri',
        kompetensi: [
          'Transformasi tunggal (refleksi, translasi, rotasi, dan dilatasi) terhadap titik, garis, dan bangun datar pada bidang',
        ],
        batasan: null,
      },
      {
        kode: 'GEO-3',
        nama: 'Pengukuran',
        kompetensi: [
          'Keliling dan luas bangun datar (segi banyak, lingkaran, serta daerah gabungannya)',
          'Volume bangun ruang (prisma, limas, dan bola)',
        ],
        batasan: null,
      },
    ],
  },
  {
    id: 'data-peluang',
    nomor: 4,
    elemen: 'Data dan Peluang',
    ikon: 'stats',
    tahapRilis: 'Tahap 1 • Ringkasan',
    statusTahap: 'ringkasan',
    subElemen: [
      {
        kode: 'DAT-1',
        nama: 'Data',
        kompetensi: [
          'Perumusan pertanyaan untuk mendapatkan data, penyajian, dan penginterpretasian data',
          'Penentuan dan penaksiran rerata (mean), median, modus, dan jangkauan (range)',
          'Perbandingan ukuran pemusatan dan ukuran penyebaran beberapa kelompok data',
        ],
        batasan:
          'Penyajian data meliputi: diagram batang, diagram garis, diagram lingkaran, dan tabel.',
      },
      {
        kode: 'DAT-2',
        nama: 'Peluang',
        kompetensi: [
          'Peluang dan frekuensi relatif dari kejadian tunggal',
        ],
        batasan: null,
      },
    ],
  },
];

export const ROADMAP_PENGEMBANGAN = [
  {
    tahap: 'Tahap 1',
    judul: 'Fondasi, Kisi-Kisi 2027, Bilangan Real & Paket 1 (25 Soal)',
    status: 'selesai',
    rincian: [
      'Pemetaan utuh Matriks Asesmen & 12 Proses Berpikir resmi Pusmendik',
      '6 Modul Materi Lengkap Bilangan Real + Ringkasan Rumus Lintas Elemen',
      'Mesin Simulasi CBT 3 Format Asli (PG, PGK MCMA, PGK Kategori Benar/Salah) & 3 Soal Grup',
      'Latihan Terbimbing & Simulasi CBT Paket 1 lengkap (25 Butir Soal beserta diagram SVG)',
    ],
  },
  {
    tahap: 'Tahap 2',
    judul: 'Pendalaman Aljabar, Fungsi, Barisan-Deret & Paket 2 (25 Soal)',
    status: 'aktif',
    rincian: [
      '5 Modul Lengkap Aljabar: Bentuk Aljabar, PLSV/PtLSV, SPLDV + grafik SVG, Relasi & Fungsi + diagram panah SVG, serta Barisan & Deret Berhingga',
      'Rilis Paket 2 aktif (25 butir soal baru dengan fokus Aljabar & penalaran lintas 4 elemen beserta 4 diagram SVG)',
      'Total 50 butir soal lintas Paket 1 & Paket 2 lengkap dengan penyimpanan progres terpisah per paket',
    ],
  },
  {
    tahap: 'Tahap 3',
    judul: 'Visualisasi Geometri, Transformasi, Pengukuran & Paket 3',
    status: 'berikutnya',
    rincian: [
      'Ilustrasi interaktif Garis Sejajar, Kesebangunan, Jaring-Jaring, dan Transformasi Koordinat',
      'Rilis Paket 3 (25 butir soal latihan & simulasi bangun gabungan & optimasi luas/volume)',
    ],
  },
  {
    tahap: 'Tahap 4',
    judul: 'Statistika, Peluang & Paket 4 Tryout Penuh TKA 2027',
    status: 'rencana',
    rincian: [
      'Modul analisis multi-grafik, penaksiran rata-rata gabungan, dan frekuensi relatif',
      'Rilis Paket 4 (25 butir soal Tryout Penuh beserta analisis kesiapan individu menuju TKA 2027)',
    ],
  },
];
