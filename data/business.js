'use strict';
/**
 * ============================================================================
 * XXX ÇEKİCİ — TEK KAYNAK İŞLETME, DOMAIN & GOOGLE ADS YAPILANDIRMASI
 * ============================================================================
 * Firma adını, domaini, telefonu, adresi veya Google Ads / GA4 kimliklerini
 * değiştirmek için yalnızca bu dosyayı güncelleyip şu komutu çalıştırın:
 *   node scripts/generate_all.js && node scripts/generate_sitemap.js
 */

const SITE_URL = 'https://xxxcekici.com';

const BUSINESS = {
  brandName: 'XXX Çekici',
  shortName: 'XXX Çekici',
  legalName: 'XXX Çekici & Oto Kurtarma',
  tagline: 'İstanbul 7/24 Oto Çekici & Yol Yardım',
  domain: SITE_URL,
  themeId: 'istanbul-dispac',
  phoneDisplay: '0507 486 78 95',
  phoneHref: '+905074867895',
  whatsappNumber: '905074867895',
  email: 'info@xxxcekici.com',
  hours: '7 Gün 24 Saat Kesintisiz',
  etaMinutes: '10–15 Dk',
  address: {
    street: 'Alemdağ Caddesi, Ümraniye Merkez',
    locality: 'Ümraniye',
    region: 'İstanbul',
    postalCode: '34768',
    country: 'TR',
    full: 'Alemdağ Caddesi, 34768 Ümraniye / İstanbul',
    lat: 41.0246,
    lng: 29.1086,
    mapsUrl: 'https://www.google.com/maps/search/?api=1&query=41.0246,29.1086',
    mapsEmbed: 'https://www.google.com/maps?q=41.0246,29.1086&z=13&output=embed'
  },
  sameAs: [],
  adsGuardSiteId: 'xxx-cekici',
  analytics: {
    searchConsoleVerification: '',
    ga4Id: '',                // Örn: 'G-XXXXXXXXXX'
    adsId: '',                // Örn: 'AW-XXXXXXXXXX'
    adsCallConversion: '',    // Birincil: 'AW-XXXXXXXXXX/AbCdEfGhIjKlMnOp'
    adsWhatsappConversion: '' // İkincil: WhatsApp tıklamaları
  },
  heroHome: 'saha-bmw-x1-kule',
  gallery: [
    {
      img: 'vitrin-porsche-cayenne',
      title: 'Plaza Önü SUV Kayar Kasa Operasyonu',
      caption: 'Yağışlı havada iş merkezi önünde SUV aracın kayar kasa platforma hasarsız yüklenmesi.',
      category: 'SUV'
    },
    {
      img: 'saha-emaar-hotel',
      title: 'Rezidans Çıkışı Hafif Ticari Sevk',
      caption: 'İstanbul rezidans ve otel çıkışında arızalanan ticari aracın servis yönlendirmesi.',
      category: 'Ticari'
    },
    {
      img: 'saha-taycan-ev',
      title: 'Elektrikli Araç Sıfır Eğim Taşıma',
      caption: 'Alçak şasili elektrikli otomobilin batarya koruma protokolüyle kayar platforma alınması.',
      category: 'Elektrikli'
    },
    {
      img: 'saha-tunel-gece',
      title: 'Gece Tünel & Alt Geçit Kurtarma',
      caption: 'Gece vardiyasında ikaz aydınlatmalarıyla çevre güvenliği alınarak yapılan müdahale.',
      category: 'Gece Sevk'
    },
    {
      img: 'saha-kar-kis',
      title: 'Karlı ve Buzlu Zemin Çekici Desteği',
      caption: 'Kış şartlarında kaygan yolda kalan binek aracın halatlı vinçle platforma alınması.',
      category: 'Kış Operasyonu'
    },
    {
      img: 'ahtapot-vinc',
      title: 'Şarampol ve Kaza Sonrası Vinçli Kurtarma',
      caption: 'Yoldan çıkan aracın yüksek kapasiteli kurtarma vinciyle güvenli zemine alınması.',
      category: 'Vinç Kurtarma'
    },
    {
      img: 'saha-bmw-gunbatimi',
      title: 'Otoyol Binek Araç Çekimi',
      caption: 'Akşam saatlerinde otoyol emniyet şeridinden binek aracın hızlı platform yüklemesi.',
      category: 'Otoyol'
    },
    {
      img: 'vitrin-sprinter-siyah',
      title: 'Uzun Şasi Panelvan Taşıma',
      caption: 'Yüksek tavanlı uzun şasi minibüs ve panelvanların güçlendirilmiş kasayla taşınması.',
      category: 'Panelvan'
    },
    {
      img: 'saha-jeep-otoyol',
      title: 'Çiftli Filo Lüks Araç Operasyonu',
      caption: 'Aynı anda iki ayrı kayar kasa araçla lüks SUV ve sedan araçların güvenli transferi.',
      category: 'Çiftli Filo'
    },
    {
      img: 'saha-range-sis',
      title: 'Sisli Otoyol Acil Müdahale',
      caption: 'Düşük görüş şartlarında yüksek reflektörlü güvenlik önlemiyle SUV kurtarma.',
      category: 'Otoyol'
    },
    {
      img: 'vitrin-karavan-gece',
      title: 'Gece Karavan & Özel Araç Nakli',
      caption: 'Uzun gövdeli karavan araçlarının dengeli sabitleme ile gece sevki.',
      category: 'Karavan'
    },
    {
      img: 'saha-ferrari-bulut',
      title: 'Alçak Şasi Spor Araç Yüklemesi',
      caption: 'Uzatma rampalarıyla tampon sürtmesi olmadan spor otomobil taşıma operasyonu.',
      category: 'Spor Araç'
    }
  ],
  testimonials: [
    {
      name: 'Serkan Y.',
      region: 'Beşiktaş · Ortaköy Sahil',
      text: 'Ortaköy sahil hattında akşam yoğunluğunda şanzıman kilitlendi, vites boşa geçmiyordu. 14 dakikada kızaklı araçla gelip tampona dokunmadan Maslak\'taki servisime indirdiler.'
    },
    {
      name: 'Elif K.',
      region: 'Ümraniye · Şerifali',
      text: 'Ümraniye\'de site kapalı otoparkının -2. katında araç marş basmadı. Alçak tavanlı kurtarıcıları rampadan sorunsuz inip aracı çıkardı. Telefonda ne konuştuksa onu ödedik.'
    },
    {
      name: 'Tamer D.',
      region: 'Beykoz · Kavacık TEM',
      text: 'Gece 02:15\'te TEM Kavacık sapağında hararet yaptım. İlk çalışta açtılar, araç Bostancı Oto Sanayi\'ye güvenle bırakıldı. Kredi kartı POS ve fatura çok işime yaradı.'
    },
    {
      name: 'Melis A.',
      region: 'Kadıköy · Bağdat Caddesi',
      text: 'Elektrikli aracımın yüksek voltaj uyarısı sonrası hareket etmesi durdu. Sıfır eğimli kayar kasa ile dört tekerlekten sabitleyip yetkili servise çiziksiz teslim ettiler.'
    },
    {
      name: 'Burak Ö.',
      region: 'Pendik · Kurtköy',
      text: 'Sabiha Gökçen dönüşünde akü aniden bitti. 12 dakikada akım korumalı booster ile gelip aracı yerinde çalıştırdılar, çekiciye bile gerek kalmadı.'
    },
    {
      name: 'Hakan S.',
      region: 'Sarıyer · Etiler – Maslak',
      text: 'İş çıkışı Büyükdere Caddesi\'nde lastik yanaktan yarıldı, bijon kilidi açılmadı. Kısa sürede ulaşıp aracı Atatürk Oto Sanayi\'deki ustama indirdiler.'
    }
  ]
};

function waLink(text) {
  const defaultMsg = `Merhaba ${BUSINESS.brandName}, İstanbul içinde acil çekiciye ihtiyacım var. Konumumu hemen paylaşıyorum.`;
  return `https://api.whatsapp.com/send?phone=${BUSINESS.whatsappNumber}&text=${encodeURIComponent(text || defaultMsg)}`;
}

function waRegionLink(regionName) {
  const msg = `Merhaba ${BUSINESS.brandName}, acil çekiciye ihtiyacım var. Bulunduğum Bölge: ${regionName} (Konumumu hemen ardından paylaşıyorum.)`;
  return waLink(msg);
}

function telLink() {
  return `tel:${BUSINESS.phoneHref}`;
}

module.exports = {
  SITE_URL,
  BUSINESS,
  waLink,
  waRegionLink,
  telLink
};
