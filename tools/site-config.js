// Shared settings for the build scripts in /tools.
//
// SITE_URL: change this ONE line when the real domain is ready, then run:
//   node tools/build-seo.js
// (that also rebuilds the location pages and the sitemap).
const SITE_URL = 'https://www.rahaspa.in';

const SPA = {
  name: 'Raha Spa Bengaluru',
  telephone: '+91-7795839777',
  email: 'info@rahaspa.in',
  bookingUrl: 'https://wa.me/917795839777?text=Hello%20Raha%20Spa%2C%20I%27d%20like%20to%20book%20a%20visit.',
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

// Meta keywords: the same list on every page (home page wording).
const KEYWORDS = 'Body Massage in Bannerghatta, body massage centre in Bangalore, Female to Male Body Massage in Bangalore, massage parlour in Bangalore, body massage near me, Female to Male spa near me, Jacuzzi spa near me, Body massage spa near me, Massage spa near me Bannerghatta road, Sports spa near me, Body massage in Bangalore, massage spa in Bangalore, Bangalore massage centres in bannerghatta road, Massage spa bannerghatta road, Massage near me, Body massage near me, Massage near bannerghatta road IIMB Metro station, Massage spa near fortis hospital bannerghatta road, Massage spa near Apollo hospital bannerghatta road, Aroma massage spa, Swedish massage, Loomi loomi massage, Sports Massage, red wine massage, oil massage, Deep tissue massage, hot stone massage, Trigger point massage';

// Area pages: "Bannerghatta" / "Bannerghatta road" becomes the area name.
// The three landmark keywords (IIMB Metro, Fortis, Apollo) stay as they are,
// because those landmarks really are on Bannerghatta Road.
const areaKeywords = (areaName) => KEYWORDS.split(', ')
  .map((k) => (/IIMB|fortis|apollo/i.test(k) ? k : k.replace(/bannerghatta( road)?/i, areaName)))
  .join(', ');

module.exports = { SITE_URL, SPA, KEYWORDS, areaKeywords };
