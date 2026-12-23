'use strict';

(function () {
  var cfg = window.__SITE_ADS__ || {};
  var gtagLoaded = false;

  /* ---- Deferred GA4 & Google Ads Loader (Zero TBT) ---- */
  function loadGtag() {
    if (gtagLoaded) return;
    var primaryId = cfg.adsId || cfg.ga4Id;
    if (!primaryId) return;
    gtagLoaded = true;

    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    if (cfg.ga4Id) window.gtag('config', cfg.ga4Id, { transport_type: 'beacon' });
    if (cfg.adsId) window.gtag('config', cfg.adsId);

    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(primaryId);
    document.head.appendChild(s);
  }

  ['pointerdown', 'click', 'touchstart', 'scroll', 'keydown'].forEach(function (ev) {
    window.addEventListener(ev, loadGtag, { once: true, passive: true });
  });
  if ('requestIdleCallback' in window) {
    requestIdleCallback(loadGtag, { timeout: 4000 });
  } else {
    setTimeout(loadGtag, 4000);
  }

  /* ---- Single-Line Google Ads Conversion Helper ---- */
  window.gtag_report_conversion = function (sendTo, callback) {
    var done = false;
    var finish = function () {
      if (done) return;
      done = true;
      if (typeof callback === 'function') callback();
    };
    if (sendTo && typeof window.gtag === 'function') {
      window.gtag('event', 'conversion', {
        send_to: sendTo,
        transport_type: 'beacon',
        event_callback: finish
      });
      setTimeout(finish, 140);
    } else {
      setTimeout(finish, 120);
    }
    return false;
  };

  /* ---- iOS-Safe WhatsApp Builder ---- */
  function buildWaUrl(region) {
    var phone = cfg.whatsappNumber || '905074867895';
    var brand = cfg.brandName || 'XXX Çekici';
    var msg = region && region !== 'İstanbul'
      ? 'Merhaba ' + brand + ', acil çekiciye ihtiyacım var. Bulunduğum Bölge: ' + region + ' (Konumumu hemen ardından paylaşıyorum.)'
      : 'Merhaba ' + brand + ', İstanbul içinde acil çekiciye ihtiyacım var. Konumumu hemen paylaşıyorum.';
    return 'https://api.whatsapp.com/send?phone=' + phone + '&text=' + encodeURIComponent(msg);
  }

  /* ---- Phone & WhatsApp Click Tracking ---- */
  document.addEventListener('click', function (e) {
    var el = e.target.closest('a[href^="tel:"], .btn-send-location');
    if (!el) return;

    var isTel = el.tagName === 'A' && (el.getAttribute('href') || '').indexOf('tel:') === 0;
    var placement = el.getAttribute('data-call-placement') || (isTel ? 'tel_click' : 'wa_click');
    loadGtag();

    if (typeof window.gtag === 'function') {
      window.gtag('event', isTel ? 'click_call' : 'click_whatsapp', {
        event_category: 'engagement',
        event_label: placement,
        transport_type: 'beacon'
      });
    }

    if (!isTel && el.tagName === 'BUTTON') {
      e.preventDefault();
      var waUrl = buildWaUrl(el.getAttribute('data-region'));
      if (cfg.adsWhatsappConversion) {
        window.gtag_report_conversion(cfg.adsWhatsappConversion, function () {
          window.open(waUrl, '_blank', 'noopener,noreferrer');
        });
      } else {
        setTimeout(function () {
          window.open(waUrl, '_blank', 'noopener,noreferrer');
        }, 120);
      }
      return;
    }

    var convId = isTel ? cfg.adsCallConversion : cfg.adsWhatsappConversion;
    if (convId && el.tagName === 'A') {
      e.preventDefault();
      var href = el.getAttribute('href');
      var target = el.getAttribute('target');
      window.gtag_report_conversion(convId, function () {
        if (target === '_blank') {
          window.open(href, '_blank', 'noopener,noreferrer');
        } else {
          window.location.href = href;
        }
      });
    }
  });

  /* ---- Mobile Drawer Toggle ---- */
  var menuBtn = document.getElementById('menu-toggle');
  var drawer = document.getElementById('mobile-drawer');
  if (menuBtn && drawer) {
    menuBtn.addEventListener('click', function () {
      var open = drawer.classList.toggle('is-open');
      menuBtn.setAttribute('aria-expanded', open ? 'true' : 'false');
      document.body.style.overflow = open ? 'hidden' : '';
    });
    drawer.querySelectorAll('a').forEach(function (a) {
      a.addEventListener('click', function () {
        drawer.classList.remove('is-open');
        menuBtn.setAttribute('aria-expanded', 'false');
        document.body.style.overflow = '';
      });
    });
  }

  /* ---- Regions Show More / Less Toggle ---- */
  var toggleRegionsBtn = document.getElementById('toggle-regions-btn');
  if (toggleRegionsBtn) {
    var expanded = false;
    var defaultLabel = toggleRegionsBtn.textContent;
    var extraCards = document.querySelectorAll('.region-card[data-extra="1"]');
    toggleRegionsBtn.addEventListener('click', function () {
      expanded = !expanded;
      extraCards.forEach(function (card) {
        card.classList.toggle('is-hidden', !expanded);
      });
      toggleRegionsBtn.textContent = expanded ? 'Daha Az Bölge Göster' : defaultLabel;
      toggleRegionsBtn.setAttribute('aria-expanded', expanded ? 'true' : 'false');
    });
  }

  /* ---- Gallery Lightbox ---- */
  var lb = document.getElementById('lightbox');
  var lbImg = document.getElementById('lightbox-img');
  var lbCap = document.getElementById('lightbox-caption');
  var lbClose = document.getElementById('lightbox-close');

  if (lb && lbImg && lbCap) {
    document.querySelectorAll('.gallery-item').forEach(function (btn) {
      btn.addEventListener('click', function () {
        lbImg.src = btn.getAttribute('data-full') || '';
        lbImg.alt = btn.getAttribute('data-title') || 'XXX Çekici saha operasyonu';
        lbCap.textContent = btn.getAttribute('data-title') || '';
        lb.classList.add('is-open');
        document.body.style.overflow = 'hidden';
      });
    });

    function closeLb() {
      lb.classList.remove('is-open');
      document.body.style.overflow = '';
    }

    if (lbClose) lbClose.addEventListener('click', closeLb);
    lb.addEventListener('click', function (e) {
      if (e.target === lb) closeLb();
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && lb.classList.contains('is-open')) closeLb();
    });
  }
})();
