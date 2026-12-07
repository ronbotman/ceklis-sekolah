// ==============================================================================
// data.js — Senarai Penuh 30 Barang & Anggaran Harga Default (Sekolah Malaysia)
// ==============================================================================
// Fail ini menyimpan data asal senarai 30 barang keperluan kembali ke sekolah.

const DEFAULT_BUDGET = '';

const DEFAULT_ITEMS = [
  // ----------------------------------------------------------------------------
  // Kategori 1: Pakaian Seragam & Kasut (9 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'seragam-1',
    category: 'Pakaian Seragam & Kasut',
    name: 'Baju Seragam Sekolah (Kemeja / Baju Kurung)',
    defaultPrice: 35
  },
  {
    id: 'seragam-2',
    category: 'Pakaian Seragam & Kasut',
    name: 'Seluar / Kain Seragam Sekolah',
    defaultPrice: 38
  },
  {
    id: 'seragam-3',
    category: 'Pakaian Seragam & Kasut',
    name: 'Singlet / Anak Baju / Kain Dalam',
    defaultPrice: 15
  },
  {
    id: 'seragam-4',
    category: 'Pakaian Seragam & Kasut',
    name: 'Tudung Sekolah / Anak Tudung',
    defaultPrice: 15
  },
  {
    id: 'seragam-5',
    category: 'Pakaian Seragam & Kasut',
    name: 'Tali Pinggang / Tali Leher Sekolah',
    defaultPrice: 12
  },
  {
    id: 'seragam-6',
    category: 'Pakaian Seragam & Kasut',
    name: 'Baju & Seluar Sukan / PJ',
    defaultPrice: 35
  },
  {
    id: 'seragam-7',
    category: 'Pakaian Seragam & Kasut',
    name: 'Pakaian Kokurikulum / Unit Beruniform',
    defaultPrice: 65
  },
  {
    id: 'seragam-8',
    category: 'Pakaian Seragam & Kasut',
    name: 'Kasut Sekolah (Hitam / Putih)',
    defaultPrice: 45
  },
  {
    id: 'seragam-9',
    category: 'Pakaian Seragam & Kasut',
    name: 'Stokin Sekolah',
    defaultPrice: 10
  },

  // ----------------------------------------------------------------------------
  // Kategori 2: Beg & Bekas Makanan (5 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'beg-1',
    category: 'Beg & Bekas Makanan',
    name: 'Beg Sekolah (Galas / Troli)',
    defaultPrice: 75
  },
  {
    id: 'beg-2',
    category: 'Beg & Bekas Makanan',
    name: 'Beg Tuisyen / Beg Kokurikulum',
    defaultPrice: 35
  },
  {
    id: 'beg-3',
    category: 'Beg & Bekas Makanan',
    name: 'Bekas Makanan (Lunch Box)',
    defaultPrice: 20
  },
  {
    id: 'beg-4',
    category: 'Beg & Bekas Makanan',
    name: 'Botol Air Sekolah',
    defaultPrice: 25
  },
  {
    id: 'beg-5',
    category: 'Beg & Bekas Makanan',
    name: 'Bekas Alat Tulis (Pencil Case)',
    defaultPrice: 18
  },

  // ----------------------------------------------------------------------------
  // Kategori 3: Alat Tulis & Buku (9 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'alat-1',
    category: 'Alat Tulis & Buku',
    name: 'Buku Tulis & Buku Latihan Sekolah',
    defaultPrice: 35
  },
  {
    id: 'alat-2',
    category: 'Alat Tulis & Buku',
    name: 'Buku Kerja / Buku Aktiviti Tambahan',
    defaultPrice: 45
  },
  {
    id: 'alat-3',
    category: 'Alat Tulis & Buku',
    name: 'Pensel Kayu / Pensel Mekanikal & Mata',
    defaultPrice: 10
  },
  {
    id: 'alat-4',
    category: 'Alat Tulis & Buku',
    name: 'Pen Biru / Hitam / Merah',
    defaultPrice: 10
  },
  {
    id: 'alat-5',
    category: 'Alat Tulis & Buku',
    name: 'Pemadam, Pengasah & Pembaris',
    defaultPrice: 8
  },
  {
    id: 'alat-6',
    category: 'Alat Tulis & Buku',
    name: 'Pensel Warna / Krayon',
    defaultPrice: 18
  },
  {
    id: 'alat-7',
    category: 'Alat Tulis & Buku',
    name: 'Set Geometri & Kalkulator Saintifik',
    defaultPrice: 35
  },
  {
    id: 'alat-8',
    category: 'Alat Tulis & Buku',
    name: 'Gunting, Gam & Pita Pelekat',
    defaultPrice: 10
  },
  {
    id: 'alat-9',
    category: 'Alat Tulis & Buku',
    name: 'Pembalut Buku & Pelekat Nama',
    defaultPrice: 15
  },

  // ----------------------------------------------------------------------------
  // Kategori 4: Yuran & Kelengkapan Tambahan (7 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'yuran-1',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Yuran PIBG & Dana Sekolah',
    defaultPrice: 50
  },
  {
    id: 'yuran-2',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Yuran Sukan, Majalah & Aktiviti Sekolah',
    defaultPrice: 30
  },
  {
    id: 'yuran-3',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Lencana Sekolah & Tanda Nama (Name Tag)',
    defaultPrice: 15
  },
  {
    id: 'yuran-4',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Kamus / Buku Rujukan',
    defaultPrice: 30
  },
  {
    id: 'yuran-5',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Peralatan Lukisan (Kertas, Berus & Warna Air)',
    defaultPrice: 20
  },
  {
    id: 'yuran-6',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Pelitup Muka, Tisu & Hand Sanitizer',
    defaultPrice: 15
  },
  {
    id: 'yuran-7',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Payung Lipat / Baju Hujan Sekolah',
    defaultPrice: 20
  }
];

// Senarai kategori mengikut urutan paparan bersama emoji menggunakan String.fromCodePoint
const CATEGORIES = [
  { name: 'Pakaian Seragam & Kasut', icon: String.fromCodePoint(0x1F455) },
  { name: 'Beg & Bekas Makanan', icon: String.fromCodePoint(0x1F392) },
  { name: 'Alat Tulis & Buku', icon: String.fromCodePoint(0x1F4DA) },
  { name: 'Yuran & Kelengkapan Tambahan', icon: String.fromCodePoint(0x1F3EB) }
];
