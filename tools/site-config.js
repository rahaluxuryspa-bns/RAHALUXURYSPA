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

// "Bangalore" in the keywords becomes nearby area, road or landmark names, one per keyword.
// Main and treatment pages use the areas around the spa; each area page uses
// its own neighbours (the nearby list in tools/location-areas.js).
const SPA_NEARBY = ['Bilekahalli', 'Vega City Mall', 'JP Nagar', 'Jayadeva Hospital', 'Arekere', 'Royal Meenakshi Mall'];

// Area pages also swap "Bannerghatta" / "Bannerghatta road" for the area name.
// The three landmark keywords (IIMB Metro, Fortis, Apollo) stay as they are,
// because those landmarks really are on Bannerghatta Road.
// Roads and landmarks read "near X"; areas read "in X".
const isLandmark = (name) => /road|mall|hospital|signal|circle|lake|board|city|park|temple|bazaar|feet/i.test(name);

const keywordsFor = (areaName = null, nearby = SPA_NEARBY) => {
  let n = 0;
  const next = () => nearby[n++ % nearby.length];
  return KEYWORDS.split(', ').map((k) => {
    if (areaName && !/IIMB|fortis|apollo/i.test(k)) k = k.replace(/bannerghatta( road)?/i, areaName);
    if (/^Bangalore massage centres in /i.test(k)) { const p = next(); return `massage centres ${isLandmark(p) ? 'near' : 'in'} ${p}`; }
    if (!/Bangalore/.test(k)) return k;
    const p = next();
    return isLandmark(p) ? k.replace(/\bin Bangalore/, `near ${p}`) : k.replace(/Bangalore/, p);
  }).join(', ');
};

module.exports = { SITE_URL, SPA, KEYWORDS, keywordsFor };
