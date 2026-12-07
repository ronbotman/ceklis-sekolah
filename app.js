// ==============================================================================
// app.js — Logik Pengiraan Bajet, Kuantiti, LocalStorage & Kongsi ke WhatsApp
// ==============================================================================

// Kunci penyimpanan data berasingan untuk ceklis-sekolah
const STORAGE_KEY = 'ceklis_sekolah_data_v1';

// Keadaan Aplikasi (Application State)
let appState = {
  budget: DEFAULT_BUDGET,
  dueDate: null,
  dueDateStart: null,
  items: {},
  customItems: [],
  deletedItemIds: []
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
 * Mengelakkan aksara khas HTML daripada merosakkan paparan DOM
 * @param {string} str
 * @returns {string}
 */
function escapeHtml(str) {
  return String(str)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Mendapatkan senarai penuh barang aktif (barang asal yang belum dibuang + barang tambah sendiri)
 * @returns {Array}
 */
function getActiveItems() {
  const deletedSet = new Set(appState.deletedItemIds || []);
  const activeDefaults = DEFAULT_ITEMS.filter(item => !deletedSet.has(item.id));
  const custom = Array.isArray(appState.customItems) ? appState.customItems : [];
  return [...activeDefaults, ...custom];
}

/**
 * Mendapatkan state item dengan nilai lalai selamat (kuantiti minimum 1)
 * @param {Object} item
 * @returns {{price: number, qty: number, checked: boolean}}
 */
function getItemState(item) {
  const saved = appState.items[item.id];
  const fallbackPrice = Number(item.defaultPrice) || 0;
  if (!saved) {
    return { price: fallbackPrice, qty: 1, checked: false };
  }
  const price = Math.max(0, Number(saved.price));
  const qty = Math.max(1, parseInt(saved.qty, 10) || 1);
  return {
    price: Number.isNaN(price) ? fallbackPrice : price,
    qty,
    checked: Boolean(saved.checked)
  };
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
      appState.budget = (typeof parsed.budget === 'number' || typeof parsed.budget === 'string')
        ? parsed.budget
        : DEFAULT_BUDGET;
      appState.dueDate = (typeof parsed.dueDate === 'string' && parsed.dueDate.trim() !== '')
        ? parsed.dueDate
        : null;
      appState.dueDateStart = (typeof parsed.dueDateStart === 'string' && parsed.dueDateStart.trim() !== '')
        ? parsed.dueDateStart
        : null;

      if (appState.dueDate && !appState.dueDateStart) {
        appState.dueDateStart = getTodayDateStr();
      }

      appState.items = (parsed.items && typeof parsed.items === 'object') ? parsed.items : {};
      appState.customItems = Array.isArray(parsed.customItems) ? parsed.customItems : [];
      appState.deletedItemIds = Array.isArray(parsed.deletedItemIds) ? parsed.deletedItemIds : [];
    } catch (e) {
      console.error('Ralat membaca cache LocalStorage, guna nilai asal.', e);
      resetToDefaults();
    }
  } else {
    resetToDefaults();
  }

  // Pastikan kesemua item aktif mempunyai struktur lengkap { price, qty, checked }
  const activeItems = getActiveItems();
  const activeIds = new Set(activeItems.map(i => i.id));

  activeItems.forEach(item => {
    appState.items[item.id] = getItemState(item);
  });

  // Bersihkan item yatim daripada state
  Object.keys(appState.items).forEach(id => {
    if (!activeIds.has(id)) {
      delete appState.items[id];
    }
  });

  saveState();
}

/**
 * Set semula data kepada nilai lalai asal
 */
function resetToDefaults() {
  appState.budget = DEFAULT_BUDGET;
  appState.dueDate = null;
  appState.dueDateStart = null;
  appState.customItems = [];
  appState.deletedItemIds = [];
  appState.items = {};
  DEFAULT_ITEMS.forEach(item => {
    appState.items[item.id] = {
      price: item.defaultPrice,
      qty: 1,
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
 * Menentukan warna teks nombor baki hari mengikut baki masa
 * @param {number} bakiHari
 * @param {string} dueDateStr
 * @param {string} dueDateStartStr
 * @returns {string}
 */
function getDueDateColor(bakiHari, dueDateStr, dueDateStartStr) {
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
    return '#16A34A';
  } else if (ratio > 0.2) {
    return '#D97706';
  } else {
    return '#DC2626';
  }
}

/**
 * Mengemas kini paparan Tarikh Buka Sekolah dalam kolum kanan secara live
 */
function updateDueDateUI() {
  const dueDatePicker = document.getElementById('dueDatePicker');
  const dueDateDisplay = document.getElementById('dueDateDisplay');

  if (!dueDateDisplay) return;

  if (dueDatePicker) {
    dueDatePicker.value = appState.dueDate || '';
  }

  const calendarIconSvg = `<svg class="duedate-icon-svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="3" y="4" width="18" height="18" rx="2"/><line x1="16" y1="2" x2="16" y2="6"/><line x1="8" y1="2" x2="8" y2="6"/><line x1="3" y1="10" x2="21" y2="10"/></svg>`;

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
    const color = getDueDateColor(bakiHari, appState.dueDate, appState.dueDateStart);
    dueDateDisplay.innerHTML = `
      <div class="duedate-row" style="color: ${color};">
        <span class="duedate-number">${bakiHari}</span>
        <span class="duedate-unit">HARI LAGI</span>
      </div>
    `;
  } else if (bakiHari === 0) {
    dueDateDisplay.innerHTML = `
      <div class="duedate-row">
        <span class="duedate-special-badge" style="color: #DC2626;">HARI INI!</span>
      </div>
    `;
  } else {
    dueDateDisplay.innerHTML = `
      <div class="duedate-row">
        <span class="duedate-special-badge" style="color: #16A34A;">SELAMAT BERSEKOLAH!</span>
      </div>
    `;
  }
}

/**
 * Konfigurasi pautan platform beli-belah (mudah ditambah parameter affiliate kelak)
 */
const SHOP_PLATFORM_CONFIG = {
  shopee: {
    baseUrl: 'https://shopee.com.my/search',
    queryParam: 'keyword',
    extraParams: {}
  },
  tiktok: {
    baseUrl: 'https://www.tiktok.com/search',
    queryParam: 'q',
    extraParams: {}
  }
};

/**
 * Membina URL carian atau pautan affiliate terus bagi platform tertentu
 * @param {'shopee'|'tiktok'} platform
 * @param {Object} item
 * @returns {string}
 */
function buildShopUrl(platform, item) {
  const directUrl = platform === 'shopee' ? item.shopeeUrl : item.tiktokUrl;
  if (typeof directUrl === 'string' && directUrl.trim() !== '') {
    return directUrl.trim();
  }

  const config = SHOP_PLATFORM_CONFIG[platform];
  if (!config) return '#';

  const platformQuery = platform === 'shopee' ? item.shopeeQuery : item.tiktokQuery;
  const query = (platformQuery || item.searchQuery || item.name || '').trim();

  const encodeQueryValue = (val) => encodeURIComponent(val).replace(/%20/g, '+');
  const params = [`${encodeURIComponent(config.queryParam)}=${encodeQueryValue(query)}`];

  if (config.extraParams && typeof config.extraParams === 'object') {
    Object.entries(config.extraParams).forEach(([key, val]) => {
      if (val !== undefined && val !== null && String(val) !== '') {
        params.push(`${encodeURIComponent(key)}=${encodeURIComponent(String(val))}`);
      }
    });
  }

  return `${config.baseUrl}?${params.join('&')}`;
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
  const activeItems = getActiveItems();

  CATEGORIES.forEach(cat => {
    const categoryItems = activeItems.filter(item => item.category === cat.name);
    if (categoryItems.length === 0) return;

    const catSection = document.createElement('section');
    catSection.className = 'category-section';

    // Header Kategori dengan jumlah kategori dan kemajuan item
    const catHeader = document.createElement('div');
    catHeader.className = 'category-header';
    catHeader.innerHTML = `
      <div class="category-title">
        <span class="category-icon">${cat.icon}</span>
        <span>${escapeHtml(cat.name)}</span>
      </div>
      <div class="category-meta">
        <span class="category-total" data-category-total="${escapeHtml(cat.name)}">RM 0</span>
        <span class="category-badge" data-category-badge="${escapeHtml(cat.name)}">0/${categoryItems.length} siap</span>
      </div>
    `;
    catSection.appendChild(catHeader);

    // Senarai Barang (ul)
    const itemsList = document.createElement('ul');
    itemsList.className = 'items-list';

    categoryItems.forEach(item => {
      const itemState = getItemState(item);
      const isChecked = itemState.checked;
      const currentPrice = itemState.price;
      const currentQty = itemState.qty;
      const subtotal = currentPrice * currentQty;
      const safeId = escapeHtml(item.id);
      const safeName = escapeHtml(item.name);
      const shopeeUrl = escapeHtml(buildShopUrl('shopee', item));
      const tiktokUrl = escapeHtml(buildShopUrl('tiktok', item));
      const isCustomItem = appState.customItems.some(c => c.id === item.id);
      const deleteBtnHtml = isCustomItem
        ? `<button
            type="button"
            class="btn-delete-item"
            data-item-id="${safeId}"
            aria-label="Buang ${safeName}"
            title="Buang barang ini"
          >&times;</button>`
        : '';

      const li = document.createElement('li');
      li.className = `item-row ${isChecked ? 'is-completed' : ''}`;
      li.id = `row-${safeId}`;

      li.innerHTML = `
        <div class="item-header-row">
          <label class="custom-checkbox-wrapper" for="chk-${safeId}">
            <input
              type="checkbox"
              id="chk-${safeId}"
              class="custom-checkbox-input"
              ${isChecked ? 'checked' : ''}
              data-item-id="${safeId}"
            >
            <div class="custom-checkbox-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.5" aria-hidden="true">
                <polyline points="20 6 9 17 4 12"></polyline>
              </svg>
            </div>
          </label>
          <label class="item-label" for="chk-${safeId}">
            ${safeName}
          </label>
          ${deleteBtnHtml}
        </div>

        <div class="item-controls-row">
          <div class="item-inputs-left">
            <div class="price-input-wrapper">
              <span class="price-prefix">RM</span>
              <input
                type="number"
                class="price-input"
                min="0"
                step="1"
                value="${currentPrice}"
                data-item-id="${safeId}"
                inputmode="numeric"
                aria-label="Harga seunit untuk ${safeName}"
              >
            </div>

            <div class="qty-stepper" aria-label="Kuantiti untuk ${safeName}">
              <button
                type="button"
                class="qty-btn qty-minus"
                data-item-id="${safeId}"
                ${currentQty <= 1 ? 'disabled' : ''}
                aria-label="Kurangkan kuantiti ${safeName}"
              >−</button>
              <span class="qty-value" data-qty-for="${safeId}">${currentQty}</span>
              <button
                type="button"
                class="qty-btn qty-plus"
                data-item-id="${safeId}"
                aria-label="Tambah kuantiti ${safeName}"
              >+</button>
            </div>
          </div>

          <span
            class="item-subtotal ${currentQty > 1 ? 'has-multiplier' : ''}"
            data-subtotal-for="${safeId}"
          >RM ${formatNumber(subtotal)}</span>
        </div>

        <div class="item-shop-row">
          <div class="item-shop-links">
            <span class="shop-cta-label">Cari di:</span>
            <a
              href="${shopeeUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="shop-pill shop-pill-shopee"
              title="Cari ${safeName} di Shopee"
              aria-label="Cari ${safeName} di Shopee"
            >
              <svg class="shop-pill-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.5 7.5h-2.25V6.75C17.25 4.68 15.57 3 13.5 3h-3C8.43 3 6.75 4.68 6.75 6.75v.75H4.5c-.83 0-1.5.67-1.5 1.5l1.5 12c.08.66.64 1.16 1.3 1.16h12.4c.66 0 1.22-.5 1.3-1.16l1.5-12c0-.83-.67-1.5-1.5-1.5zM8.25 6.75C8.25 5.51 9.26 4.5 10.5 4.5h3c1.24 0 2.25 1.01 2.25 2.25v.75h-7.5v-.75zm9.95 13.75H5.8l-1.31-10.5h14.02l-1.31 10.5z"/>
              </svg>
              <span>Shopee</span>
            </a>
            <a
              href="${tiktokUrl}"
              target="_blank"
              rel="noopener noreferrer"
              class="shop-pill shop-pill-tiktok"
              title="Cari ${safeName} di TikTok"
              aria-label="Cari ${safeName} di TikTok"
            >
              <svg class="shop-pill-icon" viewBox="0 0 24 24" aria-hidden="true">
                <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1v-3.5a6.37 6.37 0 0 0-.79-.05A6.34 6.34 0 0 0 3.15 15.2a6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.34-6.34V8.73a8.19 8.19 0 0 0 4.76 1.52V6.8a4.84 4.84 0 0 1-1-.11z"/>
              </svg>
              <span>TikTok</span>
            </a>
          </div>
        </div>
      `;

      itemsList.appendChild(li);
    });

    catSection.appendChild(itemsList);
    container.appendChild(catSection);
  });
}

/**
 * Mengira subtotal item (harga * kuantiti), jumlah kategori, jumlah sudah guna,
 * baki bajet, anggaran penuh dan mengemas kini DOM secara live
 */
function updateCalculations() {
  const budgetInput = document.getElementById('budgetInput');
  const budgetSlider = document.getElementById('budgetSlider');
  const totalBoughtEl = document.getElementById('totalBought');
  const remainingBudgetEl = document.getElementById('remainingBudget');
  const balanceLabelEl = document.getElementById('balanceLabel');
  const balanceCard = document.getElementById('balanceCard');
  const progressBarFill = document.getElementById('progressBarFill');
  const progressCountEl = document.getElementById('progressCount');
  const fullEstimateEl = document.getElementById('fullEstimate');
  const totalItemsCountLabel = document.getElementById('totalItemsCountLabel');

  const budget = Number(appState.budget) || 0;
  if (budgetInput && document.activeElement !== budgetInput) {
    budgetInput.value = (appState.budget === '' || appState.budget === null || appState.budget === undefined)
      ? ''
      : appState.budget;
  }

  // Segerakkan kedudukan dan warna pengisi slider (julat RM0 - RM5,000)
  if (budgetSlider) {
    const clampedBudget = Math.min(5000, Math.max(0, budget));
    if (document.activeElement !== budgetSlider) {
      budgetSlider.value = clampedBudget;
    }
    const percent = (clampedBudget / 5000) * 100;
    budgetSlider.style.background = `linear-gradient(to right, var(--color-glue) 0%, var(--color-glue) ${percent}%, #EFE7C8 ${percent}%, #EFE7C8 100%)`;
  }

  const activeItems = getActiveItems();
  const totalItemsCount = activeItems.length;

  let totalBought = 0;
  let fullEstimate = 0;
  let completedCount = 0;

  const categoryStats = {};
  CATEGORIES.forEach(cat => {
    categoryStats[cat.name] = { total: 0, checked: 0, count: 0 };
  });

  if (totalItemsCountLabel) {
    totalItemsCountLabel.textContent = totalItemsCount;
  }

  activeItems.forEach(item => {
    const itemData = getItemState(item);
    const subtotal = itemData.price * itemData.qty;

    fullEstimate += subtotal;

    if (categoryStats[item.category]) {
      categoryStats[item.category].total += subtotal;
      categoryStats[item.category].count += 1;
      if (itemData.checked) {
        categoryStats[item.category].checked += 1;
      }
    }

    if (itemData.checked) {
      totalBought += subtotal;
      completedCount++;
    }

    // Kemas kini paparan subtotal setiap item tanpa merender semula seluruh senarai
    const subtotalEl = document.querySelector(`[data-subtotal-for="${CSS.escape(item.id)}"]`);
    if (subtotalEl) {
      subtotalEl.textContent = `RM ${formatNumber(subtotal)}`;
      if (itemData.qty > 1) {
        subtotalEl.classList.add('has-multiplier');
      } else {
        subtotalEl.classList.remove('has-multiplier');
      }
    }
  });

  // Kemas kini jumlah & kemajuan setiap kategori
  CATEGORIES.forEach(cat => {
    const stats = categoryStats[cat.name];
    const catTotalEl = document.querySelector(`[data-category-total="${CSS.escape(cat.name)}"]`);
    const catBadgeEl = document.querySelector(`[data-category-badge="${CSS.escape(cat.name)}"]`);
    if (catTotalEl) {
      catTotalEl.textContent = `RM ${formatNumber(stats.total)}`;
    }
    if (catBadgeEl) {
      catBadgeEl.textContent = `${stats.checked}/${stats.count} siap`;
    }
  });

  const remaining = budget - totalBought;
  const progressPercent = totalItemsCount > 0 ? Math.round((completedCount / totalItemsCount) * 100) : 0;

  // 1. Papar Sudah Guna
  totalBoughtEl.textContent = `RM ${formatNumber(totalBought)}`;

  // 2. Papar Baki / Lebih Bajet
  if (remaining < 0) {
    if (balanceLabelEl) balanceLabelEl.textContent = 'Lebih Bajet';
    remainingBudgetEl.textContent = `- RM ${formatNumber(Math.abs(remaining))}`;
    balanceCard.classList.add('is-negative');
  } else {
    if (balanceLabelEl) balanceLabelEl.textContent = 'Baki Bajet';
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
  const activeItems = getActiveItems();

  let totalBought = 0;
  let fullEstimate = 0;
  let completedCount = 0;
  const totalItemsCount = activeItems.length;

  activeItems.forEach(item => {
    const itemData = getItemState(item);
    const subtotal = itemData.price * itemData.qty;
    fullEstimate += subtotal;
    if (itemData.checked) {
      totalBought += subtotal;
      completedCount++;
    }
  });

  const remaining = budget - totalBought;
  const remainingStr = remaining < 0
    ? `-RM ${formatNumber(Math.abs(remaining))} (Lebih Bajet!)`
    : `RM ${formatNumber(remaining)}`;

  // Kod Unicode selamat menggunakan String.fromCodePoint
  const ICON_CHECKED = String.fromCodePoint(0x2705);   // ✅
  const ICON_UNCHECKED = String.fromCodePoint(0x274E); // ❎
  const EMOJI_BAG = String.fromCodePoint(0x1F392);     // 🎒
  const EMOJI_MONEY = String.fromCodePoint(0x1F4B0);   // 💰
  const EMOJI_LIST = String.fromCodePoint(0x1F4CB);    // 📋

  const CATEGORY_ICONS = {
    'Pakaian Seragam & Kasut': String.fromCodePoint(0x1F455),
    'Beg & Bekas Makanan': String.fromCodePoint(0x1F392),
    'Alat Tulis & Buku': String.fromCodePoint(0x1F4DA),
    'Yuran & Kelengkapan Tambahan': String.fromCodePoint(0x1F3EB)
  };

  let dueDateLine = '';
  if (appState.dueDate) {
    const todayStr = getTodayDateStr();
    const bakiHari = getDaysDiff(appState.dueDate, todayStr);
    if (bakiHari !== null) {
      const EMOJI_HOURGLASS = String.fromCodePoint(0x23F3); // ⏳
      const EMOJI_PARTY = String.fromCodePoint(0x1F389);     // 🎉
      if (bakiHari > 0) {
        dueDateLine = `${EMOJI_HOURGLASS} _${bakiHari} hari lagi ke Tarikh Buka Sekolah_\n`;
      } else if (bakiHari === 0) {
        dueDateLine = `${EMOJI_PARTY} _Hari ini Tarikh Buka Sekolah!_\n`;
      } else {
        dueDateLine = `${EMOJI_BAG} _Selamat kembali ke sekolah!_\n`;
      }
    }
  }

  let message = `*Senarai & Bajet Persiapan Sekolah ${EMOJI_BAG}*\n`;
  message += `_Rancang keperluan sekolah anak dengan tenang, ikut bajet._\n`;
  if (dueDateLine) {
    message += `${dueDateLine}\n`;
  } else {
    message += `\n`;
  }
  message += `${EMOJI_MONEY} *Ringkasan Bajet:*\n`;
  message += `• Bajet Anda: RM ${formatNumber(budget)}\n`;
  message += `• Sudah Guna: RM ${formatNumber(totalBought)}\n`;
  message += `• Baki Bajet: ${remainingStr}\n`;
  message += `• Anggaran Penuh Senarai: RM ${formatNumber(fullEstimate)}\n`;
  message += `• Kemajuan: ${completedCount}/${totalItemsCount} barang siap\n\n`;
  message += `${EMOJI_LIST} *Senarai Barang:*\n`;

  CATEGORIES.forEach(cat => {
    const catItems = activeItems.filter(item => item.category === cat.name);
    if (catItems.length === 0) return;

    const catTotal = catItems.reduce((sum, item) => {
      const itemData = getItemState(item);
      return sum + (itemData.price * itemData.qty);
    }, 0);

    const icon = CATEGORY_ICONS[cat.name] || cat.icon || '';
    message += `\n*${icon} ${cat.name} (RM ${formatNumber(catTotal)})*\n`;

    catItems.forEach(item => {
      const itemData = getItemState(item);
      const subtotal = itemData.price * itemData.qty;
      const qtyDetail = itemData.qty > 1
        ? `${itemData.qty}x @ RM${formatNumber(itemData.price)}`
        : `1x`;

      if (itemData.checked) {
        message += `${ICON_CHECKED} ${item.name} (${qtyDetail}) — RM${formatNumber(subtotal)}\n`;
      } else {
        message += `${ICON_UNCHECKED} ${item.name} (${qtyDetail}) — BELUM BELI (Anggaran RM${formatNumber(subtotal)})\n`;
      }
    });
  });

  message += `\nSenarai ini dijana oleh *ceklis*.\n`;
  message += `https://www.facebook.com/ceklis.my`;

  const whatsappUrl = 'https://api.whatsapp.com/send?text=' + encodeURIComponent(message);
  window.open(whatsappUrl, '_blank');
}

/**
 * Mengubah kuantiti sesuatu item (minimum 1)
 * @param {string} itemId
 * @param {number} delta
 */
function adjustItemQty(itemId, delta) {
  const item = getActiveItems().find(i => i.id === itemId);
  if (!item) return;

  const current = getItemState(item);
  const nextQty = Math.max(1, current.qty + delta);
  if (nextQty === current.qty) return;

  appState.items[itemId] = {
    price: current.price,
    qty: nextQty,
    checked: current.checked
  };

  const qtyValueEl = document.querySelector(`[data-qty-for="${CSS.escape(itemId)}"]`);
  if (qtyValueEl) {
    qtyValueEl.textContent = nextQty;
  }

  const row = document.getElementById(`row-${itemId}`);
  if (row) {
    const minusBtn = row.querySelector('.qty-minus');
    if (minusBtn) {
      minusBtn.disabled = nextQty <= 1;
    }
  }

  saveState();
  updateCalculations();
}

/**
 * Membuang item daripada senarai semak
 * @param {string} itemId
 */
function deleteItem(itemId) {
  const item = getActiveItems().find(i => i.id === itemId);
  if (!item) return;

  const confirmed = window.confirm(`Buang "${item.name}" daripada senarai?`);
  if (!confirmed) return;

  const isCustom = appState.customItems.some(i => i.id === itemId);
  if (isCustom) {
    appState.customItems = appState.customItems.filter(i => i.id !== itemId);
  } else if (!appState.deletedItemIds.includes(itemId)) {
    appState.deletedItemIds.push(itemId);
  }

  delete appState.items[itemId];

  saveState();
  renderChecklist();
  updateCalculations();
}

/**
 * Menyambung semua event listener untuk interaktiviti
 */
function setupEventListeners() {
  // 1. Input Bajet Anda & Slider Bajet
  const budgetInput = document.getElementById('budgetInput');
  const budgetSlider = document.getElementById('budgetSlider');

  budgetInput.addEventListener('input', (e) => {
    const rawVal = e.target.value.trim();
    if (rawVal === '') {
      appState.budget = '';
    } else {
      const val = Number(rawVal);
      appState.budget = isNaN(val) ? 0 : Math.max(0, val);
    }
    if (budgetSlider) {
      const numVal = Number(appState.budget) || 0;
      budgetSlider.value = Math.min(5000, Math.max(0, numVal));
    }
    saveState();
    updateCalculations();
  });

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

  // 2. Delegate Event untuk Senarai Semak (Checkbox, Harga, Kuantiti & Buang)
  const container = document.getElementById('checklistContainer');

  container.addEventListener('change', (e) => {
    if (e.target.classList.contains('custom-checkbox-input')) {
      const itemId = e.target.dataset.itemId;
      const isChecked = e.target.checked;
      const item = getActiveItems().find(i => i.id === itemId);
      const current = item ? getItemState(item) : { price: 0, qty: 1, checked: false };

      appState.items[itemId] = {
        price: current.price,
        qty: current.qty,
        checked: isChecked
      };

      const row = document.getElementById(`row-${itemId}`);
      if (row) {
        row.classList.toggle('is-completed', isChecked);
      }

      saveState();
      updateCalculations();
    }
  });

  container.addEventListener('input', (e) => {
    if (e.target.classList.contains('price-input')) {
      const itemId = e.target.dataset.itemId;
      const newPrice = Math.max(0, Number(e.target.value) || 0);
      const item = getActiveItems().find(i => i.id === itemId);
      const current = item ? getItemState(item) : { price: 0, qty: 1, checked: false };

      appState.items[itemId] = {
        price: newPrice,
        qty: current.qty,
        checked: current.checked
      };

      saveState();
      updateCalculations();
    }
  });

  container.addEventListener('click', (e) => {
    const shopPill = e.target.closest('.shop-pill');
    if (shopPill) {
      e.stopPropagation();
      return;
    }

    const minusBtn = e.target.closest('.qty-minus');
    if (minusBtn) {
      adjustItemQty(minusBtn.dataset.itemId, -1);
      return;
    }

    const plusBtn = e.target.closest('.qty-plus');
    if (plusBtn) {
      adjustItemQty(plusBtn.dataset.itemId, 1);
      return;
    }

    const deleteBtn = e.target.closest('.btn-delete-item');
    if (deleteBtn) {
      deleteItem(deleteBtn.dataset.itemId);
    }
  });

  // 3. Borang Tambah Barang Sendiri
  const btnToggleAdd = document.getElementById('btnToggleAdd');
  const addItemPanel = document.getElementById('addItemPanel');
  const btnCancelAdd = document.getElementById('btnCancelAdd');
  const newItemNameInput = document.getElementById('newItemName');
  const newItemCategorySelect = document.getElementById('newItemCategory');
  const newItemPriceInput = document.getElementById('newItemPrice');
  const newItemQtyInput = document.getElementById('newItemQty');

  function setAddPanelOpen(isOpen) {
    if (!addItemPanel || !btnToggleAdd) return;
    addItemPanel.hidden = !isOpen;
    btnToggleAdd.setAttribute('aria-expanded', String(isOpen));
    if (isOpen && newItemNameInput) {
      newItemNameInput.focus();
    }
  }

  if (btnToggleAdd && addItemPanel) {
    btnToggleAdd.addEventListener('click', () => {
      setAddPanelOpen(addItemPanel.hidden);
    });
  }

  if (btnCancelAdd) {
    btnCancelAdd.addEventListener('click', () => {
      if (addItemPanel) addItemPanel.reset();
      setAddPanelOpen(false);
    });
  }

  if (addItemPanel) {
    addItemPanel.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = newItemNameInput.value.trim();
      if (!name) {
        newItemNameInput.focus();
        return;
      }

      const category = newItemCategorySelect.value;
      const price = Math.max(0, Number(newItemPriceInput.value) || 0);
      const qty = Math.max(1, parseInt(newItemQtyInput.value, 10) || 1);
      const id = `custom-${Date.now()}`;

      appState.customItems.push({
        id,
        category,
        name,
        defaultPrice: price
      });

      appState.items[id] = {
        price,
        qty,
        checked: false
      };

      saveState();
      addItemPanel.reset();
      newItemPriceInput.value = '15';
      newItemQtyInput.value = '1';
      setAddPanelOpen(false);

      renderChecklist();
      updateCalculations();

      const addedRow = document.getElementById(`row-${id}`);
      if (addedRow) {
        addedRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
      }
    });
  }

  // 4. Butang Kongsi ke WhatsApp
  const btnShareWhatsapp = document.getElementById('btnShareWhatsapp');
  btnShareWhatsapp.addEventListener('click', shareToWhatsApp);

  // 5. Butang Reset Semula
  const btnReset = document.getElementById('btnReset');
  btnReset.addEventListener('click', () => {
    const confirmed = window.confirm(
      'Adakah anda pasti mahu set semula senarai semak dan bajet?\n\nSemua perubahan harga, kuantiti, barang tambahan dan tanda selesai akan kembali kepada nilai asal.'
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

  // 6. Pemilih Tarikh Buka Sekolah
  const dueDatePicker = document.getElementById('dueDatePicker');
  if (dueDatePicker) {
    dueDatePicker.addEventListener('change', (e) => {
      const val = e.target.value;
      if (val && val.trim() !== '') {
        appState.dueDate = val;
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
