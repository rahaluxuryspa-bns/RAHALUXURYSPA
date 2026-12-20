// One-stop SEO build for the Raha Spa site.
//
// Usage (from the project folder):  node tools/build-seo.js
//
// It is safe to run again and again. It:
//  - writes the <head> SEO block (title, description, canonical, Open Graph,
//    Twitter, favicon, structured data) on every main page, between
//    <!-- seo:start --> and <!-- seo:end -->
//  - rebuilds the 25 neighbourhood pages in /locations
//  - rebuilds the treatment pages in /treatments (content: tools/treatments-data.js)
//  - rebuilds the treatment menu on the home and services pages (tools/menu-data.js)
//  - lazy-loads images below the first section of each page
//  - writes sitemap.xml and robots.txt
//
// To change the domain, edit SITE_URL in tools/site-config.js and re-run.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SITE_URL, SPA } = require('./site-config');

const root = path.join(__dirname, '..');
const read = (file) => fs.readFileSync(path.join(root, file), 'utf8');
const write = (file, text) => fs.writeFileSync(path.join(root, file), text);
const esc = (value) => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const stripTags = (html) => html.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
  .replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ');

const locationAreas = vm.runInNewContext(`${read('tools/location-areas.js')}\nlocationAreas;`);

const pages = [
  {
    file: 'index.html',
    path: '/',
    title: 'Luxury Massage Spa Centers in Bannerghatta Road, Bangalore',
    description: 'Top luxury spa center near me, Bannerghatta Road, IIMB. Private jacuzzi, female to male massage spa near me, Bangalore. Bookings: 77958 39777.',
    keywords: 'Body Massage in Bannerghatta, body massage centre in Bangalore, Female to Male Body Massage in Bangalore, massage parlour in Bangalore, body massage near me, Female to Male spa near me, Jacuzzi spa near me, Body massage spa near me, Massage spa near me Bannerghatta road, Sports spa near me, Body massage in Bangalore, massage spa in Bangalore, Bangalore massage centres in bannerghatta road, Massage spa bannerghatta road, Massage near me, Body massage near me, Massage near bannerghatta road IIMB Metro station, Massage spa near fortis hospital bannerghatta road, Massage spa near Apollo hospital bannerghatta road, Aroma massage spa, Swedish massage, Loomi loomi massage, Sports Massage, red wine massage, oil massage, Deep tissue massage, hot stone massage, Trigger point massage',
    image: 'rose-petal-bath-luxury-spa-bengaluru.jpg',
    breadcrumb: null,
  },
  {
    file: 'attention.html',
    path: '/attention.html',
    title: 'About Raha Spa | Luxury Wellness Spa in Bilekahalli, Bengaluru',
    description: 'Discover Raha Spa Bengaluru: a calm wellness retreat on Bannerghatta Road, Bilekahalli, for thoughtful massage, private jacuzzi rituals and time to unwind.',
    keywords: 'about Raha Spa, luxury wellness spa Bengaluru, spa in Bilekahalli, best spa Bannerghatta Road, massage spa near IIMB, premium spa Bangalore',
    image: 'aromatherapy-candles-towels-spa.jpg',
    breadcrumb: 'About',
  },
  {
    file: 'specialization.html',
    path: '/specialization.html',
    title: 'Massage & Spa Services in Bengaluru | Jacuzzi, Couples Spa | Raha Spa',
    description: 'Swedish, deep tissue, aromatherapy and full body massage, foot reflexology, jacuzzi bath and couples spa at Raha Spa, Bilekahalli, Bengaluru. Call 77958 39777.',
    keywords: 'massage services Bangalore, spa menu Bengaluru, Swedish massage, deep tissue massage, Thai massage, aromatherapy massage, four hands massage, jacuzzi spa, couple massage, foot reflexology',
    image: 'thai-herbal-compress-massage-bengaluru.jpg',
    breadcrumb: 'Services',
  },
  {
    file: 'venue.html',
    path: '/venue.html',
    title: 'Spa near IIM Bangalore & Bannerghatta Road | Raha Spa Location',
    description: 'Find Raha Spa at SRK Towers, above Vishal Mart, Bannerghatta Road, Bilekahalli, Bengaluru 560076. Directions from JP Nagar, BTM, HSR, Koramangala and 20+ areas.',
    keywords: 'Raha Spa location, spa near IIM Bangalore, spa near Bannerghatta Road, spa in Bilekahalli, spa near JP Nagar, spa near BTM Layout, spa near HSR Layout, spa near Koramangala',
    image: 'raha-spa-reception-bannerghatta-road.jpg',
    breadcrumb: 'Location',
  },
  {
    file: 'direction.html',
    path: '/direction.html',
    title: 'Book a Spa Appointment in Bengaluru | Contact Raha Spa',
    description: 'Book a massage or jacuzzi spa visit at Raha Spa, Bilekahalli, Bengaluru. Call or WhatsApp 77958 39777, or send an enquiry. Open daily 10 AM–11 PM.',
    keywords: 'book spa appointment Bangalore, Raha Spa contact, spa booking Bannerghatta Road, spa phone number Bilekahalli, directions to Raha Spa, spa near Bilekahalli metro',
    image: 'jacuzzi-bubble-bath-spa-bengaluru.jpg',
    breadcrumb: 'Contact',
  },
  {
    file: 'profiles.html',
    path: '/profiles.html',
    title: 'Therapist Profiles | Raha Spa Bengaluru',
    description: 'Meet the therapists at Raha Spa Bengaluru, Bilekahalli. Contact us to confirm therapist and appointment availability for massage and spa treatments.',
    keywords: 'massage therapists Bangalore, spa therapist profiles, trained massage therapists Bengaluru, Raha Spa therapists',
    image: 'profiles-hero-jacuzzi.jpg',
    breadcrumb: 'Therapist Profiles',
  },
];

// Treatment menu on index.html and specialization.html (tools/menu-data.js), then
// the services listed in structured data, in menu order.
const { menuTreatments } = require('./build-menu');
const services = menuTreatments.map((t) => [t.name, t.summary.charAt(0).toUpperCase() + t.summary.slice(1) + '.', t.price, t.slug]);

const spaNode = {
  '@type': 'DaySpa',
  '@id': `${SITE_URL}/#spa`,
  name: SPA.name,
  alternateName: ['Raha Spa', 'Raha Luxury Spa', 'ರಹಾ ಸ್ಪಾ'],
  url: `${SITE_URL}/`,
  logo: {
    '@type': 'ImageObject',
    url: `${SITE_URL}/assets/logo/raha-spa-logo-gold.png`,
    width: 660,
    height: 220,
  },
  image: [
    `${SITE_URL}/assets/img/rose-petal-bath-luxury-spa-bengaluru.jpg`,
    `${SITE_URL}/assets/img/jacuzzi-bubble-bath-spa-bengaluru.jpg`,
    `${SITE_URL}/assets/img/thai-herbal-compress-massage-bengaluru.jpg`,
  ],
  description: 'Luxury day spa in Bilekahalli, Bengaluru, near IIM Bangalore on Bannerghatta Road, offering massage, private jacuzzi, couples spa and foot rituals.',
  telephone: SPA.telephone,
  email: SPA.email,
  priceRange: '₹₹',
  currenciesAccepted: 'INR',
  address: SPA.address,
  geo: SPA.geo,
  hasMap: 'https://www.google.com/maps/search/?api=1&query=SRK+Towers+Bannerghatta+Road+Bilekahalli+Bengaluru',
  openingHoursSpecification: SPA.openingHoursSpecification,
  contactPoint: {
    '@type': 'ContactPoint',
    contactType: 'reservations',
    telephone: SPA.telephone,
    email: SPA.email,
    areaServed: 'IN',
  },
  potentialAction: {
    '@type': 'ReserveAction',
    name: 'Book a spa visit on WhatsApp',
    target: {
      '@type': 'EntryPoint',
      urlTemplate: SPA.bookingUrl,
      actionPlatform: ['http://schema.org/DesktopWebPlatform', 'http://schema.org/MobileWebPlatform'],
    },
    result: { '@type': 'Reservation', name: 'Spa appointment at Raha Spa' },
  },
  areaServed: locationAreas.map((area) => ({ '@type': 'Place', name: `${area.name}, Bengaluru` })),
  hasOfferCatalog: {
    '@type': 'OfferCatalog',
    name: 'Spa & massage services',
    itemListElement: services.map(([name, description, price, slug]) => ({
      '@type': 'Offer',
      itemOffered: { '@type': 'Service', name, description, url: `${SITE_URL}/treatments/${slug}.html` },
      ...(price ? { price: price.replace(/[^\d.]/g, ''), priceCurrency: 'INR' } : {}),
    })),
  },
};

const websiteNode = {
  '@type': 'WebSite',
  '@id': `${SITE_URL}/#website`,
  url: `${SITE_URL}/`,
  name: SPA.name,
  inLanguage: 'en-IN',
  publisher: { '@id': `${SITE_URL}/#spa` },
};

function faqFromHtml(html) {
  const items = [...html.matchAll(/<details>\s*<summary>([\s\S]*?)<\/summary>\s*([\s\S]*?)<\/details>/g)];
  if (!items.length) return null;
  return {
    '@type': 'FAQPage',
    mainEntity: items.map(([, q, a]) => ({
      '@type': 'Question',
      name: stripTags(q),
      acceptedAnswer: { '@type': 'Answer', text: stripTags(a) },
    })),
  };
}

function seoBlock(page, html) {
  const url = SITE_URL + page.path;
  const image = `${SITE_URL}/assets/img/${page.image}`;
  const graph = [];
  if (page.file === 'index.html') {
    graph.push(websiteNode, spaNode);
  } else {
    graph.push({ '@type': 'DaySpa', '@id': `${SITE_URL}/#spa`, name: SPA.name, url: `${SITE_URL}/`, telephone: SPA.telephone, address: SPA.address, image });
  }
  graph.push({
    '@type': 'WebPage',
    '@id': `${url}#webpage`,
    url,
    name: page.title,
    description: page.description,
    inLanguage: 'en-IN',
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#spa` },
    primaryImageOfPage: image,
    ...(page.breadcrumb ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
  });
  if (page.breadcrumb) {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: page.breadcrumb, item: url },
      ],
    });
  }
  if (page.file === 'specialization.html') {
    graph.push({
      '@type': 'ItemList',
      name: 'Spa & massage services at Raha Spa Bengaluru',
      itemListElement: services.map(([name, description], i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: { '@type': 'Service', name, description, provider: { '@id': `${SITE_URL}/#spa` }, areaServed: 'Bengaluru' },
      })),
    });
  }
  const faq = faqFromHtml(html);
  if (faq) graph.push({ ...faq, '@id': `${url}#faq` });

  return `<!-- seo:start (generated by tools/build-seo.js — edit there, not here) -->
  <title>${esc(page.title)}</title>
  <meta name="description" content="${esc(page.description)}">
${page.keywords ? `  <meta name="keywords" content="${esc(page.keywords)}">
` : ''}  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta name="geo.region" content="IN-KA">
  <meta name="geo.placename" content="Bengaluru">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Raha Spa Bengaluru">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(page.title)}">
  <meta property="og:description" content="${esc(page.description)}">
  <meta property="og:image" content="${image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(page.title)}">
  <meta name="twitter:description" content="${esc(page.description)}">
  <meta name="twitter:image" content="${image}">
  <link rel="icon" type="image/png" href="assets/logo/raha-spa-color.png">
  <link rel="apple-touch-icon" href="assets/logo/raha-spa-color.png">
  <script type="application/ld+json">
${JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }, null, 2)}
  </script>
  <!-- seo:end -->`;
}

function stripOldSeo(head) {
  return head
    .replace(/<!-- seo:start[\s\S]*?<!-- seo:end -->\s*/g, '')
    .replace(/\s*<title>[\s\S]*?<\/title>/g, '')
    .replace(/\s*<meta\s+(name|property)="(description|keywords|robots|og:[^"]+|twitter:[^"]+|geo\.[^"]+)"[^>]*>/g, '')
    .replace(/\s*<link\s+rel="(canonical|icon|apple-touch-icon)"[^>]*>/g, '')
    .replace(/\s*<script type="application\/ld\+json">[\s\S]*?<\/script>/g, '');
}

// Lazy-load every image after the page's first <section> (hero stays eager).
function lazyImages(html) {
  const mainStart = html.indexOf('<main');
  const firstSectionEnd = html.indexOf('</section>', mainStart);
  if (mainStart < 0 || firstSectionEnd < 0) return html;
  const before = html.slice(0, firstSectionEnd);
  const after = html.slice(firstSectionEnd).replace(/<img(?![^>]*\bloading=)([^>]*)>/g, '<img loading="lazy"$1>');
  return before + after;
}

for (const page of pages) {
  let html = read(page.file);
  html = html.replace(/<html lang="en">/, '<html lang="en-IN">');
  html = html.replace(/JACCUZI/g, 'JACUZZI');
  const headEnd = html.indexOf('</head>');
  const headStart = html.indexOf('<head>') + '<head>'.length;
  let head = stripOldSeo(html.slice(headStart, headEnd));
  head = head.replace(/(<meta name="theme-color"[^>]*>)/, `$1\n  ${seoBlock(page, html)}`);
  html = html.slice(0, headStart) + head + html.slice(headEnd);
  html = lazyImages(html);
  write(page.file, html);
  console.log(`SEO head written: ${page.file}`);
}

// Neighbourhood pages + treatment pages
require('./build-locations');
const { treatments } = require('./build-treatments');

// sitemap.xml + robots.txt
const today = new Date().toISOString().slice(0, 10);
const urls = [
  ...pages.map((p) => ({ loc: SITE_URL + p.path, priority: p.path === '/' ? '1.0' : '0.8' })),
  ...treatments.map((t) => ({ loc: `${SITE_URL}/treatments/${t.slug}.html`, priority: '0.8' })),
  ...locationAreas.map((a) => ({ loc: `${SITE_URL}/locations/${a.slug}.html`, priority: '0.6' })),
];
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${today}</lastmod><priority>${u.priority}</priority></url>`).join('\n')}
</urlset>
`);
write('robots.txt', `User-agent: *
Allow: /
Disallow: /tools/

Sitemap: ${SITE_URL}/sitemap.xml
`);
console.log(`sitemap.xml written with ${urls.length} URLs; robots.txt updated.`);

// llms.txt: a plain-text summary for AI assistants (https://llmstxt.org)
const hours = SPA.openingHoursSpecification[0];
const fmtTime = (t) => { const [h, m] = t.split(':').map(Number); return `${((h + 11) % 12) + 1}${m ? `:${String(m).padStart(2, '0')}` : ''} ${h < 12 ? 'AM' : 'PM'}`; };
const pageLabel = { '/': 'Home', '/specialization.html': 'Specialization (full treatment menu)', '/profiles.html': 'Profiles (our therapists)', '/attention.html': 'Attention (about Raha Spa)', '/venue.html': 'Venue (location and nearby areas)', '/direction.html': 'Direction (contact and directions)' };
write('llms.txt', `# ${SPA.name}

> Raha Spa is a luxury day spa on Bannerghatta Road in Bilekahalli, Bengaluru, near IIM Bangalore. It offers full body massage, Swedish, deep tissue, Thai and Balinese massage, four hands and couples massage, private jacuzzi, body scrubs and foot reflexology, with female therapists. Bookings are by phone or WhatsApp.

## Business details

- Name: ${SPA.name} (also known as Raha Spa, Raha Luxury Spa)
- Address: ${SPA.addressLine}
- Phone and WhatsApp: ${SPA.telephone.replace(/-/g, ' ')}
- Email: ${SPA.email}
- Opening hours: every day, ${fmtTime(hours.opens)} to ${fmtTime(hours.closes)}
- Website: ${SITE_URL}/
- Areas served: ${locationAreas.map((a) => a.name).join(', ')}

## How to book

- WhatsApp: ${SPA.bookingUrl}
- Call: tel:${SPA.telephone.replace(/-/g, '')}
- Booking request form: ${SITE_URL}/#booking

## Main pages

${pages.map((p) => `- [${pageLabel[p.path] || p.title}](${SITE_URL}${p.path}): ${p.description}`).join('\n')}

## Treatments

${menuTreatments.map((t) => `- [${t.name}](${SITE_URL}/treatments/${t.slug}.html)${[t.price && `from ${t.price}`, t.duration].filter(Boolean).length ? ` (${[t.price && `from ${t.price}`, t.duration].filter(Boolean).join(', ')})` : ''}: ${t.summary.charAt(0).toUpperCase() + t.summary.slice(1)}.`).join('\n')}

## Optional

${locationAreas.map((a) => `- [Spa near ${a.name}](${SITE_URL}/locations/${a.slug}.html)`).join('\n')}
`);
console.log('llms.txt written.');
