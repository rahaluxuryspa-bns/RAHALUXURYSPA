// Shared settings for the build scripts in /tools.
//
// SITE_URL: change this ONE line when the real domain is ready, then run:
//   node tools/build-seo.js
// (that also rebuilds the location pages and the sitemap).
const SITE_URL = 'https://rahaluxuryspa-bns.github.io/RAHALUXURYSPA';

const SPA = {
  name: 'Raha Spa Bengaluru',
  telephone: '+91-7795839777',
  email: 'rahaluxuryspa@gmail.com',
  addressLine: 'Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers, Bannerghatta Road, Krishnaraju Layout, Amadolbhavi Nagar, Bilekahalli, Bengaluru, Karnataka 560076',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Above Vishal Mart, 3rd Floor, No. 448/388, SRK Towers, Bannerghatta Road, Krishnaraju Layout, Amadolbhavi Nagar, Bilekahalli',
    addressLocality: 'Bengaluru',
    addressRegion: 'Karnataka',
    postalCode: '560076',
    addressCountry: 'IN',
  },
  // Add the exact pin from Google Maps (right-click the spa > copy coordinates), e.g.
  // geo: { '@type': 'GeoCoordinates', latitude: 12.89, longitude: 77.60 },
  geo: undefined,
  openingHoursSpecification: [{
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '10:00',
    closes: '23:00',
  }],
};

module.exports = { SITE_URL, SPA };
