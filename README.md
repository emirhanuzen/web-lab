# Lab-2: Semantik HTML ve Erişilebilir Kişisel Portföy Sayfası

Bu proje, Web Tasarımı ve Programlama dersi kapsamında, semantik HTML5 yapılarını kullanarak erişilebilir (a11y) ve kullanıcı dostu bir kişisel portföy sayfası oluşturmak amacıyla geliştirilmiştir.

## 🚀 Proje Amacı
PDF içeriğindeki yönergelere uygun olarak;
- **Semantik Hiyerarşi:** `header`, `nav`, `main`, `section`, `article` ve `footer` etiketleri kullanılarak doğru sayfa yapısı kurulmuştur.
- **Erişilebilirlik (a11y):** ARIA öznitelikleri, doğru `label` ve `id` eşleşmeleri ve klavye ile gezinme (tab navigation) desteği eklenmiştir.
- **Form Yönetimi:** Kullanıcıdan veri alan, HTML5 ve React tabanlı doğrulama (validation) mekanizmasına sahip bir iletişim formu tasarlanmıştır.

## 🛠️ Kullanılan Teknolojiler
- **React & TypeScript:** Bileşen tabanlı yapı ve tip güvenliği için.
- **CSS3:** Modern grid ve esnek (flexbox) yerleşim planı.
- **Lighthouse:** Erişilebilirlik ve standartlara uygunluk testi için.

## 📈 Lighthouse Test Sonucu
Proje, Google Lighthouse Erişilebilirlik (Accessibility) testinden **96 puan** alarak yüksek standartlarda erişilebilirlik sağladığını kanıtlamıştır.

![Lighthouse Erişilebilirlik Skoru](laythouse.png) 
*(Not: Ekran görüntüsünü bu isimle kaydetmeyi veya bu satırı görüntünün yoluna göre güncellemeyi unutmayın)*

## 📂 Proje Yapısı ve Özellikler
1. **Header:** Profil fotoğrafı, sosyal medya butonları ve ana navigasyon menüsü.
2. **Eğitim & Yetkinlikler:** Grid yapısında listelenen teknik beceriler.
3. **Projeler:** `article` etiketleri ile semantik olarak ayrılmış proje kartları.
4. **İletişim:** Erişilebilirlik standartlarına uygun, hata kontrolleri yapılmış form alanı.

## 💻 Kurulum ve Çalıştırma
```bash
# Projeyi klonlayın
git clone <repo-linkiniz>

# Bağımlılıkları yükleyin
npm install

# Projeyi başlatın
npm run dev