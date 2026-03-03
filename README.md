# Lab-3: Modern CSS ve Responsive Kişisel Portföy Sayfası

[cite_start]Bu proje, Web Tasarımı ve Programlama dersi kapsamında, semantik HTML5 yapılarına ek olarak Modern CSS (Flexbox, Grid) ve Mobile-First yaklaşımı kullanılarak tüm cihazlara (telefon, tablet, masaüstü) tam uyumlu (responsive) hale getirilmiştir.

## 🚀 Proje Amacı ve Yeni Eklenen Özellikler
Lab-2'de kurulan semantik yapı üzerine Lab-3 yönergelerine uygun olarak aşağıdaki geliştirmeler yapılmıştır:
- [cite_start]**Design Tokens (CSS Değişkenleri):** Renk paleti, boşluk (spacing) skalası ve border-radius ayarları `:root` içerisinde tanımlanarak merkezi bir tasarım sistemi kurulmuştur[cite: 25, 287].
- [cite_start]**Fluid Typography:** `clamp()` fonksiyonu kullanılarak yazı boyutlarının ekran genişliğine göre akıcı (kademesiz) bir şekilde ölçeklenmesi sağlanmıştır[cite: 24, 319].
- [cite_start]**Mobile-First Yaklaşım:** Varsayılan stiller mobil cihazlara göre yazılmış, `min-width` media query'leri ile tablet (640px) ve masaüstü (1024px) kırılım noktaları (breakpoints) eklenmiştir[cite: 22, 23, 62].
- [cite_start]**Modern Layout (Flexbox & Grid):** Navigasyon çubuğu ve yetkinlik etiketleri Flexbox ile [cite: 26][cite_start]; proje kartları ise CSS Grid (`repeat(auto-fit, minmax(...))`) ile responsive bir ızgara düzenine oturtulmuştur[cite: 27, 533].

## 📱 Responsive Görünümler (Ekran Görüntüleri)
Projenin 3 farklı kırılım noktasındaki (breakpoint) başarılı test görünümleri aşağıdadır:

### Mobil Görünüm (< 640px)
![Telefon Görünümü](1.png)

### Tablet Görünümü (640px - 1024px)
![Tablet Görünümü](2.png)

### Masaüstü Görünümü (> 1024px)
![PC Görünümü](3.png)

## 🛠️ Kullanılan Teknolojiler
- **HTML5 & CSS3:** Semantik etiketler, Custom Properties, Flexbox, Grid.
- **React & TypeScript:** Bileşen tabanlı yapı ve tip güvenliği.
- **Lighthouse:** Erişilebilirlik (a11y) uyumluluğu (Lab-2 Skoru: 96 Puan).

## 💻 Kurulum ve Çalıştırma
```bash
# Projeyi klonlayın
git clone <repo-linkiniz>

# Bağımlılıkları yükleyin
npm install

# Projeyi başlatın
npm run dev