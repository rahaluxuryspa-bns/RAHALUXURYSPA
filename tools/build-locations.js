// Builds the static neighbourhood pages in /locations from tools/location-areas.js.
// Search engines see the full page content without needing JavaScript.
//
// Usage (from the project folder):  node tools/build-locations.js
// Re-run it whenever you edit tools/location-areas.js or the template below.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { SITE_URL, SPA } = require('./site-config');

const root = path.join(__dirname, '..');
const source = fs.readFileSync(path.join(__dirname, 'location-areas.js'), 'utf8');
const locationAreas = vm.runInNewContext(`${source}\nlocationAreas;`);

const esc = (value) => String(value)
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const groupLabel = { Nearby: 'Nearby', 'South Bengaluru': 'South Bengaluru', 'Premium neighbourhoods': 'Premium neighbourhood' };

function page(area) {
  const pins = area.pinCodes.join(', ');
  const plural = area.pinCodes.length > 1 ? 's' : '';
  const url = `${SITE_URL}/locations/${area.slug}.html`;
  const title = `Spa & Massage near ${area.name}, Bengaluru | Raha Spa`;
  const description = `Spa near ${area.name}, Bengaluru? Raha Spa offers massage, jacuzzi, foot rituals & couples spa at SRK Towers, Bannerghatta Road, Bilekahalli. Open daily 10 AM–11 PM.`;
  const heroImage = area.group === 'Nearby' ? 'aromatherapy-candles-towels-spa.jpg' : 'jacuzzi-bubble-bath-spa-bengaluru.jpg';
  const directions = `https://www.google.com/maps/dir/?api=1&origin=${encodeURIComponent(`${area.name}, Bengaluru`)}&destination=${encodeURIComponent('SRK Towers, Bannerghatta Road, Bilekahalli, Bengaluru, near IIM Bangalore')}`;

  const related = locationAreas
    .filter((other) => other.slug !== area.slug && other.group === area.group)
    .slice(0, 6);

  const faqs = [
    [`Is there a Raha Spa branch in ${area.name}?`, `Raha Spa has one Bengaluru location: ${SPA.addressLine}. Guests from ${area.name} visit us there.`],
    [`What are Raha Spa's opening hours?`, 'We are open every day from 10:00 AM to 11:00 PM. Please call ahead to confirm therapist availability.'],
    [`How do I book a spa appointment from ${area.name}?`, 'Call or WhatsApp us on 77958 39777, or send an enquiry through our contact page. Our team will confirm your time.'],
    ['Which spa treatments can I ask about?', 'Massage and body care, foot rituals, jacuzzi and warm-bath experiences, and couples spa. Ask us to confirm the current menu.'],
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
          { '@type': 'ListItem', position: 2, name: 'Locations', item: `${SITE_URL}/location.html` },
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
  <link rel="stylesheet" href="../styles.css">
</head>
<body class="content-page location-detail-page" data-area="${area.slug}">
  <div class="topbar"><p>Open daily: 10:00 AM – 11:00 PM</p><div><a href="tel:+917795839777">77958 39777</a><span></span><a href="../index.html">RAHA999 · 10% OFF</a></div></div>
  <header class="header">
    <a class="brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-emblem" src="../assets/logo/raha-emblem-gold.png" alt="" width="46" height="46"><span class="brand-script">Raha</span><span class="brand-spa"><b>SPA</b><small>LUXURY WELLNESS</small><small>JACUZZI VIP ROOM</small><span class="brand-kannada" lang="kn">ರಹಾ ಸ್ಪಾ</span></span></a>
    <button class="menu-button" type="button" aria-expanded="false" aria-controls="main-nav"><span></span><span></span><span class="sr-only">Open menu</span></button>
    <nav class="nav" id="main-nav" aria-label="Main navigation"><a href="../index.html">Home</a><a href="../about.html">About</a><a href="../profiles.html">Profiles</a><a href="../services.html">Services</a><a href="../location.html" aria-current="page">Location</a><a href="../contact.html">Contact</a></nav>
  </header>
  <main id="location-area-page">
    <section class="page-hero area-page-hero">
      <img src="../assets/img/${heroImage}" alt="A calm spa setting at Raha Spa Bengaluru, near ${esc(area.name)}" fetchpriority="high">
      <div class="page-hero-shade"></div>
      <div class="page-hero-copy">
        <p class="eyebrow">${esc(groupLabel[area.group] || area.group)} · Raha Spa Bengaluru</p>
        <h1>A spa near ${esc(area.name)}.</h1>
        <p>Massage, foot rituals, jacuzzi and couples spa at our Bilekahalli spa on Bannerghatta Road, near IIM Bangalore.</p>
      </div>
    </section>
    <nav class="breadcrumbs" aria-label="Breadcrumb"><a href="../index.html">Home</a><span aria-hidden="true">›</span><a href="../location.html">Locations</a><span aria-hidden="true">›</span><span aria-current="page">Spa near ${esc(area.name)}</span></nav>
    <section class="page-section area-page-content">
      <div class="area-story">
        <div>
          <p class="eyebrow dark">Your neighbourhood guide</p>
          <h2>Spa near ${esc(area.name)}, Bengaluru.</h2>
          <p>${esc(area.intro)}</p>
          <p>${esc(area.note)}</p>
          <p class="area-pin-codes"><strong>Common PIN code${plural} for ${esc(area.name)}:</strong> ${esc(pins)}. PIN boundaries can vary by street; Raha Spa is at Bilekahalli PIN 560076.</p>
          <p class="area-one-location">Raha Spa has one Bengaluru location: ${esc(SPA.addressLine)}.</p>
          <div class="location-actions">
            <a class="button button-dark" href="${esc(directions)}" target="_blank" rel="noopener">Get directions from ${esc(area.name)}</a>
            <a href="tel:+917795839777">Call 77958 39777</a>
          </div>
        </div>
        <img src="../assets/img/spa-therapist-preparing-treatment.jpg" alt="A Raha Spa therapist preparing for a massage treatment" loading="lazy">
      </div>
      <div class="area-services">
        <p class="eyebrow dark">At Raha Spa</p>
        <h2>Spa treatments for guests from ${esc(area.name)}.</h2>
        <div><a href="../services.html">Massage &amp; body care <span>Explore services ↗</span></a><a href="../treatments/foot-reflexology-bangalore.html">Foot massage <span>Explore services ↗</span></a><a href="../treatments/jacuzzi-spa-bangalore.html">Jacuzzi &amp; warm bath <span>Explore services ↗</span></a><a href="../treatments/couples-spa-bangalore.html">Couples spa <span>Explore services ↗</span></a></div>
        <p>Experiences and availability may vary. Contact us to confirm the current menu and timings.</p>
      </div>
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
        <a href="../location.html">All locations →</a>
      </div>
    </section>
    <section class="page-cta"><p class="eyebrow">One spa · Bilekahalli</p><h2>Ready to plan your Raha Spa visit?</h2><a class="button button-light" href="../contact.html">Contact Raha Spa</a></section>
  </main>
  <footer class="page-footer"><div><a class="brand footer-brand" href="../index.html" aria-label="Raha Spa home"><img class="brand-emblem" src="../assets/logo/raha-emblem-gold.png" alt="" width="46" height="46"><span class="brand-script">Raha</span><span class="brand-spa"><b>SPA</b><small>LUXURY WELLNESS</small><small>JACUZZI VIP ROOM</small><span class="brand-kannada" lang="kn">ರಹಾ ಸ್ಪಾ</span></span></a><address>Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers,<br>Bannerghatta Road, Bilekahalli, Bengaluru 560076</address><a href="tel:+917795839777">77958 39777</a><a href="mailto:rahaluxuryspa@gmail.com">rahaluxuryspa@gmail.com</a></div><div><h2>Explore Raha</h2><a href="../about.html">About the spa</a><a href="../profiles.html">Therapist profiles</a><a href="../services.html">Spa services</a><a href="../location.html">All locations</a><a href="../contact.html">Contact us</a></div><div class="page-footer-bottom"><span>© 2026 Raha Spa Bengaluru</span><a href="../location.html">All neighbourhood guides</a><a href="../index.html">Return to home</a></div></footer>
  <script src="../pages.js"></script>
</body>
</html>
`;
}

for (const area of locationAreas) {
  fs.writeFileSync(path.join(root, 'locations', `${area.slug}.html`), page(area));
}
console.log(`Built ${locationAreas.length} location pages.`);
