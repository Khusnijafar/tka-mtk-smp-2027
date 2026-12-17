# SiapTKA Matematika SMP 2027

Platform belajar mandiri dan simulasi latihan soal **Tes Kemampuan Akademik (TKA) Matematika Jenjang SMP/MTs/Sederajat Tahun 2027**, disusun mengacu pada kerangka resmi **Pusmendik Kemendikdasmen (Peraturan Kepala BSKAP Nomor 047/H/AN/2025)**.

## Fitur Utama (Tahap 2)

1. **Peta & Kisi-Kisi Resmi TKA SMP 2027**
   - Pemetaan lengkap **4 Elemen** dan **10 Sub-elemen** materi (irisan Kurikulum 2013 & Kurikulum Merdeka).
   - Penjelasan **3 Level Kognitif** (*Pengetahuan dan Pemahaman*, *Aplikasi*, *Penalaran*) beserta **12 Proses Berpikir**.
2. **Ruang Materi Bertahap (Dilengkapi Rumus KaTeX & Ilustrasi SVG)**
   - **Elemen 1 — Bilangan Real (Lengkap — 6 Modul):** Sifat & Notasi Ilmiah, Operasi Aritmetika Kontekstual, Estimasi Perhitungan, Faktorisasi Prima KPK/FPB, Rasio/Skala/Laju Perubahan, Perbandingan Senilai & Berbalik Nilai.
   - **Elemen 2 — Aljabar (Lengkap — 5 Modul + Diagram SVG):** Bentuk Aljabar & Distributif, PLSV & PtLSV, SPLDV Kontekstual & Grafik Potong, Relasi & Fungsi (Domain/Kodomain/Range & Fungsi Linear), serta Pola Bilangan, Barisan & Deret Berhingga (Aritmetika & Geometri).
   - **Elemen 3 & 4 (Ringkasan Rumus Esensial):** Bekal awal Geometri–Pengukuran & Data–Peluang menjelang Tahap 3–4.
3. **Simulasi CBT & Latihan Terbimbing Multi-Paket (50 Soal Aktif)**
   - **Paket 1 (25 Soal):** Komprehensif lintas 4 elemen & 10 sub-elemen.
   - **Paket 2 (25 Soal):** Pendalaman Aljabar (SPLDV, Fungsi, Barisan & Deret) tetap seimbang lintas 4 elemen, dilengkapi 4 diagram SVG dan 3 stimulus Soal Grup.
   - Mendukung **3 bentuk soal resmi Pusmendik** (*PG*, *PGK MCMA*, *PGK Kategori Benar/Salah*), mode fokus ujian CBT 60 menit, koreksi visual per opsi, dan penyimpanan progres terpisah per paket.

## Peta Jalan Pengembangan Bertahap

- [x] **Tahap 1:** Fondasi platform editorial, Kisi-Kisi & Matriks Resmi 2027, Materi Lengkap Elemen 1 (*Bilangan Real*), Mesin CBT 3 Format Soal, dan **Paket 1 (25 butir soal)**.
- [x] **Tahap 2 (Saat Ini):** Materi Lengkap Elemen 2 (*Aljabar*: Bentuk Aljabar, PLSV/PtLSV, SPLDV + grafik SVG, Relasi & Fungsi + diagram panah SVG, Barisan & Deret + pola noktah SVG) + **Paket 2 (25 butir soal baru)**.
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
│           ├── materi.js         # 13 modul bahan ajar (Bilangan & Aljabar lengkap + SVG)
│           ├── soal.js           # Registry multi-paket soal (Paket 1–2 aktif, 3–4 terjadwal)
│           └── paket/
│               ├── paket-1.js    # Bank soal Paket 1 (25 soal + 4 diagram SVG)
│               └── paket-2.js    # Bank soal Paket 2 (25 soal + 4 diagram SVG)
└── README.md
```
