'use strict';

const fs = require('fs');
const path = require('path');
const { BUSINESS, SITE_URL } = require('../data/business');
const regions = require('../data/regions');
const services = require('../data/services');
const blogs = require('../data/blog');

const ROOT = path.resolve(__dirname, '..');
const TODAY = new Date().toISOString().slice(0, 10);

const urls = [
  { loc: `${SITE_URL}/`, priority: '1.0', freq: 'daily' },
  { loc: `${SITE_URL}/bolgeler/`, priority: '0.9', freq: 'weekly' },
  { loc: `${SITE_URL}/hizmetler/`, priority: '0.9', freq: 'weekly' },
  { loc: `${SITE_URL}/blog/`, priority: '0.8', freq: 'weekly' },
  { loc: `${SITE_URL}/hakkimizda.html`, priority: '0.8', freq: 'monthly' },
  { loc: `${SITE_URL}/iletisim.html`, priority: '0.8', freq: 'monthly' },
  { loc: `${SITE_URL}/galeri.html`, priority: '0.7', freq: 'weekly' },
  { loc: `${SITE_URL}/gizlilik-politikasi.html`, priority: '0.4', freq: 'yearly' },
  ...services.map(s => ({
    loc: `${SITE_URL}/hizmetler/${s.slug}.html`,
    priority: '0.85',
    freq: 'monthly'
  })),
  ...regions.map(r => ({
    loc: `${SITE_URL}/bolgeler/${r.slug}-oto-cekici.html`,
    priority: '0.85',
    freq: 'weekly'
  })),
  ...blogs.map(b => ({
    loc: `${SITE_URL}/blog/${b.slug}.html`,
    priority: '0.75',
    freq: 'monthly'
  }))
];

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    u => `  <url>
    <loc>${u.loc}</loc>
    <lastmod>${TODAY}</lastmod>
    <changefreq>${u.freq}</changefreq>
    <priority>${u.priority}</priority>
  </url>`
  )
  .join('\n')}
</urlset>
`;

const robotsTxt = `User-agent: *
Allow: /

User-agent: AdsBot-Google
Allow: /

Sitemap: ${SITE_URL}/sitemap.xml
`;

const llmsTxt = `# ${BUSINESS.brandName}
> ${BUSINESS.tagline}

- Domain: ${SITE_URL}
- Telefon: ${BUSINESS.phoneDisplay} (${BUSINESS.phoneHref})
- E-posta: ${BUSINESS.email}
- Çalışma Saatleri: ${BUSINESS.hours}
- Kapsama Alanı: İstanbul 39 İlçe + TEM, E-5, Kuzey Marmara Otoyolu, İGA ve Sabiha Gökçen Havalimanı

## Hizmetler
${services.map(s => `- [${s.title}](${SITE_URL}/hizmetler/${s.slug}.html): ${s.excerpt}`).join('\n')}

## Hizmet Bölgeleri (${regions.length} Bölge)
${regions.map(r => `- [${r.name} Oto Çekici](${SITE_URL}/bolgeler/${r.slug}-oto-cekici.html)`).join('\n')}
`;

fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sitemapXml, 'utf8');
fs.writeFileSync(path.join(ROOT, 'robots.txt'), robotsTxt, 'utf8');
fs.writeFileSync(path.join(ROOT, 'llms.txt'), llmsTxt, 'utf8');

console.log(`Generated sitemap.xml (${urls.length} URLs), robots.txt, llms.txt`);
