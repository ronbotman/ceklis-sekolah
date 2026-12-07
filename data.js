// ==============================================================================
// data.js — Senarai Penuh 30 Barang & Anggaran Harga Default (Newborn Malaysia)
// ==============================================================================
// Fail ini menyimpan data asal senarai 30 barang keperluan bayi.
// Pautan Shopee boleh ditukar kepada pautan affiliate anda pada bila-bila masa.

const DEFAULT_BUDGET = '';

const DEFAULT_ITEMS = [
  // ----------------------------------------------------------------------------
  // Kategori 1: Pakaian & Keperluan Asas (10 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'pakaian-1',
    category: 'Pakaian & Keperluan Asas',
    name: 'Baju Siang / Baju Lubang (Eyelet)',
    defaultPrice: 50,
    shopeeUrl: 'https://s.shopee.com.my/4LLBhJkhs4'
  },
  {
    id: 'pakaian-2',
    category: 'Pakaian & Keperluan Asas',
    name: 'Baju Tidur (Lengan Panjang / Sleepsuit)',
    defaultPrice: 50,
    shopeeUrl: 'https://s.shopee.com.my/4Vebtck4X7'
  },
  {
    id: 'pakaian-3',
    category: 'Pakaian & Keperluan Asas',
    name: 'Kain Bedung',
    defaultPrice: 35,
    shopeeUrl: 'https://s.shopee.com.my/40iLIhlyY2'
  },
  {
    id: 'pakaian-4',
    category: 'Pakaian & Keperluan Asas',
    name: 'Barut Bayi',
    defaultPrice: 20,
    shopeeUrl: 'https://s.shopee.com.my/4B1lV0lLD5'
  },
  {
    id: 'pakaian-5',
    category: 'Pakaian & Keperluan Asas',
    name: 'Sarung Tangan & Kaki (Mitten & Booties)',
    defaultPrice: 30,
    shopeeUrl: 'https://s.shopee.com.my/3g5Uu5nFE0'
  },
  {
    id: 'pakaian-6',
    category: 'Pakaian & Keperluan Asas',
    name: 'Lampin Pakai Buang (Saiz NB, 2 pek)',
    defaultPrice: 70,
    shopeeUrl: 'https://s.shopee.com.my/9AQRSETDVb'
  },
  {
    id: 'pakaian-7',
    category: 'Pakaian & Keperluan Asas',
    name: 'Tisu Basah (Wet Wipes)',
    defaultPrice: 30,
    shopeeUrl: 'https://s.shopee.com.my/80EU45XesO'
  },
  {
    id: 'pakaian-8',
    category: 'Pakaian & Keperluan Asas',
    name: 'Kapas Bayi (Cotton Bud & Cotton Ball)',
    defaultPrice: 15,
    shopeeUrl: 'https://s.shopee.com.my/8AXuGOX1XR'
  },
  {
    id: 'pakaian-9',
    category: 'Pakaian & Keperluan Asas',
    name: 'Sabun Cuci Baju Baby',
    defaultPrice: 25,
    shopeeUrl: 'https://s.shopee.com.my/40iO2qKMVr'
  },
  {
    id: 'pakaian-10',
    category: 'Pakaian & Keperluan Asas',
    name: 'Changing Mat / Pelapik Tukar Lampin',
    defaultPrice: 25,
    shopeeUrl: 'https://s.shopee.com.my/1BOCfdV9GK'
  },

  // ----------------------------------------------------------------------------
  // Kategori 2: Tidur & Penjagaan Diri (8 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'tidur-1',
    category: 'Tidur & Penjagaan Diri',
    name: 'Tilam / Katil Bayi (Playpen / Cot)',
    defaultPrice: 250,
    shopeeUrl: 'https://s.shopee.com.my/8KrKShWOCU'
  },
  {
    id: 'tidur-2',
    category: 'Tidur & Penjagaan Diri',
    name: 'Tab Mandi Bayi (Jenis Boleh Lipat)',
    defaultPrice: 60,
    shopeeUrl: 'https://s.shopee.com.my/8VAkf0VkrX'
  },
  {
    id: 'tidur-3',
    category: 'Tidur & Penjagaan Diri',
    name: 'Mandian Bayi (Head to Toe)',
    defaultPrice: 30,
    shopeeUrl: 'https://s.shopee.com.my/1W10KAPyLb'
  },
  {
    id: 'tidur-4',
    category: 'Tidur & Penjagaan Diri',
    name: 'Losyen & Krim Ruam Bayi',
    defaultPrice: 30,
    shopeeUrl: 'https://s.shopee.com.my/2La7JhMnem'
  },
  {
    id: 'tidur-5',
    category: 'Tidur & Penjagaan Diri',
    name: 'Minyak Telon Bayi',
    defaultPrice: 25,
    shopeeUrl: 'https://s.shopee.com.my/2VtXW0MAJp'
  },
  {
    id: 'tidur-6',
    category: 'Tidur & Penjagaan Diri',
    name: 'Termometer Bayi',
    defaultPrice: 35,
    shopeeUrl: 'https://s.shopee.com.my/20xGv5O4Kk'
  },
  {
    id: 'tidur-7',
    category: 'Tidur & Penjagaan Diri',
    name: 'Set Ketip Kuku Bayi',
    defaultPrice: 20,
    shopeeUrl: 'https://s.shopee.com.my/2BGh7ONQzn'
  },
  {
    id: 'tidur-8',
    category: 'Tidur & Penjagaan Diri',
    name: 'Tuala Mandi Bayi (Cotton / Bamboo)',
    defaultPrice: 35,
    shopeeUrl: 'https://s.shopee.com.my/114mTKVmbJ'
  },

  // ----------------------------------------------------------------------------
  // Kategori 3: Penyusuan (8 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'susu-1',
    category: 'Penyusuan',
    name: 'Pam Susu Elektrik (Handsfree / Double)',
    defaultPrice: 200,
    shopeeUrl: 'https://s.shopee.com.my/8AXuGR97rf'
  },
  {
    id: 'susu-2',
    category: 'Penyusuan',
    name: 'Botol Susu Newborn (Set 3–4 botol)',
    defaultPrice: 100,
    shopeeUrl: 'https://s.shopee.com.my/9071Fy5xAq'
  },
  {
    id: 'susu-3',
    category: 'Penyusuan',
    name: 'Puting Bayi (Pacifier)',
    defaultPrice: 30,
    shopeeUrl: 'https://s.shopee.com.my/9AQRSH5Jpt'
  },
  {
    id: 'susu-4',
    category: 'Penyusuan',
    name: 'Pensteril Botol (Sterilizer)',
    defaultPrice: 100,
    shopeeUrl: 'https://s.shopee.com.my/8fUArM7Dqo'
  },
  {
    id: 'susu-5',
    category: 'Penyusuan',
    name: 'Pemanas Susu (Bottle Warmer)',
    defaultPrice: 60,
    shopeeUrl: 'https://s.shopee.com.my/8pnb3f6aVr'
  },
  {
    id: 'susu-6',
    category: 'Penyusuan',
    name: 'Plastik Simpan Susu',
    defaultPrice: 25,
    shopeeUrl: 'https://s.shopee.com.my/qlJWyjRGa'
  },
  {
    id: 'susu-7',
    category: 'Penyusuan',
    name: 'Beg Penyejuk (Cooler Bag)',
    defaultPrice: 40,
    shopeeUrl: 'https://s.shopee.com.my/gRtKfk4bZ'
  },
  {
    id: 'susu-8',
    category: 'Penyusuan',
    name: 'Berus & Sabun Pencuci Botol Susu',
    defaultPrice: 25,
    shopeeUrl: 'https://s.shopee.com.my/qlMH1WPwI'
  },

  // ----------------------------------------------------------------------------
  // Kategori 4: Keluar Berjalan / Travel (4 barang)
  // ----------------------------------------------------------------------------
  {
    id: 'travel-1',
    category: 'Keluar Berjalan / Travel',
    name: 'Car Seat Bayi (Newborn ke atas)',
    defaultPrice: 350,
    shopeeUrl: 'https://s.shopee.com.my/1BO9vaiAag'
  },
  {
    id: 'travel-2',
    category: 'Keluar Berjalan / Travel',
    name: 'Stroller Bayi (Jenis Lipat Ringan)',
    defaultPrice: 400,
    shopeeUrl: 'https://s.shopee.com.my/114jjHinvf'
  },
  {
    id: 'travel-3',
    category: 'Keluar Berjalan / Travel',
    name: 'Beg Lampin (Diaper Bag)',
    defaultPrice: 80,
    shopeeUrl: 'https://s.shopee.com.my/BVcjklycW'
  },
  {
    id: 'travel-4',
    category: 'Keluar Berjalan / Travel',
    name: 'Baby Carrier / Pengendong Bayi',
    defaultPrice: 120,
    shopeeUrl: 'https://s.shopee.com.my/3qOv6WB0O9'
  }
];

// Senarai kategori mengikut urutan paparan bersama emoji menggunakan String.fromCodePoint
const CATEGORIES = [
  { name: 'Pakaian & Keperluan Asas', icon: String.fromCodePoint(0x1F455) },
  { name: 'Tidur & Penjagaan Diri', icon: String.fromCodePoint(0x1F6C1) },
  { name: 'Penyusuan', icon: String.fromCodePoint(0x1F37C) },
  { name: 'Keluar Berjalan / Travel', icon: String.fromCodePoint(0x1F697) }
];
