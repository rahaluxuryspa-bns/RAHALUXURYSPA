// Image alt text = the site's meta keywords (see KEYWORDS in tools/site-config.js).
//
// Each image file gets one keyword below. The keyword is then adapted per page
// exactly like the meta keywords: on area pages "Bannerghatta" becomes the area
// name, and "Bangalore" becomes a nearby area, road or landmark.
// When the same image appears twice on one page, a list gives the 1st, 2nd... use.
//
// Left alone: therapist photos (they keep the therapist's name), logos, the
// hiring poster and decorative images with an empty alt.
//
// Run automatically by tools/build-seo.js.

const fs = require('fs');
const path = require('path');
const vm = require('vm');
const { KEYWORDS, keywordsFor } = require('./site-config');

const IMAGE_KEYWORD = {
  'raha-reception-buddha-welcome.jpg': 'Massage spa bannerghatta road',
  'thai-herbal-compress-massage-bengaluru.jpg': ['Body Massage in Bannerghatta', 'Body massage in Bangalore'],
  'rose-petal-bath-luxury-spa-bengaluru.jpg': ['Jacuzzi spa near me', 'Massage spa near me Bannerghatta road'],
  'aromatherapy-candles-towels-spa.jpg': 'massage parlour in Bangalore',
  'jacuzzi-bubble-bath-spa-bengaluru.jpg': 'Body massage spa near me',
  'raha-spa-reception-bannerghatta-road.jpg': 'Massage near bannerghatta road IIMB Metro station',
  'raha-luxury-spa-buddha-poster.jpg': 'Bangalore massage centres in bannerghatta road',
  'raha-signature-four-hand-massage-jacuzzi.jpg': 'body massage centre in Bangalore',
  'swedish-massage-shoulder-strokes.jpg': 'Swedish massage',
  'aroma-massage-raha-spa.jpg': 'Aroma massage spa',
  'deep-tissue-massage-back-pressure.jpg': 'Deep tissue massage',
  'balinese-massage-raha-spa.jpg': 'Massage near me',
  'lomi-lomi-massage-flowing-strokes.jpg': 'Loomi loomi massage',
  'detoxifying-massage-raha-spa.jpg': 'oil massage',
  'red-wine-massage-raha-spa.jpg': 'red wine massage',
  'trigger-point-massage-pressure-tool.jpg': 'Trigger point massage',
  'exotic-massage-raha-spa.jpg': 'Body massage near me',
  'back-massage-spa-bannerghatta-road.jpg': 'Sports Massage',
  'four-hands-massage-raha-spa.jpg': 'Massage spa near Apollo hospital bannerghatta road',
  'couple-massage-raha-spa.jpg': 'Female to Male Body Massage in Bangalore',
  'couple-jacuzzi-massage-raha-spa.jpg': 'Female to Male spa near me',
  'full-body-scrub-bowls-raha-spa.jpg': 'Massage spa near fortis hospital bannerghatta road',
  'four-hands-massage-jacuzzi-raha-spa.jpg': ['Massage spa near Apollo hospital bannerghatta road', 'Sports spa near me'],
  'faq-spa-still-life-towels-oil-stones.jpg': 'hot stone massage',
  // Images that are not on the home page
  'spa-therapist-preparing-treatment.jpg': 'massage spa in Bangalore',
  'hot-stone-massage-basalt-stones-oil-bengaluru.jpg': 'hot stone massage',
  'foot-massage-reflexology-bengaluru.jpg': 'body massage near me',
  'foot-massage-therapy-closeup.jpg': 'Massage near me',
  'luxury-spa-room-interior.jpg': 'Massage spa near me Bannerghatta road',
  'couples-spa-treatment-bengaluru.jpg': 'Female to Male Body Massage in Bangalore',
};

// On area pages the main (hero) photo names the area: "Body Massage in <area>".
const AREA_PAGE_OVERRIDES = {
  'jacuzzi-bubble-bath-spa-bengaluru.jpg': 'Body Massage in Bannerghatta',
  'aromatherapy-candles-towels-spa.jpg': 'Body Massage in Bannerghatta',
};

const THERAPIST = /\b(Naila|Saloni|Sneha|Dolly|Lilly|Neha|Sapna|Pooja|Shruthi)\b/i;
const base = KEYWORDS.split(', ');

function applyAltKeywords(html, pageKeywords, overrides = {}) {
  const list = pageKeywords.split(', ');
  const seen = {};
  return html.replace(/<img\b[^>]*>/g, (tag) => {
    const src = (tag.match(/\bsrc="([^"]*)"/) || [])[1] || '';
    const alt = (tag.match(/\balt="([^"]*)"/) || [])[1];
    const file = src.split('?')[0].split('/').pop();
    const entry = overrides[file] || IMAGE_KEYWORD[file];
    if (!entry || alt === undefined || alt === '' || THERAPIST.test(alt) || /Models-photos/.test(src)) return tag;
    const options = Array.isArray(entry) ? entry : [entry];
    const keyword = options[Math.min(seen[file] = (seen[file] || 0) + 1, options.length) - 1];
    const i = base.indexOf(keyword);
    if (i < 0) throw new Error(`alt keyword not in KEYWORDS: ${keyword}`);
    return tag.replace(/\balt="[^"]*"/, `alt="${list[i]}"`);
  });
}

function run(root) {
  const source = fs.readFileSync(path.join(root, 'tools', 'location-areas.js'), 'utf8');
  const areas = vm.runInNewContext(`${source}\nlocationAreas;`);
  const files = [
    ...fs.readdirSync(root).filter((f) => f.endsWith('.html')),
    ...fs.readdirSync(path.join(root, 'treatments')).filter((f) => f.endsWith('.html')).map((f) => `treatments/${f}`),
  ];
  for (const file of files) {
    const full = path.join(root, file);
    fs.writeFileSync(full, applyAltKeywords(fs.readFileSync(full, 'utf8'), keywordsFor()));
  }
  for (const area of areas) {
    const full = path.join(root, 'locations', `${area.slug}.html`);
    fs.writeFileSync(full, applyAltKeywords(fs.readFileSync(full, 'utf8'), keywordsFor(area.name, area.nearby), AREA_PAGE_OVERRIDES));
  }
  console.log(`Alt keywords applied to ${files.length + areas.length} pages.`);
}

module.exports = { run, applyAltKeywords };
