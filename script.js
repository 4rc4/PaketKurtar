/**
 * PaketKurtar — script.js
 * Vanilla JavaScript — Tam Fonksiyonlu Demo Uygulaması
 * GitHub Pages Uyumlu · LocalStorage Desteği · Sıfır Bağımlılık
 * ============================================================
 */

/* ================================================================
   1. VERİ KATMANI — PAKET VERİLERİ
   ================================================================ */

/** @type {PackageData[]} Tüm paket verileri */
const PACKAGES = [
  {
    id: 1,
    restaurant:   'Simitçi Mehmet',
    category:     'firin',
    categoryLabel:'Fırın',
    emoji:        '🥐',
    packageName:  'Sürpriz Fırın Paketi',
    desc:         'Gün boyunca taze pişirilen simit, poğaça, açma ve diğer fırın ürünlerinden oluşan dolu dolu bir paket. Her gün içerik değişir, ama lezzet hep aynı!',
    oldPrice:     45,
    newPrice:     15,
    discount:     67,
    pickupTime:   '18:00 – 20:00',
    distanceBase: 0.3,
    rating:       4.9,
    stock:        4,
    address:      'Karaköy Meydanı No:12',
    allergen:     'Gluten (buğday unu) içerir. Fıstık izi taşıyabilir.',
    contents:     ['Simit (2 adet)', 'Poğaça', 'Açma', 'Günlük kalan ürünler'],
  },
  {
    id: 2,
    restaurant:   'Cafe Luna',
    category:     'kafe',
    categoryLabel:'Kafe',
    emoji:        '☕',
    packageName:  'Kahve Yanı Tatlı Paketi',
    desc:         'Akşam kapatmadan önce kalan cheesecake dilimleri, kurabiye ve fındıklı kek parçaları. Yanına bir fincan kahve harika gider!',
    oldPrice:     80,
    newPrice:     28,
    discount:     65,
    pickupTime:   '19:30 – 21:00',
    distanceBase: 0.8,
    rating:       4.7,
    stock:        3,
    address:      'Bağdat Caddesi No:47',
    allergen:     'Süt, yumurta, gluten içerir. Fındık içerebilir.',
    contents:     ['Cheesecake Dilimi', 'Çikolatalı Kurabiye', 'Fındıklı Kek', 'Mevsim Tatlısı'],
  },
  {
    id: 3,
    restaurant:   'Anatolia Bowl',
    category:     'restoran',
    categoryLabel:'Restoran',
    emoji:        '🍱',
    packageName:  'Öğle Yemeği Paketi',
    desc:         'Türk mutfağından ilham alan bowl menüler: pilav, mercimek çorbası, sebze yemekleri ve salata. Ev yemeği lezzeti, sokak fiyatına.',
    oldPrice:     120,
    newPrice:     40,
    discount:     67,
    pickupTime:   '14:30 – 16:00',
    distanceBase: 1.2,
    rating:       4.8,
    stock:        5,
    address:      'Moda Caddesi No:88',
    allergen:     'Gluten, süt ürünleri içerebilir. Vejetaryen seçenek mevcuttur.',
    contents:     ['Pilav', 'Mercimek Çorbası', 'Sebze Yemeği', 'Mevsim Salatası'],
  },
  {
    id: 4,
    restaurant:   'Vegan Dükkan',
    category:     'vegan',
    categoryLabel:'Vegan',
    emoji:        '🌱',
    packageName:  'Bitkisel Lezzet Paketi',
    desc:         'Tamamen bitkisel, organik ve doğal malzemelerle hazırlanan günlük vegan paket. Hem bedeninize hem de gezegeninize iyi gelecek.',
    oldPrice:     95,
    newPrice:     32,
    discount:     66,
    pickupTime:   '19:00 – 20:30',
    distanceBase: 2.1,
    rating:       4.9,
    stock:        2,
    address:      'Çiftehavuzlar, Kadıköy',
    allergen:     'Tamamen vegan. Gluten içermez. Ağaç fıstığı bulunabilir.',
    contents:     ['Acai Bowl', 'Tempeh Wrap', 'Chia Pudding', 'Mevsim Sebzeleri'],
  },
  {
    id: 5,
    restaurant:   'Tatlı Köşe',
    category:     'tatli',
    categoryLabel:'Tatlı',
    emoji:        '🍰',
    packageName:  'Gün Sonu Tatlı Kutusu',
    desc:         'Günlük üretim Türk tatlıları: baklava, kadayıf, şekerpare ve irmik helvası. İçerik günlük üretim durumuna göre değişir.',
    oldPrice:     110,
    newPrice:     38,
    discount:     65,
    pickupTime:   '20:00 – 21:30',
    distanceBase: 1.5,
    rating:       4.6,
    stock:        6,
    address:      'Şişli, Halaskargazi Cad. No:23',
    allergen:     'Gluten, süt, yumurta, fındık içerir.',
    contents:     ['Baklava (4 dilim)', 'Kadayıf', 'Şekerpare (2 adet)', 'İrmik Helvası'],
  },
  {
    id: 6,
    restaurant:   'Pizza Nova',
    category:     'restoran',
    categoryLabel:'Restoran',
    emoji:        '🍕',
    packageName:  'Dilim Pizza Paketi',
    desc:         'Fırında taze pişirilip artan çeşit çeşit pizza dilimleri. Margarita, karışık ve vejeteryan seçenekler dahil sürpriz bir kutu!',
    oldPrice:     85,
    newPrice:     30,
    discount:     65,
    pickupTime:   '21:00 – 22:30',
    distanceBase: 0.6,
    rating:       4.5,
    stock:        4,
    address:      'Nişantaşı, Teşvikiye Cad. No:15',
    allergen:     'Gluten, süt, domates içerir. Et ürünleri bulunabilir.',
    contents:     ['Margarita Dilimi', 'Karışık Pizza', 'Vejeteryan Dilim', 'Ekstra Sos'],
  },
  {
    id: 7,
    restaurant:   'Ekmek Atölyesi',
    category:     'firin',
    categoryLabel:'Fırın',
    emoji:        '🍞',
    packageName:  'Ekmek & Poğaça Paketi',
    desc:         'Ekşi maya, tam buğday ve özel un karışımlarıyla günlük pişirilen ekmekler, poğaçalar ve tuzlu börekler. Gerçek fırın deneyimi.',
    oldPrice:     60,
    newPrice:     20,
    discount:     67,
    pickupTime:   '18:30 – 20:00',
    distanceBase: 1.8,
    rating:       4.8,
    stock:        3,
    address:      'Beşiktaş, Serencebey Yokuşu No:7',
    allergen:     'Gluten içerir. Susam, haşhaş bulunabilir.',
    contents:     ['Ekşi Maya Ekmek', 'Zeytinli Poğaça (2 adet)', 'Tuzlu Börek', 'Tam Buğday Ekmek'],
  },
  {
    id: 8,
    restaurant:   'Sushi Mini',
    category:     'restoran',
    categoryLabel:'Restoran',
    emoji:        '🍣',
    packageName:  'Sürpriz Sushi Kutusu',
    desc:         'Günlük taze hazırlanan suşi rulolar, nigiri ve maki çeşitleri. Japon lezzeti İstanbul fiyatına! İçerik şefin günlük seçimine göre belirlenir.',
    oldPrice:     180,
    newPrice:     60,
    discount:     67,
    pickupTime:   '20:30 – 21:30',
    distanceBase: 2.4,
    rating:       4.7,
    stock:        2,
    address:      'Etiler, Nispetiye Cad. No:32',
    allergen:     'Balık, kabuklu deniz ürünleri, soya, gluten içerir.',
    contents:     ['California Roll (4 parça)', 'Salmon Nigiri (2 adet)', 'Maki Mix', 'Wasabi & Soya'],
  },
  {
    id: 9,
    restaurant:   'Burger Garaj',
    category:     'restoran',
    categoryLabel:'Restoran',
    emoji:        '🍔',
    packageName:  'Akşam Paketi',
    desc:         'Kapanış saatine kalan lezzetli burger ve garnitürler. Kasap köfteli, özel soslu, brioche ekmekli gerçek burger deneyimi.',
    oldPrice:     130,
    newPrice:     45,
    discount:     65,
    pickupTime:   '22:00 – 23:00',
    distanceBase: 1.1,
    rating:       4.6,
    stock:        5,
    address:      'Ataşehir, Barbaros Mah.',
    allergen:     'Gluten, süt, yumurta, hardal içerir. Et ürünleri mevcuttur.',
    contents:     ['Kasap Köfte Burger', 'Patates Kızartması', 'Coleslaw Salata', 'İçecek'],
  },
  {
    id: 10,
    restaurant:   'Fit Box',
    category:     'vegan',
    categoryLabel:'Vegan',
    emoji:        '🥗',
    packageName:  'Sağlıklı Bowl Paketi',
    desc:         'Kalorisi hesaplanmış, besin değeri yüksek protein bowl ve salata çeşitleri. Sporcu ve sağlıklı yaşam tutkunları için ideal.',
    oldPrice:     115,
    newPrice:     38,
    discount:     67,
    pickupTime:   '19:30 – 21:00',
    distanceBase: 3.2,
    rating:       4.8,
    stock:        4,
    address:      'Levent, Büyükdere Cad. No:185',
    allergen:     'Kuruyemiş içerebilir. Glütensiz seçenek mevcuttur.',
    contents:     ['Quinoa Bowl', 'Avokado Salata', 'Protein Bar', 'Detox İçecek'],
  },
  {
    id: 11,
    restaurant:   'Pastane Rüya',
    category:     'tatli',
    categoryLabel:'Tatlı',
    emoji:        '🎂',
    packageName:  'Pasta Dilimleri Paketi',
    desc:         'Gün sonu kalan özel siparişli ve vitrin pastaların dilimleri. Çikolatalı, meyveli, kremalı çeşitler sürpriz kutuda!',
    oldPrice:     140,
    newPrice:     48,
    discount:     66,
    pickupTime:   '19:00 – 20:30',
    distanceBase: 0.9,
    rating:       4.9,
    stock:        3,
    address:      'Suadiye, Bağdat Cad. No:212',
    allergen:     'Gluten, süt, yumurta, fındık içerir.',
    contents:     ['Çikolatalı Pasta Dilimi', 'Meyveli Kek', 'Profiterol (3 adet)', 'Cheesecake'],
  },
  {
    id: 12,
    restaurant:   'MakarnaLab',
    category:     'restoran',
    categoryLabel:'Restoran',
    emoji:        '🍝',
    packageName:  'Makarna Sürpriz Paketi',
    desc:         'El yapımı taze makarna çeşitleri; pesto, carbonara ve arrabbiata soslarıyla. İtalyan mutfağı tutkunları için gün sonu fırsat paketi.',
    oldPrice:     100,
    newPrice:     35,
    discount:     65,
    pickupTime:   '21:00 – 22:00',
    distanceBase: 1.6,
    rating:       4.7,
    stock:        0,
    address:      'Cihangir, Akarsu Yokuşu No:5',
    allergen:     'Gluten, yumurta, süt içerir. Deniz ürünleri bulunabilir.',
    contents:     ['Taze Makarna Porsiyonu', 'Özel Sos', 'Parmesan', 'Garlic Bread'],
  },
];

/* ================================================================
   2. ŞEHİR VERİSİ & MESAFE HESAPLAMA
   ================================================================ */

/** Şehre göre mesafe çarpanı (km cinsinden baz mesafeyi çarpar) */
const CITY_DISTANCE_CONFIG = {
  istanbul: { multiplier: 1.0,  label: 'İstanbul' },
  ankara:   { multiplier: 0.85, label: 'Ankara'   },
  izmir:    { multiplier: 0.75, label: 'İzmir'    },
  bursa:    { multiplier: 0.90, label: 'Bursa'    },
  antalya:  { multiplier: 0.70, label: 'Antalya'  },
};

/** Şehre göre adres ön eki */
const CITY_ADDRESS_SUFFIX = {
  istanbul: '',
  ankara:   ', Ankara',
  izmir:    ', İzmir',
  bursa:    ', Bursa',
  antalya:  ', Antalya',
};

/**
 * Baz mesafeyi şehre ve rastgele varyasyona göre hesaplar.
 * @param {number} base  - Baz mesafe (km)
 * @param {string} city  - Şehir kodu
 * @returns {string}     - Formatlanmış mesafe ("1.2 km" veya "300 m")
 */
function calcDistance(base, city) {
  const cfg = CITY_DISTANCE_CONFIG[city] || CITY_DISTANCE_CONFIG.istanbul;
  // Hafif rastgele varyasyon: ±%20
  const variation = 0.8 + Math.random() * 0.4;
  const dist = parseFloat((base * cfg.multiplier * variation).toFixed(1));
  if (dist < 1) return `${Math.round(dist * 1000)} m`;
  return `${dist} km`;
}

/* ================================================================
   3. UYGULAMA DURUMU (STATE)
   ================================================================ */

const AppState = {
  /** Mevcut seçili şehir */
  city: 'istanbul',
  /** Mevcut arama metni */
  searchQuery: '',
  /** Mevcut kategori filtresi */
  activeCategory: 'tumu',
  /** Mevcut sıralama */
  sortBy: 'distance',
  /** Favori paket ID'leri */
  favorites: new Set(),
  /** Rezerve edilmiş paket ID'leri */
  reserved: new Set(),
  /** Hesaplanmış mesafeler { id: 'X km' } */
  distances: {},
  /** Stok sayıları { id: adet } */
  stocks: {},
  /** Açık olan modal'ın paket ID'si */
  openModalId: null,
};

/* ================================================================
   4. LOCALSTORAGE YÖNETİMİ
   ================================================================ */

const LS_KEYS = {
  favorites: 'pk_favorites_v1',
  reserved:  'pk_reserved_v1',
  stocks:    'pk_stocks_v1',
  city:      'pk_city_v1',
};

/** LocalStorage'dan durumu yükler */
function loadState() {
  try {
    // Favoriler
    const favRaw = localStorage.getItem(LS_KEYS.favorites);
    if (favRaw) {
      JSON.parse(favRaw).forEach(id => AppState.favorites.add(id));
    }

    // Rezervasyonlar
    const resRaw = localStorage.getItem(LS_KEYS.reserved);
    if (resRaw) {
      JSON.parse(resRaw).forEach(id => AppState.reserved.add(id));
    }

    // Stoklar
    const stockRaw = localStorage.getItem(LS_KEYS.stocks);
    if (stockRaw) {
      Object.assign(AppState.stocks, JSON.parse(stockRaw));
    } else {
      // İlk kez: stokları başlangıç değerleriyle doldur
      PACKAGES.forEach(p => { AppState.stocks[p.id] = p.stock; });
      saveStocks();
    }

    // Şehir
    const cityRaw = localStorage.getItem(LS_KEYS.city);
    if (cityRaw && CITY_DISTANCE_CONFIG[cityRaw]) {
      AppState.city = cityRaw;
    }
  } catch (e) {
    console.warn('[PaketKurtar] LocalStorage yüklenemedi:', e);
    // Varsayılan stokları yükle
    PACKAGES.forEach(p => { AppState.stocks[p.id] = p.stock; });
  }
}

/** Favorileri LocalStorage'a kaydeder */
function saveFavorites() {
  try {
    localStorage.setItem(LS_KEYS.favorites, JSON.stringify([...AppState.favorites]));
  } catch (e) { console.warn('[PaketKurtar] Favori kaydedilemedi:', e); }
}

/** Rezervasyonları LocalStorage'a kaydeder */
function saveReservations() {
  try {
    localStorage.setItem(LS_KEYS.reserved, JSON.stringify([...AppState.reserved]));
  } catch (e) { console.warn('[PaketKurtar] Rezervasyon kaydedilemedi:', e); }
}

/** Stokları LocalStorage'a kaydeder */
function saveStocks() {
  try {
    localStorage.setItem(LS_KEYS.stocks, JSON.stringify(AppState.stocks));
  } catch (e) { console.warn('[PaketKurtar] Stok kaydedilemedi:', e); }
}

/** Şehri LocalStorage'a kaydeder */
function saveCity() {
  try {
    localStorage.setItem(LS_KEYS.city, AppState.city);
  } catch (e) { console.warn('[PaketKurtar] Şehir kaydedilemedi:', e); }
}

/* ================================================================
   5. MESAFE HESAPLAMA & GÜNCELLEME
   ================================================================ */

/** Tüm paket mesafelerini hesaplar ve AppState'e kaydeder */
function computeAllDistances(city) {
  PACKAGES.forEach(p => {
    AppState.distances[p.id] = calcDistance(p.distanceBase, city);
  });
}

/* ================================================================
   6. FİLTRELEME & SIRALAMA MOTORU
   ================================================================ */

/**
 * Paket listesini filtrele ve sırala.
 * @returns {PackageData[]} Filtrelenmiş ve sıralanmış paketler
 */
function getFilteredPackages() {
  const q = AppState.searchQuery.toLowerCase().trim();
  const cat = AppState.activeCategory;

  let result = PACKAGES.filter(p => {
    // Kategori filtresi
    if (cat !== 'tumu' && p.category !== cat) return false;

    // Arama filtresi
    if (q) {
      const haystack = [
        p.restaurant, p.packageName, p.desc, p.categoryLabel
      ].join(' ').toLowerCase();
      if (!haystack.includes(q)) return false;
    }

    return true;
  });

  // Sıralama
  if (AppState.sortBy === 'price') {
    result.sort((a, b) => a.newPrice - b.newPrice);
  } else if (AppState.sortBy === 'rating') {
    result.sort((a, b) => b.rating - a.rating);
  } else {
    // 'distance' — mesafeye göre sırala
    result.sort((a, b) => {
      const da = parseFloat(AppState.distances[a.id]) || 0;
      const db = parseFloat(AppState.distances[b.id]) || 0;
      return da - db;
    });
  }

  return result;
}

/* ================================================================
   7. KART OLUŞTURMA (DOM BUILDER)
   ================================================================ */

/**
 * Paket kartı HTML elemanı oluşturur.
 * @param {Object} pkg - Paket verisi
 * @param {boolean} isFavContext - Favoriler bölümü için mi?
 * @returns {HTMLElement}
 */
function buildPackageCard(pkg, isFavContext = false) {
  const stock = AppState.stocks[pkg.id] ?? pkg.stock;
  const isFav = AppState.favorites.has(pkg.id);
  const isReserved = AppState.reserved.has(pkg.id);
  const distance = AppState.distances[pkg.id] || `${pkg.distanceBase} km`;

  // Stok sınıfı
  let stockClass = '';
  let stockLabel = `${stock} adet kaldı`;
  if (stock === 0) { stockClass = 'out'; stockLabel = 'Tükendi!'; }
  else if (stock <= 2) { stockClass = 'low'; stockLabel = `Son ${stock} adet!`; }

  const card = document.createElement('div');
  card.className = 'package-card scroll-reveal';
  card.setAttribute('role', 'listitem');
  card.dataset.id = pkg.id;

  card.innerHTML = `
    <!-- Card Header -->
    <div class="card-header">
      <div class="card-emoji">${pkg.emoji}</div>
      <div class="card-discount">-${pkg.discount}%</div>
      <button
        class="card-fav-btn ${isFav ? 'active' : ''}"
        aria-label="${isFav ? 'Favorilerden çıkar' : 'Favorilere ekle'}"
        aria-pressed="${isFav}"
        data-fav-id="${pkg.id}"
      >
        <span class="fav-icon"></span>
      </button>
      <div class="card-stock-badge ${stockClass}">${stockLabel}</div>
    </div>

    <!-- Card Body -->
    <div class="card-body">
      <div class="card-meta">
        <span class="card-category">${pkg.categoryLabel}</span>
        <span class="card-rating">⭐ ${pkg.rating}</span>
      </div>
      <div class="card-restaurant">${pkg.restaurant}</div>
      <div class="card-package-name">${pkg.packageName}</div>
      <p class="card-desc">${pkg.desc.substring(0, 100)}${pkg.desc.length > 100 ? '…' : ''}</p>
      <div class="card-info-row">
        <span class="card-info-item">🕐 ${pkg.pickupTime}</span>
        <span class="card-info-item">📍 ${distance}</span>
      </div>
    </div>

    <!-- Card Footer -->
    <div class="card-footer">
      <div class="card-price-group">
        <span class="card-old-price">₺${pkg.oldPrice}</span>
        <span class="card-new-price">₺${pkg.newPrice}</span>
      </div>
      <button
        class="card-detail-btn${stock === 0 ? ' btn-disabled-out' : ''}"
        data-detail-id="${pkg.id}"
        aria-label="${pkg.restaurant} — ${pkg.packageName} detaylarını gör"
        ${stock === 0 ? 'disabled aria-disabled="true"' : ''}
      >
        ${stock === 0 ? '🚫 Tükendi' : '🔍 Detay'}
      </button>
    </div>
  `;

  // Detay butonu click
  const detailBtn = card.querySelector('.card-detail-btn');
  if (stock > 0) {
    detailBtn.addEventListener('click', () => openPackageModal(pkg.id));
  }

  // Favori butonu click
  const favBtn = card.querySelector('.card-fav-btn');
  favBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    toggleFavorite(pkg.id, favBtn);
  });

  return card;
}

/* ================================================================
   8. PAKET LİSTESİNİ RENDER ET
   ================================================================ */

/** Ana paket grid'ini render eder */
function renderPackages() {
  const grid = document.getElementById('packages-grid');
  const emptyState = document.getElementById('empty-state');
  const resultsCount = document.getElementById('results-count');
  const resultsCity = document.getElementById('results-city');

  const filtered = getFilteredPackages();

  // Sonuç sayısı güncelle
  const cityLabel = CITY_DISTANCE_CONFIG[AppState.city]?.label || 'İstanbul';
  resultsCount.textContent = `${filtered.length} paket bulundu`;
  resultsCity.textContent = `📍 ${cityLabel}`;

  // Grid temizle
  grid.innerHTML = '';

  if (filtered.length === 0) {
    grid.style.display = 'none';
    emptyState.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  emptyState.style.display = 'none';

  // Kartları ekle
  filtered.forEach(pkg => {
    const card = buildPackageCard(pkg);
    grid.appendChild(card);
  });

  // Scroll reveal tetikle
  requestAnimationFrame(() => {
    grid.querySelectorAll('.scroll-reveal').forEach(el => {
      el.classList.add('revealed');
    });
  });
}

/* ================================================================
   9. FAVORİLER
   ================================================================ */

/**
 * Favori durumunu değiştirir.
 * @param {number} pkgId - Paket ID
 * @param {HTMLElement|null} btnEl - Tıklanan buton (opsiyonel)
 */
function toggleFavorite(pkgId, btnEl = null) {
  const wasAdded = !AppState.favorites.has(pkgId);

  if (wasAdded) {
    AppState.favorites.add(pkgId);
    showToast('❤️ Favorilere eklendi!', 'success');
  } else {
    AppState.favorites.delete(pkgId);
    showToast('💔 Favorilerden çıkarıldı.', 'info');
  }

  saveFavorites();
  updateFavBadge();
  renderFavorites();

  // Tüm kartlardaki favori butonlarını güncelle
  document.querySelectorAll(`[data-fav-id="${pkgId}"]`).forEach(btn => {
    btn.classList.toggle('active', AppState.favorites.has(pkgId));
    btn.setAttribute('aria-pressed', AppState.favorites.has(pkgId));
    btn.setAttribute('aria-label', AppState.favorites.has(pkgId) ? 'Favorilerden çıkar' : 'Favorilere ekle');
  });
}

/** Favorites badge güncelle */
function updateFavBadge() {
  const badge = document.getElementById('fav-badge');
  const count = AppState.favorites.size;
  if (count > 0) {
    badge.textContent = count;
    badge.style.display = 'inline-flex';
  } else {
    badge.style.display = 'none';
  }
}

/** Favoriler bölümünü render eder */
function renderFavorites() {
  const grid = document.getElementById('favorites-grid');
  const empty = document.getElementById('favorites-empty');

  grid.innerHTML = '';

  if (AppState.favorites.size === 0) {
    grid.style.display = 'none';
    empty.style.display = 'block';
    return;
  }

  grid.style.display = 'grid';
  empty.style.display = 'none';

  AppState.favorites.forEach(id => {
    const pkg = PACKAGES.find(p => p.id === id);
    if (!pkg) return;
    const card = buildPackageCard(pkg, true);
    grid.appendChild(card);
  });

  // Scroll reveal
  requestAnimationFrame(() => {
    grid.querySelectorAll('.scroll-reveal').forEach(el => el.classList.add('revealed'));
  });
}

/* ================================================================
   10. PAKET DETAY MODALI
   ================================================================ */

/**
 * Paket detay modalını açar.
 * @param {number} pkgId - Paket ID
 */
function openPackageModal(pkgId) {
  const pkg = PACKAGES.find(p => p.id === pkgId);
  if (!pkg) return;

  AppState.openModalId = pkgId;
  const modal = document.getElementById('package-modal');
  const stock = AppState.stocks[pkgId] ?? pkg.stock;
  const isReserved = AppState.reserved.has(pkgId);
  const cityLabel = CITY_DISTANCE_CONFIG[AppState.city]?.label || 'İstanbul';
  const addressFull = pkg.address + (CITY_ADDRESS_SUFFIX[AppState.city] || '');

  // Modal alanlarını doldur
  document.getElementById('modal-emoji').textContent = pkg.emoji;
  document.getElementById('modal-category-badge').textContent = pkg.categoryLabel;
  document.getElementById('modal-package-name').textContent = pkg.packageName;
  document.getElementById('modal-restaurant').textContent = `🏪 ${pkg.restaurant}`;
  document.getElementById('modal-old-price').textContent = `₺${pkg.oldPrice}`;
  document.getElementById('modal-new-price').textContent = `₺${pkg.newPrice}`;
  document.getElementById('modal-discount-badge').textContent = `-${pkg.discount}%`;
  document.getElementById('modal-rating').textContent = `⭐ ${pkg.rating}`;
  document.getElementById('modal-desc').textContent = pkg.desc;
  document.getElementById('modal-pickup-time').textContent = pkg.pickupTime;
  document.getElementById('modal-address').textContent = addressFull;
  document.getElementById('modal-stock').textContent = stock > 0 ? `${stock} adet kaldı` : 'Tükendi!';
  document.getElementById('modal-rating-detail').textContent = `${pkg.rating} / 5.0`;
  document.getElementById('modal-allergen').textContent = pkg.allergen;
  document.getElementById('modal-map-restaurant').textContent = pkg.restaurant;
  document.getElementById('modal-map-address').textContent = addressFull;

  // İçerik listesi
  const contentsList = document.getElementById('modal-contents');
  contentsList.innerHTML = pkg.contents
    .map(item => `<li>${item}</li>`)
    .join('');

  // Rezerve Et butonu
  const reserveBtn = document.getElementById('reserve-btn');
  updateReserveButton(reserveBtn, pkgId, stock, isReserved);

  // Modalı aç
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  // Focus yönetimi
  setTimeout(() => {
    document.getElementById('modal-close-btn').focus();
  }, 100);
}

/**
 * Rezerve Et butonunun görünümünü günceller.
 */
function updateReserveButton(btn, pkgId, stock, isReserved) {
  const isOut = stock === 0;

  if (isOut) {
    btn.disabled = true;
    btn.innerHTML = `<span class="reserve-btn-icon">🚫</span><span class="reserve-btn-text">Tükendi</span>`;
    btn.classList.remove('btn-primary', 'btn-reserved');
    btn.style.background = '';
    btn.style.opacity = '0.55';
  } else if (isReserved) {
    btn.disabled = true;
    btn.innerHTML = `<span class="reserve-btn-icon">✅</span><span class="reserve-btn-text">Rezerve Edildi!</span>`;
    btn.classList.add('btn-reserved');
    btn.style.opacity = '1';
  } else {
    btn.disabled = false;
    btn.innerHTML = `<span class="reserve-btn-icon">🛒</span><span class="reserve-btn-text">Rezerve Et</span>`;
    btn.classList.remove('btn-reserved');
    btn.style.opacity = '1';
    btn.style.background = '';

    // Rezervasyon click handler (her açılışta yeniden bağla)
    const newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    newBtn.addEventListener('click', () => handleReservation(pkgId));
  }
}

/**
 * Paket modalını kapatır.
 */
function closePackageModal() {
  const modal = document.getElementById('package-modal');
  modal.setAttribute('hidden', '');
  document.body.style.overflow = '';
  AppState.openModalId = null;
}

/* ================================================================
   11. REZERVASYON İŞLEMİ
   ================================================================ */

/**
 * Rezervasyon yapar: stok azaltır, localStorage'a kaydeder, UI günceller.
 * @param {number} pkgId
 */
function handleReservation(pkgId) {
  const pkg = PACKAGES.find(p => p.id === pkgId);
  if (!pkg) return;

  let stock = AppState.stocks[pkgId] ?? pkg.stock;

  if (stock <= 0 || AppState.reserved.has(pkgId)) return;

  // Stok azalt
  stock = stock - 1;
  AppState.stocks[pkgId] = stock;

  // Rezervasyonu kaydet
  AppState.reserved.add(pkgId);
  saveStocks();
  saveReservations();

  // Modal butonu güncelle
  const reserveBtn = document.getElementById('reserve-btn');
  if (reserveBtn) {
    reserveBtn.disabled = true;
    reserveBtn.innerHTML = `<span class="reserve-btn-icon">✅</span><span class="reserve-btn-text">Rezerve Edildi!</span>`;
    reserveBtn.classList.add('btn-reserved');
  }

  // Modal stok bilgisi güncelle
  const stockEl = document.getElementById('modal-stock');
  if (stockEl) {
    stockEl.textContent = stock > 0 ? `${stock} adet kaldı` : 'Tükendi!';
  }

  // Toast göster
  showToast(`✅ "${pkg.packageName}" başarıyla rezerve edildi! ${pkg.pickupTime} saatinde alabilirsin.`, 'success', 5000);

  // Paket listesini yenile (stok göstergesini güncelle)
  renderPackages();
  renderFavorites();
}

/* ================================================================
   12. İŞLETME FORMU MODALI
   ================================================================ */

function openBusinessModal() {
  const modal = document.getElementById('business-modal');
  modal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';
  setTimeout(() => document.getElementById('biz-name').focus(), 100);
}

function closeBusinessModal() {
  const modal = document.getElementById('business-modal');
  modal.setAttribute('hidden', '');
  document.body.style.overflow = '';
  // Formu sıfırla
  document.getElementById('business-form').reset();
  clearFormErrors();
}

function clearFormErrors() {
  ['biz-name-err', 'biz-phone-err', 'biz-city-err', 'biz-type-err'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.textContent = '';
  });
  document.querySelectorAll('.form-input').forEach(el => el.classList.remove('error'));
}

/** İşletme formunu doğrular */
function validateBusinessForm() {
  let valid = true;
  clearFormErrors();

  const name  = document.getElementById('biz-name').value.trim();
  const phone = document.getElementById('biz-phone').value.trim();
  const city  = document.getElementById('biz-city').value;
  const type  = document.getElementById('biz-type').value;

  if (!name || name.length < 2) {
    setFieldError('biz-name', 'biz-name-err', 'İşletme adı en az 2 karakter olmalıdır.');
    valid = false;
  }

  const phoneClean = phone.replace(/\s/g, '');
  if (!phone || !/^(0?5\d{9}|05\d{9}|\+905\d{9})$/.test(phoneClean)) {
    setFieldError('biz-phone', 'biz-phone-err', 'Geçerli bir telefon numarası giriniz (05XX...).');
    valid = false;
  }

  if (!city) {
    setFieldError('biz-city', 'biz-city-err', 'Lütfen şehir seçiniz.');
    valid = false;
  }

  if (!type) {
    setFieldError('biz-type', 'biz-type-err', 'Lütfen paket türü seçiniz.');
    valid = false;
  }

  return valid;
}

function setFieldError(inputId, errId, msg) {
  const input = document.getElementById(inputId);
  const err   = document.getElementById(errId);
  if (input) input.classList.add('error');
  if (err)   err.textContent = msg;
}

/* ================================================================
   13. TOAST BİLDİRİM SİSTEMİ
   ================================================================ */

/**
 * Toast bildirimi gösterir.
 * @param {string} msg      - Mesaj metni
 * @param {string} type     - 'success' | 'error' | 'warning' | 'info'
 * @param {number} duration - Millisecond (varsayılan 3500)
 */
function showToast(msg, type = 'success', duration = 3500) {
  const container = document.getElementById('toast-container');

  const icons = { success: '✅', error: '❌', warning: '⚠️', info: 'ℹ️' };

  const toast = document.createElement('div');
  toast.className = `toast toast--${type}`;
  toast.setAttribute('role', 'alert');
  toast.innerHTML = `
    <span class="toast-icon">${icons[type] || icons.success}</span>
    <span class="toast-msg">${msg}</span>
  `;

  container.appendChild(toast);

  // Otomatik kapat
  const dismiss = () => {
    toast.classList.add('toast--out');
    toast.addEventListener('animationend', () => {
      toast.remove();
    }, { once: true });
  };

  const timer = setTimeout(dismiss, duration);

  // Tıkla → kapat
  toast.addEventListener('click', () => {
    clearTimeout(timer);
    dismiss();
  });
}

/* ================================================================
   14. HEADER & SCROLL DAVRANIŞI
   ================================================================ */

function initHeader() {
  const header = document.getElementById('header');
  let lastScrollY = 0;

  const handleScroll = () => {
    const scrollY = window.scrollY;
    if (scrollY > 20) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = scrollY;
  };

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // İlk çağrı
}

/* ================================================================
   15. HAMBURGERMENü
   ================================================================ */

function initMobileMenu() {
  const btn  = document.getElementById('hamburger-btn');
  const menu = document.getElementById('mobile-menu');

  const toggle = () => {
    const isOpen = !menu.hidden;
    menu.hidden = isOpen;
    btn.classList.toggle('open', !isOpen);
    btn.setAttribute('aria-expanded', String(!isOpen));
  };

  btn.addEventListener('click', toggle);

  // Menü linkine tıklanınca kapat
  menu.querySelectorAll('.mobile-nav-link').forEach(link => {
    link.addEventListener('click', () => {
      menu.hidden = true;
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    });
  });

  // Dışarı tıklanınca kapat
  document.addEventListener('click', (e) => {
    if (!menu.hidden && !menu.contains(e.target) && e.target !== btn && !btn.contains(e.target)) {
      menu.hidden = true;
      btn.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
    }
  });
}

/* ================================================================
   16. ŞEHİR SEÇİCİ
   ================================================================ */

function initCitySelector() {
  const desktopSelect = document.getElementById('city-select');
  const mobileSelect  = document.getElementById('city-select-mobile');

  // Kayıtlı şehri yükle
  desktopSelect.value = AppState.city;
  mobileSelect.value  = AppState.city;

  const handleCityChange = (city) => {
    AppState.city = city;
    saveCity();

    // Diğer selectu senkronize et
    desktopSelect.value = city;
    mobileSelect.value  = city;

    // Mesafeleri yeniden hesapla
    computeAllDistances(city);

    // Sonuç şehri güncelle
    const cityLabel = CITY_DISTANCE_CONFIG[city]?.label || 'İstanbul';
    const resultsCityEl = document.getElementById('results-city');
    if (resultsCityEl) resultsCityEl.textContent = `📍 ${cityLabel}`;

    // Paket listesini yenile
    renderPackages();
    renderFavorites();

    // Telefon mockup badge güncelle
    const phoneCityBadge = document.querySelector('.phone-city-badge');
    if (phoneCityBadge) phoneCityBadge.textContent = `📍 ${cityLabel}`;

    showToast(`📍 ${cityLabel} şehri seçildi. Mesafeler güncellendi!`, 'info', 2500);
  };

  desktopSelect.addEventListener('change', (e) => handleCityChange(e.target.value));
  mobileSelect.addEventListener('change',  (e) => handleCityChange(e.target.value));
}

/* ================================================================
   17. ARAMA & FİLTRELEME KONTROLLERI
   ================================================================ */

function initFilters() {
  // Arama inputu
  const searchInput = document.getElementById('search-input');
  const searchClear = document.getElementById('search-clear');

  let searchTimer;
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value;
    AppState.searchQuery = val;
    searchClear.style.display = val ? 'flex' : 'none';

    // Debounce: 300ms
    clearTimeout(searchTimer);
    searchTimer = setTimeout(() => {
      renderPackages();
    }, 300);
  });

  searchClear.addEventListener('click', () => {
    searchInput.value = '';
    AppState.searchQuery = '';
    searchClear.style.display = 'none';
    searchInput.focus();
    renderPackages();
  });

  // Kategori butonları
  document.querySelectorAll('.cat-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      AppState.activeCategory = btn.dataset.cat;
      renderPackages();
    });
  });

  // Sıralama
  document.getElementById('sort-select').addEventListener('change', (e) => {
    AppState.sortBy = e.target.value;
    renderPackages();
  });

  // Filtreleri sıfırla butonu
  document.getElementById('reset-filters-btn').addEventListener('click', resetFilters);
}

function resetFilters() {
  AppState.searchQuery = '';
  AppState.activeCategory = 'tumu';
  AppState.sortBy = 'distance';

  document.getElementById('search-input').value = '';
  document.getElementById('search-clear').style.display = 'none';
  document.getElementById('sort-select').value = 'distance';
  document.querySelectorAll('.cat-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('cat-tumu').classList.add('active');

  renderPackages();
}

/* ================================================================
   18. MODAL KONTROLLERI
   ================================================================ */

function initModals() {
  // Package Detail Modal
  document.getElementById('modal-close-btn').addEventListener('click', closePackageModal);

  // Overlay tıklaması
  document.getElementById('package-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('package-modal')) {
      closePackageModal();
    }
  });

  // Business Modal
  document.getElementById('open-business-form').addEventListener('click', openBusinessModal);
  document.getElementById('business-modal-close').addEventListener('click', closeBusinessModal);

  document.getElementById('business-modal').addEventListener('click', (e) => {
    if (e.target === document.getElementById('business-modal')) {
      closeBusinessModal();
    }
  });

  // Business Form Submit
  document.getElementById('business-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!validateBusinessForm()) return;

    // Demo başvuru gönderimi
    const submitBtn = document.getElementById('business-submit-btn');
    submitBtn.disabled = true;
    submitBtn.innerHTML = '<span>⏳</span> Gönderiliyor...';

    setTimeout(() => {
      closeBusinessModal();
      showToast('🎉 Demo başvurunuz alındı! En kısa sürede sizinle iletişime geçeceğiz.', 'success', 5000);
      submitBtn.disabled = false;
      submitBtn.innerHTML = '<span>🚀</span> Başvuruyu Gönder';
    }, 1200);
  });

  // ESC ile kapatma
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (!document.getElementById('package-modal').hidden) closePackageModal();
      if (!document.getElementById('business-modal').hidden)  closeBusinessModal();
    }
  });
}

/* ================================================================
   19. SCROLL REVEAL ANİMASYONU
   ================================================================ */

function initScrollReveal() {
  const revealEls = document.querySelectorAll('.scroll-reveal');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('revealed');
          // Sadece bir kez tetikle
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
  );

  revealEls.forEach(el => observer.observe(el));
}

/* ================================================================
   20. SAYAÇ ANİMASYONU (İstatistik kartları)
   ================================================================ */

function animateCounters() {
  const counters = document.querySelectorAll('.stat-number');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;

        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        const isRating = el.id === 'stat-rating';

        let start = 0;
        const duration = 1800;
        const step = 16;
        const increment = target / (duration / step);

        const update = () => {
          start = Math.min(start + increment, target);
          if (isRating) {
            // 48 → "4.8"
            el.textContent = (start / 10).toFixed(1);
          } else if (target >= 1000) {
            el.textContent = (start / 1000).toFixed(1) + 'B';
          } else {
            el.textContent = Math.round(start);
          }

          if (start < target) {
            setTimeout(update, step);
          } else {
            if (isRating) el.textContent = (target / 10).toFixed(1);
            else if (target >= 1000) el.textContent = (target / 1000).toFixed(1) + 'B';
            else el.textContent = target;
          }
        };

        update();
        observer.unobserve(el);
      });
    },
    { threshold: 0.5 }
  );

  counters.forEach(el => observer.observe(el));
}

/* ================================================================
   21. SMOOTH SCROLL (NAV LİNKLERİ)
   ================================================================ */

function initSmoothScroll() {
  // Tüm anchor linklere smooth scroll uygula
  document.querySelectorAll('a[href^="#"]').forEach(link => {
    link.addEventListener('click', (e) => {
      const targetId = link.getAttribute('href').slice(1);
      const targetEl = document.getElementById(targetId);
      if (!targetEl) return;

      e.preventDefault();
      const headerH = document.getElementById('header').offsetHeight;
      const top = targetEl.getBoundingClientRect().top + window.scrollY - headerH - 16;

      window.scrollTo({ top, behavior: 'smooth' });
    });
  });
}

/* ================================================================
   22. AKTİF NAV LİNKİ (SCROLL SPY)
   ================================================================ */

function initScrollSpy() {
  const sections = ['hero', 'packages', 'how-it-works', 'favorites'];
  const navLinks = {
    'hero':         document.getElementById('nav-home'),
    'packages':     document.getElementById('nav-packages'),
    'how-it-works': document.getElementById('nav-how'),
    'favorites':    document.getElementById('nav-favorites'),
  };

  const headerH = document.getElementById('header').offsetHeight + 32;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach(entry => {
        const link = navLinks[entry.target.id];
        if (!link) return;
        link.classList.toggle('active', entry.isIntersecting);
      });
    },
    { rootMargin: `-${headerH}px 0px -60% 0px`, threshold: 0 }
  );

  sections.forEach(id => {
    const el = document.getElementById(id);
    if (el) observer.observe(el);
  });
}

/* ================================================================
   23. KEYBOARD TRAP (MODALlarda)
   ================================================================ */

function trapFocus(modalEl) {
  const focusable = modalEl.querySelectorAll(
    'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
  );
  if (!focusable.length) return;

  const first = focusable[0];
  const last  = focusable[focusable.length - 1];

  const handler = (e) => {
    if (e.key !== 'Tab') return;
    if (e.shiftKey) {
      if (document.activeElement === first) {
        e.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  };

  modalEl.addEventListener('keydown', handler);

  // Cleanup when modal closes
  const cleanupObserver = new MutationObserver(() => {
    if (modalEl.hidden) {
      modalEl.removeEventListener('keydown', handler);
      cleanupObserver.disconnect();
    }
  });
  cleanupObserver.observe(modalEl, { attributes: true, attributeFilter: ['hidden'] });
}

/* ================================================================
   24. UYGULAMA BAŞLATMA (INIT)
   ================================================================ */

function init() {
  console.log('[PaketKurtar] 🛍️ Uygulama başlatılıyor...');

  // 1. State yükle
  loadState();

  // 2. Başlangıç mesafelerini hesapla
  computeAllDistances(AppState.city);

  // 3. City selector'ı güncelle
  const desktopSelect = document.getElementById('city-select');
  const mobileSelect  = document.getElementById('city-select-mobile');
  if (desktopSelect) desktopSelect.value = AppState.city;
  if (mobileSelect)  mobileSelect.value  = AppState.city;

  // Şehir badge güncelle
  const cityLabel = CITY_DISTANCE_CONFIG[AppState.city]?.label || 'İstanbul';
  const phoneCityBadge = document.querySelector('.phone-city-badge');
  if (phoneCityBadge) phoneCityBadge.textContent = `📍 ${cityLabel}`;

  // 4. UI bileşenlerini başlat
  initHeader();
  initMobileMenu();
  initCitySelector();
  initFilters();
  initModals();
  initSmoothScroll();
  initScrollSpy();

  // 5. İlk render
  renderPackages();
  renderFavorites();
  updateFavBadge();

  // 6. Animasyonlar
  requestAnimationFrame(() => {
    initScrollReveal();
    animateCounters();
  });

  // 7. Modal focus trap
  trapFocus(document.getElementById('package-modal'));
  trapFocus(document.getElementById('business-modal'));

  // 8. Dinamik scroll reveal: package grid için observer
  const packagesGrid = document.getElementById('packages-grid');
  if (packagesGrid) {
    const gridObserver = new MutationObserver(() => {
      packagesGrid.querySelectorAll('.scroll-reveal:not(.revealed)').forEach(el => {
        setTimeout(() => el.classList.add('revealed'), 50);
      });
    });
    gridObserver.observe(packagesGrid, { childList: true });
  }

  console.log('[PaketKurtar] ✅ Uygulama hazır!');
}

/* ================================================================
   25. DOMContentLoaded → BAŞLAT
   ================================================================ */

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  // DOM zaten hazır
  init();
}

/* ================================================================
   26. SERVICE WORKER KAYDI (GitHub Pages için)
   ================================================================ */

// Offline desteği için (opsiyonel, aktif edilebilir)
// if ('serviceWorker' in navigator) {
//   window.addEventListener('load', () => {
//     navigator.serviceWorker.register('/PaketKurtar/sw.js')
//       .then(reg => console.log('[SW] Kayıtlı:', reg.scope))
//       .catch(err => console.warn('[SW] Kayıt hatası:', err));
//   });
// }
