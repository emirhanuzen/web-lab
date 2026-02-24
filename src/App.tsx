import React from 'react';

function App() {
  // FORM DOĞRULAMA FONKSİYONU (PDF Adım 8-9)
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault(); 
    
    const formData = new FormData(e.currentTarget);
    const name = formData.get('name');
    const email = formData.get('email');
    const message = formData.get('message');

    if (name && email && message) {
      alert(`Teşekkürler ${name}! Mesajınız başarıyla gönderildi.`);
      e.currentTarget.reset(); 
    } else {
      alert("Lütfen tüm alanları doldurun.");
    }
  };

  return (
    <div className="container">
      {/* PDF Adım 6.2: Klavye kullanıcıları için hızlı atlama bağlantısı */}
      <a href="#main-content" className="skip-link">Ana içeriğe atla</a>

      <header>
        <div className="profile-wrapper">
          <img src="/profil.jpeg" alt="Emirhan Uzen Profil Fotoğrafı" className="profile-img" />
        </div>
        <h1>Emirhan Uzen</h1>
        <p className="subtitle">Software Engineer 3rd Year</p>
        
        <div className="social-links">
          {/* PDF Adım 6.1: ARIA labels eklendi */}
          <a 
            href="https://github.com/emirhanuzen?tab=repositories" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-btn github"
            aria-label="GitHub profilimi yeni sekmede ziyaret et"
          >
            GitHub
          </a>
          <a 
            href="https://www.linkedin.com/in/emirhan-uzen-690369295/" 
            target="_blank" 
            rel="noopener noreferrer" 
            className="social-btn linkedin"
            aria-label="LinkedIn profilimi yeni sekmede ziyaret et"
          >
            LinkedIn
          </a>
        </div>

        <nav aria-label="Ana navigasyon">
          <ul>
            <li><a href="#hakkimda">Hakkımda</a></li>
            <li><a href="#egitim">Eğitim</a></li>
            <li><a href="#deneyim">Yetkinlikler</a></li>
            <li><a href="#projeler">Projeler</a></li>
            <li><a href="#iletisim">İletişim</a></li>
          </ul>
        </nav>
      </header>

      <main id="main-content">
        <section id="hakkimda" aria-labelledby="hakkimda-title">
          <h2 id="hakkimda-title">Hakkımda</h2>
          <div className="card-main">
            <p>
              Merhabalar, ben Emirhan Uzen. Elazığ'da Fırat Üniversitesi'nde okuyorum, Yazılım Mühendisliği 3. sınıf öğrencisiyim. C# programlama dili ile masaüstü otomasyon sistemleri geliştiriyorum. Aynı zamanda Python kullanarak Flask ve Django frameworkleri ile dinamik web siteleri ve projeler üretiyorum. Bir projede Scrum Master olarak görev yaptım ve yazılım süreçlerini yönettim. Sorumluluk bilinci yüksek biriyim; ekip içi çalışmalarda deneyimliyim ve takımla uyum içinde çalışmaya özen gösteririm.
            </p>
          </div>
        </section>

        <section id="egitim" aria-labelledby="egitim-title">
          <h2 id="egitim-title">Eğitim Bilgileri</h2>
          <div className="card-main">
            <div className="education-item">
              <h3>Fırat Üniversitesi</h3>
              <p><strong>Bölüm:</strong> Yazılım Mühendisliği (3. Sınıf)</p>
              <p><strong>Yıl:</strong> 2023 - 2027 (Beklenen mezuniyet yılı)</p>
              <p><strong>Konum:</strong> Elazığ, Türkiye</p>
            </div>
          </div>
        </section>

        <section id="deneyim" aria-labelledby="deneyim-title">
          <h2 id="deneyim-title">Teknik Yetkinlikler</h2>
          <div className="skills-grid">
            <div className="skill-item">
              <strong>Yazılım Dilleri:</strong> C#, Python, SQL, Flutter (Dart)
            </div>
            
            <div className="skill-item">
              <strong>Frameworkler:</strong>
              <div className="sub-skill-tags">
                <span className="tag-flask">Flask</span>
                <span className="tag-django">Django</span>
                <span className="tag-laravel">Laravel</span>
              </div>
            </div>

            <div className="skill-item">
              <strong>Veritabanı:</strong>
              <div className="sub-skill-tags">
                <span className="tag-db">SQL</span>
                <span className="tag-db">SQLAlchemy</span>
                <span className="tag-db">MongoDB</span>
              </div>
            </div>

            <div className="skill-item">
              <strong>Yabancı Dil:</strong> İngilizce (B1 Seviyesi)
            </div>
          </div>
        </section>

        <section id="projeler" aria-labelledby="projeler-title">
          <h2 id="projeler-title">Akademik & Kişisel Projeler</h2>
          <div className="projeler-grid">
            <article>
              <span className="badge">Teknofest 2026</span>
              <h3>KRAP - Risk Analiz Platformu</h3>
              <p>Sentetik aile ağaçları kullanarak kalıtsal hastalık risklerini analiz eden yapay zeka destekli web prototipi.</p>
            </article>

            <article>
              <h3>Ticari Masaüstü Otomasyonu</h3>
              <p>QR destekli, tam otomatik, veri tabanlı stok ve personel yönetim sistemi. (C# & SQL)</p>
            </article>
          </div>

          <div className="github-cta">
            <p>Daha fazla teknik detay ve proje için GitHub profilimi ziyaret edebilirsiniz.</p>
            <a 
              href="https://github.com/emirhanuzen" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="github-explore-btn"
              aria-label="Emirhan Uzen GitHub sayfasına git"
            >
               <i className="fab fa-github" aria-hidden="true"></i> GitHub'da Daha Fazlasını Gör
            </a>
          </div>
        </section>

        <section id="iletisim" aria-labelledby="iletisim-title">
          <h2 id="iletisim-title">İletişim</h2>
          <form onSubmit={handleSubmit} aria-describedby="form-desc">
            <p id="form-desc" className="sr-only">Benimle iletişime geçmek için lütfen aşağıdaki formu doldurun.</p>
            <fieldset>
              <legend>İletişim Formu</legend>
              <div className="form-group">
                <label htmlFor="name">Ad Soyad</label>
                <input 
                  type="text" 
                  id="name" 
                  name="name" 
                  placeholder="Adınız" 
                  required 
                  minLength={2} 
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="email">E-posta</label>
                <input 
                  type="email" 
                  id="email" 
                  name="email" 
                  placeholder="ornek@mail.com" 
                  required 
                  aria-required="true"
                />
              </div>
              <div className="form-group">
                <label htmlFor="message">Mesajınız</label>
                <textarea 
                  id="message" 
                  name="message" 
                  rows={5} 
                  placeholder="Mesajınızı buraya yazın..." 
                  required 
                  minLength={10}
                  aria-required="true"
                ></textarea>
              </div>
              <button type="submit" aria-label="Mesajı gönder">Gönder</button>
            </fieldset>
          </form>
        </section>
      </main>

      <footer>
        <p>&copy; 2026 Emirhan Uzen | Yazılım Mühendisliği Portfolyosu</p>
      </footer>
    </div>
  );
}

export default App;