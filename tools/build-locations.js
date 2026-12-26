// Builds the static neighbourhood pages in /locations from tools/location-areas.js.
// Search engines see the full page content without needing JavaScript.
//
// Usage (from the project folder):  node tools/build-locations.js
// Re-run it whenever you edit tools/location-areas.js or the template below.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SITE_URL, SPA, keywordsFor } = require('./site-config');
const { treatments } = require('./treatments-data');
const { SIGNATURE, MENU_GROUPS } = require('./menu-data');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(__dirname, 'location-areas.js'), 'utf8');
const locationAreas = vm.runInNewContext(`${source}\nlocationAreas;`);

const esc = (value) => String(value)
  .replace(/&(?!\s)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// The home page massages (Signature first, then the home menu), shown on every area page as picture + price.
const homeMenu = [SIGNATURE, ...MENU_GROUPS.flatMap((g) => g.slugs)].map((slug) => {
  const t = treatments.find((x) => x.slug === slug);
  if (!t) throw new Error(`tools/menu-data.js: unknown treatment slug "${slug}"`);
  return t;
});
const imgPos = (t) => t.imagePos || (t.image.startsWith('menu/') ? 'left bottom' : '');

const groupLabel = { Nearby: 'Nearby', 'South Bengaluru': 'South Bengaluru', 'Premium neighbourhoods': 'Premium neighbourhood' };

function page(area) {
  const pins = area.pinCodes.join(', ');
  const plural = area.pinCodes.length > 1 ? 's' : '';
  const url = `${SITE_URL}/locations/${area.slug}.html`;
  const title = `Spa & Massage near ${area.name}, Bengaluru | Raha Spa`;
  const description = `Spa near ${area.name}, Bengaluru? Raha Spa offers massage, jacuzzi, foot rituals & couples spa at SRK Towers, Bannerghatta Road, Bilekahalli. Open daily 10 AM–11 PM.`;
  const keywords = keywordsFor(area.name, area.nearby);
  const heroImage = area.group === 'Nearby' ? 'aromatherapy-candles-towels-spa.jpg' : 'jacuzzi-bubble-bath-spa-bengaluru.jpg';
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${area.name}, Bengaluru`)}&destination=${encodeURIComponent('SRK Towers, Bannerghatta Road, Bilekahalli, Bengaluru, near IIM Bangalore')}`;

  const related = locationAreas
    .filter((other) => other.slug !== area.slug && other.group === area.group)
    .slice(0, 6);

  const isLocal = area.km === 'right here' || area.km === 'on the same road';
  const faqs = [
    [`How far is Raha Spa from ${area.name}?`, isLocal
      ? `Raha Spa is ${area.km}: SRK Towers, above Vishal Mart, Bilekahalli. Nearby landmarks include ${area.landmarks}.`
      : `Raha Spa in Bannerghatta Road, opposite IIMB Metro station, is ${area.km} by road from ${area.name}. Along the way you will pass ${area.landmarks}.`],
    // The route is already shown under "Getting here", so this answers the next thing a guest asks instead of repeating it.
    [`Should I book before coming from ${area.name}?`, isLocal
      ? `We suggest a quick call to 77958 39777 before you come, even from close by, so a room and therapist are ready when you arrive. Raha Spa is open every day, 10 AM to 11 PM.`
      : `We suggest calling 77958 39777 before you set out from ${area.name}, so a room and therapist are ready when you arrive and the trip is not wasted. Raha Spa is open every day, 10 AM to 11 PM.`],
    [`Which treatment suits guests from ${area.name}?`, `For guests coming from ${area.name}, we suggest ${area.suits.map((s) => `${s.label}, ${s.why}`).join('; or ')}.`],
  ];

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: 'en-IN',
        isPartOf: { '@id': `${SITE_URL}/#website` },
        about: { '@id': `${SITE_URL}/#spa` },
        breadcrumb: { '@id': `${url}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_URL}/venue.html` },
          { '@type': 'ListItem', position: 3, name: `Spa near ${area.name}`, item: url },
        ],
      },
      {
        '@type': 'DaySpa',
        '@id': `${SITE_URL}/#spa`,
        name: SPA.name,
        url: `${SITE_URL}/`,
        telephone: SPA.telephone,
        image: `${SITE_URL}/assets/img/rose-petal-bath-luxury-spa-bengaluru.jpg`,
        address: SPA.address,
        geo: SPA.geo,
        openingHoursSpecification: SPA.openingHoursSpecification,
        areaServed: { '@type': 'Place', name: `${area.name}, Bengaluru` },
      },
      {
        '@type': 'FAQPage',
        '@id': `${url}#faq`,
        mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
      },
    ],
  };

  return `<!DOCTYPE html>
<html lang="en-IN">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta name="theme-color" content="#232C26">
  <title>${esc(title)}</title>
  <meta name="description" content="${esc(description)}">
  <meta name="keywords" content="${esc(keywords)}">
  <meta name="robots" content="index, follow, max-image-preview:large">
  <link rel="canonical" href="${url}">
  <meta name="geo.region" content="IN-KA">
  <meta name="geo.placename" content="Bengaluru">
  <meta property="og:type" content="website">
  <meta property="og:site_name" content="Raha Spa Bengaluru">
  <meta property="og:locale" content="en_IN">
  <meta property="og:url" content="${url}">
  <meta property="og:title" content="${esc(title)}">
  <meta property="og:description" content="${esc(description)}">
  <meta property="og:image" content="${SITE_URL}/assets/img/${heroImage}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/img/${heroImage}">
  <link rel="icon" type="image/png" href="../assets/logo/raha-spa-color.png">
  <link rel="apple-touch-icon" href="../assets/logo/raha-spa-color.png">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Parisienne&family=Cinzel:wght@500;600;700&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css?v=20261213f">
  <link rel="stylesheet" href="../area-menu.css">
</head>
<body class="content-page location-detail-page" data-area="${area.slug}">
  <div class="topbar"><p>Open daily: 10:00 AM – 11:00 PM</p><div><a href="tel:+917795839777">77958 39777</a><span></span><a href="../index.html">RAHA999 · 10% OFF</a></div></div>
  <header class="header">
    <a class="brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-logo" src="../assets/logo/raha-spa-logo-gold.png" alt="Raha Spa – Luxury Wellness Spa" width="660" height="220"></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="nav" id="main-nav" aria-label="Main navigation"><a href="../index.html">Home</a><a href="../specialization.html">Services</a><a href="../profiles.html">Profiles</a><a href="../attention.html">About</a><a href="../venue.html" aria-current="page">Location</a><a href="../direction.html">Contact</a></nav>
  </header>
  <main id="location-area-page">
    <section class="page-hero area-page-hero">
      <img src="../assets/img/${heroImage}" alt="A calm spa setting at Raha Spa Bengaluru, near ${esc(area.name)}" fetchpriority="high">
      <div class="page-hero-shade"></div>
      <div class="page-hero-copy">
        <p class="eyebrow">${esc(groupLabel[area.group] || area.group)} · Raha Spa Bengaluru</p>
        <h1>A spa near ${esc(area.name)}.</h1>
        <p>${isLocal ? `Raha Spa is ${esc(area.km)}, ${area.km === 'right here' ? 'above Vishal Mart, ' : ''}close to ${esc(area.landmarks)}.` : `Raha Spa is ${esc(area.km)} from ${esc(area.name)}, via ${esc(area.landmarks)}.`}</p>
      </div>
    </section>
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">›</span><a href="../venue.html">Locations</a><span aria-hidden="true">›</span><span aria-current="page">Spa near ${esc(area.name)}</span></nav>
    <section class="page-section area-page-content">
      <div class="area-story">
        <div>
          <p class="eyebrow dark">Your neighbourhood guide</p>
          <h2>${area.own ? esc(area.own.heading) : `Spa near ${esc(area.name)}, Bengaluru.`}</h2>
${(area.own ? area.own.paragraphs : [area.intro, area.note]).map((p) => `          <p>${esc(p)}</p>`).join('\n')}
          <h3>Getting here from ${esc(area.name)}</h3>
          <p>${esc(area.own && area.own.route ? area.own.route : area.route)}</p>
${area.own && area.own.after ? area.own.after.map((p) => `          <p>${esc(p)}</p>\n`).join('') : ''}          <p class="area-pin-codes"><strong>${esc(area.name)} PIN code${plural}:</strong> ${esc(pins)}</p>
          <div class="location-actions">
            <a class="button button-dark" href="${esc(directions)}" target="_blank" rel="noopener">Get directions from ${esc(area.name)}</a>
            <a href="tel:+917795839777">Call 77958 39777</a>
          </div>
        </div>
        <img src="../assets/img/spa-therapist-preparing-treatment.jpg" alt="A Raha Spa therapist preparing for a massage treatment" loading="lazy">
      </div>
      <div class="area-services">
        <p class="eyebrow dark">At Raha Spa</p>
        <h2>Popular with guests from ${esc(area.name)}.</h2>
        <div>${area.suits.map((s) => `<a href="../treatments/${s.slug}.html">${esc(s.label)} <span>${esc(s.why)} ↗</span></a>`).join('')}<a href="../specialization.html">Full spa menu <span>All treatments ↗</span></a></div>
      </div>
    </section>
    <section class="page-section area-menu">
      <div class="page-section-heading"><p class="eyebrow dark">Spa menu</p><h2>Massages & prices.</h2></div>
      <ul class="area-menu-grid">
${homeMenu.map((t) => `        <li><a href="../treatments/${t.slug}.html"><img loading="lazy" src="../assets/img/${t.image}" alt="${esc(t.imageAlt)}"${imgPos(t) ? ` style="object-position: ${imgPos(t)}"` : ''}><div class="area-menu-info"><h3>${esc(t.name)}</h3>${t.price ? `<p class="area-menu-price"><span>Price</span>${esc(t.price)}</p>` : ''}</div></a></li>`).join('\n')}
      </ul>
      <p class="area-menu-more"><a class="button button-dark" href="../specialization.html">Full spa menu</a></p>
    </section>
    <section class="page-section faq-section area-faq">
      <div class="page-section-heading"><p class="eyebrow dark">Good to know</p><h2>Questions from ${esc(area.name)} guests.</h2></div>
      <div class="faq-list">
${faqs.map(([q, a]) => `        <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
      </div>
    </section>
    <section class="page-section area-related">
      <div class="page-section-heading"><p class="eyebrow dark">Also nearby</p><h2>Other areas we welcome guests from.</h2></div>
      <div class="area-related-links">
${related.map((other) => `        <a href="${other.slug}.html">Spa near ${esc(other.name)}</a>`).join('\n')}
        <a href="../venue.html">All locations →</a>
      </div>
    </section>
    <section class="page-cta"><p class="eyebrow">One spa · Bannerghatta Road, opposite IIMB Metro station</p><h2>Ready to plan your Raha Spa visit?</h2><a class="button button-light" href="../direction.html">Contact Raha Spa</a></section>
  </main>
  <footer class="page-footer"><div><a class="brand footer-brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-logo" src="../assets/logo/raha-spa-logo-gold.png" alt="Raha Spa – Luxury Wellness Spa" width="660" height="220"></a><address>Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers,<br>Bannerghatta Road, Bilekahalli, Bengaluru 560076</address><a href="tel:+917795839777">77958 39777</a><a href="mailto:info@rahaspa.in">info@rahaspa.in</a></div><div><h2>Explore Raha</h2><a href="../attention.html">About the spa</a><a href="../profiles.html">Therapist profiles</a><a href="../specialization.html">Spa services</a><a href="../venue.html">All locations</a><a href="../direction.html">Contact us</a></div><div class="page-footer-bottom"><span>© 2026 Raha Spa Bengaluru</span><a href="../venue.html">All neighbourhood guides</a><a href="../index.html">Return to home</a></div></footer>
  <script src="../pages.js"></script>
</body>
</html>
`;
}

for (const area of locationAreas) {
  fs.writeFileSync(path.join(root, 'locations', `${area.slug}.html`), page(area));
}
console.log(`Built ${locationAreas.length} location pages.`);
