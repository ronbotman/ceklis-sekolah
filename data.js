// ==============================================================================
// data.js — Senarai Penuh 30 Barang & Anggaran Harga Default (Sekolah Malaysia)
// ==============================================================================
// Fail ini menyimpan data asal senarai 30 barang keperluan kembali ke sekolah.
// Medan `searchQuery` digunakan untuk carian TikTok & carian sandaran Shopee.
// Medan `shopeeUrl` menyimpan pautan Shopee khas bagi setiap item.

const DEFAULT_BUDGET = '';

const DEFAULT_ITEMS = [
  // ----------------------------------------------------------------------------
  // Kategori 1: Pakaian Seragam & Kasut (9 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'seragam-1',
    category: 'Pakaian Seragam & Kasut',
    name: 'Baju Seragam Sekolah (Kemeja / Baju Kurung)',
    defaultPrice: 35,
    searchQuery: 'baju seragam sekolah',
    shopeeUrl: 'https://s.shopee.com.my/7fbyUxmBKX'
  },
  {
    id: 'seragam-2',
    category: 'Pakaian Seragam & Kasut',
    name: 'Seluar / Kain Seragam Sekolah',
    defaultPrice: 38,
    searchQuery: 'seluar kain sekolah',
    shopeeUrl: 'https://s.shopee.com.my/7VIYIemofW'
  },
  {
    id: 'seragam-3',
    category: 'Pakaian Seragam & Kasut',
    name: 'Singlet / Anak Baju / Kain Dalam',
    defaultPrice: 15,
    searchQuery: 'singlet kain dalam sekolah',
    shopeeUrl: 'https://s.shopee.com.my/7Kz86LnS0V'
  },
  {
    id: 'seragam-4',
    category: 'Pakaian Seragam & Kasut',
    name: 'Tudung Sekolah / Anak Tudung',
    defaultPrice: 15,
    searchQuery: 'tudung sekolah',
    shopeeUrl: 'https://s.shopee.com.my/5qAKJatA3E'
  },
  {
    id: 'seragam-5',
    category: 'Pakaian Seragam & Kasut',
    name: 'Tali Pinggang / Tali Leher Sekolah',
    defaultPrice: 12,
    searchQuery: 'tali pinggang tali leher sekolah',
    shopeeUrl: 'https://s.shopee.com.my/5fqu7HtnOD'
  },
  {
    id: 'seragam-6',
    category: 'Pakaian Seragam & Kasut',
    name: 'Baju & Seluar Sukan / PJ',
    defaultPrice: 35,
    searchQuery: 'baju sukan seluar track sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8AYF5zmwyX'
  },
  {
    id: 'seragam-7',
    category: 'Pakaian Seragam & Kasut',
    name: 'Pakaian Kokurikulum / Unit Beruniform',
    defaultPrice: 65,
    searchQuery: 'baju unit beruniform sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8KrfIImJda'
  },
  {
    id: 'seragam-8',
    category: 'Pakaian Seragam & Kasut',
    name: 'Kasut Sekolah (Hitam / Putih)',
    defaultPrice: 45,
    searchQuery: 'kasut sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8VB5UblgId'
  },
  {
    id: 'seragam-9',
    category: 'Pakaian Seragam & Kasut',
    name: 'Stokin Sekolah',
    defaultPrice: 10,
    searchQuery: 'stokin sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8fUVgul2xg'
  },

  // ----------------------------------------------------------------------------
  // Kategori 2: Beg & Bekas Makanan (5 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'beg-1',
    category: 'Beg & Bekas Makanan',
    name: 'Beg Sekolah (Galas / Troli)',
    defaultPrice: 75,
    searchQuery: 'beg sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8pnvtDkPcj'
  },
  {
    id: 'beg-2',
    category: 'Beg & Bekas Makanan',
    name: 'Beg Tuisyen / Beg Kokurikulum',
    defaultPrice: 35,
    searchQuery: 'beg tuisyen sekolah',
    shopeeUrl: 'https://s.shopee.com.my/70MHhwF5DC'
  },
  {
    id: 'beg-3',
    category: 'Beg & Bekas Makanan',
    name: 'Bekas Makanan (Lunch Box)',
    defaultPrice: 20,
    searchQuery: 'bekas makanan sekolah',
    shopeeUrl: 'https://s.shopee.com.my/7AfhuFERsF'
  },
  {
    id: 'beg-4',
    category: 'Beg & Bekas Makanan',
    name: 'Botol Air Sekolah',
    defaultPrice: 25,
    searchQuery: 'botol air sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8fUVh08jpY'
  },
  {
    id: 'beg-5',
    category: 'Beg & Bekas Makanan',
    name: 'Bekas Alat Tulis (Pencil Case)',
    defaultPrice: 18,
    searchQuery: 'bekas alat tulis sekolah',
    shopeeUrl: 'https://s.shopee.com.my/8pnvtJ86Ub'
  },

  // ----------------------------------------------------------------------------
  // Kategori 3: Alat Tulis & Buku (9 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'alat-1',
    category: 'Alat Tulis & Buku',
    name: 'Buku Tulis & Buku Latihan Sekolah',
    defaultPrice: 35,
    searchQuery: 'buku tulis latihan sekolah',
    shopeeUrl: 'https://s.shopee.com.my/907M5c7T9e'
  },
  {
    id: 'alat-2',
    category: 'Alat Tulis & Buku',
    name: 'Buku Kerja / Buku Aktiviti Tambahan',
    defaultPrice: 45,
    searchQuery: 'buku kerja sekolah',
    shopeeUrl: 'https://s.shopee.com.my/W8ny4K0FD'
  },
  {
    id: 'alat-3',
    category: 'Alat Tulis & Buku',
    name: 'Pensel Kayu / Pensel Mekanikal & Mata',
    defaultPrice: 10,
    searchQuery: 'pensel sekolah',
    shopeeUrl: 'https://s.shopee.com.my/4fyMvj48n2'
  },
  {
    id: 'alat-4',
    category: 'Alat Tulis & Buku',
    name: 'Pen Biru / Hitam / Merah',
    defaultPrice: 10,
    searchQuery: 'pen sekolah',
    shopeeUrl: 'https://s.shopee.com.my/4qHn823VS5'
  },
  {
    id: 'alat-5',
    category: 'Alat Tulis & Buku',
    name: 'Pemadam, Pengasah & Pembaris',
    defaultPrice: 8,
    searchQuery: 'pemadam pengasah pembaris',
    shopeeUrl: 'https://s.shopee.com.my/50bDKL2s78'
  },
  {
    id: 'alat-6',
    category: 'Alat Tulis & Buku',
    name: 'Pensel Warna / Krayon',
    defaultPrice: 18,
    searchQuery: 'pensel warna sekolah',
    shopeeUrl: 'https://s.shopee.com.my/5AudWe2EmB'
  },
  {
    id: 'alat-7',
    category: 'Alat Tulis & Buku',
    name: 'Set Geometri & Kalkulator Saintifik',
    defaultPrice: 35,
    searchQuery: 'set geometri kalkulator saintifik',
    shopeeUrl: 'https://s.shopee.com.my/6AnAiZF6qa'
  },
  {
    id: 'alat-8',
    category: 'Alat Tulis & Buku',
    name: 'Gunting, Gam & Pita Pelekat',
    defaultPrice: 10,
    searchQuery: 'gunting gam alat tulis',
    shopeeUrl: 'https://s.shopee.com.my/60TkWGFkBZ'
  },
  {
    id: 'alat-9',
    category: 'Alat Tulis & Buku',
    name: 'Pembalut Buku & Pelekat Nama',
    defaultPrice: 15,
    searchQuery: 'pembalut buku pelekat nama',
    shopeeUrl: 'https://s.shopee.com.my/6VQ17BDqAg'
  },

  // ----------------------------------------------------------------------------
  // Kategori 4: Yuran & Kelengkapan Tambahan (7 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'yuran-1',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Yuran PIBG & Dana Sekolah',
    defaultPrice: 50,
    searchQuery: 'fail dokumen kelengkapan sekolah',
    shopeeUrl: 'https://s.shopee.com.my/6L6ausETVf'
  },
  {
    id: 'yuran-2',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Yuran Sukan, Majalah & Aktiviti Sekolah',
    defaultPrice: 30,
    searchQuery: 'kelengkapan sukan sekolah',
    shopeeUrl: 'https://s.shopee.com.my/9V3cgh2Q5I'
  },
  {
    id: 'yuran-3',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Lencana Sekolah & Tanda Nama (Name Tag)',
    defaultPrice: 15,
    searchQuery: 'tanda nama sekolah',
    shopeeUrl: 'https://s.shopee.com.my/2gDIYCV51l'
  },
  {
    id: 'yuran-4',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Kamus / Buku Rujukan',
    defaultPrice: 30,
    searchQuery: 'kamus sekolah',
    shopeeUrl: 'https://s.shopee.com.my/3B9Z97TB0s'
  },
  {
    id: 'yuran-5',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Peralatan Lukisan (Kertas, Berus & Warna Air)',
    defaultPrice: 20,
    searchQuery: 'peralatan lukisan warna air sekolah',
    shopeeUrl: 'https://s.shopee.com.my/30q8woToLr'
  },
  {
    id: 'yuran-6',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Pelitup Muka, Tisu & Hand Sanitizer',
    defaultPrice: 15,
    searchQuery: 'pelitup muka tisu sanitizer',
    shopeeUrl: 'https://s.shopee.com.my/3VmPXjRuKy'
  },
  {
    id: 'yuran-7',
    category: 'Yuran & Kelengkapan Tambahan',
    name: 'Payung Lipat / Baju Hujan Sekolah',
    defaultPrice: 20,
    searchQuery: 'payung lipat baju hujan sekolah',
    shopeeUrl: 'https://s.shopee.com.my/3LSzLQSXfx'
  }
];

// Senarai kategori mengikut urutan paparan bersama emoji menggunakan String.fromCodePoint
const CATEGORIES = [
  { name: 'Pakaian Seragam & Kasut', icon: String.fromCodePoint(0x1F455) },
  { name: 'Beg & Bekas Makanan', icon: String.fromCodePoint(0x1F392) },
  { name: 'Alat Tulis & Buku', icon: String.fromCodePoint(0x1F4DA) },
  { name: 'Yuran & Kelengkapan Tambahan', icon: String.fromCodePoint(0x1F3EB) }
];
