# CSS Kararları

## 1. Breakpoint Seçimi
- **Neden 640px ve 1024px seçtim?** Tasarımımın mobil görünümden tablet görünümüne geçişi için standart ve güvenilir bir değer olan 640px'i uygun buldum. 1024px ise masaüstü ekranlarda içeriğin aşırı yayılmasını önlemek için sınır noktam oldu.
- **İçeriğim bu noktalarda nasıl değişiyor?** 0-639px arası mobilde navigasyon alt alta (column) dururken, 640px ve sonrasında yan yana (row) dizilmektedir.

## 2. Layout Tercihleri
- **Header için neden Flexbox seçtim?** Navigasyon linklerini ve logoyu tek bir eksende (yatay/dikey) kolayca hizalamak ve aralarındaki boşlukları esnek yönetmek için tek boyutlu düzende en iyi araç olan Flexbox'ı tercih ettim.
- **Proje kartları için neden Grid seçtim?** Kartların hem satır hem de sütun bazında, eşit genişlikte ve düzenli bir ızgara yapısında durması gerekiyordu. İki boyutlu yerleşimler için Grid en ideal çözümdür.
- **auto-fit mi auto-fill mi kullandım, neden?** `auto-fit` kullandım. Çünkü ekran genişlediğinde boş sütun kalmasını istemedim; mevcut kartların o boşlukları doldurarak genişlemesi tasarıma daha estetik bir görünüm kattı.

## 3. Design Tokens
- **Hangi renk paletini seçtim ve neden?** Göz yormayan, modern bir karanlık tema (Dark Mode) benimsedim. Arka plan için `#0f172a` (lacivert/siyah tonu), vurgular için ise `#3b82f6` (mavi) kullanarak kontrastı sağladım.
- **Spacing skalasını nasıl belirledim?** `rem` bazlı, birbiriyle orantılı (xs, sm, md, lg, xl, 2xl, 3xl) bir sistem kurdum. Bu sayede tüm sayfa genelinde tutarlı boşluklar elde ettim.
- **Fluid typography için clamp değerlerini nasıl ayarladım?** Minimum boyutu `rem` ile sabitleyip, tercih edilen boyutu `vw` (viewport width) ile ekran genişliğine bağladım. Örneğin paragraf metinleri için: `clamp(1rem, 0.9rem + 0.5vw, 1.125rem)`.

## 4. Responsive Stratejiler
- **Mobile-first yaklaşımını nasıl uyguladım?** Varsayılan CSS kodlarımı tamamen mobil ekranlara (en dar ekranlara) göre yazdım. Daha sonra `@media (min-width: 640px)` ve `1024px` kurallarıyla büyük ekranlar için eklemeler yaptım.
- **Hangi elemanlar breakpoint'lerde değişiyor?** En belirgin değişiklik navigasyon menüsünde (dikeyden yataya) ve etiketlerde (wrap ile alt satıra geçme) gerçekleşiyor.
- **Görsel boyutları nasıl yönettim?** Profil fotoğrafı ve proje resimlerinde taşmaları önlemek ve en-boy oranını korumak için `object-fit: cover` kullandım.