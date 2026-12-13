// The treatment menu: which treatments appear, in which group and in what order.
// After editing, run:  node tools/build-seo.js
//
// - `slugs` appear on the home page AND the services page, in this order.
// - `servicesOnly` appear on the services page only (after `slugs`).
// - Every slug must exist in tools/treatments-data.js.
// - tone: rose | plum | teal | terracotta | gold (the group's accent colour).
//
// To add a new massage: add it to tools/treatments-data.js (copy an existing
// entry), put its photo in assets/img/menu/, then add its slug to a group here.

const SIGNATURE = 'raha-signature-four-hand-massage-milk-bath';

const MENU_GROUPS = [
  {
    num: '01',
    title: 'Classic Massage',
    tone: 'plum',
    slugs: [
      'swedish-massage-bangalore',
      'aromatherapy-massage-bangalore',
      'deep-tissue-massage-bangalore',
      'thai-stretch-massage-bangalore',
      'balinese-massage-bangalore',
      'lomi-lomi-massage-bangalore',
    ],
    servicesOnly: [],
  },
  {
    num: '02',
    title: 'Speciality Massage',
    tone: 'rose',
    slugs: [
      'detox-massage-bangalore',
      'red-wine-massage-bangalore',
      'trigger-point-massage-bangalore',
      'exotic-massage-bangalore',
      'sports-massage-bangalore',
    ],
    servicesOnly: [
      'hot-stone-massage-bangalore',
      'candle-therapy-massage-bangalore',
    ],
  },
  {
    num: '03',
    title: 'Four Hands & Couples',
    tone: 'teal',
    slugs: [
      'four-hands-massage-bangalore',
      'couples-spa-bangalore',
      'couple-massage-jacuzzi-bangalore',
    ],
    servicesOnly: [],
  },
  {
    num: '04',
    title: 'Body Rituals',
    tone: 'terracotta',
    slugs: [
      'full-body-scrub-massage-bangalore',
    ],
    servicesOnly: [
      'scrub-combo-body-scrub-bangalore',
      'arabian-hammam-bangalore',
      'foot-reflexology-bangalore',
    ],
  },
  {
    num: '05',
    title: 'Water Rituals',
    tone: 'teal',
    slugs: [],
    servicesOnly: [
      'jacuzzi-spa-bangalore',
    ],
  },
];

module.exports = { SIGNATURE, MENU_GROUPS };
