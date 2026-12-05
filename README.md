# SiapTKA Matematika SMP 2027

Platform belajar mandiri dan simulasi latihan soal **Tes Kemampuan Akademik (TKA) Matematika Jenjang SMP/MTs/Sederajat Tahun 2027**, disusun mengacu pada kerangka resmi **Pusmendik Kemendikdasmen (Peraturan Kepala BSKAP Nomor 047/H/AN/2025)**.

## Fitur Utama (Tahap 1)

1. **Peta & Kisi-Kisi Resmi TKA SMP 2027**
   - Pemetaan lengkap **4 Elemen** dan **10 Sub-elemen** materi (irisan Kurikulum 2013 & Kurikulum Merdeka).
   - Penjelasan **3 Level Kognitif** (*Pengetahuan dan Pemahaman*, *Aplikasi*, *Penalaran*) beserta **12 Proses Berpikir**.
2. **Ruang Materi Bertahap (Dilengkapi Rumus Matematika KaTeX)**
   - **Tahap 1 (Aktif — Lengkap):** Elemen **Bilangan Real** (6 topik lengkap: Sifat & Perbandingan Bilangan, Operasi Aritmetika Kontekstual, Estimasi Perhitungan, Faktorisasi Prima KPK/FPB, Rasio/Skala/Laju Perubahan, Perbandingan Senilai & Berbalik Nilai) + **Modul Awal Aljabar** (Bentuk Aljabar & PLSV/PtLSV).
   - Ringkasan konsep kunci, rumus cepat, jebakan umum soal HOTS, contoh soal terbimbing, dan pencatat progres belajar (`localStorage`).
3. **Simulasi CBT & Latihan Soal Asli Format TKA**
   - Mendukung **3 bentuk soal resmi Pusmendik**:
     - **Pilihan Ganda Sederhana (PG)** — 1 jawaban benar.
     - **Pilihan Ganda Kompleks MCMA** — memilih lebih dari satu jawaban benar.
     - **Pilihan Ganda Kompleks Kategori** — menilai Benar/Salah tiap pernyataan pada tabel.
   - Mendukung **Soal Tunggal** maupun **Soal Grup** (stimulus kasus bersama untuk beberapa soal).
   - Dua mode belajar: **Mode Latihan Terbimbing** (cek pembahasan langsung per nomor) dan **Mode Simulasi Ujian CBT** (timer hitung mundur, daftar nomor soal, tandai ragu-ragu, dan rapor evaluasi per sub-elemen & level kognitif).

## Peta Jalan Pengembangan Bertahap

- [x] **Tahap 1 (Saat Ini):** Fondasi platform editorial, Kisi-Kisi & Matriks Resmi 2027, Materi Lengkap Elemen 1 (*Bilangan Real*) + Dasar *Aljabar*, Mesin CBT 3 Format Soal, dan **Latihan Terbimbing & Simulasi CBT Paket 1 (25 butir soal lengkap setara TKA asli)**.
- [ ] **Tahap 2:** Materi Lengkap Elemen 2 (*Aljabar*: SPLDV, Relasi & Fungsi, Barisan & Deret) + **Paket 2 (25 soal)**.
- [ ] **Tahap 3:** Materi Lengkap Elemen 3 (*Geometri & Pengukuran*: Sudut & Garis Sejajar, Pythagoras, Kesebangunan, Transformasi, Bangun Datar & Ruang) + **Paket 3 (25 soal)**.
- [ ] **Tahap 4:** Materi Lengkap Elemen 4 (*Data & Peluang*) + **Paket 4 Tryout Penuh TKA Matematika SMP 2027 (25 soal)**.

## Struktur Proyek

```text
.
├── netlify.toml                  # Konfigurasi deploy Netlify
├── public/                       # Direktori statis yang dipublikasikan
│   ├── index.html                # Halaman utama aplikasi (SPA)
│   ├── css/
│   │   └── styles.css            # Desain editorial akademis & mode malam
│   └── js/
│       ├── app.js                # Logika navigasi, multi-paket, progres, & CBT
│       ├── icons.js              # Kumpulan ikon SVG minimalis
│       └── data/
│           ├── kerangka.js       # Data matriks asesmen & level kognitif resmi
│           ├── materi.js         # Modul bahan ajar & contoh terbimbing
│           ├── soal.js           # Registry multi-paket soal (Paket 1, 2, dst.)
│           └── paket/
│               └── paket-1.js    # Bank soal Paket 1 (25 soal + diagram SVG)
└── README.md
```
