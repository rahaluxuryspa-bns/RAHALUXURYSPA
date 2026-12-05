const currentArea = locationAreas.find((area) => area.slug === document.body.dataset.area);
const areaPage = document.querySelector('#location-area-page');

if (currentArea && areaPage) {
  const codes = currentArea.pinCodes.join(' and ');
  const title = `Spa near ${currentArea.name}, Bengaluru | Raha Spa`;
  const description =
    `Looking for a spa near ${currentArea.name}, Bengaluru? Common area PIN code${currentArea.pinCodes.length > 1 ? 's' : ''}: ${codes}. Visit Raha Spa at SRK Towers, Bilekahalli 560076.`;
  document.title = title;
  document.querySelector('meta[name="description"]').content = description;
  document.querySelector('meta[property="og:title"]')?.setAttribute('content', title);
  document.querySelector('meta[property="og:description"]')?.setAttribute('content', description);
  document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title);
  document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', description);

  const structuredData = document.createElement('script');
  structuredData.type = 'application/ld+json';
  structuredData.textContent = JSON.stringify({
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: title,
    description,
    about: {
      '@type': 'Place',
      name: `${currentArea.name}, Bengaluru`,
      address: {
        '@type': 'PostalAddress',
        addressLocality: currentArea.name,
        addressRegion: 'Karnataka',
        addressCountry: 'IN',
      },
      additionalProperty: {
        '@type': 'PropertyValue',
        name: 'Common PIN codes',
        value: currentArea.pinCodes.join(', '),
      },
    },
    mentions: {
      '@type': 'DaySpa',
      name: 'Raha Spa Bengaluru',
      telephone: '+917795839777',
      email: 'rahaluxuryspa@gmail.com',
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers, Bannerghatta Road, Krishnaraju Layout, Amadolbhavi Nagar',
        addressLocality: 'Bilekahalli, Bengaluru',
        addressRegion: 'Karnataka',
        postalCode: '560076',
        addressCountry: 'IN',
      },
    },
  });
  document.head.append(structuredData);

  const routeOrigin = encodeURIComponent(`${currentArea.name}, Bengaluru`);
  const routeDestination = encodeURIComponent('SRK Towers, Bannerghatta Road, Bilekahalli, Bengaluru, near IIM Bangalore');
  const directionUrl = `https://www.google.com/maps/dir/?api=1&origin=${routeOrigin}&destination=${routeDestination}`;
  const image = currentArea.group === 'Nearby'
    ? '../assets/spa/reed-diffuser-candles-towels-scent-relaxation.jpg'
    : '../assets/spa/woman-relaxing-bath-with-bubbles.jpg';
  const profiles = [
    { number: '01', image: '../Models-photos/Naila.jpeg' },
    { number: '02', image: '../Models-photos/Swathi.jpeg' },
    { number: '03', image: '../Models-photos/Suchi.jpeg' },
  ];

  areaPage.innerHTML = `
    <section class="page-hero area-page-hero">
      <img src="${image}" alt="A calm spa setting at Raha Spa Bengaluru">
      <div class="page-hero-shade"></div>
      <div class="page-hero-copy">
        <p class="eyebrow">${currentArea.group} · Raha Spa Bengaluru</p>
        <h1>A spa near ${currentArea.name}.</h1>
        <p>Find your way to a thoughtful wellness visit at our Bilekahalli spa, near IIM Bangalore.</p>
      </div>
    </section>
    <section class="page-section area-page-content">
      <div class="area-story">
        <div>
          <p class="eyebrow dark">Your neighbourhood guide</p>
            <h2>Spa near ${currentArea.name}, Bengaluru.</h2>
          <p>${currentArea.intro}</p>
          <p>${currentArea.note}</p>
            <p class="area-pin-codes"><strong>Common PIN code${currentArea.pinCodes.length > 1 ? 's' : ''} for ${currentArea.name}:</strong> ${currentArea.pinCodes.join(', ')}. PIN boundaries can vary by street; Raha Spa is at Bilekahalli PIN 560076.</p>
          <p class="area-one-location">Raha Spa has one Bengaluru location: Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers, Bannerghatta Road, Krishnaraju Layout, Amadolbhavi Nagar, Bilekahalli, Bengaluru, Karnataka 560076.</p>
          <div class="location-actions">
            <a class="button button-dark" href="${directionUrl}" target="_blank" rel="noopener">Get directions from ${currentArea.name}</a>
            <a href="tel:+917795839777">Call 77958 39777</a>
          </div>
        </div>
        <img src="../assets/spa/front-view-woman-working-spa.jpg" alt="A therapist preparing for a spa treatment" loading="lazy">
      </div>
      <div class="area-services">
        <p class="eyebrow dark">At Raha Spa</p>
        <h2>Experiences to ask us about.</h2>
        <div><a href="../services.html">Massage &amp; body care <span>Explore services ↗</span></a><a href="../services.html#foot-rituals">Foot massage <span>Explore services ↗</span></a><a href="../services.html#water-rituals">Jacuzzi &amp; warm bath <span>Explore services ↗</span></a><a href="../services.html#shared-rituals">Couples spa <span>Explore services ↗</span></a></div>
        <p>Experiences and availability may vary. Contact us to confirm the current menu and timings.</p>
      </div>
    </section>
    <section class="page-section area-profiles">
      <div class="page-section-heading"><p class="eyebrow dark">A familiar face for your visit</p><h2>Sample therapist profiles.</h2><p>These are sample profile cards using existing spa photos. They are not area-specific staff assignments; visit the profile directory for current team information.</p></div>
      <div class="location-profile-cards area-profile-cards">${profiles.map((profile) => `<a href="../profiles.html"><img src="${profile.image}" alt="Sample therapist portrait ${profile.number}" loading="lazy"><span>Sample profile ${profile.number}<small>View profile directory ↗</small></span></a>`).join('')}</div>
      <p class="sample-disclaimer">Sample imagery is repeated across area pages. Therapist photographs and details should be confirmed and approved before being presented as current staff profiles.</p>
    </section>
    <section class="page-cta"><p class="eyebrow">One spa · Bilekahalli</p><h2>Ready to plan your Raha Spa visit?</h2><a class="button button-light" href="../contact.html">Contact Raha Spa</a></section>
  `;
}
