// Registry Multi-Paket Latihan Terbimbing & Simulasi CBT TKA Matematika SMP 2027
// Menambah Paket 2, Paket 3, dst. cukup dengan menambahkan berkas baru di ./paket/ dan mendaftarkannya di DAFTAR_PAKET.

import { PAKET_1 } from './paket/paket-1.js';

export const DAFTAR_PAKET = [
  PAKET_1,
  {
    id: 'paket-2',
    nomor: 2,
    kode: 'Paket 2',
    judul: 'Paket 2 — Pendalaman Aljabar, Fungsi, & Barisan-Deret',
    judulSingkat: 'Fokus Aljabar & Penalaran',
    status: 'segera',
    tahapLabel: 'Tahap 2 • Segera Hadir',
    durasiMenit: 60,
    targetJumlahSoal: 25,
    deskripsi:
      '25 butir soal lanjutan dengan penekanan kuat pada SPLDV kontekstual, relasi-fungsi, pola bilangan, serta barisan & deret berhingga.',
    soal: [],
    soalToMateri: {},
  },
  {
    id: 'paket-3',
    nomor: 3,
    kode: 'Paket 3',
    judul: 'Paket 3 — Visualisasi Geometri, Transformasi, & Pengukuran',
    judulSingkat: 'Fokus Geometri & Pengukuran',
    status: 'segera',
    tahapLabel: 'Tahap 3 • Segera Hadir',
    durasiMenit: 60,
    targetJumlahSoal: 25,
    deskripsi:
      '25 butir soal berilustrasi SVG tentang hubungan sudut, kesebangunan, jaring-jaring, transformasi bidang koordinat, serta optimasi luas & volume.',
    soal: [],
    soalToMateri: {},
  },
  {
    id: 'paket-4',
    nomor: 4,
    kode: 'Paket 4',
    judul: 'Paket 4 — Tryout Komprehensif Menuju TKA 2027',
    judulSingkat: 'Tryout Penuh Lintas Elemen',
    status: 'segera',
    tahapLabel: 'Tahap 4 • Segera Hadir',
    durasiMenit: 60,
    targetJumlahSoal: 25,
    deskripsi:
      '25 butir soal simulasi lengkap setara ujian akhir untuk menguji kecepatan, akurasi, dan kesiapan total menjelang TKA Matematika SMP 2027.',
    soal: [],
    soalToMateri: {},
  },
];

export function getPaketById(id) {
  return DAFTAR_PAKET.find((p) => p.id === id) || PAKET_1;
}

export function getAvailablePackets() {
  return DAFTAR_PAKET.filter((p) => p.status === 'tersedia');
}

export function getAllAvailableQuestions() {
  return getAvailablePackets().flatMap((p) => p.soal);
}

// Ekspor kompatibilitas mundur
export const PAKET_SOAL_TAHAP_1 = PAKET_1;
export const DAFTAR_SOAL = PAKET_1.soal;
export const SOAL_TO_MATERI = PAKET_1.soalToMateri;
