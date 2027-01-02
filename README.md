# bktsfidelya.github.io

# ✦ FidelyaOS v2.6 — İnteraktif Retro-OS Kişisel Portfolyo & Proje Vitrini

[![Canlı Demo](https://shields.io)](https://github.io)
[![Teknoloji](https://shields.io_|_CSS3_|_Vanilla_JS-0284c7?style=for-the-badge)]()
[![API](https://shields.io)]()

**FidelyaOS v2.6**, klasik ve statik özgeçmiş sayfalarının dışına çıkarak; Backend Mühendisliği, Mikroservis Mimarileri ve Veri Analitiği birikimimi **etkileşimli bir retro işletim sistemi (OS) arayüzünde** sunmak amacıyla geliştirilmiş sıfır bağımlılıklı (zero-dependency) web uygulamasıdır.

🔗 **Canlı Uygulamayı İncele:** [https://github.io](https://github.io)

---

## 🎯 Projenin Vizyonu ve Gelişim Süreci

Bu proje, tasarım ve mühendislik açısından **iki ana geliştirme iterasyonu (tur)** halinde kurgulanmış ve hayata geçirilmiştir:

### 1. Tur: Çekirdek Mimari ve İlk Yayın (MVP)
* **Ne Düşündüm?** Ziyaretçilerin sadece düz bir metin okuması yerine, bir işletim sistemi penceresi içinde geziniyormuş hissi yaşayacağı sade, hızlı ve odaklanmış bir arayüz tasarlamak.
* **Ne Yaptım?**
  * Harici UI kütüphanelerine ihtiyaç duymadan saf **HTML5, CSS3 ve Vanilla JavaScript** ile pencere tabanlı modüler bir iskelet kurguladım.
  * Başlangıç ekranında tüm içeriği tek seferde yığmak yerine, kullanıcıyı tek başına karşılayan daktilo efektli **FideBot Hologram Rehberi**'ni merkeze aldım.
  * Backend projelerini (Mikroservisler, SignalR, Redis, N-Tier E-Ticaret, RBAC) açılır-kapanır (`<details>`) mimari kartlar halinde yapılandırdım ve temel sistem sorguları için etkileşimli bir komut terminali ekledim.
  * Bulut tabanlı geliştirme ortamı (**GitHub Codespaces**) üzerinde geliştirip **GitHub Pages** üzerinden canlı yayına aldım.

### 2. Tur: Etkileşim Katmanı ve Sistem Deneyimi Yükseltmesi
* **Ne Ekledim & Nasıl Sundum?** İlk sürümün ardından arayüzü gerçek bir masaüstü işletim sistemine yaklaştırmak ve erişilebilirliği artırmak için dört temel mühendislik katmanı entegre ettim:
  1. **Türkçe & İngilizce Sesli Anlatım (`Web Speech API`):** Tarayıcının yerleşik `speechSynthesis` motoru kullanılarak FideBot'un karşılama metnini aktif dile göre sesli okuması ve konuşma sırasında avatar ifadesinin (`👾` ↔ `🗣️`) dinamik olarak değişmesi sağlandı.
  2. **Çoklu Tema Motoru (CSS Custom Properties):** `:root` seviyesinde tanımlanan CSS değişkenleri ile sayfa yenilenmeden tek tıkla geçiş yapılabilen **3 farklı arayüz teması** (*Retro Pembe*, *Matrix Yeşili*, *Cyberpunk Neon*) eklendi.
  3. **Çift Dil Desteği (`[TR / EN]` i18n):** DOM üzerindeki `data-tr` ve `data-en` özniteliklerini tarayan hafif bir çeviri motoru ile tüm arayüz ve terminal çıktıları anlık çift dilli hale getirildi.
  4. **Sürüklenebilir Pencere Mekanizması (Drag & Drop):** Fare olayları (`mousedown`, `mousemove`, `mouseup`) ve CSS `transform: translate()` hesaplamalarıyla pencerelerin ekran üzerinde serbestçe taşınabilmesi sağlandı.

---

## 🛠️ Teknik Mimari ve Dosya Yapısı

Proje, maksimum performans ve kolay bakım için üç temel katmana ayrılmıştır:

```text
bktsfidelya.github.io/
├── index.html   # Semantik pencere iskeleti, erişilebilirlik ve çift dil (data-*) yapısı
├── style.css    # CSS değişkenleri tabanlı tema motoru, keyframe animasyonlar ve responsive grid/flex düzeni
├── script.js    # Web Speech API ses kontrolü, daktilo motoru, i18n dil yöneticisi ve Drag & Drop algoritması
└── README.md    # Teknik dokümantasyon ve sürüm notları
```

| Özellik | Kullanılan Teknoloji / Yaklaşım | Mühendislik Kazanımı |
| :--- | :--- | :--- |
| **Sesli Etkileşim** | `window.speechSynthesis` (Web Speech API) | Harici ses dosyası veya ücretli API maliyeti olmadan sıfır gecikmeli Türkçe/İngilizce seslendirme. |
| **Tema Yönetimi** | CSS Variables (`:root`) & Class Toggling | Tek bir sınıf değişimiyle tüm renk paletinin donanım hızlandırmalı (GPU) geçişi. |
| **Pencere Kontrolü** | DOM Event Listeners & `translate(x, y)` | Sayfa düzenini (layout reflow) bozmadan akıcı pencere sürükleme deneyimi. |
| **Dağıtım (CI/CD)** | GitHub Codespaces & GitHub Pages | Yerel makine bağımlılığı olmadan bulut ortamından doğrudan canlı yayına alma. |

---

## 🚀 Yerelde veya Bulutta Çalıştırma

Projeyi kendi ortamınızda incelemek veya geliştirmek için herhangi bir paket yöneticisi kurmanıza gerek yoktur:

```bash
# Depoyu klonlayın
git clone https://github.com

# Proje dizinine girin
cd bktsfidelya.github.io

# Python yerleşik sunucusu ile anında önizleyin
python3 -m http.server 8000
```

---

## 📬 İletişim

* **Geliştirici:** Fidelya Bektaş — *Backend Engineer (.NET & Microservices) | Data Analytics*
* **Canlı Portfolyo:** [https://github.io](https://github.io)
* **E-Posta:** bktsfidelya41@gmail.com
