// Builds one page per treatment in /treatments from tools/treatments-data.js.
// Run via:  node tools/build-seo.js   (or directly: node tools/build-treatments.js)

const fs = require('fs');
const path = require('path');
const { SITE_URL, SPA, keywordsFor } = require('./site-config');
const { treatments, GOOGLE_RATING } = require('./treatments-data');

const root = path.join(__dirname, '..');
const outDir = path.join(root, 'treatments');
fs.mkdirSync(outDir, { recursive: true });

const esc = (value) => String(value)
  .replace(/&(?!\s)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bySlug = Object.fromEntries(treatments.map((t) => [t.slug, t]));
// Menu photos (assets/img/menu/) have their caption baked in at the bottom left,
// so keep that corner in view unless the treatment sets its own imagePos.
// heroImage (optional): a wide photo for the top of the treatment page only;
// cards and menus keep using `image`.
const imgPos = (t) => t.imagePos || (t.image.startsWith('menu/') ? 'left bottom' : '');
const imgStyle = (t) => (imgPos(t) ? ` style="object-position: ${imgPos(t)}"` : '');

const PHONE_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z"/></svg>';
const WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.15l-.3-.18-3 .78.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.25-.12-1.47-.72-1.7-.8-.23-.09-.4-.13-.56.12-.17.25-.64.8-.79.97-.14.16-.29.18-.54.06a6.7 6.7 0 0 1-3.34-2.92c-.25-.44.25-.4.72-1.34.08-.16.04-.3-.02-.42-.06-.13-.56-1.35-.77-1.85-.2-.48-.41-.42-.56-.42h-.48a.93.93 0 0 0-.67.31 2.8 2.8 0 0 0-.87 2.08 4.86 4.86 0 0 0 1.02 2.58 11.1 11.1 0 0 0 4.26 3.76c1.58.68 2.2.74 3 .62.48-.07 1.47-.6 1.68-1.18.2-.58.2-1.08.14-1.18-.06-.1-.22-.17-.47-.29z"/></svg>';

function page(t) {
  const url = `${SITE_URL}/treatments/${t.slug}.html`;
  const title = `${t.h1} | Raha Spa, Bannerghatta Road`;
  const priceText = t.price || "Call for today's rates";
  const durationText = t.duration || 'Ask us';
  const description = `${t.h1} at Raha Spa, Bannerghatta Road, opposite IIMB Metro station: ${t.summary}. Open daily 10 AM–11 PM. Call or WhatsApp 77958 39777.`;
  const keywords = keywordsFor();
  const quickAnswer = `${t.name} at Raha Spa is ${t.summary}.${t.price ? ` Prices start at ${t.price}${t.duration ? ` for ${t.duration}` : ''}.` : ''} The spa is at SRK Towers, Bannerghatta Road, Bilekahalli (near IIM Bangalore) in South Bengaluru, and is open daily from 10 AM to 11 PM.`;
  const waText = encodeURIComponent(`Hello Raha Spa, I would like to book ${t.name}.`);
  const faqs = [
    [`How much does ${t.name.toLowerCase()} cost at Raha Spa?`, t.price ? `${t.name} starts at ${t.price}. Call or WhatsApp 77958 39777 to confirm today's rates.` : 'Rates vary by session length. Call or WhatsApp 77958 39777 for current prices and offers.'],
    ...t.faqs,
    ['Where is Raha Spa?', `${SPA.addressLine}. We are near IIM Bangalore and open daily from 10 AM to 11 PM.`],
  ];
  const related = t.related.map((slug) => bySlug[slug]).filter(Boolean);

  const service = {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: t.name,
    serviceType: t.name,
    description: `${t.name}: ${t.summary}.`,
    image: `${SITE_URL}/assets/img/${t.image}`,
    areaServed: { '@type': 'City', name: 'Bengaluru' },
    provider: { '@id': `${SITE_URL}/#spa` },
  };
  if (t.price) {
    const amount = t.price.replace(/[^\d.]/g, '');
    if (amount) service.offers = { '@type': 'Offer', price: amount, priceCurrency: 'INR', url };
  }
  const spa = { '@type': 'DaySpa', '@id': `${SITE_URL}/#spa`, name: SPA.name, url: `${SITE_URL}/`, telephone: SPA.telephone, address: SPA.address, openingHoursSpecification: SPA.openingHoursSpecification };
  if (GOOGLE_RATING) spa.aggregateRating = { '@type': 'AggregateRating', ratingValue: GOOGLE_RATING.rating, reviewCount: GOOGLE_RATING.count };

  const jsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      spa,
      service,
      { '@type': 'WebPage', '@id': `${url}#webpage`, url, name: title, description, inLanguage: 'en-IN', about: { '@id': `${url}#service` }, breadcrumb: { '@id': `${url}#breadcrumb` } },
      {
        '@type': 'BreadcrumbList',
        '@id': `${url}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
          { '@type': 'ListItem', position: 2, name: 'Treatments', item: `${SITE_URL}/specialization.html` },
          { '@type': 'ListItem', position: 3, name: t.h1, item: url },
        ],
      },
      { '@type': 'FAQPage', '@id': `${url}#faq`, mainEntity: faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) },
    ],
  };

  const stars = GOOGLE_RATING
    ? `<p class="tx-rating"><span class="tx-g" aria-hidden="true">G</span><span class="tx-stars" aria-hidden="true">★★★★★</span><strong>${GOOGLE_RATING.rating}</strong> on Google from ${GOOGLE_RATING.count} reviews</p>`
    : '';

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
  <meta property="og:image" content="${SITE_URL}/assets/img/${t.heroImage || t.image}">
  <meta name="twitter:card" content="summary_large_image">
  <meta name="twitter:title" content="${esc(title)}">
  <meta name="twitter:description" content="${esc(description)}">
  <meta name="twitter:image" content="${SITE_URL}/assets/img/${t.heroImage || t.image}">
  <link rel="icon" type="image/png" href="../assets/logo/raha-spa-color.png">
  <link rel="apple-touch-icon" href="../assets/logo/raha-spa-color.png">
  <script type="application/ld+json">
${JSON.stringify(jsonLd, null, 2)}
  </script>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Parisienne&family=Cinzel:wght@500;600;700&family=Cormorant+Garamond:wght@400;500;600&family=Poppins:wght@400;500;600&display=swap" rel="stylesheet">
  <link rel="stylesheet" href="../styles.css?v=20261213f">
</head>
<body class="content-page treatment-page">
  <div class="topbar"><p>Open daily: 10:00 AM – 11:00 PM</p><div><a href="tel:+917795839777">77958 39777</a><span></span><a href="../index.html">RAHA999 · 10% OFF</a></div></div>
  <header class="header">
    <a class="brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-logo" src="../assets/logo/raha-spa-logo-gold.png" alt="Raha Spa – Luxury Wellness Spa" width="660" height="220"></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="nav" id="main-nav" aria-label="Main navigation"><a href="../index.html">Home</a><a href="../specialization.html" aria-current="page">Services</a><a href="../profiles.html">Profiles</a><a href="../attention.html">About</a><a href="../venue.html">Location</a><a href="../direction.html">Contact</a></nav>
  </header>
  <main>
    <section class="tx-hero">
      <div class="tx-hero-media">${t.heroImage ? `<img src="../assets/img/${t.heroImage}" alt="${esc(t.heroImageAlt || t.imageAlt)}" fetchpriority="high">` : `<img src="../assets/img/${t.image}" alt="${esc(t.imageAlt)}"${imgStyle(t)} fetchpriority="high">`}</div>
      <div class="tx-hero-copy">
        <nav class="tx-crumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">/</span><a href="../specialization.html">Treatments</a><span aria-hidden="true">/</span><span aria-current="page">${esc(t.h1)}</span></nav>
        <h1>${esc(t.h1)}</h1>
        <p class="tx-tagline">${esc(t.tagline)}</p>
        <div class="tx-actions">
          <a class="tx-call" href="tel:+917795839777">${PHONE_ICON}<span>Call to reserve<small>+91 77958 39777</small></span></a>
          <a class="tx-wa" href="https://wa.me/917795839777?text=${waText}" target="_blank" rel="noopener">${WA_ICON}<span>WhatsApp us</span></a>
        </div>
        ${stars}
      </div>
    </section>
    <dl class="tx-facts">
      <div><dt>Session length</dt><dd>${esc(durationText)}</dd></div>
      <div><dt>Starting price</dt><dd>${esc(priceText)}</dd></div>
      <div><dt>Pressure</dt><dd>${esc(t.pressure)}</dd></div>
      <div><dt>Find us</dt><dd><a href="../venue.html">Bannerghatta Road, opposite IIMB Metro station</a></dd></div>
    </dl>
    <div class="tx-body">
      <p class="tx-quick"><strong>Quick answer.</strong> ${esc(quickAnswer)}</p>

      <section class="tx-section tx-intro">
        <p class="eyebrow dark">${esc(t.category)}</p>
        <h2>About ${esc(t.name.toLowerCase())} at Raha Spa</h2>
${t.intro.map((p) => `        <p>${esc(p)}</p>`).join('\n')}
      </section>

      <section class="tx-section">
        <h2>What to expect</h2>
        <ol class="tx-steps">
${t.expect.map(([h, p]) => `          <li><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('\n')}
        </ol>
      </section>

      <section class="tx-section">
        <h2>Good for</h2>
        <ul class="tx-goodfor">
${t.goodFor.map((g) => `          <li>${esc(g)}</li>`).join('\n')}
        </ul>
      </section>

      <section class="tx-section">
        <h2>Frequently asked questions</h2>
        <div class="faq-list tx-faq">
${faqs.map(([q, a]) => `          <details><summary>${esc(q)}</summary><p>${esc(a)}</p></details>`).join('\n')}
        </div>
      </section>

      <section class="tx-section">
        <h2>You may also like</h2>
        <div class="tx-related">
${related.map((r) => `          <a href="${r.slug}.html"><img src="../assets/img/${r.image}" alt="${esc(r.imageAlt)}"${imgStyle(r)} loading="lazy"><span>${esc(r.name)}<small>${esc(r.pressure)} pressure</small></span></a>`).join('\n')}
        </div>
      </section>

      <p class="tx-note">Spa services are for relaxation and personal care, not medical treatment. Please tell us about any health conditions, injuries or pregnancy before your session.</p>
    </div>
    <section class="page-cta"><p class="eyebrow">Open daily · 10 AM – 11 PM</p><h2>Ready to book your ${esc(t.name.toLowerCase())}?</h2><a class="button button-light" href="tel:+917795839777">Call 77958 39777</a></section>
  </main>
  <footer class="page-footer"><div><a class="brand footer-brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-logo" src="../assets/logo/raha-spa-logo-gold.png" alt="Raha Spa – Luxury Wellness Spa" width="660" height="220"></a><address>Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers,<br>Bannerghatta Road, Bilekahalli, Bengaluru 560076</address><a href="tel:+917795839777">77958 39777</a><a href="mailto:info@rahaspa.in">info@rahaspa.in</a></div><div><h2>Treatments</h2>${treatments.slice(0, 6).map((x) => `<a href="${x.slug}.html">${esc(x.name)}</a>`).join('')}</div><div class="page-footer-bottom"><span>© 2026 Raha Spa Bengaluru</span><a href="../specialization.html">All treatments</a><a href="../index.html">Return to home</a></div></footer>
  <script src="../pages.js"></script>
</body>
</html>
`;
}

for (const t of treatments) fs.writeFileSync(path.join(outDir, `${t.slug}.html`), page(t));
console.log(`Built ${treatments.length} treatment pages.`);

module.exports = { treatments };
