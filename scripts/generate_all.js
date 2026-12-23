'use strict';

const fs = require('fs');
const path = require('path');
const { BUSINESS, SITE_URL } = require('../data/business');
const regions = require('../data/regions');
const services = require('../data/services');
const blogs = require('../data/blog');
const P = require('./partials');

const ROOT = path.resolve(__dirname, '..');

function writeHtml(relPath, html) {
  const full = path.join(ROOT, relPath);
  fs.mkdirSync(path.dirname(full), { recursive: true });
  fs.writeFileSync(full, html, 'utf8');
}

const HOME_FAQS = [
  {
    q: 'İstanbul\'da çekici ortalama kaç dakikada gelir?',
    a: 'Avrupa ve Anadolu Yakası\'ndaki sabit nöbet noktalarımız sayesinde şehir içi arterlerde ortalama 10–15 dakika, yoğun trafik ve otoyol bağlantılarında 15–25 dakika içinde aracınızın yanındayız.'
  },
  {
    q: 'Çekici ücreti telefonda netleşiyor mu, sonradan ek masraf çıkar mı?',
    a: 'Evet. Bulunduğunuz konum, teslim noktası ve araç tipini aldıktan sonra telefonda net sabit fiyat veriyoruz. Yükleme veya teslimat sırasında sürpriz ek ücret talep edilmez.'
  },
  {
    q: 'Otomatik vitesli ve elektrikli araçlar zarar görmeden nasıl çekilir?',
    a: 'Otomatik şanzımanlı ve elektrikli araçlar kesinlikle tekerlekten sürüklenmez. Sıfır eğimli hidrolik kayar kasa veya dört tekerlekten kızaklı aparatlarla tamamen platform üzerine alınır.'
  },
  {
    q: 'Kapalı AVM veya site otoparkından araç çıkarabiliyor musunuz?',
    a: 'Evet. 1.90 m ve üzeri tavan yüksekliğine sahip AVM, rezidans ve site kapalı otoparkları için özel alçak kabinli kurtarıcı araçlarımız ve kilitli tekerlek kızaklarımız mevcuttur.'
  },
  {
    q: 'Kredi kartı ile ödeme ve kurumsal fatura imkânı var mı?',
    a: 'Tüm çekici araçlarımızda mobil POS cihazı bulunur. Nakit, havale/EFT veya kredi kartı ile ödeme yapabilir, bireysel veya şirketiniz adına KDV\'li kurumsal fatura alabilirsiniz.'
  },
  {
    q: 'Gece yarısı veya resmi tatillerde de hizmet veriyor musunuz?',
    a: `${BUSINESS.brandName} İstanbul genelinde haftanın 7 günü, 24 saat kesintisiz nöbetçi kadroyla çalışır. Gece 03:00'te veya bayram günlerinde de aynı hızla sevk yapılır.`
  }
];

function businessGraphNode() {
  return {
    '@type': 'AutomotiveBusiness',
    '@id': `${SITE_URL}/#business`,
    name: BUSINESS.brandName,
    legalName: BUSINESS.legalName,
    url: `${SITE_URL}/`,
    image: `${SITE_URL}/images/${BUSINESS.heroHome}.webp`,
    telephone: BUSINESS.phoneHref,
    email: BUSINESS.email,
    priceRange: '$$',
    hasMap: BUSINESS.address.mapsUrl,
    address: {
      '@type': 'PostalAddress',
      streetAddress: BUSINESS.address.street,
      addressLocality: BUSINESS.address.locality,
      addressRegion: BUSINESS.address.region,
      postalCode: BUSINESS.address.postalCode,
      addressCountry: BUSINESS.address.country
    },
    geo: {
      '@type': 'GeoCoordinates',
      latitude: BUSINESS.address.lat,
      longitude: BUSINESS.address.lng
    },
    areaServed: { '@type': 'City', name: 'İstanbul' },
    openingHoursSpecification: [
      {
        '@type': 'OpeningHoursSpecification',
        dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
        opens: '00:00',
        closes: '23:59'
      }
    ]
  };
}

function renderRegionCard(r, extra = false) {
  return `<a class="region-card${extra ? ' is-hidden' : ''}"${extra ? ' data-extra="1"' : ''} href="/bolgeler/${r.slug}-oto-cekici.html">
    <div class="region-card-top">
      <span class="region-pin-box" aria-hidden="true">${P.ICONS.pin}</span>
      <span class="region-status"><span class="region-status-dot" aria-hidden="true"></span>7/24 Aktif</span>
    </div>
    <div>
      <span class="region-side-tag">${P.esc(r.side)}</span>
      <h3>${P.esc(r.name)} Çekici</h3>
    </div>
    <p class="region-arteries">${P.esc(r.arteries)}.</p>
    <div class="region-card-foot">
      <span>Bölgeyi İncele</span>
      ${P.ICONS.arrow}
    </div>
  </a>`;
}

function renderServiceCard(s) {
  return `<article class="service-card">
    <div class="service-thumb">
      <img src="/images/${P.esc(s.hero)}.webp" alt="${P.esc(s.title)}" width="800" height="600" loading="lazy" decoding="async">
    </div>
    <div class="service-body">
      <span class="service-index">HİZMET ${P.esc(s.num)}</span>
      <h3 class="service-title">${P.esc(s.shortTitle)}</h3>
      <p class="service-text">${P.esc(s.excerpt)}</p>
      <ul class="service-specs">
        ${s.specs.map(sp => `<li>${P.ICONS.check}<span>${P.esc(sp)}</span></li>`).join('\n        ')}
      </ul>
      <a class="service-link" href="/hizmetler/${s.slug}.html">
        <span>Detayları İncele</span>
        ${P.ICONS.arrow}
      </a>
    </div>
  </article>`;
}

function renderBlogCard(b) {
  return `<article class="blog-card">
    <a class="blog-thumb" href="/blog/${b.slug}.html">
      <img src="/images/${P.esc(b.hero)}.webp" alt="${P.esc(b.title)}" width="800" height="600" loading="lazy" decoding="async">
    </a>
    <div class="blog-body">
      <span class="blog-meta">${P.esc(b.category)} · ${P.esc(b.readTime)}</span>
      <h3><a href="/blog/${b.slug}.html">${P.esc(b.title)}</a></h3>
      <p>${P.esc(b.excerpt)}</p>
      <a class="blog-read" href="/blog/${b.slug}.html">Rehberi Oku ${P.ICONS.arrow}</a>
    </div>
  </article>`;
}

/* ==========================================================================
   1. HOME PAGE (index.html)
   ========================================================================== */
function generateHome() {
  const featured = regions.filter(r => r.featured).slice(0, 6);
  const rest = regions.filter(r => !featured.includes(r));

  const schema = {
    '@context': 'https://schema.org',
    '@graph': [
      { '@type': 'WebSite', '@id': `${SITE_URL}/#website`, url: `${SITE_URL}/`, name: BUSINESS.brandName, inLanguage: 'tr-TR' },
      businessGraphNode(),
      P.faqSchema(HOME_FAQS)
    ]
  };

  const html = `${P.renderHead({
    title: `İstanbul Oto Çekici & 7/24 Yol Yardım | ${BUSINESS.brandName}`,
    description: `İstanbul'un 39 ilçesinde TEM, E-5 ve Kuzey Marmara hattında 7/24 kayar kasa oto çekici, ahtapot kurtarma ve kapalı otopark çekici hizmeti. Telefonda sabit fiyat.`,
    canonical: `${SITE_URL}/`,
    heroBase: BUSINESS.heroHome,
    schemaObj: schema
  })}
${P.renderHeader('home')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        <h1 class="hero-h1">
          İSTANBUL OTO ÇEKİCİ<br>
          <span class="h1-accent">&amp; 7/24 YOL YARDIM</span>
        </h1>
        <p class="hero-lead">
          Avrupa ve Anadolu Yakası'nın 39 ilçesinde; TEM, E-5, Kuzey Marmara ve köprü bağlantılarında
          10–15 dakikada yanınızdayız. Kayar kasa, ahtapot ve kapalı otopark araçlarımızla aracınızı çiziksiz taşıyoruz.
        </p>
        <div class="hero-key-pillars">
          <span class="pillar-item"><span class="pillar-dot" aria-hidden="true"></span>10–15 Dk Hızlı İntikal</span>
          <span class="pillar-item">${P.ICONS.shield}<span>%100 Taşıma Kaskosu</span></span>
          <span class="pillar-item">${P.ICONS.check}<span>Telefonda Sabit Fiyat</span></span>
        </div>
        <div class="hero-direct-line">
          <span>7/24 Doğrudan İhbar Hattı:</span>
          <a href="${P.telLink()}" data-call-placement="hero_direct_text">${BUSINESS.phoneDisplay}</a>
        </div>
        <div class="hero-desktop-actions">
          <a class="btn-primary-call" href="${P.telLink()}" data-call-placement="hero_desktop_call">
            ${P.ICONS.phone}
            <span>HEMEN ARA — ${BUSINESS.phoneDisplay}</span>
          </a>
          <a class="btn-secondary-wa btn-send-location" href="${P.waLink()}" target="_blank" rel="noopener noreferrer" data-call-placement="hero_desktop_wa">
            ${P.ICONS.whatsapp}
            <span>WHATSAPP KONUM AT</span>
          </a>
        </div>
      </div>

      <div class="showcase-card">
        <div class="showcase-media">
          ${P.renderPicture(BUSINESS.heroHome, `İstanbul otoyolunda ${BUSINESS.brandName} kayar kasa kurtarıcı ile araç taşıma operasyonu`, { eager: true })}
        </div>
        <div class="showcase-footer">
          <span>${P.ICONS.truck} Kayar Kasa Kurtarıcı</span>
          <span>Hasarsız &amp; Kaskolu Taşıma</span>
        </div>
      </div>
    </div>
  </section>

  <div class="corridor-band" aria-label="Aktif İstanbul Otoyol ve Köprü Koridorları">
    <div class="container corridor-inner">
      <span class="corridor-label">AKTİF İSTANBUL HATLARI</span>
      <div class="corridor-list">
        <a class="corridor-chip" href="/bolgeler/tem-otoyolu-oto-cekici.html"><strong>O-4</strong> TEM Otoyolu</a>
        <a class="corridor-chip" href="/bolgeler/e5-karayolu-oto-cekici.html"><strong>D-100</strong> E-5 Karayolu</a>
        <a class="corridor-chip" href="/bolgeler/kuzey-marmara-otoyolu-oto-cekici.html"><strong>O-7</strong> Kuzey Marmara</a>
        <a class="corridor-chip" href="/bolgeler/istanbul-havalimani-oto-cekici.html"><strong>İGA</strong> İstanbul Havalimanı</a>
        <a class="corridor-chip" href="/bolgeler/sabiha-gokcen-oto-cekici.html"><strong>SAW</strong> Sabiha Gökçen</a>
      </div>
    </div>
  </div>

  <section class="section" id="hizmetler">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">01 — FİLO &amp; UZMANLIK</span>
          <h2 class="section-title">İstanbul Oto Çekici Hizmetlerimiz</h2>
        </div>
        <p class="section-desc">Her arıza ve araç tipine aynı kamyonu göndermiyoruz. Şanzıman durumu, zemin ve araç şasi yüksekliğine göre doğru ekipmanı sevk ediyoruz.</p>
      </div>
      <div class="services-grid">
        ${services.slice(0, 6).map(renderServiceCard).join('\n        ')}
      </div>
      <div class="regions-actions">
        <a class="btn-outline-dark" href="/hizmetler/">Tüm Hizmetlerimizi İncele (${services.length} Hizmet)</a>
      </div>
    </div>
  </section>

  <section class="section section-surface section-defer" id="nasil-calisiyoruz">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">02 — OPERASYON SÜRECİ</span>
          <h2 class="section-title">4 Adımda Hızlı Kurtarma</h2>
        </div>
        <p class="section-desc">Yolda kaldığınızda form doldurmakla vakit kaybetmezsiniz. Tek telefonla konumu alır, net fiyatı onaylar ve en yakın nöbetçi aracı çıkarırız.</p>
      </div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-defer" id="bolgeler">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">03 — İSTANBUL 39 İLÇE &amp; SEMT KAPSAMA</span>
          <h2 class="section-title">İstanbul Hizmet Bölgelerimiz</h2>
        </div>
        <p class="section-desc">Anadolu ve Avrupa Yakası'nın tüm ilçeleri, kritik semtleri, oto sanayi siteleri ve otoyol bağlantılarında 7/24 aktif nöbetçi çekiciler.</p>
      </div>
      <div class="regions-grid" id="regions-grid">
        ${featured.map(r => renderRegionCard(r, false)).join('\n        ')}
        ${rest.map(r => renderRegionCard(r, true)).join('\n        ')}
      </div>
      <div class="regions-actions">
        <button type="button" class="btn-outline-dark" id="toggle-regions-btn" aria-expanded="false">
          Tüm Bölgeleri Göster (${regions.length} Bölge)
        </button>
        <a class="btn-solid-amber" href="/bolgeler/">Tüm Bölgeler Sayfası</a>
      </div>
    </div>
  </section>

  <section class="section section-dark section-defer" id="neden-biz">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">04 — OPERASYON STANDARTLARIMIZ</span>
          <h2 class="section-title">Neden ${P.esc(BUSINESS.brandName)}?</h2>
        </div>
        <p class="section-desc">Yolda kalmak yeterince streslidir. Sürpriz ücret, belirsiz bekleme süresi veya özensiz yükleme yaşatmadan işi bitiriyoruz.</p>
      </div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-defer" id="galeri">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">05 — GERÇEK SAHA KAYITLARI</span>
          <h2 class="section-title">İstanbul Saha Operasyonları</h2>
        </div>
        <p class="section-desc">Stok görsel değil; İstanbul otoyolları, iş merkezleri, gece vardiyaları ve kış şartlarında gerçekleştirdiğimiz gerçek çekici operasyonları.</p>
      </div>
      ${P.renderGalleryGrid(6)}
      <div class="regions-actions">
        <a class="btn-outline-dark" href="/galeri.html">Tüm Saha Galerisini Gör</a>
      </div>
    </div>
  </section>

  <section class="section section-surface section-defer" id="yorumlar">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">06 — SÜRÜCÜ DENEYİMLERİ</span>
          <h2 class="section-title">İstanbul'dan Müşteri Yorumları</h2>
        </div>
        <p class="section-desc">Avrupa ve Anadolu Yakası'nda yolda kalıp hizmet alan sürücülerin gerçek geri bildirimleri.</p>
      </div>
      <div class="reviews-grid">
        ${BUSINESS.testimonials.slice(0, 6).map(t => `<article class="review-card">
          <div class="review-stars" aria-label="5 üzerinden 5 yıldız">${P.ICONS.star.repeat(5)}</div>
          <p class="review-text">“${P.esc(t.text)}”</p>
          <div class="review-author"><strong>${P.esc(t.name)}</strong><span>${P.esc(t.region)}</span></div>
        </article>`).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section-defer" id="rehber">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">07 — SÜRÜCÜ REHBERİ</span>
          <h2 class="section-title">Yolda Kaldığınızda Bilmeniz Gerekenler</h2>
        </div>
        <p class="section-desc">İstanbul trafiğinde arıza anında güvenliğiniz ve aracınızın şanzıman/batarya sağlığı için pratik saha rehberleri.</p>
      </div>
      <div class="blog-grid">
        ${blogs.slice(0, 3).map(renderBlogCard).join('\n        ')}
      </div>
      <div class="regions-actions">
        <a class="btn-outline-dark" href="/blog/">Tüm Sürücü Rehberlerini Oku</a>
      </div>
    </div>
  </section>

  <section class="section section-surface section-defer" id="sss">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">08 — SIKÇA SORULAN SORULAR</span>
          <h2 class="section-title">Merak Edilenler</h2>
        </div>
      </div>
      ${P.renderFaqList(HOME_FAQS)}
    </div>
  </section>

  <section class="section section-defer" id="iletisim">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">09 — 7/24 İLETİŞİM &amp; KONUM</span>
          <h2 class="section-title">Anında Ulaşın</h2>
        </div>
        <p class="section-desc">İstanbul'un hangi ilçesinde olursanız olun arayın ya da WhatsApp'tan canlı konum gönderin; en yakın ekibimizi hemen çıkaralım.</p>
      </div>
      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-row">
            <span class="contact-ico" aria-hidden="true">${P.ICONS.phone}</span>
            <div><span>7/24 Acil Telefon Hattı</span><a href="${P.telLink()}" data-call-placement="contact_card_call">${BUSINESS.phoneDisplay}</a></div>
          </div>
          <div class="contact-row">
            <span class="contact-ico" aria-hidden="true">${P.ICONS.pin}</span>
            <div><span>Merkez İntikal Adresi</span><strong>${P.esc(BUSINESS.address.full)}</strong></div>
          </div>
          <div class="contact-row">
            <span class="contact-ico" aria-hidden="true">${P.ICONS.mail}</span>
            <div><span>Kurumsal E-Posta</span><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></div>
          </div>
          <div class="contact-row">
            <span class="contact-ico" aria-hidden="true">${P.ICONS.clock}</span>
            <div><span>Çalışma Saatleri</span><strong>${BUSINESS.hours} — Gece &amp; Resmi Tatiller Dahil</strong></div>
          </div>
        </div>
        <div class="map-frame">
          <iframe title="${P.esc(BUSINESS.brandName)} İstanbul Hizmet Haritası" src="${BUSINESS.address.mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderLightbox()}
${P.renderStickyActions('İstanbul')}`;

  writeHtml('index.html', html);
}

/* ==========================================================================
   2. REGION DETAIL PAGES (108 Pages — Zero Duplicate, Keyword-Rich 700+ Words)
   ========================================================================== */
function buildUniqueRegionProse(r, idx, nearby) {
  const nList = r.neighborhoods.join(', ');
  const firstN = r.neighborhoods[0];
  const secondN = r.neighborhoods[1] || r.name;
  const thirdN = r.neighborhoods[2] || r.name;
  const fourthN = r.neighborhoods[3] || firstN;
  const fifthN = r.neighborhoods[4] || secondN;
  const nearNames = nearby.slice(0, 4).map(x => x.name).join(', ');
  const near1 = nearby[0] ? nearby[0].name : 'İstanbul';
  const near2 = nearby[1] ? nearby[1].name : r.side;

  const p1Variants = [
    `${r.name} çekici ve oto kurtarma ihtiyacınız doğduğunda ${r.side} trafiğinde uzun saatler beklemeden aracınızı güvene alabilirsiniz. ${r.name} oto çekici nöbet ekibimiz, ihbarın hemen ardından ortalama ${r.eta} içinde konumunuza ulaşır. ${r.localFocus}`,
    `İstanbul ${r.side} ulaşım ağında yer alan ${r.name} bölgesinde motor harareti, şanzıman arızası, yakıt kesintisi veya lastik yarılması anında en yakın ${r.name} çekici desteğini sunuyoruz. ${BUSINESS.brandName} özmal filosuyla ${r.eta} hedef sürede yanınızdayız. ${r.localFocus}`,
    `Gece veya gündüz fark etmeksizin en yakın ${r.name} oto kurtarıcı arayan sürücüler için doğrudan saha operatörüne bağlanan 7/24 acil sevk hattı çalıştırıyoruz. ${r.name} yol yardım filomuz ${r.eta} ortalama varış hızıyla hizmet verir. ${r.localFocus}`,
    `${r.name} oto çekici ve profesyonel yol yardım operasyonlarında önceliğimiz hem sürücü güvenliğini kurmak hem de aracı sıfır hasarla hedef servise ulaştırmaktır. ${firstN} ve ${secondN} noktasındaki araçlarımızla ${r.eta} içinde intikal ediyoruz. ${r.localFocus}`,
    `Aracınız ${r.name} sınırlarında aniden stop ettiyse, marş basmıyorsa veya kaza sonrası hareket edemiyorsa ${r.name} 7/24 çekici hattımızı aramanız yeterlidir. Komisyoncu olmadan kendi araçlarımızla ${r.eta} sürede geliyoruz. ${r.localFocus}`,
    `${r.side} kritik geçiş noktalarından ${r.name} genelinde binek, elektrikli, spor ve ticari araçlar için tam kaskolu ${r.name} oto kurtarma hizmeti sağlıyoruz. Ortalama ${r.eta} intikal süresiyle trafiği aksatmadan yükleme yapıyoruz. ${r.localFocus}`,
    `${r.name} çekici taleplerinde şeffaf fiyat ve hızlı ulaşım arayan sürücüler için ${firstN}–${thirdN} ekseninde nöbetçi kayar kasa araçlarımız hazır bekler. Çağrınızdan sonra ${r.eta} içinde olay yerindeyiz. ${r.localFocus}`
  ];

  const p2Variants = [
    `${r.name} içinde kesintisiz oto çekici sağladığımız ana yerleşimler ${nList} olarak öne çıkar. ${r.arteries} güzergâhında devriye gezen ekiplerimiz, ${firstN} çekici veya ${secondN} çekici aramalarınızda en kısa ara bağlantıyı kullanır. Yüklenen araçlar ${r.sanayi} başta olmak üzere tercih ettiğiniz yetkili servise teslim edilir.`,
    `Saha kapsamımız ${nList} mahallelerinin tamamını ve ${r.arteries} aksını içine alır. ${thirdN} oto kurtarma ya da ${fourthN} yol yardım çağrılarında trafik akışına takılmadan yanınıza ulaşıp aracınızı ${r.sanayi} yönüne güvenle taşıyoruz.`,
    `Operasyon haritamızda ${firstN}, ${secondN}, ${thirdN}, ${fourthN} ve ${fifthN} noktalarının her biri için ayrı sevk rotaları tanımlıdır. ${r.arteries} üzerinde yaşanan arızalarda reflektör güvenliğini kurup aracınızı ${r.sanayi} veya komşu ${near1}–${near2} servislerine naklediyoruz.`,
    `${r.name} yol yardım ve oto kurtarıcı ekibimiz, ${r.arteries} bağlantılarında ve ${nList} sokaklarında günün her saati aktiftir. Özellikle ${firstN} ve ${fifthN} çevresinden gelen acil çağrılarda araçlar doğrudan ${r.sanayi} noktasına indirilir.`,
    `${nearNames} sınırlarına komşu çalışan ${r.name} çekici ekibimiz; ${nList} genelindeki tüm cadde, site girişi ve kavşaklarda hazır bulunur. ${r.arteries} hattında arızalanan araçları zaman kaybetmeden ${r.sanayi} atölyelerine ulaştırıyoruz.`,
    `Konum paylaşımınız ulaştığı anda ${r.arteries} yoğunluğu kontrol edilerek ${firstN}, ${secondN} veya ${thirdN} yakınındaki boş kurtarıcımız çıkarılır. ${nList} noktalarından teslim alınan her araç ${r.sanayi} hedefine kaskolu götürülür.`,
    `${r.side} servis geçişlerinin kilit halkası ${r.name} bölgesinde, ${nList} yerleşimlerinden gelen tüm acil çağrılara yanıt veriyoruz. ${r.arteries} üzerinde güvenli platform yüklemesi yapıp ${r.sanayi} veya dilediğiniz adrese indiriyoruz.`,
    `${firstN} çekici, ${secondN} oto çekici ve ${thirdN} kurtarıcı ihtiyaçlarınızda tek merkezden yönlendirme yapıyoruz. ${r.arteries} çevresinde ve ${nList} genelinde bekleme yapmadan ${r.sanayi} yönüne sabit fiyatlı sevkiyat gerçekleştiriyoruz.`,
    `${r.name} mahalle ağı olan ${nList} ile ${r.arteries} güzergâhında hem gündüz hem gece vardiyasında aktif devriye yürütüyoruz. Aracınızı arıza noktasından alıp ${r.sanayi} ya da komşu ${nearNames} servislerine güvenle bırakıyoruz.`
  ];

  const p3Variants = [
    `${r.scenarioNote} ${r.name} kayar kasa çekici araçlarımız; DSG, ZF ve CVT otomatik şanzımanlı otomobiller ile elektrikli araçları tekerlekten sürüklemeden tamamen platforma alır. Dört noktadan jant korumalı tekstil kayışla sabitleme yapılır.`,
    `${r.scenarioNote} ${r.name} kapalı otopark çekici operasyonlarında 1.90 m tavan yüksekliğine uygun alçak kabinli araçlarımız devreye girer; kaza sonrası yürümeyen araçlarda ise dört tekerlekten askılı ${r.name} ahtapot kurtarıcı sistemi kullanılır.`,
    `${r.scenarioNote} Arıza yalnızca akü boşalması kaynaklıysa ${r.name} akü takviye ekibimiz pik akım korumalı 12V/24V dijital booster ile aracınızı yerinde çalıştırır. Alternatör veya mekanik arıza varsa aynı anda ${r.name} oto çekici sevki tamamlanır.`,
    `${r.scenarioNote} ${r.name} ticari panelvan çekici ve motosiklet taşıma taleplerinde uzun şasi yüksek tonajlı platformlar ile ön tekerlek kıskaçlı özel aparatlar kullanılır. Alçak tamponlu spor araçlarda alüminyum uzatma rampasıyla sıfır temas sağlanır.`,
    `${r.scenarioNote} Vites P konumunda kilitlendiyse ya da elektronik el freni açılmıyorsa ${r.name} oto kurtarma ekibimiz tekerlek altı polimer kızaklar (skid/dolly) yerleştirerek şanzımana ve lastiklere yük bindirmeden yükleme yapar.`,
    `${r.scenarioNote} ${r.name} acil yol yardım sürecinde lastik yarılması, kaynamış bijon veya stepne eksikliği durumunda janta zarar vermeden en yakın nöbetçi lastikçiye ya da yetkili servise kaskolu nakil gerçekleştirilir.`
  ];

  const p4Variants = [
    `${r.name} çekici fiyatları; bulunduğunuz ${firstN} veya ${secondN} konumu, ${r.sanayi} ya da hedef servise olan kilometre mesafesi, aracın sınıfı ve varsa kapalı garaj/vinç gereksinimine göre belirlenir. ${BUSINESS.phoneDisplay} hattını aradığınızda telefonda her şey dahil net sabit fiyat sunulur; araç yüklendikten sonra gece farkı veya sürpriz masraf çıkarılmaz.`,
    `Şeffaf ücretlendirme ilkemiz gereği ${r.name} oto çekici ücretini yola çıkmadan önce kesinleştiriyoruz. ${r.arteries} üzerinden ${r.sanayi} veya komşu ${near1} bölgesine yapılacak taşımalarda araç içi mobil POS cihazıyla kredi kartı ödeyebilir, bireysel ya da şirketiniz adına KDV'li resmi fatura alabilirsiniz.`,
    `${r.name} bölgesinde 7/24 çalışan nöbetçi filomuz, hafta sonları ve resmi tatiller dahil gece 03:00'te bile aynı şeffaf tarifeyle hizmet verir. Kasko poliçenizde çekici teminatı varsa düzenlediğimiz resmi ${r.name} kurtarma faturasını sigorta şirketinize sunarak geri ödeme sürecinde kullanabilirsiniz.`,
    `Ucuz fiyat vaadiyle yola çıkıp yükleme sonrası ek ücret isteyen komisyoncuların aksine ${BUSINESS.brandName}, ${r.name} genelinde kendi özmal araçlarıyla sabit fiyat garantisi verir. ${firstN}–${thirdN} arası kısa mesafeden İstanbul dışı şehirlerarası transfere kadar tüm taşımalar %100 taşıma kaskosu kapsamındadır.`,
    `Şirket filosu, kiralık araç veya bireysel otomobil sahipleri için ${r.name} oto kurtarıcı hizmetimizde nakit, havale/EFT ve temassız kredi kartı POS seçenekleri mevcuttur. ${r.name} merkezden ${nearNames} yönüne veya Türkiye'nin 81 iline planlı ve ekspres araç nakli gerçekleştiriyoruz.`
  ];

  const h2A = [
    `${r.name} Çekici ve 7/24 Oto Kurtarma Ağı`,
    `${r.name} Oto Çekici & En Yakın Yol Yardım`,
    `${r.name} 7/24 Acil Çekici Operasyonları`,
    `${r.name} Kayar Kasa ve Profesyonel Kurtarıcı`,
    `${r.name} Nöbetçi Oto Çekici Hizmeti`
  ][idx % 5];

  const h2B = [
    `${r.name} Hizmet Verilen Mahalleler, Semtler ve Ana Arterler`,
    `${r.name} Kapsama Haritası ve ${r.sanayi.split(',')[0]} Servis Nakli`,
    `${r.name} İçinde Nöbetçi Olduğumuz Semtler ve Kavşaklar`,
    `${r.name} Mahalleleri, Otoyol Bağlantıları ve Oto Sanayi Ulaşımı`
  ][idx % 4];

  const h2C = [
    `${r.name} Kayar Kasa, Kapalı Otopark ve Ahtapot Donanımı`,
    `${r.name} Otomatik, Elektrikli ve Ticari Araç Taşıma Standartları`,
    `${r.name} Akü Takviye, Lastik Yol Yardım ve Hasarsız Yükleme`,
    `${r.name} Araç Tipine Göre Doğru Kurtarıcı Seçimi`
  ][idx % 4];

  const h2D = [
    `${r.name} Çekici Fiyatları, Mobil POS ve Kasko Güvencesi`,
    `${r.name} Oto Çekici Ücretlendirme ve Sabit Fiyat Garantisi`,
    `${r.name} 7/24 Şeffaf Tarife, KDV'li Fatura ve Ödeme Seçenekleri`
  ][idx % 3];

  const faqs = [
    {
      q: `${r.name} çekici ortalama kaç dakikada gelir?`,
      a: `${r.name} (${firstN}, ${secondN} ve ${r.arteries}) hattındaki nöbetçi araçlarımız sayesinde çağrınızdan sonra ortalama ${r.eta} içinde aracınızın yanına ulaşıyoruz.`
    },
    {
      q: `${r.name} oto çekici fiyatları ${r.sanayi.split(',')[0]} yönüne nasıl hesaplanır?`,
      a: `Ücret; ${r.name} içindeki tam konumunuz, ${r.sanayi} veya tercih ettiğiniz servise olan mesafe ve araç sınıfına göre telefonda net sabit fiyat olarak verilir; yükleme sonrası ek masraf çıkmaz.`
    },
    {
      q: `${r.name} kapalı otoparklarından veya dar sokaklarından araç çıkarıyor musunuz?`,
      a: `Evet. ${r.scenarioNote} 1.90 m ve üzeri alçak tavanlı otoparklar için özel alçak kabinli kurtarıcılarımız ve kilitli tekerlek kızaklarımız mevcuttur.`
    },
    {
      q: `${r.name} bölgesinde gece saatlerinde en yakın çekici bulabilir miyim?`,
      a: `Evet. ${BUSINESS.brandName} ${r.name} ve komşu ${nearNames} hatlarında haftanın 7 günü, gece 03:00 dahil 24 saat kesintisiz nöbetçi ekiple çalışır.`
    },
    {
      q: `${r.name} yol yardım ve çekici ödemesinde kredi kartı ve fatura geçerli mi?`,
      a: `Tüm araçlarımızda mobil POS bulunur. Nakit, havale veya kredi kartı ile ödeme yapabilir, kasko rücu veya şirket gideri için KDV'li resmi fatura alabilirsiniz.`
    }
  ];

  return {
    h2A,
    p1: p1Variants[idx % p1Variants.length],
    h2B,
    p2: p2Variants[idx % p2Variants.length],
    h2C,
    p3: p3Variants[idx % p3Variants.length],
    h2D,
    p4: p4Variants[idx % p4Variants.length],
    faqs
  };
}

function generateRegions() {
  // Region Index (/bolgeler/index.html)
  const indexFaqs = [
    { q: 'İstanbul\'un hem Anadolu hem Avrupa Yakası\'nda çekici hizmetiniz var mı?', a: `Evet. ${BUSINESS.brandName} İstanbul'un 39 ilçesinin tamamında, TEM, E-5, Kuzey Marmara ve iki havalimanı bağlantısında 7/24 aktif filoyla çalışır.` },
    { q: 'Bir yakadan diğer yakaya araç taşıyor musunuz?', a: 'Evet. Anadolu Yakası\'ndan Avrupa Yakası\'na veya tam tersi yönde köprü ve otoyol güzergâhlarıyla kaskolu taşıma yapıyoruz.' },
    { q: 'Bulunduğum semt listede yoksa hizmet alabilir miyim?', a: 'Elbette. İstanbul\'daki tüm mahalle, köy, sanayi sitesi, AVM otoparkı ve otoyol ceplerine kesintisiz sevk sağlıyoruz.' },
    { q: 'Bölgeye göre varış süresi nasıl değişir?', a: 'Merkez ilçeler ve ana arterlerde ortalama 10–15 dakika, Şile, Silivri ve Çatalca gibi dış hatlarda 20–30 dakika içinde ulaşım sağlanır.' },
    { q: 'Telefonda konum paylaşmak yeterli mi?', a: 'Evet. WhatsApp üzerinden canlı konum attığınızda en yakın aracımız doğrudan koordinatınıza yönlendirilir.' }
  ];

  const indexBc = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmet Bölgeleri' }];
  const indexHtml = `${P.renderHead({
    title: `İstanbul Hizmet Bölgeleri (39 İlçe & Semt) | ${BUSINESS.brandName}`,
    description: `İstanbul Anadolu ve Avrupa Yakası 39 ilçe, TEM, E-5, Kuzey Marmara Otoyolu ve havalimanlarında 7/24 oto çekici ve yol yardım bölgelerimiz.`,
    canonical: `${SITE_URL}/bolgeler/`,
    heroBase: 'saha-bmw-gunbatimi',
    schemaObj: { '@context': 'https://schema.org', '@graph': [P.breadcrumbSchema(indexBc), P.faqSchema(indexFaqs)] }
  })}
${P.renderHeader('regions')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(indexBc)}
        <h1 class="hero-h1">İSTANBUL HİZMET BÖLGELERİMİZ<br><span class="h1-accent">39 İLÇE &amp; ANA ARTERLER</span></h1>
        <p class="hero-lead">Avrupa ve Anadolu Yakası'nın tüm ilçeleri, kritik semtleri, organize sanayi bölgeleri ve otoyol hatlarında 7/24 hazır bekleyen nöbetçi filomuzla 10–15 dakikada yanınızdayız.</p>
        <div class="hero-key-pillars">
          <span class="pillar-item"><span class="pillar-dot" aria-hidden="true"></span>${regions.length} Aktif Bölge</span>
          <span class="pillar-item">${P.ICONS.shield}<span>%100 Kaskolu Sevk</span></span>
          <span class="pillar-item">${P.ICONS.check}<span>Sabit Fiyat</span></span>
        </div>
        <div class="hero-desktop-actions">
          <a class="btn-primary-call" href="${P.telLink()}" data-call-placement="regions_index_call">${P.ICONS.phone}<span>HEMEN ARA — ${BUSINESS.phoneDisplay}</span></a>
          <a class="btn-secondary-wa btn-send-location" href="${P.waLink()}" target="_blank" rel="noopener noreferrer">${P.ICONS.whatsapp}<span>KONUM GÖNDER</span></a>
        </div>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture('saha-bmw-gunbatimi', 'İstanbul otoyollarında 7/24 nöbetçi çekici filosu', { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} İstanbul Nöbetçi Filo</span><span>${regions.length} Bölge · 7/24</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head">
        <div>
          <span class="section-kicker">TÜM İSTANBUL KAPSAMA</span>
          <h2 class="section-title">İlçe, Semt ve Otoyol Noktaları (${regions.length} Bölge)</h2>
        </div>
      </div>
      <div class="regions-grid">
        ${regions.map(r => renderRegionCard(r, false)).join('\n        ')}
      </div>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">OPERASYON AKIŞI</span><h2 class="section-title">Bölgelerde Nasıl Çalışıyoruz?</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-dark section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">GÜVENCE</span><h2 class="section-title">Neden ${P.esc(BUSINESS.brandName)}?</h2></div></div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SAHA KAYITLARI</span><h2 class="section-title">Gerçek Operasyon Galerisi</h2></div></div>
      ${P.renderGalleryGrid(6)}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Bölge Hizmetleri Hakkında Sorular</h2></div></div>
      ${P.renderFaqList(indexFaqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderLightbox()}
${P.renderStickyActions('İstanbul')}`;

  writeHtml('bolgeler/index.html', indexHtml);

  // Individual 55 Region Pages
  regions.forEach((r, idx) => {
    const nearby = regions
      .filter(other => other.slug !== r.slug && other.side === r.side)
      .slice(0, 6);
    if (nearby.length < 6) {
      regions
        .filter(other => other.slug !== r.slug && !nearby.includes(other))
        .slice(0, 6 - nearby.length)
        .forEach(x => nearby.push(x));
    }

    const prose = buildUniqueRegionProse(r, idx, nearby);
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmet Bölgeleri', href: '/bolgeler/' },
      { label: `${r.name} Çekici` }
    ];
    const canonical = `${SITE_URL}/bolgeler/${r.slug}-oto-cekici.html`;

    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: `${r.name} Çekici & Oto Kurtarma`,
          serviceType: 'Oto çekici ve yol yardım',
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: { '@type': 'AdministrativeArea', name: `${r.name}, İstanbul` },
          url: canonical
        },
        P.breadcrumbSchema(bc),
        P.faqSchema(prose.faqs)
      ]
    };

    const html = `${P.renderHead({
      title: `${r.name} Çekici & Oto Kurtarma 7/24 | ${BUSINESS.brandName}`,
      description: `${r.name} ve çevresinde (${r.neighborhoods.slice(0, 4).join(', ')}) ${r.eta} varışla 7/24 kayar kasa oto çekici, kapalı otopark ve ahtapot kurtarma.`,
      canonical,
      heroBase: r.hero,
      schemaObj: schema,
      geoPlace: r.name,
      geoLat: r.lat,
      geoLng: r.lng
    })}
${P.renderHeader('regions', r)}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bc)}
        <h1 class="hero-h1">${P.esc(r.name)} Çekici &amp; Oto Kurtarma</h1>
        <p class="hero-lead">${P.esc(r.name)} ve çevresindeki ${P.esc(r.arteries)} hattında ortalama ${P.esc(r.eta)} varış süresiyle 7/24 kaskolu kayar kasa ve ahtapot kurtarma.</p>
        <div class="hero-key-pillars">
          <span class="pillar-item"><span class="pillar-dot" aria-hidden="true"></span>${P.esc(r.eta)} Ortalama İntikal</span>
          <span class="pillar-item">${P.ICONS.shield}<span>%100 Taşıma Kaskosu</span></span>
          <span class="pillar-item">${P.ICONS.check}<span>Telefonda Sabit Fiyat</span></span>
        </div>
        <div class="hero-direct-line">
          <span>${P.esc(r.name)} 7/24 Acil Hat:</span>
          <a href="${P.telLink()}" data-call-placement="hero_orta_arama_butonu">${BUSINESS.phoneDisplay}</a>
        </div>
        <div class="hero-desktop-actions">
          <a class="btn-primary-call" href="${P.telLink()}" data-call-placement="region_hero_call">
            ${P.ICONS.phone}
            <span>HEMEN ARA — ${BUSINESS.phoneDisplay}</span>
          </a>
          <a class="btn-secondary-wa btn-send-location" href="${P.waRegionLink(r.name)}" target="_blank" rel="noopener noreferrer" data-call-placement="region_hero_wa">
            ${P.ICONS.whatsapp}
            <span>${P.esc(r.name.toLocaleUpperCase('tr-TR'))} KONUM AT</span>
          </a>
        </div>
      </div>

      <div class="showcase-card">
        <div class="showcase-media">
          ${P.renderPicture(r.hero, `${r.name} oto çekici ve yol yardım saha operasyonu`, { eager: true })}
        </div>
        <div class="showcase-footer">
          <span>${P.ICONS.truck} ${P.esc(r.name)} Nöbetçi Filosu</span>
          <span>Hasarsız &amp; Kaskolu Taşıma</span>
        </div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container prose-layout">
      <article class="article-body">
        <h2>${P.esc(prose.h2A)}</h2>
        <p>${P.esc(prose.p1)}</p>

        <div class="mid-call-cta">
          <div>
            <strong>${P.esc(r.name)} Acil Çekici Hattı</strong>
            <span>Telefonda net sabit fiyat alın, en yakın aracımız ${P.esc(r.eta)} içinde yola çıksın.</span>
          </div>
          <a class="mid-call-btn" href="${P.telLink()}" data-call-placement="sayfa_ortasi_arama_butonu">
            ${P.ICONS.phone}
            <span>${BUSINESS.phoneDisplay}</span>
          </a>
        </div>

        <h2>${P.esc(prose.h2B)}</h2>
        <p>${P.esc(prose.p2)}</p>

        <div class="tag-cloud" aria-label="${P.esc(r.name)} Hizmet Verilen Noktalar">
          ${r.neighborhoods.map(n => `<span class="tag-chip">${P.esc(n)}</span>`).join('\n          ')}
        </div>

        <h2>${P.esc(prose.h2C)}</h2>
        <p>${P.esc(prose.p3)}</p>

        <h2>${P.esc(prose.h2D)}</h2>
        <p>${P.esc(prose.p4)}</p>

        <h3>${P.esc(r.name)} Taşınan Araç Sınıfları ve Kullanılan Ekipman</h3>
        <div class="table-wrap">
          <table class="spec-table">
            <thead>
              <tr><th>Araç Sınıfı</th><th>Kullanılan Ekipman</th><th>Güvenlik Standardı</th></tr>
            </thead>
            <tbody>
              <tr><td>Binek &amp; Spor Otomobil</td><td>Sıfır eğimli hidrolik kayar kasa</td><td>Uzatma rampa + 4 noktadan tekerlek kayışı</td></tr>
              <tr><td>Elektrikli &amp; 4x4 SUV</td><td>Tam platform kayar kasa + kızak</td><td>Batarya/şanzıman koruma protokolü</td></tr>
              <tr><td>Kapalı Otopark Aracı</td><td>Alçak kabinli 1.90 m kurtarıcı</td><td>Kolon koruma + tekerlek dolly aparatı</td></tr>
              <tr><td>Ticari Panelvan &amp; Minibüs</td><td>Uzun şasi yüksek tonaj platform</td><td>Ağır hizmet kayış + kurumsal KDV'li fatura</td></tr>
              <tr><td>Motosiklet</td><td>Ön tekerlek kıskaçlı taşıyıcı</td><td>Grenaja temas etmeyen yumuşak spanzet</td></tr>
            </tbody>
          </table>
        </div>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>${P.esc(r.name)} Hızlı İletişim</h3>
          <p style="font-size:0.88rem;color:var(--ink-2);margin-bottom:14px;">Konumunuzu paylaşın, ${P.esc(r.name)} nöbetçi ekibimizi hemen çıkaralım.</p>
          <a class="mid-call-btn" style="width:100%;margin-bottom:10px;" href="${P.telLink()}" data-call-placement="region_sidebar_call">${P.ICONS.phone}<span>${BUSINESS.phoneDisplay}</span></a>
          <a class="btn-outline-dark btn-send-location" style="width:100%;min-height:44px;font-size:0.95rem;" href="${P.waRegionLink(r.name)}" target="_blank" rel="noopener noreferrer">${P.ICONS.whatsapp}<span>WhatsApp Konum At</span></a>
        </div>

        <div class="sidebar-card">
          <h3>Hizmetlerimiz</h3>
          <div class="sidebar-links">
            ${services.map(s => `<a href="/hizmetler/${s.slug}.html"><span>${P.esc(s.shortTitle)}</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>

        <div class="sidebar-card">
          <h3>Yakın Bölgeler</h3>
          <div class="sidebar-links">
            ${nearby.map(n => `<a href="/bolgeler/${n.slug}-oto-cekici.html"><span>${P.esc(n.name)}</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">4 ADIMDA KURTARMA</span><h2 class="section-title">${P.esc(r.name)} Çekici Süreci</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">${P.esc(r.name)} Sıkça Sorulan Sorular</h2></div></div>
      ${P.renderFaqList(prose.faqs)}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">YAKIN HİZMET NOKTALARI</span><h2 class="section-title">Komşu Bölgelerimiz</h2></div></div>
      <div class="regions-grid">
        ${nearby.map(n => renderRegionCard(n, false)).join('\n        ')}
      </div>
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions(r.name)}`;

    writeHtml(`bolgeler/${r.slug}-oto-cekici.html`, html);
  });
}

/* ==========================================================================
   3. SERVICES INDEX & 8 DETAIL PAGES (NO Hero CTA Buttons per §2.2.4!)
   ========================================================================== */
function generateServices() {
  const indexFaqs = [
    { q: 'Hangi araç tipleri için çekici ve yol yardım sunuyorsunuz?', a: 'Binek otomobil, alçak spor araç, elektrikli/hibrit, 4x4 SUV, motosiklet, uzun şasi ticari panelvan ve minibüsler için özel donanımlı filomuz mevcuttur.' },
    { q: 'Kapalı otoparktan araç çıkarma hizmetiniz tüm İstanbul\'da geçerli mi?', a: 'Evet. 1.90 m ve üzeri AVM, plaza ve site kapalı otoparkları için alçak kabinli kurtarıcılarımız İstanbul genelinde 7/24 görevdedir.' },
    { q: 'Akü takviye ile çalışan araçtan çekici ücreti alınır mı?', a: 'Hayır. Araç yerinde akü takviye ile çalışırsa yalnızca yerinde takviye bedeli alınır.' },
    { q: 'Tüm taşımalar kaskolu mudur?', a: 'Evet. Platforma alınan her araç yükleme anından teslimata kadar taşıma güvencesi altındadır.' },
    { q: 'Kurumsal fatura ve mobil POS imkânı var mı?', a: 'Tüm araçlarımızda mobil POS bulunur ve KDV\'li resmi fatura düzenlenir.' }
  ];

  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hizmetlerimiz' }];
  const indexHtml = `${P.renderHead({
    title: `İstanbul Oto Çekici & Yol Yardım Hizmetleri | ${BUSINESS.brandName}`,
    description: `Kayar kasa oto çekici, ahtapot vinçli kurtarma, kapalı otopark çekici, yerinde akü takviye, ticari panelvan ve motosiklet çekici hizmetleri.`,
    canonical: `${SITE_URL}/hizmetler/`,
    heroBase: 'saha-bmw-gunbatimi',
    schemaObj: { '@context': 'https://schema.org', '@graph': [P.breadcrumbSchema(bcIdx), P.faqSchema(indexFaqs)] }
  })}
${P.renderHeader('services')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bcIdx)}
        <h1 class="hero-h1">İSTANBUL ÇEKİCİ &amp; YOL YARDIM<br><span class="h1-accent">HİZMETLERİMİZ</span></h1>
        <p class="hero-lead">Binek, elektrikli, spor, ticari panelvan ve motosiklet sınıfı tüm araçlar için doğru donanımla 7/24 kaskolu taşıma ve yerinde yol yardım çözümleri.</p>
        <div class="hero-key-pillars">
          <span class="pillar-item"><span class="pillar-dot" aria-hidden="true"></span>${services.length} Uzmanlık Alanı</span>
          <span class="pillar-item">${P.ICONS.shield}<span>Sıfır Hasar Donanımı</span></span>
          <span class="pillar-item">${P.ICONS.check}<span>7/24 Kesintisiz</span></span>
        </div>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture('saha-bmw-gunbatimi', `${BUSINESS.brandName} İstanbul oto çekici ve yol yardım hizmetleri`, { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} Modern Kayar Kasa &amp; Ahtapot Filosu</span><span>İstanbul Geneli</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">TÜM HİZMETLER</span><h2 class="section-title">Uzmanlık Alanlarımız</h2></div></div>
      <div class="services-grid">${services.map(renderServiceCard).join('\n        ')}</div>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SÜREÇ</span><h2 class="section-title">Nasıl Çalışıyoruz?</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-dark section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">STANDARTLARIMIZ</span><h2 class="section-title">Neden ${P.esc(BUSINESS.brandName)}?</h2></div></div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SAHA OPERASYONLARI</span><h2 class="section-title">Gerçek Saha Fotoğrafları</h2></div></div>
      ${P.renderGalleryGrid(6)}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Hizmetlerimiz Hakkında Sorular</h2></div></div>
      ${P.renderFaqList(indexFaqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderLightbox()}
${P.renderStickyActions('İstanbul')}`;

  writeHtml('hizmetler/index.html', indexHtml);

  services.forEach(s => {
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Hizmetler', href: '/hizmetler/' },
      { label: s.shortTitle }
    ];
    const canonical = `${SITE_URL}/hizmetler/${s.slug}.html`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Service',
          name: s.title,
          description: s.metaDesc,
          provider: { '@id': `${SITE_URL}/#business` },
          areaServed: { '@type': 'City', name: 'İstanbul' },
          url: canonical
        },
        P.breadcrumbSchema(bc),
        P.faqSchema(s.faqs)
      ]
    };

    const html = `${P.renderHead({
      title: `${s.title} 7/24 | ${BUSINESS.brandName}`,
      description: s.metaDesc,
      canonical,
      heroBase: s.hero,
      schemaObj: schema
    })}
${P.renderHeader('services')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bc)}
        <h1 class="hero-h1">${P.esc(s.title)}</h1>
        <p class="hero-lead">${P.esc(s.intro)}</p>
        <div class="hero-key-pillars">
          ${s.specs.map(sp => `<span class="pillar-item">${P.ICONS.check}<span>${P.esc(sp)}</span></span>`).join('\n          ')}
        </div>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture(s.hero, s.title, { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} ${P.esc(s.shortTitle)}</span><span>7/24 Kaskolu Hizmet</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container prose-layout">
      <article class="article-body">
        ${s.sections.map(sec => `<h2>${P.esc(sec.h2)}</h2>\n        <p>${P.esc(sec.body)}</p>`).join('\n        ')}

        <div class="mid-call-cta">
          <div>
            <strong>${P.esc(s.shortTitle)} İçin Hemen Arayın</strong>
            <span>İstanbul 39 ilçede telefonda net sabit fiyat ve 10–15 dakikada intikal.</span>
          </div>
          <a class="mid-call-btn" href="${P.telLink()}" data-call-placement="service_mid_call">${P.ICONS.phone}<span>${BUSINESS.phoneDisplay}</span></a>
        </div>

        <h2>Adım Adım Operasyon Akışı</h2>
        <ul class="article-list">
          ${s.steps.map((st, i) => `<li>${P.ICONS.check}<span><strong>${i + 1}. Adım:</strong> ${P.esc(st)}</span></li>`).join('\n          ')}
        </ul>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>Diğer Hizmetler</h3>
          <div class="sidebar-links">
            ${services.filter(x => x.slug !== s.slug).map(x => `<a href="/hizmetler/${x.slug}.html"><span>${P.esc(x.shortTitle)}</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>Öne Çıkan Bölgeler</h3>
          <div class="sidebar-links">
            ${regions.slice(0, 8).map(r => `<a href="/bolgeler/${r.slug}-oto-cekici.html"><span>${P.esc(r.name)}</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">${P.esc(s.shortTitle)} Hakkında Sorular</h2></div></div>
      ${P.renderFaqList(s.faqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;

    writeHtml(`hizmetler/${s.slug}.html`, html);
  });
}

/* ==========================================================================
   4. BLOG INDEX & 5 FULL ARTICLES
   ========================================================================== */
function generateBlog() {
  const indexFaqs = [
    { q: 'Otoyolda aracım arızalandığında ilk olarak ne yapmalıyım?', a: 'Sağ emniyet şeridine geçin, dörtlüleri yakın, sağ kapıdan inip bariyer arkasına geçin ve en az 100–150 m geriye reflektör üçgen koyun.' },
    { q: 'Otomatik vitesli araç çekme halatıyla çekilebilir mi?', a: 'Hayır. Motor çalışmazken şanzıman yağ pompası devrede olmadığı için sürükleme ciddi şanzıman hasarına yol açar; tam kayar kasa şarttır.' },
    { q: 'Kapalı otoparkta akü biterse çekici çağırmak şart mı?', a: 'Hayır. Önce akım korumalı dijital booster ile yerinde akü takviyesi yapılır; araç çalışırsa çekiciye gerek kalmaz.' },
    { q: 'Çekici faturasını kaskodan geri alabilir miyim?', a: 'Poliçenizde yol yardım/çekici teminatı varsa düzenlediğimiz resmi KDV\'li fatura ile sigorta şirketinize başvurabilirsiniz.' }
  ];

  const bcIdx = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Sürücü Rehberi' }];
  const indexHtml = `${P.renderHead({
    title: `Sürücü Rehberi & Yol Yardım Blogu | ${BUSINESS.brandName}`,
    description: `İstanbul trafiğinde otoyol arıza güvenliği, otomatik ve elektrikli araç çekimi, kapalı otopark tahliyesi ve akü takviye teknik rehberleri.`,
    canonical: `${SITE_URL}/blog/`,
    heroBase: 'saha-bmw-gunbatimi',
    schemaObj: { '@context': 'https://schema.org', '@graph': [P.breadcrumbSchema(bcIdx), P.faqSchema(indexFaqs)] }
  })}
${P.renderHeader('blog')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bcIdx)}
        <h1 class="hero-h1">SÜRÜCÜ REHBERİ &amp;<br><span class="h1-accent">SAHA BİLGİ BANKASI</span></h1>
        <p class="hero-lead">Yolda kaldığınızda doğru karar vermeniz, şanzıman ve batarya hasarından korunmanız ve güvenli bekleme adımları için hazırladığımız pratik rehberler.</p>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture('saha-bmw-gunbatimi', 'İstanbul sürücü yol yardım rehberi', { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} Teknik Saha Rehberleri</span><span>İstanbul Sürücü Kılavuzu</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">TÜM YAZILAR</span><h2 class="section-title">Sürücü Rehberleri</h2></div></div>
      <div class="blog-grid">${blogs.map(renderBlogCard).join('\n        ')}</div>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">ACİL DURUM KILAVUZU</span><h2 class="section-title">Arıza Anında 4 Altın Adım</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-dark section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">NEDEN BİZ?</span><h2 class="section-title">Profesyonel Kurtarıcı Farkı</h2></div></div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Sık Karşılaşılan Yol Yardım Soruları</h2></div></div>
      ${P.renderFaqList(indexFaqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;

  writeHtml('blog/index.html', indexHtml);

  blogs.forEach(b => {
    const bc = [
      { label: 'Ana Sayfa', href: '/' },
      { label: 'Sürücü Rehberi', href: '/blog/' },
      { label: b.title }
    ];
    const canonical = `${SITE_URL}/blog/${b.slug}.html`;
    const schema = {
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Article',
          headline: b.title,
          description: b.metaDesc,
          image: `${SITE_URL}/images/${b.hero}.webp`,
          datePublished: b.date,
          dateModified: b.date,
          author: { '@type': 'Organization', name: BUSINESS.brandName },
          publisher: { '@id': `${SITE_URL}/#business` },
          mainEntityOfPage: canonical
        },
        P.breadcrumbSchema(bc),
        P.faqSchema(b.faqs)
      ]
    };

    const html = `${P.renderHead({
      title: `${b.title} | ${BUSINESS.brandName}`,
      description: b.metaDesc,
      canonical,
      heroBase: b.hero,
      schemaObj: schema
    })}
${P.renderHeader('blog')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bc)}
        <h1 class="hero-h1">${P.esc(b.title)}</h1>
        <p class="hero-lead">${P.esc(b.excerpt)}</p>
        <div class="hero-key-pillars">
          <span class="pillar-item">${P.esc(b.category)}</span>
          <span class="pillar-item">${P.esc(b.readTime)}</span>
        </div>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture(b.hero, b.title, { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} ${P.esc(b.category)}</span><span>${P.esc(b.readTime)}</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container prose-layout">
      <article class="article-body">
        <div class="toc-box">
          <strong>Bu Rehberde Neler Var?</strong>
          <ol>${b.toc.map(t => `<li>${P.esc(t)}</li>`).join('')}</ol>
        </div>

        ${b.sections.map(sec => `<h2>${P.esc(sec.h2)}</h2>\n        <p>${P.esc(sec.body)}</p>`).join('\n        ')}

        <div class="mid-call-cta">
          <div>
            <strong>İstanbul'da Acil Çekici Desteği</strong>
            <span>7/24 nöbetçi kayar kasa ve yol yardım ekibimiz 10–15 dakikada yanınızda.</span>
          </div>
          <a class="mid-call-btn" href="${P.telLink()}" data-call-placement="blog_mid_call">${P.ICONS.phone}<span>${BUSINESS.phoneDisplay}</span></a>
        </div>
      </article>

      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>Diğer Rehberler</h3>
          <div class="sidebar-links">
            ${blogs.filter(x => x.slug !== b.slug).map(x => `<a href="/blog/${x.slug}.html"><span>${P.esc(x.title.slice(0, 38))}…</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>
        <div class="sidebar-card">
          <h3>İlgili Hizmetler</h3>
          <div class="sidebar-links">
            ${services.slice(0, 6).map(s => `<a href="/hizmetler/${s.slug}.html"><span>${P.esc(s.shortTitle)}</span>${P.ICONS.arrow}</a>`).join('\n            ')}
          </div>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Konuyla İlgili Sorular</h2></div></div>
      ${P.renderFaqList(b.faqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;

    writeHtml(`blog/${b.slug}.html`, html);
  });
}

/* ==========================================================================
   5. STATIC PAGES (hakkimizda, galeri, iletisim, gizlilik-politikasi, 404)
   ========================================================================== */
function generateStaticPages() {
  // 5.1 HAKKIMIZDA (8 Mandatory Blocks per §2.9)
  const aboutFaqs = [
    { q: 'Araçlarınız kendi özmal filonuz mu?', a: `Evet. ${BUSINESS.brandName} İstanbul'un iki yakasında kendi özmal kayar kasa, ahtapot ve alçak kabinli kapalı otopark araçlarıyla doğrudan hizmet verir.` },
    { q: 'Taşıma sırasında kasko ve sigorta güvencesi var mı?', a: 'Platforma alınan tüm araçlar yükleme anından servise indirildiği ana kadar taşıma kaskosu kapsamındadır.' },
    { q: 'Şirket ve filo araçları için kurumsal fatura kesiliyor mu?', a: 'Evet. Araç içi mobil POS, havale/EFT ödemesi ve anında KDV\'li kurumsal fatura hizmeti sunuyoruz.' },
    { q: 'Gece vardiyasında fiyatlar değişiyor mu?', a: 'Telefonda konum ve araç bilgisini paylaştığınızda gece veya gündüz net sabit fiyat verilir; yükleme sonrası sürpriz masraf çıkarılmaz.' },
    { q: 'Hangi yetki belgeleriyle çalışıyorsunuz?', a: 'Tüm taşıma operasyonlarımız karayolu taşımacılığına uygun yetki belgeli, periyodik bakımlı araçlar ve SRC belgeli profesyonel şoförlerle yapılır.' }
  ];
  const bcAbout = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Hakkımızda' }];

  const aboutHtml = `${P.renderHead({
    title: `Hakkımızda & Filomuz | ${BUSINESS.brandName}`,
    description: `${BUSINESS.brandName} İstanbul 39 ilçede 7/24 kaskolu kayar kasa, ahtapot vinç ve kapalı otopark kurtarıcı filosuyla profesyonel oto çekici hizmeti sunar.`,
    canonical: `${SITE_URL}/hakkimizda.html`,
    heroBase: 'saha-jeep-otoyol',
    schemaObj: { '@context': 'https://schema.org', '@graph': [businessGraphNode(), P.breadcrumbSchema(bcAbout), P.faqSchema(aboutFaqs)] }
  })}
${P.renderHeader('about')}
<main id="main-content">
  <section class="hero-section">
    <div class="container">
      <div class="hero-grid">
        <div class="hero-copy">
          ${P.renderBreadcrumb(bcAbout)}
          <h1 class="hero-h1">${P.esc(BUSINESS.brandName)}<br><span class="h1-accent">İSTANBUL NÖBETÇİ FİLOSU</span></h1>
          <p class="hero-lead">İstanbul'un Avrupa ve Anadolu Yakası'nda 7/24 lisanslı, kaskolu ve özmal çekici filosuyla; dürüst esnaflık, telefonda net sabit fiyat ve sıfır hasar ilkesiyle çalışıyoruz.</p>
          <div class="stats-grid">
            <div class="stat-box"><strong>10–15 Dk</strong><span>Ortalama İntikal</span></div>
            <div class="stat-box"><strong>39 İlçe</strong><span>Tam Kapsama</span></div>
            <div class="stat-box"><strong>%100</strong><span>Taşıma Kaskosu</span></div>
            <div class="stat-box"><strong>7/24</strong><span>Nöbetçi Kadro</span></div>
          </div>
        </div>
        <div class="showcase-card">
          <div class="showcase-media">${P.renderPicture('saha-jeep-otoyol', `${BUSINESS.brandName} İstanbul oto çekici filosu`, { eager: true })}</div>
          <div class="showcase-footer"><span>${P.ICONS.truck} Özmal Kayar Kasa Filosu</span><span>İstanbul Geneli</span></div>
        </div>
      </div>
    </div>
  </section>

  <section class="section section-surface">
    <div class="container prose-layout">
      <article class="article-body">
        <h2>Biz Kimiz &amp; Operasyon Anlayışımız</h2>
        <p>${BUSINESS.brandName}, İstanbul'un yoğun trafiğinde yolda kalan sürücülere belirsiz bekleme süreleri ve sürpriz ücretler yaşatmadan hızlı, güvenli ve şeffaf oto kurtarma desteği sağlamak amacıyla kurulmuştur. Aracı komisyoncular üzerinden değil, doğrudan kendi saha operatörlerimiz ve özmal araçlarımızla çalışırız.</p>
        <p>Her çağrıda önce aracın arıza tipini, bulunduğu konumu ve varsa kapalı otopark veya kilitli şanzıman gibi özel koşulları dinleriz. Telefonda her şey dahil net ücreti onayladıktan sonra o vakaya en uygun donanımdaki kurtarıcıyı çıkarırız.</p>
        <h3>Modern Araç Filomuz ve Donanım Altyapımız</h3>
        <ul class="article-list">
          <li>${P.ICONS.check}<span><strong>Hidrolik Kayar Kasa Çekiciler:</strong> Binek, elektrikli, SUV ve alçak şasili spor araçlar için sıfır eğimli platform.</span></li>
          <li>${P.ICONS.check}<span><strong>Ahtapot &amp; Vinç Donanımlı Kurtarıcılar:</strong> Tekerleği dönmeyen, aksı kopan veya kaza yapmış araçlar için 4 noktadan askılı vinç.</span></li>
          <li>${P.ICONS.check}<span><strong>Alçak Tavanlı Kapalı Otopark Araçları:</strong> 1.90 m tavan yüksekliğine sahip AVM ve rezidans garajları için özel kabinli kurtarıcılar.</span></li>
          <li>${P.ICONS.check}<span><strong>Ticari &amp; Uzun Şasi Taşıyıcılar:</strong> Sprinter, Transit, Ducato ve kamyonetler için güçlendirilmiş kasa.</span></li>
          <li>${P.ICONS.check}<span><strong>Dijital Akü Booster &amp; Yol Yardım:</strong> 12V/24V pik akım korumalı cihazlarla yerinde marş ve lastik desteği.</span></li>
        </ul>
      </article>
      <aside class="sidebar-stack">
        <div class="sidebar-card">
          <h3>Kurumsal Güvenceler</h3>
          <ul class="article-list">
            <li>${P.ICONS.shield}<span>%100 Taşıma &amp; Emtia Kaskosu</span></li>
            <li>${P.ICONS.check}<span>Telefonda Sabit Fiyat Garantisi</span></li>
            <li>${P.ICONS.card}<span>Mobil POS &amp; KDV'li Resmi Fatura</span></li>
            <li>${P.ICONS.clock}<span>7/24 Kesintisiz Nöbetçi Kadro</span></li>
          </ul>
        </div>
      </aside>
    </div>
  </section>

  <section class="section section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">OPERASYON SÜRECİ</span><h2 class="section-title">4 Adımda Standart Sürecimiz</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-dark section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">GÜVENCELERİMİZ</span><h2 class="section-title">Neden ${P.esc(BUSINESS.brandName)}?</h2></div></div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SAHA GALERİSİ</span><h2 class="section-title">Gerçek Operasyonlarımız</h2></div></div>
      ${P.renderGalleryGrid(6)}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Kurumsal Sıkça Sorulan Sorular</h2></div></div>
      ${P.renderFaqList(aboutFaqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderLightbox()}
${P.renderStickyActions('İstanbul')}`;
  writeHtml('hakkimizda.html', aboutHtml);

  // 5.2 GALERİ (galeri.html)
  const galleryFaqs = [
    { q: 'Galerideki fotoğraflar gerçek saha operasyonlarınıza mı ait?', a: 'Evet. Sitemizde stok veya yapay görsel yerine İstanbul yollarında gerçekleştirdiğimiz gerçek çekici ve kurtarma kareleri yer alır.' },
    { q: 'Lüks ve spor araçlar yüklenirken tampon sürtmesi yaşanır mı?', a: 'Hayır. Sıfır eğimli kayar kasa ve alüminyum uzatma rampalarıyla tampon ve alt şasi teması tamamen önlenir.' },
    { q: 'Kış ve kar yağışlı havalarda hizmet veriyor musunuz?', a: 'Evet. Kış lastikli ve halatlı vinç donanımlı araçlarımızla karlı ve buzlu zeminlerde 7/24 aktifiz.' },
    { q: 'Gece operasyonlarında çevre güvenliği nasıl sağlanıyor?', a: 'Tepe ikaz lambaları, ışıklı koniler ve reflektör şeridiyle çalışma alanı oluşturularak güvenli yükleme yapılır.' }
  ];
  const bcGal = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Galeri' }];

  const galleryHtml = `${P.renderHead({
    title: `Saha Operasyonları Galerisi | ${BUSINESS.brandName}`,
    description: `İstanbul otoyolları, kapalı otoparklar, gece vardiyaları ve kış şartlarında gerçekleştirdiğimiz gerçek oto çekici operasyon fotoğrafları.`,
    canonical: `${SITE_URL}/galeri.html`,
    heroBase: 'vitrin-porsche-cayenne',
    schemaObj: { '@context': 'https://schema.org', '@graph': [P.breadcrumbSchema(bcGal), P.faqSchema(galleryFaqs)] }
  })}
${P.renderHeader('gallery')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bcGal)}
        <h1 class="hero-h1">GERÇEK SAHA<br><span class="h1-accent">OPERASYON GALERİSİ</span></h1>
        <p class="hero-lead">İstanbul'un iki yakasında binek, elektrikli, SUV, spor ve ticari araçlarla gerçekleştirdiğimiz gerçek kurtarma operasyonlarından kareler.</p>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture('vitrin-porsche-cayenne', `${BUSINESS.brandName} gerçek saha operasyonu`, { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} Gerçek Saha Kayıtları</span><span>4 Noktadan Güvenli Bağlama</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">FOTOĞRAF ARŞİVİ</span><h2 class="section-title">İstanbul Operasyon Kareleri</h2></div></div>
      ${P.renderGalleryGrid(12)}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">YÜKLEME STANDARDI</span><h2 class="section-title">Nasıl Çalışıyoruz?</h2></div></div>
      ${P.renderHowItWorks()}
    </div>
  </section>

  <section class="section section-dark section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">DONANIM</span><h2 class="section-title">Neden ${P.esc(BUSINESS.brandName)}?</h2></div></div>
      ${P.renderWhyUs()}
    </div>
  </section>

  <section class="section section-surface section-defer">
    <div class="container">
      <div class="section-head"><div><span class="section-kicker">SSS</span><h2 class="section-title">Galeri &amp; Güvenlik Soruları</h2></div></div>
      ${P.renderFaqList(galleryFaqs)}
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderLightbox()}
${P.renderStickyActions('İstanbul')}`;
  writeHtml('galeri.html', galleryHtml);

  // 5.3 İLETİŞİM (iletisim.html)
  const bcContact = [{ label: 'Ana Sayfa', href: '/' }, { label: 'İletişim' }];
  const contactHtml = `${P.renderHead({
    title: `7/24 İletişim & Acil Çekici Hattı | ${BUSINESS.brandName}`,
    description: `${BUSINESS.brandName} İstanbul 7/24 acil oto çekici telefon hattı (${BUSINESS.phoneDisplay}), WhatsApp konum paylaşımı ve merkez iletişim bilgileri.`,
    canonical: `${SITE_URL}/iletisim.html`,
    heroBase: 'saha-emaar-hotel',
    schemaObj: { '@context': 'https://schema.org', '@graph': [businessGraphNode(), P.breadcrumbSchema(bcContact)] }
  })}
${P.renderHeader('contact')}
<main id="main-content">
  <section class="hero-section">
    <div class="container hero-grid">
      <div class="hero-copy">
        ${P.renderBreadcrumb(bcContact)}
        <h1 class="hero-h1">7/24 ACİL İLETİŞİM<br><span class="h1-accent">${BUSINESS.phoneDisplay}</span></h1>
        <p class="hero-lead">İstanbul'un 39 ilçesinden doğrudan saha operatörümüze ulaşın. Telefonda sabit fiyat alın veya WhatsApp üzerinden canlı konum paylaşın.</p>
        <div class="hero-desktop-actions">
          <a class="btn-primary-call" href="${P.telLink()}" data-call-placement="contact_hero_call">${P.ICONS.phone}<span>HEMEN ARA — ${BUSINESS.phoneDisplay}</span></a>
          <a class="btn-secondary-wa btn-send-location" href="${P.waLink()}" target="_blank" rel="noopener noreferrer">${P.ICONS.whatsapp}<span>WHATSAPP KONUM AT</span></a>
        </div>
      </div>
      <div class="showcase-card">
        <div class="showcase-media">${P.renderPicture('saha-emaar-hotel', `${BUSINESS.brandName} İstanbul 7/24 iletişim ve sevk hattı`, { eager: true })}</div>
        <div class="showcase-footer"><span>${P.ICONS.truck} Doğrudan Saha Operatörü</span><span>7/24 Aktif Hat</span></div>
      </div>
    </div>
  </section>

  <section class="section">
    <div class="container">
      <div class="contact-grid">
        <div class="contact-card">
          <div class="contact-row"><span class="contact-ico" aria-hidden="true">${P.ICONS.phone}</span><div><span>7/24 Acil Telefon</span><a href="${P.telLink()}" data-call-placement="contact_page_call">${BUSINESS.phoneDisplay}</a></div></div>
          <div class="contact-row"><span class="contact-ico" aria-hidden="true">${P.ICONS.whatsapp}</span><div><span>WhatsApp Konum Hattı</span><a class="btn-send-location" href="${P.waLink()}" target="_blank" rel="noopener noreferrer">Canlı Konum Gönder</a></div></div>
          <div class="contact-row"><span class="contact-ico" aria-hidden="true">${P.ICONS.mail}</span><div><span>Kurumsal E-Posta</span><a href="mailto:${BUSINESS.email}">${BUSINESS.email}</a></div></div>
          <div class="contact-row"><span class="contact-ico" aria-hidden="true">${P.ICONS.pin}</span><div><span>Merkez Adres</span><strong>${P.esc(BUSINESS.address.full)}</strong></div></div>
          <div class="contact-row"><span class="contact-ico" aria-hidden="true">${P.ICONS.clock}</span><div><span>Çalışma Saatleri</span><strong>${BUSINESS.hours}</strong></div></div>
        </div>
        <div class="map-frame">
          <iframe title="${P.esc(BUSINESS.brandName)} İstanbul Konum Haritası" src="${BUSINESS.address.mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
        </div>
      </div>
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;
  writeHtml('iletisim.html', contactHtml);

  // 5.4 GİZLİLİK & KVKK POLİTİKASI (gizlilik-politikasi.html)
  const bcKvkk = [{ label: 'Ana Sayfa', href: '/' }, { label: 'Gizlilik & KVKK Politikası' }];
  const kvkkHtml = `${P.renderHead({
    title: `Gizlilik Politikası ve KVKK Aydınlatma Metni | ${BUSINESS.brandName}`,
    description: `${BUSINESS.brandName} 6698 sayılı KVKK kapsamında kişisel verilerin korunması, çerez kullanımı ve gizlilik politikası aydınlatma metni.`,
    canonical: `${SITE_URL}/gizlilik-politikasi.html`,
    heroBase: null,
    schemaObj: { '@context': 'https://schema.org', '@graph': [P.breadcrumbSchema(bcKvkk)] }
  })}
${P.renderHeader('')}
<main id="main-content">
  <section class="section">
    <div class="container">
      ${P.renderBreadcrumb(bcKvkk)}
      <article class="article-body" style="max-width:880px;">
        <h1 class="hero-h1" style="margin-bottom:20px;">Gizlilik &amp; KVKK Politikası</h1>
        <h2>1. Veri Sorumlusu</h2>
        <p>6698 sayılı Kişisel Verilerin Korunması Kanunu (“KVKK”) uyarınca, kişisel verileriniz veri sorumlusu sıfatıyla <strong>${P.esc(BUSINESS.legalName)}</strong> (${P.esc(BUSINESS.address.full)}, E-posta: ${BUSINESS.email}, Tel: ${BUSINESS.phoneDisplay}) tarafından aşağıda açıklanan kapsamda işlenmektedir.</p>
        <h2>2. İşlenen Kişisel Veriler ve İşleme Amaçları</h2>
        <p>Oto çekici, oto kurtarma ve yol yardım hizmeti talep ettiğinizde telefon görüşmesi veya WhatsApp üzerinden paylaştığınız ad-soyad, telefon numarası, araç konum bilgisi, araç marka/model/plaka bilgisi ve fatura bilgileri yalnızca acil çekici sevkinin gerçekleştirilmesi, taşıma güvenliğinin sağlanması ve yasal faturalandırma yükümlülüklerinin yerine getirilmesi amacıyla işlenir.</p>
        <h2>3. Çerezler ve Güvenlik Kayıtları</h2>
        <p>Web sitemizde site performansını ölçmek, reklam güvenliğini sağlamak ve sahte tıklama/kötüye kullanım girişimlerini engellemek amacıyla teknik oturum ve güvenlik çerezleri kullanılmaktadır. Tarayıcı ayarlarınızdan çerez tercihlerinizi dilediğiniz zaman yönetebilirsiniz.</p>
        <h2>4. Kişisel Verilerin Aktarılması</h2>
        <p>Kişisel verileriniz üçüncü kişilere ticari amaçla satılmaz veya paylaşılmaz; yalnızca yasal zorunluluk halinde yetkili kamu kurumları, mali müşavirlik/faturalandırma süreçleri ve taşıma sigortası işlemleri kapsamında ilgili taraflarla paylaşılabilir.</p>
        <h2>5. KVKK Madde 11 Kapsamındaki Haklarınız</h2>
        <p>Veri sahibi olarak kişisel verilerinizin işlenip işlenmediğini öğrenme, işlenmişse bilgi talep etme, düzeltilmesini veya silinmesini isteme haklarına sahipsiniz. Taleplerinizi <a href="mailto:${BUSINESS.email}" style="text-decoration:underline;">${BUSINESS.email}</a> adresine iletebilirsiniz.</p>
      </article>
    </div>
  </section>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;
  writeHtml('gizlilik-politikasi.html', kvkkHtml);

  // 5.5 404 PAGE (404.html)
  const notFoundHtml = `${P.renderHead({
    title: `Sayfa Bulunamadı (404) | ${BUSINESS.brandName}`,
    description: `Aradığınız sayfa bulunamadı. İstanbul 7/24 acil çekici için hemen ${BUSINESS.phoneDisplay} numarasını arayın.`,
    canonical: null,
    heroBase: null,
    noindex: true
  })}
${P.renderHeader('')}
<main id="main-content" class="error-wrap">
  <div class="container">
    <div class="error-code">404</div>
    <h1 class="hero-h1" style="margin-top:10px;">Aradığınız Sayfa Bulunamadı</h1>
    <p class="hero-lead" style="margin:14px auto 0;">Yolda kaldıysanız vakit kaybetmeden doğrudan 7/24 acil çekici hattımızı arayabilir veya ana sayfaya dönebilirsiniz.</p>
    <div class="error-actions">
      <a class="btn-primary-call" href="${P.telLink()}" data-call-placement="404_call">${P.ICONS.phone}<span>HEMEN ARA — ${BUSINESS.phoneDisplay}</span></a>
      <a class="btn-outline-dark" href="/">Ana Sayfaya Dön</a>
    </div>
  </div>
</main>
${P.renderFooter(services, regions)}
${P.renderStickyActions('İstanbul')}`;
  writeHtml('404.html', notFoundHtml);
}

generateHome();
generateRegions();
generateServices();
generateBlog();
generateStaticPages();

console.log(`Generated full site: 1 Home + ${regions.length} Regions + ${services.length} Services + ${blogs.length} Blogs + Index & Static Pages!`);
