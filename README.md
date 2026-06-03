# 🛍️ PaketKurtar

> **Türkiye'nin Gıda Kurtarma Platformu** — Lezzetleri Kurtar, Daha Az Öde.

[![GitHub Pages](https://img.shields.io/badge/GitHub%20Pages-Live-brightgreen?logo=github)](https://4rc4.github.io/PaketKurtar/)
[![Vanilla JS](https://img.shields.io/badge/Vanilla-JavaScript-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![HTML5](https://img.shields.io/badge/HTML5-Semantic-orange?logo=html5)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-Modern-blue?logo=css3)](https://developer.mozilla.org/en-US/docs/Web/CSS)

---

## 🎯 Proje Hakkında

PaketKurtar, restoranların, kafelerin ve fırınların kapanış saatinde kalan kaliteli gıdalarını indirimli **sürpriz paketler** olarak kullanıcılara sunan bir platformdur.

- ✅ Tamamen statik — Backend gerektirmez
- ✅ GitHub Pages üzerinde direkt çalışır
- ✅ LocalStorage ile veri kalıcılığı
- ✅ Mobil öncelikli responsive tasarım
- ✅ Framework kullanılmadı — Saf HTML/CSS/JS

---

## 📂 Proje Yapısı

```
PaketKurtar/
├── index.html      # Ana HTML — Tüm sayfa yapısı
├── style.css       # Tam CSS — Design token sistemi + tüm bileşenler
├── script.js       # Vanilla JS — Tüm uygulama mantığı
└── README.md       # Bu dosya
```

---

## ✨ Özellikler

### 🏠 Sayfa Bölümleri
- **Header/Navbar** — Sticky blur efekti, şehir seçici, hamburger menü
- **Hero Section** — Animasyonlu giriş, telefon mockup, floating badge'ler
- **İstatistikler** — Sayaç animasyonlu 3 kart
- **Filtre & Arama** — Gerçek çalışan arama, kategori filtresi, sıralama
- **Paket Listesi** — 12 örnek paket, kart tabanlı grid layout
- **Nasıl Çalışır** — 3 adımlı animasyonlu bölüm
- **İşletmeler İçin** — Demo başvuru formu + doğrulama
- **Favoriler** — LocalStorage ile kalıcı favori listesi
- **Footer** — Linkler, sosyal medya, yasal bilgiler

### ⚡ Fonksiyonlar
- 🔍 Gerçek zamanlı arama (300ms debounce)
- 🏷️ Kategori filtreleme (Tümü / Fırın / Kafe / Restoran / Tatlı / Vegan)
- ↕️ Sıralama (En Yakın / En Ucuz / En Yüksek Puan)
- ❤️ Favori ekleme/çıkarma (LocalStorage)
- 📦 Paket detay modalı
- 🛒 Rezervasyon demo (stok azaltma + LocalStorage)
- 📍 Şehir seçici (5 şehir, mesafe güncelleme)
- 🍞 Toast bildirim sistemi
- 📊 Sayaç animasyonu (intersection observer)
- 🌊 Scroll reveal animasyonu

---

## 🚀 GitHub Pages'e Yükleme

### Yöntem 1: GitHub Web Arayüzü
1. [github.com/4rc4/PaketKurtar](https://github.com/4rc4/PaketKurtar) adresine git
2. Repo ayarlarına gir: **Settings → Pages**
3. **Source:** `Deploy from a branch` seç
4. **Branch:** `main` / `root` seç → **Save**
5. ~2 dakika sonra: `https://4rc4.github.io/PaketKurtar/` adresinde yayında!

### Yöntem 2: Git Komutları
```bash
# Repoyu klonla
git clone https://github.com/4rc4/PaketKurtar.git

# Dosyaları kopyala
cp index.html style.css script.js README.md PaketKurtar/

# Commit & Push
cd PaketKurtar
git add .
git commit -m "feat: PaketKurtar web uygulaması başlatıldı"
git push origin main
```

---

## 🎨 Tasarım Sistemi

### Renk Paleti
| Token | Değer | Kullanım |
|-------|-------|---------|
| `--clr-primary` | `#4f46e5` | Ana renk (indigo) |
| `--clr-accent` | `#f97316` | Aksan renk (turuncu) |
| `--clr-bg` | `#faf8f5` | Arka plan (krem) |
| `--clr-surface` | `#ffffff` | Kart yüzeyleri |
| `--clr-text` | `#1e1b4b` | Metin |

### Tipografi
- **Başlıklar:** Poppins (700-900)
- **Gövde:** Inter (400-700)
- Google Fonts CDN üzerinden

---

## 🌱 Gıda İsrafı Hakkında

PaketKurtar, dünyada her yıl milyarlarca ton gıda israfına dikkat çekmek için tasarlanmıştır.
Türkiye'de yıllık ~26 milyon ton gıda israf edilmektedir.

**Her kurtarılan paket = Daha az israf = Daha sağlıklı bir gezegen 🌍**

---

## 📜 Lisans

MIT License — Özgürce kullanabilirsin!

---

*Made with ❤️ & 🌍 in Türkiye*
