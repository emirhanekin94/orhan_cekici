'use strict';

const { BUSINESS, SITE_URL, waLink, waRegionLink, telLink } = require('../data/business');

const ICONS = {
  phone: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M6.62 10.79a15.05 15.05 0 0 0 6.59 6.59l2.2-2.2a1 1 0 0 1 1.01-.24c1.12.37 2.33.57 3.58.57a1 1 0 0 1 1 1V20a1 1 0 0 1-1 1C10.61 21 3 13.39 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.46.57 3.58a1 1 0 0 1-.25 1.01l-2.2 2.2z"/></svg>`,
  whatsapp: `<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="M20.52 3.48A11.86 11.86 0 0 0 12.06 0C5.49 0 .14 5.35.14 11.92c0 2.1.55 4.15 1.59 5.96L0 24l6.29-1.65a11.87 11.87 0 0 0 5.77 1.47h.01c6.57 0 11.92-5.35 11.92-11.92 0-3.18-1.24-6.17-3.47-8.42zm-8.46 18.33h-.01a9.89 9.89 0 0 1-5.04-1.38l-.36-.21-3.73.98.99-3.64-.24-.37a9.87 9.87 0 0 1-1.52-5.27c0-5.46 4.44-9.9 9.91-9.9 2.64 0 5.13 1.03 7 2.9a9.83 9.83 0 0 1 2.9 7.01c0 5.46-4.44 9.88-9.9 9.88zm5.43-7.41c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.79-1.49-1.77-1.66-2.07-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.61-.92-2.21-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.79.37-.27.3-1.04 1.02-1.04 2.48 0 1.46 1.07 2.88 1.22 3.08.15.2 2.1 3.21 5.09 4.5.71.31 1.26.49 1.7.63.71.23 1.36.2 1.87.12.57-.09 1.76-.72 2.01-1.41.25-.69.25-1.29.17-1.41-.07-.12-.27-.2-.57-.35z"/></svg>`,
  menu: `<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" aria-hidden="true"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>`,
  check: `<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><polyline points="20 6 9 17 4 12"/></svg>`,
  pin: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>`,
  arrow: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><line x1="5" y1="12" x2="19" y2="12"/><polyline points="12 5 19 12 12 19"/></svg>`,
  shield: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/></svg>`,
  clock: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
  truck: `<svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>`,
  mail: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`,
  star: `<svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>`,
  card: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><rect x="2" y="5" width="20" height="14" rx="2"/><line x1="2" y1="10" x2="22" y2="10"/></svg>`,
  wrench: `<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z"/></svg>`
};

function esc(str) {
  return String(str || '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function renderPicture(imgBase, alt, opts = {}) {
  const eager = Boolean(opts.eager);
  const w = opts.width || 800;
  const h = opts.height || 600;
  const loadAttr = eager ? 'loading="eager" fetchpriority="high"' : 'loading="lazy"';
  return `<picture>
    <source media="(max-width: 768px)" srcset="/images/${esc(imgBase)}-m.webp" type="image/webp">
    <img src="/images/${esc(imgBase)}.webp" alt="${esc(alt)}" width="${w}" height="${h}" ${loadAttr} decoding="async">
  </picture>`;
}

function renderBreadcrumb(items) {
  const html = items
    .map((it, idx) => {
      if (idx === items.length - 1) {
        return `<span class="bc-current" aria-current="page">${esc(it.label)}</span>`;
      }
      return `<a href="${it.href}">${esc(it.label)}</a><span class="bc-sep" aria-hidden="true">/</span>`;
    })
    .join('');
  return `<nav class="breadcrumb" aria-label="Sayfa Konumu">${html}</nav>`;
}

function breadcrumbSchema(items) {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((it, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: it.label,
      ...(it.href ? { item: `${SITE_URL}${it.href}` } : {})
    }))
  };
}

function faqSchema(faqs) {
  return {
    '@type': 'FAQPage',
    mainEntity: faqs.map(f => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a }
    }))
  };
}

function renderFaqList(faqs) {
  return `<div class="faq-list">
    ${faqs
      .map(
        (f, i) => `<details class="faq-item"${i === 0 ? ' open' : ''}>
      <summary class="faq-q">
        <span>${esc(f.q)}</span>
        <span class="faq-plus" aria-hidden="true">+</span>
      </summary>
      <div class="faq-a">${esc(f.a)}</div>
    </details>`
      )
      .join('\n    ')}
  </div>`;
}

function renderHead({
  title,
  description,
  canonical,
  heroBase = BUSINESS.heroHome,
  schemaObj = null,
  noindex = false,
  geoPlace = 'İstanbul',
  geoLat = BUSINESS.address.lat,
  geoLng = BUSINESS.address.lng
}) {
  const adsConfig = JSON.stringify({
    brandName: BUSINESS.brandName,
    whatsappNumber: BUSINESS.whatsappNumber,
    ga4Id: BUSINESS.analytics.ga4Id,
    adsId: BUSINESS.analytics.adsId,
    adsCallConversion: BUSINESS.analytics.adsCallConversion,
    adsWhatsappConversion: BUSINESS.analytics.adsWhatsappConversion
  });

  const fontsUrl = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=DM+Sans:wght@400;500;600;700&family=JetBrains+Mono:wght@500;600;700&display=swap';
  const robots = noindex ? 'noindex, follow' : 'index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1';
  const heroDesktop = heroBase ? `/images/${heroBase}.webp` : null;
  const heroMobile = heroBase ? `/images/${heroBase}-m.webp` : null;
  const ogImg = `${SITE_URL}${heroDesktop || '/images/saha-bmw-x1-kule.webp'}`;

  return `<!DOCTYPE html>
<html lang="tr">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <link rel="preconnect" href="https://getpin-ads-guard.getpindijital.workers.dev" crossorigin>
  <link rel="preload" href="https://getpin-ads-guard.getpindijital.workers.dev/guard.js?site=${esc(BUSINESS.adsGuardSiteId)}" as="script">
  <script data-gp-prelock="1">(function(){try{var q=location.search||'';if(!q)return;if(/adsbot|googlebot|google-adwords|lighthouse|pagespeed|google-safety|googleother|googleproducer|google-inspectiontool|bingbot|applebot/i.test(navigator.userAgent||''))return;var pv=/(?:[?&])gp_red_preview=1(?:&|$)/.test(q),pd=/(?:[?&])(?:gclid|wbraid|gbraid|gad_source)=|(?:[?&])utm_medium=cpc(?:&|$)/i.test(q),lk=pv;if(!lk&&pd){var st=JSON.parse(localStorage.getItem('gp_guard_st90_${esc(BUSINESS.adsGuardSiteId)}')||'null');if(st){var n=Date.now(),s90=(st.stamps||[]).filter(function(t){return n-t<7776e6}),s30=s90.filter(function(t){return n-t<=2592e6}),pS='';try{pS=sessionStorage.getItem('gp_guard_last_gclid_${esc(BUSINESS.adsGuardSiteId)}')||''}catch(e){}var m=q.match(/[?&](?:gclid|wbraid|gbraid)=([^&]+)/),cS=m?decodeURIComponent(m[1]):(location.pathname+':'+q),rld=Boolean(pS&&pS===cS),ht=Boolean(st.telAt&&n-st.telAt<=864e5&&(s90.length+(rld?0:1))<3);if(!ht&&(st.redLocked||(!rld&&(s30.length>=2||(s30.length>=1&&st.lastFastBounce)))))lk=true}}if(lk){var s=document.createElement('style');s.id='gp-prelock';s.textContent='html,body{background:#09090b!important;overflow:hidden!important}body>*{visibility:hidden!important}';document.head.appendChild(s);setTimeout(function(){var x=document.getElementById('gp-prelock');if(x&&!document.getElementById('gp-forensic-root'))x.remove()},2500)}}catch(e){}})();</script>

  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="robots" content="${robots}">
  ${canonical ? `<link rel="canonical" href="${esc(canonical)}">` : ''}
  <meta name="theme-color" content="#16181A">
  <meta name="geo.region" content="TR-34">
  <meta name="geo.placename" content="${esc(geoPlace)}, İstanbul">
  <meta name="geo.position" content="${geoLat};${geoLng}">

  <meta property="og:type" content="website">
  <meta property="og:locale" content="tr_TR">
  <meta property="og:site_name" content="${esc(BUSINESS.brandName)}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  ${canonical ? `<meta property="og:url" content="${esc(canonical)}">` : ''}
  <meta property="og:image" content="${esc(ogImg)}">
  <meta name="twitter:card" content="summary_large_image">

  <link rel="icon" type="image/svg+xml" href="/images/logo.svg">
  <link rel="manifest" href="/site.webmanifest">
  ${heroMobile ? `<link rel="preload" as="image" href="${heroMobile}" media="(max-width: 768px)" fetchpriority="high">` : ''}
  ${heroDesktop ? `<link rel="preload" as="image" href="${heroDesktop}" media="(min-width: 769px)" fetchpriority="high">` : ''}

  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link rel="stylesheet" href="${fontsUrl}" media="print" onload="this.media='all'">
  <noscript><link rel="stylesheet" href="${fontsUrl}"></noscript>
  <link rel="stylesheet" href="/css/style.css">

  <script>window.__SITE_ADS__=${adsConfig};</script>
  ${schemaObj ? `<script type="application/ld+json">${JSON.stringify(schemaObj)}</script>` : ''}
</head>
<body data-theme="${esc(BUSINESS.themeId)}">`;
}

function renderHeader(activeKey = 'home', regionCtx = null) {
  const title = regionCtx
    ? `${regionCtx.name.toLocaleUpperCase('tr-TR')} ÇEKİCİ`
    : BUSINESS.brandName.toLocaleUpperCase('tr-TR');
  const sub = regionCtx
    ? `7/24 ${regionCtx.name} Nöbetçi Filosu`
    : BUSINESS.tagline;

  const navLinks = [
    { key: 'home', href: '/', label: 'Ana Sayfa' },
    { key: 'services', href: '/hizmetler/', label: 'Hizmetler' },
    { key: 'regions', href: '/bolgeler/', label: 'Bölgeler' },
    { key: 'gallery', href: '/galeri.html', label: 'Galeri' },
    { key: 'blog', href: '/blog/', label: 'Rehber' },
    { key: 'about', href: '/hakkimizda.html', label: 'Hakkımızda' },
    { key: 'contact', href: '/iletisim.html', label: 'İletişim' }
  ];

  const desktopHtml = navLinks
    .map(l => `<a href="${l.href}"${activeKey === l.key ? ' class="active" aria-current="page"' : ''}>${l.label}</a>`)
    .join('\n        ');

  const mobileHtml = navLinks
    .map(l => `<a href="${l.href}"${activeKey === l.key ? ' class="active" aria-current="page"' : ''}><span>${l.label}</span>${ICONS.arrow}</a>`)
    .join('\n      ');

  return `
<a class="skip-link" href="#main-content">Ana içeriğe geç</a>
<header class="site-header">
  <div class="container header-inner">
    <a class="brand-link" href="/" aria-label="${esc(title)} Ana Sayfa">
      <img src="/images/logo.svg" alt="${esc(BUSINESS.brandName)} Logo" class="brand-logo" width="40" height="40">
      <div class="brand-text">
        <span class="logo-title">${esc(title)}</span>
        <span class="logo-sub">${esc(sub)}</span>
      </div>
    </a>
    <nav class="desktop-nav" aria-label="Ana Menü">
      ${desktopHtml}
    </nav>
    <div class="header-actions">
      <a class="btn-header-call" href="${telLink()}" data-call-placement="header_call">
        ${ICONS.phone}
        <span>${BUSINESS.phoneDisplay}</span>
      </a>
      <button class="menu-toggle" id="menu-toggle" type="button" aria-label="Menüyü Aç" aria-expanded="false" aria-controls="mobile-drawer">
        ${ICONS.menu}
      </button>
    </div>
  </div>
</header>
<div class="mobile-drawer" id="mobile-drawer" aria-label="Mobil Menü">
  <nav class="mobile-drawer-nav">
    ${mobileHtml}
  </nav>
</div>`;
}

function renderFooter(services, regions) {
  const topServices = services.slice(0, 6);
  const featuredSlugs = ['umraniye', 'kadikoy', 'besiktas', 'mecidiyekoy', 'sariyer', 'etiler', 'ortakoy', 'pendik'];
  const topRegions = featuredSlugs
    .map(sl => regions.find(r => r.slug === sl))
    .filter(Boolean);

  return `
<footer id="site-footer" class="site-footer">
  <div class="container">
    <div class="footer-grid">
      <div class="f-brand">
        <a href="/" class="f-brand-head" aria-label="${esc(BUSINESS.brandName)} Ana Sayfa">
          <img src="/images/logo.svg" alt="${esc(BUSINESS.brandName)}" width="40" height="40" loading="lazy">
          <div>
            <span class="f-brand-name">${esc(BUSINESS.brandName)}</span>
            <span class="f-brand-sub">7/24 İstanbul Profesyonel Oto Çekici &amp; Kurtarma</span>
          </div>
        </a>
        <p class="f-brand-desc">Anadolu ve Avrupa Yakası'nın 39 ilçesinde; TEM, E-5 ve Kuzey Marmara Otoyolu'nda kayar kasa, ahtapot vinç ve alçak tavan kurtarıcı filomuzla 7/24 kesintisiz hizmet veriyoruz.</p>
        <div class="f-nap-list">
          <a href="${telLink()}" class="f-nap-item" data-call-placement="footer_nap">
            ${ICONS.phone}
            <span><strong>${BUSINESS.phoneDisplay}</strong> — 7/24 Acil Çekici Hattı</span>
          </a>
          <a href="mailto:${BUSINESS.email}" class="f-nap-item">
            ${ICONS.mail}
            <span>${BUSINESS.email}</span>
          </a>
          <a href="${BUSINESS.address.mapsUrl}" target="_blank" rel="noopener noreferrer" class="f-nap-item">
            ${ICONS.pin}
            <span>${esc(BUSINESS.address.full)}</span>
          </a>
        </div>
      </div>

      <div class="f-col">
        <h3>Hizmetlerimiz</h3>
        <ul>
          ${topServices.map(s => `<li><a href="/hizmetler/${s.slug}.html">${esc(s.shortTitle)}</a></li>`).join('\n          ')}
        </ul>
      </div>

      <div class="f-col">
        <h3>Popüler Bölgeler</h3>
        <ul>
          ${topRegions.map(r => `<li><a href="/bolgeler/${r.slug}-oto-cekici.html">${esc(r.name)} Oto Çekici</a></li>`).join('\n          ')}
        </ul>
      </div>

      <div class="f-col f-col-corp">
        <h3>Kurumsal</h3>
        <ul>
          <li><a href="/hakkimizda.html">Hakkımızda</a></li>
          <li><a href="/bolgeler/">Tüm Bölgelerimiz (${regions.length})</a></li>
          <li><a href="/hizmetler/">Tüm Hizmetler</a></li>
          <li><a href="/galeri.html">Galeri</a></li>
          <li><a href="/blog/">Blog &amp; Rehber</a></li>
          <li><a href="/iletisim.html">İletişim</a></li>
          <li><a href="/gizlilik-politikasi.html">Gizlilik &amp; KVKK Politikası</a></li>
        </ul>
      </div>
    </div>
  </div>

  <div class="footer-bottom">
    <div class="container">
      <div class="footer-bottom-inner">
        <div class="footer-legal">
          <span>&copy; 2026 ${esc(BUSINESS.brandName)}. Tüm hakları saklıdır.</span>
          <span class="footer-legal-dot" aria-hidden="true">&middot;</span>
          <a href="/gizlilik-politikasi.html" class="footer-legal-link">Gizlilik &amp; KVKK Politikası</a>
        </div>
        <a href="https://getpindijital.com/" target="_blank" rel="noopener noreferrer" class="getpin-badge">
          Crafted with precision by <strong>getpin</strong>
        </a>
      </div>
    </div>
  </div>
</footer>`;
}

function renderStickyActions(regionName = 'İstanbul') {
  return `
<div id="sticky-actions" class="sticky-actions mobile-sticky-dock" role="region" aria-label="Acil İletişim">
  <a href="${telLink()}" class="sticky-btn sticky-btn-call" data-call-placement="mobil_sabit_alt_bar">
    ${ICONS.phone}
    <span>HEMEN ARA</span>
  </a>
  <button type="button" class="sticky-btn sticky-btn-wa btn-send-location" data-region="${esc(regionName)}">
    ${ICONS.whatsapp}
    <span>KONUM AT</span>
  </button>
</div>
<script src="/js/main.js" defer></script>
<script src="https://getpin-ads-guard.getpindijital.workers.dev/guard.js?site=${esc(BUSINESS.adsGuardSiteId)}" defer></script>
</body>
</html>`;
}

function renderLightbox() {
  return `
<div id="lightbox" class="lightbox" role="dialog" aria-modal="true" aria-label="Saha Fotoğrafı Önizleme">
  <div class="lightbox-box">
    <button type="button" id="lightbox-close" class="lightbox-close" aria-label="Kapat">&times;</button>
    <img id="lightbox-img" src="/images/${BUSINESS.heroHome}.webp" alt="${esc(BUSINESS.brandName)} saha operasyonu" width="800" height="600">
    <p id="lightbox-caption" class="lightbox-caption"></p>
  </div>
</div>`;
}

function renderGalleryGrid(limit = 6) {
  return `<div class="gallery-grid">
    ${BUSINESS.gallery
      .slice(0, limit)
      .map(
        g => `<button type="button" class="gallery-item" data-full="/images/${esc(g.img)}.webp" data-title="${esc(g.caption)}" aria-label="${esc(g.title)} büyüt">
      <img src="/images/${esc(g.img)}-m.webp" alt="${esc(g.title)}" width="400" height="300" loading="lazy" decoding="async">
    </button>`
      )
      .join('\n    ')}
  </div>`;
}

function renderHowItWorks() {
  return `<div class="steps-grid">
    <div class="step-block">
      <span class="step-bg-num" aria-hidden="true">01</span>
      <span class="step-tag">ADIM 01 · İHBAR</span>
      <h3>Arayın &amp; Sabit Fiyat Alın</h3>
      <p>${BUSINESS.phoneDisplay} hattımızdan bize ulaşın veya WhatsApp'tan konum atın. Araç tipi ve mesafeye göre telefonda net ücreti kesinleştirin.</p>
    </div>
    <div class="step-block">
      <span class="step-bg-num" aria-hidden="true">02</span>
      <span class="step-tag">ADIM 02 · İNTİKAL</span>
      <h3>10–15 Dakikada Yola Çıkış</h3>
      <p>İstanbul'un iki yakasındaki nöbetçi istasyonlarımızdan konumunuza en yakın kayar kasa veya ahtapot ekip anında yönlendirilir.</p>
    </div>
    <div class="step-block">
      <span class="step-bg-num" aria-hidden="true">03</span>
      <span class="step-tag">ADIM 03 · YÜKLEME</span>
      <h3>Hasarsız Platform Yüklemesi</h3>
      <p>Yol kenarı reflektör güvenliği alınır; aracınız tampon ve alt şasi sürtmeden kayar kasaya alınıp dört tekerlekten kayışla sabitlenir.</p>
    </div>
    <div class="step-block">
      <span class="step-bg-num" aria-hidden="true">04</span>
      <span class="step-tag">ADIM 04 · TESLİMAT</span>
      <h3>Servise Teslim &amp; Mobil POS</h3>
      <p>Aracınız istediğiniz sanayi, yetkili servis veya adrese indirilir. Ödemeyi nakit, havale veya araç içi mobil POS ile yapıp faturanızı alırsınız.</p>
    </div>
  </div>`;
}

function renderWhyUs() {
  return `<div class="why-split">
    <div class="why-visual">
      <div class="why-visual-img">
        <img src="/images/saha-jeep-otoyol.webp" alt="${esc(BUSINESS.brandName)} çift kayar kasa araçla lüks SUV ve sedan kurtarma" width="800" height="600" loading="lazy" decoding="async">
      </div>
      <div class="why-visual-caption">
        <strong>Kendi Özmal Kayar Kasa &amp; Ahtapot Filosu</strong>
        <span>İstanbul Avrupa ve Anadolu Yakası'nda aracı komisyoncu olmadan doğrudan kendi ekibimizle sevk.</span>
      </div>
    </div>

    <div class="why-grid">
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.clock}</div>
        <h3>Gerçek 10–15 Dk İntikal</h3>
        <p>Anadolu ve Avrupa ana arterlerindeki sabit nöbet noktalarımız sayesinde en yakın aracı yönlendiriyoruz.</p>
      </div>
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.shield}</div>
        <h3>%100 Taşıma Kaskosu</h3>
        <p>Platforma alınan her araç yükleme anından servise indirildiği ana kadar taşıma güvencesi altındadır.</p>
      </div>
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.check}</div>
        <h3>Telefonda Sabit Fiyat</h3>
        <p>Araç yüklendikten sonra ek km, gece farkı veya aparat bahanesiyle sürpriz masraf çıkarılmaz.</p>
      </div>
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.card}</div>
        <h3>Mobil POS &amp; KDV'li Fatura</h3>
        <p>Araç içi POS cihazı ile kredi kartı ödemesi ve bireysel/kurumsal resmi fatura kesimi.</p>
      </div>
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.wrench}</div>
        <h3>Sıfır Hasar Donanımı</h3>
        <p>Alçak tampon uzatma rampaları, kilitli tekerlek kızakları ve yumuşak jant kayışlarıyla çiziksiz yükleme.</p>
      </div>
      <div class="why-card">
        <div class="why-icon" aria-hidden="true">${ICONS.phone}</div>
        <h3>Gece 03:00'te Açılan Hat</h3>
        <p>Çağrı merkezi bekletmesi olmadan doğrudan saha operatörüne bağlanır, anında konum paylaşırsınız.</p>
      </div>
    </div>
  </div>`;
}

module.exports = {
  ICONS,
  esc,
  renderPicture,
  renderBreadcrumb,
  breadcrumbSchema,
  faqSchema,
  renderFaqList,
  renderHead,
  renderHeader,
  renderFooter,
  renderStickyActions,
  renderLightbox,
  renderGalleryGrid,
  renderHowItWorks,
  renderWhyUs,
  waLink,
  waRegionLink,
  telLink
};
