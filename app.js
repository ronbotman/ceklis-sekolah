// ==============================================================================
// app.js — Logik Pengiraan Bajet, LocalStorage & Kongsi ke WhatsApp
// ==============================================================================

// Kunci penyimpanan data di dalam pelayar (Browser LocalStorage)
const STORAGE_KEY = 'baby_checklist_data_v1';

// Keadaan Aplikasi (Application State)
let appState = {
  budget: DEFAULT_BUDGET,
  dueDate: null,
  dueDateStart: null,
  items: {}
};

/**
 * Memformat nombor ke dalam format mata wang Malaysia (Contoh: 3000 -> 3,000)
 * @param {number} num 
 * @returns {string}
 */
function formatNumber(num) {
  return Number(num).toLocaleString('en-MY');
}

/**
 * Inisialisasi keadaan aplikasi:
 * 1. Muat turun data daripada LocalStorage jika ada.
 * 2. Jika tiada, sediakan nilai default daripada data.js.
 */
function initializeState() {
  const savedData = localStorage.getItem(STORAGE_KEY);
  
  if (savedData) {
    try {
      const parsed = JSON.parse(savedData);
      appState.budget = (typeof parsed.budget === 'number' || typeof parsed.budget === 'string') ? parsed.budget : DEFAULT_BUDGET;
      appState.dueDate = (typeof parsed.dueDate === 'string' && parsed.dueDate.trim() !== '') ? parsed.dueDate : null;
      appState.dueDateStart = (typeof parsed.dueDateStart === 'string' && parsed.dueDateStart.trim() !== '') ? parsed.dueDateStart : null;
      
      // Jika pengguna ada dueDate tetapi tiada dueDateStart (migrasi dari versi terdahulu)
      if (appState.dueDate && !appState.dueDateStart) {
        appState.dueDateStart = getTodayDateStr();
      }
      appState.items = parsed.items || {};
    } catch (e) {
      console.error('Ralat membaca cache LocalStorage, guna nilai asal.', e);
      resetToDefaults();
    }
  } else {
    resetToDefaults();
  }

  // Pastikan kesemua barang terkini wujud dalam state
  DEFAULT_ITEMS.forEach(item => {
    if (!appState.items[item.id]) {
      appState.items[item.id] = {
        price: item.defaultPrice,
        checked: false
      };
    }
  });

  // Buang item lama yang tidak lagi berada dalam senarai DEFAULT_ITEMS (contoh: item-2 asal yang dipecahkan)
  const currentItemIds = new Set(DEFAULT_ITEMS.map(i => i.id));
  Object.keys(appState.items).forEach(id => {
    if (!currentItemIds.has(id)) {
      delete appState.items[id];
    }
  });

  // Simpan semula struktur terkini yang telah diselaraskan
  saveState();
}

/**
 * Set semula data kepada nilai lalai asal
 */
function resetToDefaults() {
  appState.budget = DEFAULT_BUDGET;
  appState.dueDate = null;
  appState.dueDateStart = null;
  appState.items = {};
  DEFAULT_ITEMS.forEach(item => {
    appState.items[item.id] = {
      price: item.defaultPrice,
      checked: false
    };
  });
}

/**
 * Mendapatkan tarikh hari ini dalam format YYYY-MM-DD mengikut waktu tempatan
 * @returns {string}
 */
function getTodayDateStr() {
  const now = new Date();
  const yyyy = now.getFullYear();
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  return `${yyyy}-${mm}-${dd}`;
}

/**
 * Mengira perbezaan bilangan hari antara tarikh sasaran dan tarikh asas
 * @param {string} targetDateStr Format YYYY-MM-DD
 * @param {string} baseDateStr Format YYYY-MM-DD
 * @returns {number|null}
 */
function getDaysDiff(targetDateStr, baseDateStr) {
  if (!targetDateStr || !baseDateStr) return null;
  const parts1 = targetDateStr.split('-');
  const parts2 = baseDateStr.split('-');
  if (parts1.length !== 3 || parts2.length !== 3) return null;
  const target = new Date(parseInt(parts1[0], 10), parseInt(parts1[1], 10) - 1, parseInt(parts1[2], 10));
  const base = new Date(parseInt(parts2[0], 10), parseInt(parts2[1], 10) - 1, parseInt(parts2[2], 10));
  return Math.round((target.getTime() - base.getTime()) / (1000 * 60 * 60 * 24));
}

/**
 * Menentukan warna teks nombor baki hari mengikut baki masa:
 * - Hijau (#16A34A): > 50% baki masa
 * - Kuning Gelap / Amber (#D97706): > 20% hingga 50% baki masa
 * - Merah (#DC2626): <= 20% baki masa ATAU baki hari <= 14 hari
 * @param {number} bakiHari 
 * @param {string} dueDateStr 
 * @param {string} dueDateStartStr 
 * @returns {string}
 */
function getDueDateColor(bakiHari, dueDateStr, dueDateStartStr) {
  // Amaran segera merah jika 14 hari atau kurang ke Due Date
  if (bakiHari <= 14) {
    return '#DC2626';
  }

  if (!dueDateStartStr) {
    return '#16A34A';
  }

  const jumlahHariAsal = getDaysDiff(dueDateStr, dueDateStartStr);
  if (jumlahHariAsal <= 0) {
    return '#DC2626';
  }

  const ratio = bakiHari / jumlahHariAsal;

  if (ratio > 0.5) {
    return '#16A34A'; // Hijau (> 50%)
  } else if (ratio > 0.2) {
    return '#D97706'; // Kuning Gelap / Amber (> 20% hingga 50%)
  } else {
    return '#DC2626'; // Merah (<= 20%)
  }
}

/**
 * Mengemas kini paparan Due Date dalam kolum kanan secara live
 */
function updateDueDateUI() {
  const dueDatePicker = document.getElementById('dueDatePicker');
  const dueDateDisplay = document.getElementById('dueDateDisplay');

  if (!dueDateDisplay) return;

  if (dueDatePicker) {
    dueDatePicker.value = appState.dueDate || '';
  }

  const calendarIconSvg = `<svg class="duedate-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

  if (!appState.dueDate) {
    dueDateDisplay.innerHTML = `
      <div class="duedate-prompt-wrapper">
        <span class="duedate-prompt">${calendarIconSvg}<span>Pilih Tarikh</span></span>
      </div>
    `;
    return;
  }

  const todayStr = getTodayDateStr();
  const bakiHari = getDaysDiff(appState.dueDate, todayStr);

  if (bakiHari === null) {
    dueDateDisplay.innerHTML = `
      <div class="duedate-prompt-wrapper">
        <span class="duedate-prompt">${calendarIconSvg}<span>Pilih Tarikh</span></span>
      </div>
    `;
    return;
  }

  if (bakiHari > 0) {
    // Masih berbaki: Nombor BESAR & TEBAL + teks sebaris "HARI LAGI" mengikut warna dinamik
    const color = getDueDateColor(bakiHari, appState.dueDate, appState.dueDateStart);
    dueDateDisplay.innerHTML = `
      <div class="duedate-row" style="color: ${color};">
        <span class="duedate-number">${bakiHari}</span>
        <span class="duedate-unit">HARI LAGI</span>
      </div>
    `;
  } else if (bakiHari === 0) {
    // Tepat hari ini (0 hari): HARI INI! warna merah
    dueDateDisplay.innerHTML = `
      <div class="duedate-row">
        <span class="duedate-special-badge" style="color: #DC2626;">HARI INI!</span>
      </div>
    `;
  } else {
    // Sudah melepasi tarikh: TAHNIAH! warna hijau
    dueDateDisplay.innerHTML = `
      <div class="duedate-row">
        <span class="duedate-special-badge" style="color: #16A34A;">TAHNIAH!</span>
      </div>
    `;
  }
}

/**
 * Menyimpan keadaan terkini ke dalam localStorage secara automatik
 */
function saveState() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
}

/**
 * Menjana paparan senarai kategori dan barang ke dalam DOM
 */
function renderChecklist() {
  const container = document.getElementById('checklistContainer');
  if (!container) return;

  container.innerHTML = '';

  // Kumpulkan barang mengikut kategori
  CATEGORIES.forEach(cat => {
    const categoryItems = DEFAULT_ITEMS.filter(item => item.category === cat.name);
    if (categoryItems.length === 0) return;

    // Cipta kad kategori
    const catSection = document.createElement('section');
    catSection.className = 'category-section';

    // Header Kategori
    const catHeader = document.createElement('div');
    catHeader.className = 'category-header';
    catHeader.innerHTML = `
      <div class="category-title">
        <span class="category-icon">${cat.icon}</span>
        <span>${cat.name}</span>
      </div>
      <span class="category-badge">${categoryItems.length} barang</span>
    `;
    catSection.appendChild(catHeader);

    // Senarai Barang (ul)
    const itemsList = document.createElement('ul');
    itemsList.className = 'items-list';

    categoryItems.forEach(item => {
      const itemState = appState.items[item.id] || { price: item.defaultPrice, checked: false };
      const isChecked = itemState.checked;
      const currentPrice = itemState.price;

      const li = document.createElement('li');
      li.className = `item-row ${isChecked ? 'is-completed' : ''}`;
      li.id = `row-${item.id}`;

      li.innerHTML = `
        <div class="item-header-row">
          <label class="custom-checkbox-wrapper" for="chk-${item.id}">
            <input 
              type="checkbox" 
              id="chk-${item.id}" 
              class="custom-checkbox-input"
              ${isChecked ? 'checked' : ''}
              data-item-id="${item.id}"
            >
            <div class="custom-checkbox-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </label>
          <label class="item-label" for="chk-${item.id}">
            ${item.name}
          </label>
        </div>

        <div class="item-controls-row">
          <div class="price-input-wrapper">
            <span class="price-prefix">RM</span>
            <input 
              type="number" 
              class="price-input" 
              min="0" 
              step="1"
              value="${currentPrice}"
              data-item-id="${item.id}"
              inputmode="numeric"
            >
          </div>

          <a 
            href="${item.shopeeUrl}" 
            target="_blank" 
            rel="noopener noreferrer" 
            class="shopee-link"
            title="Cari barang ini di Shopee"
          >
            <svg class="shopee-icon-svg" viewBox="0 0 24 24">
              <path d="M19.5 7.5h-2.25V6.75C17.25 4.68 15.57 3 13.5 3h-3C8.43 3 6.75 4.68 6.75 6.75v.75H4.5c-.83 0-1.5.67-1.5 1.5l1.5 12c.08.66.64 1.16 1.3 1.16h12.4c.66 0 1.22-.5 1.3-1.16l1.5-12c0-.83-.67-1.5-1.5-1.5zM8.25 6.75C8.25 5.51 9.26 4.5 10.5 4.5h3c1.24 0 2.25 1.01 2.25 2.25v.75h-7.5v-.75zm9.95 13.75H5.8l-1.31-10.5h14.02l-1.31 10.5z"/>
            </svg>
            <span>Cari di Shopee</span>
          </a>
        </div>
      `;

      itemsList.appendChild(li);
    });

    catSection.appendChild(itemsList);
    container.appendChild(catSection);
  });
}

/**
 * Mengira jumlah sudah beli, baki bajet, kemajuan progress bar, dan mengemas kini UI secara live
 */
function updateCalculations() {
  const budgetInput = document.getElementById('budgetInput');
  const budgetSlider = document.getElementById('budgetSlider');
  const totalBoughtEl = document.getElementById('totalBought');
  const remainingBudgetEl = document.getElementById('remainingBudget');
  const balanceCard = document.getElementById('balanceCard');
  const progressBarFill = document.getElementById('progressBarFill');
  const progressCountEl = document.getElementById('progressCount');
  const fullEstimateEl = document.getElementById('fullEstimate');
  const totalItemsCountLabel = document.getElementById('totalItemsCountLabel');

  const budget = Number(appState.budget) || 0;
  if (budgetInput && document.activeElement !== budgetInput) {
    budgetInput.value = (appState.budget === '' || appState.budget === null || appState.budget === undefined) ? '' : appState.budget;
  }

  // Segerakkan kedudukan dan warna pengisi slider (julat RM0 - RM5,000)
  if (budgetSlider) {
    const clampedBudget = Math.min(5000, Math.max(0, budget));
    if (document.activeElement !== budgetSlider) {
      budgetSlider.value = clampedBudget;
    }
    const percent = (clampedBudget / 5000) * 100;
    budgetSlider.style.background = `linear-gradient(to right, var(--color-primary) 0%, var(--color-primary) ${percent}%, #E5E9E4 ${percent}%, #E5E9E4 100%)`;
  }

  let totalBought = 0;
  let fullEstimate = 0;
  let completedCount = 0;
  const totalItemsCount = DEFAULT_ITEMS.length;

  if (totalItemsCountLabel) {
    totalItemsCountLabel.textContent = totalItemsCount;
  }

  DEFAULT_ITEMS.forEach(item => {
    const itemData = appState.items[item.id] || { price: item.defaultPrice, checked: false };
    const price = Number(itemData.price) || 0;
    
    fullEstimate += price;

    if (itemData.checked) {
      totalBought += price;
      completedCount++;
    }
  });

  const remaining = budget - totalBought;
  const progressPercent = totalItemsCount > 0 ? Math.round((completedCount / totalItemsCount) * 100) : 0;

  // 1. Papar Sudah Beli
  totalBoughtEl.textContent = `RM ${formatNumber(totalBought)}`;

  // 2. Papar Baki Bajet & Ubah warna jika terlebih bajet (negatif)
  if (remaining < 0) {
    remainingBudgetEl.textContent = `- RM ${formatNumber(Math.abs(remaining))}`;
    balanceCard.classList.add('is-negative');
  } else {
    remainingBudgetEl.textContent = `RM ${formatNumber(remaining)}`;
    balanceCard.classList.remove('is-negative');
  }

  // 3. Papar Progress Bar
  progressBarFill.style.width = `${progressPercent}%`;
  progressCountEl.textContent = `${completedCount} / ${totalItemsCount} barang siap (${progressPercent}%)`;

  // 4. Papar Anggaran Penuh Senarai
  fullEstimateEl.textContent = `RM ${formatNumber(fullEstimate)}`;
}

/**
 * Logik Perkongsian ke WhatsApp
 */
function shareToWhatsApp() {
  const budget = Number(appState.budget) || 0;
  
  let totalBought = 0;
  let completedCount = 0;
  const totalItemsCount = DEFAULT_ITEMS.length;

  DEFAULT_ITEMS.forEach(item => {
    const itemData = appState.items[item.id] || { price: item.defaultPrice, checked: false };
    const price = Number(itemData.price) || 0;
    if (itemData.checked) {
      totalBought += price;
      completedCount++;
    }
  });

  const remaining = budget - totalBought;
  const remainingStr = remaining < 0 
    ? `-RM ${formatNumber(Math.abs(remaining))} (Lebih Bajet!)` 
    : `RM ${formatNumber(remaining)}`;

  // Kod Unicode selamat 100% menggunakan String.fromCodePoint
  const ICON_CHECKED = String.fromCodePoint(0x2705);   // ✅
  const ICON_UNCHECKED = String.fromCodePoint(0x274E); // ❎
  const EMOJI_BABY = String.fromCodePoint(0x1F476);    // 👶
  const EMOJI_MONEY = String.fromCodePoint(0x1F4B0);   // 💰
  const EMOJI_LIST = String.fromCodePoint(0x1F4CB);    // 📋

  // Peta ikon kategori selamat daripada sebarang ralat encoding
  const CATEGORY_ICONS = {
    'Pakaian & Keperluan Asas': String.fromCodePoint(0x1F455),
    'Tidur & Penjagaan Diri': String.fromCodePoint(0x1F6C1),
    'Penyusuan': String.fromCodePoint(0x1F37C),
    'Keluar Berjalan / Travel': String.fromCodePoint(0x1F697)
  };

  // Tambah baris Due Date di bahagian atas mesej jika telah ditetapkan
  let dueDateLine = '';
  if (appState.dueDate) {
    const todayStr = getTodayDateStr();
    const bakiHari = getDaysDiff(appState.dueDate, todayStr);
    if (bakiHari !== null) {
      const EMOJI_HOURGLASS = String.fromCodePoint(0x23F3); // ⏳
      const EMOJI_PARTY = String.fromCodePoint(0x1F389);     // 🎉
      if (bakiHari > 0) {
        dueDateLine = `${EMOJI_HOURGLASS} _${bakiHari} hari lagi ke Tarikh Kelahiran_\n`;
      } else if (bakiHari === 0) {
        dueDateLine = `${EMOJI_PARTY} _Hari ini Tarikh Kelahiran anda!_\n`;
      } else {
        dueDateLine = `${EMOJI_BABY} _Tahniah! Sudah melepasi Tarikh Kelahiran_\n`;
      }
    }
  }

  // Bina Teks WhatsApp yang kemas selari dengan tajuk baharu
  let message = `*Senarai & Bajet Barangan Baby ${EMOJI_BABY}*\n`;
  message += `_Tak perlu berlebihan, dahulukan yang penting._\n`;
  if (dueDateLine) {
    message += `${dueDateLine}\n`;
  } else {
    message += `\n`;
  }
  message += `${EMOJI_MONEY} *Ringkasan Bajet:*\n`;
  message += `• Bajet Anda: RM ${formatNumber(budget)}\n`;
  message += `• Sudah Guna: RM ${formatNumber(totalBought)}\n`;
  message += `• Baki Bajet: ${remainingStr}\n`;
  message += `• Kemajuan: ${completedCount}/${totalItemsCount} barang siap\n\n`;
  message += `${EMOJI_LIST} *Senarai Barang:*\n`;

  CATEGORIES.forEach(cat => {
    const catItems = DEFAULT_ITEMS.filter(item => item.category === cat.name);
    if (catItems.length === 0) return;

    const icon = CATEGORY_ICONS[cat.name] || cat.icon || '';
    message += `\n*${icon} ${cat.name}*\n`;
    catItems.forEach(item => {
      const itemData = appState.items[item.id] || { price: item.defaultPrice, checked: false };
      const formattedPrice = formatNumber(itemData.price);

      if (itemData.checked) {
        // Jika barang SUDAH di-tick: ✅ [Nama Barang] — RM[Harga]
        message += `${ICON_CHECKED} ${item.name} — RM${formattedPrice}\n`;
      } else {
        // Jika barang BELUM di-tick: ❎ [Nama Barang] — BELUM BELI - Anggaran harga RM[Harga]
        message += `${ICON_UNCHECKED} ${item.name} — BELUM BELI - Anggaran harga RM${formattedPrice}\n`;
      }
    });
  });

  // Nota penutup berserta pautan web app
  message += `\nSenarai ini dijana oleh *ceklis*.\n`;
  message += `https://ceklis-baby.pages.dev/`;

  // Kodkan keseluruhan teks mesej sekali sahaja dan buka terus menggunakan api.whatsapp.com
  const whatsappUrl = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(message);
  window.open(whatsappUrl, '_blank');
}

/**
 * Menyambung semua event listener untuk interaktiviti
 */
function setupEventListeners() {
  // 1. Input Bajet Anda & Slider Bajet
  const budgetInput = document.getElementById('budgetInput');
  const budgetSlider = document.getElementById('budgetSlider');

  // Bila pengguna taip nombor pada kotak input
  budgetInput.addEventListener('input', (e) => {
    const rawVal = e.target.value.trim();
    if (rawVal === '') {
      appState.budget = '';
    } else {
      const val = Number(rawVal);
      appState.budget = isNaN(val) ? 0 : val;
    }
    if (budgetSlider) {
      const numVal = Number(appState.budget) || 0;
      budgetSlider.value = Math.min(5000, Math.max(0, numVal));
    }
    saveState();
    updateCalculations();
  });

  // Bila pengguna tarik slider interaktif
  if (budgetSlider) {
    budgetSlider.addEventListener('input', (e) => {
      const val = Number(e.target.value);
      appState.budget = val;
      if (budgetInput) {
        budgetInput.value = val;
      }
      saveState();
      updateCalculations();
    });
  }

  // 2. Delegate Event untuk Senarai Semak (Checkbox & Input Harga)
  const container = document.getElementById('checklistContainer');
  
  // Perubahan Checkbox
  container.addEventListener('change', (e) => {
    if (e.target.classList.contains('custom-checkbox-input')) {
      const itemId = e.target.dataset.itemId;
      const isChecked = e.target.checked;
      
      if (!appState.items[itemId]) {
        appState.items[itemId] = { price: 0, checked: false };
      }
      appState.items[itemId].checked = isChecked;

      // Kemas kini visual baris (strikethrough)
      const row = document.getElementById(`row-${itemId}`);
      if (row) {
        if (isChecked) {
          row.classList.add('is-completed');
        } else {
          row.classList.remove('is-completed');
        }
      }

      saveState();
      updateCalculations();
    }
  });

  // Perubahan Input Harga
  container.addEventListener('input', (e) => {
    if (e.target.classList.contains('price-input')) {
      const itemId = e.target.dataset.itemId;
      const newPrice = Math.max(0, Number(e.target.value) || 0);

      if (!appState.items[itemId]) {
        appState.items[itemId] = { price: newPrice, checked: false };
      } else {
        appState.items[itemId].price = newPrice;
      }

      saveState();
      updateCalculations();
    }
  });

  // 3. Butang Kongsi ke WhatsApp
  const btnShareWhatsapp = document.getElementById('btnShareWhatsapp');
  btnShareWhatsapp.addEventListener('click', shareToWhatsApp);

  // 4. Butang Reset Semula
  const btnReset = document.getElementById('btnReset');
  btnReset.addEventListener('click', () => {
    const confirmed = window.confirm(
      'Adakah anda pasti mahu set semula senarai semak dan bajet?\n\nSemua perubahan harga dan tanda selesai akan kembali kepada nilai asal.'
    );
    if (confirmed) {
      localStorage.removeItem(STORAGE_KEY);
      resetToDefaults();
      saveState();
      renderChecklist();
      updateCalculations();
      updateDueDateUI();
    }
  });

  // 5. Pemilih Tarikh Due Date
  const dueDatePicker = document.getElementById('dueDatePicker');
  if (dueDatePicker) {
    dueDatePicker.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val && val.trim() !== '') {
        appState.dueDate = val;
        // Simpan tarikh hari ini sebagai dueDateStart apabila pengguna tetapkan / tukar tarikh
        appState.dueDateStart = getTodayDateStr();
      } else {
        appState.dueDate = null;
        appState.dueDateStart = null;
      }
      saveState();
      updateDueDateUI();
    });
  }
}

// Inisialisasi aplikasi apabila halaman siap dimuatkan
document.addEventListener('DOMContentLoaded', () => {
  initializeState();
  renderChecklist();
  updateCalculations();
  updateDueDateUI();
  setupEventListeners();
});
