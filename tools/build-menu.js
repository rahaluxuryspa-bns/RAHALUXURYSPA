// Writes the treatment menu into index.html and specialization.html from
// tools/menu-data.js + tools/treatments-data.js. Run via:  node tools/build-seo.js
//
// Generated regions sit between marker comments, e.g.
//   <!-- menu:home:start --> ... <!-- menu:home:end -->
// Edit the data files, not the HTML between the markers.

const fs = require('fs');
const path = require('path');
const { treatments } = require('./treatments-data');
const { SIGNATURE, MENU_GROUPS } = require('./menu-data');

const root = path.join(__dirname, '..');
const esc = (value) => String(value)
  .replace(/&(?!\s)/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const bySlug = Object.fromEntries(treatments.map((t) => [t.slug, t]));
const get = (slug) => {
  if (!bySlug[slug]) throw new Error(`tools/menu-data.js: unknown treatment slug "${slug}"`);
  return bySlug[slug];
};

const shortName = (t) => t.short || t.name.replace(/ Massage$/, '');
const bookingName = (t) => t.short && t.slug === SIGNATURE ? t.short : t.name;
const isTile = (t) => t.image.startsWith('menu/');
// Menu photos have their caption at the bottom left: keep that corner in view.
const imgPos = (t) => t.imagePos || (isTile(t) ? 'left bottom' : '');
const imgStyle = (t) => (imgPos(t) ? ` style="object-position: ${imgPos(t)}"` : '');
const priceTag = (t) => (t.price ? `<p class="menu-price"><span>Price</span><b>${esc(t.price)}</b></p>` : '');
const count = (n) => `${n} treatment${n === 1 ? '' : 's'}`;

const groupsFor = (where) => MENU_GROUPS
  .map((g) => ({ ...g, items: (where === 'home' ? g.slugs : [...g.slugs, ...g.servicesOnly]).map(get) }))
  .filter((g) => g.items.length);

const heading = (g) => `        <div class="menu-group-heading tone-${g.tone}"><span class="menu-group-num">${g.num}</span><h3>${esc(g.title)}</h3><span class="menu-group-count">${count(g.items.length)}</span></div>`;

function homeCard(t, g) {
  // Home page cards use the keyword alt text (homeAlt) when one is set
  t = { ...t, imageAlt: t.homeAlt || t.imageAlt };
  const meta = [t.duration, `${t.pressure} pressure`].filter(Boolean).map((m) => `<span>${esc(m)}</span>`).join('');
  return `        <article class="service-card menu-card tone-${g.tone}${isTile(t) ? ' has-tile' : ''}">
          <div class="card-image"><img loading="lazy" src="assets/img/${t.image}" alt="${esc(t.imageAlt)}"${imgStyle(t)}><span class="card-arrow">↗</span><span class="card-hover-label">Explore this ritual <b>↗</b></span></div>
          <div class="service-info"><p class="menu-card-cat">${g.num} · ${esc(g.title)}</p><h3><a href="treatments/${t.slug}.html">${esc(t.name)}</a></h3>${priceTag(t)}<p>${esc(t.intro[0])}</p><div class="service-meta">${meta}</div><button type="button" class="service-link" data-service="${esc(bookingName(t))}">Book this ritual <b>↗</b></button></div>
        </article>`;
}

function servicesCard(t, label, tone, extraClass = '') {
  return `        <article class="treatment-card menu-card tone-${tone}${isTile(t) ? ' has-tile' : ''}${extraClass}" data-category="massage"><img loading="lazy" src="assets/img/${t.image}" alt="${esc(t.imageAlt)}"${imgStyle(t)}><div><span>${esc(label)}</span><h3><a href="treatments/${t.slug}.html">${esc(t.name)}</a></h3>${priceTag(t)}<p>${esc(t.intro[0])}</p><a href="treatments/${t.slug}.html">View details <b>→</b></a></div></article>`;
}

function replaceRegion(html, name, body, file) {
  const re = new RegExp(`(<!-- ${name}:start -->)[\\s\\S]*?(\\s*<!-- ${name}:end -->)`);
  if (!re.test(html)) throw new Error(`${file}: markers for "${name}" not found`);
  return html.replace(re, `$1\n${body}$2`);
}

// ---- Home page ----
const homeGroups = groupsFor('home');
const homeItems = homeGroups.flatMap((g) => g.items);
let index = fs.readFileSync(path.join(root, 'index.html'), 'utf8');
index = replaceRegion(index, 'menu:home', homeGroups.map((g) => [heading(g), ...g.items.map((t) => homeCard(t, g))].join('\n')).join('\n'), 'index.html');
index = replaceRegion(index, 'menu:buttons', homeItems.map((t) => `            <button type="button" data-service="${esc(bookingName(t))}">${esc(shortName(t))}</button>`).join('\n'), 'index.html');
const allGrouped = [get(SIGNATURE), ...groupsFor('services').flatMap((g) => g.items)];
index = replaceRegion(index, 'menu:options', [...allGrouped.map((t) => `          <option>${esc(bookingName(t))}</option>`), '          <option>Not sure yet: please advise</option>'].join('\n'), 'index.html');
fs.writeFileSync(path.join(root, 'index.html'), index);

// ---- Services page ----
const serviceGroups = groupsFor('services');
const sig = get(SIGNATURE);
const sigBlock = [
  '        <div class="menu-group-heading tone-gold"><span class="menu-group-num">★</span><h3>RAHA Signature</h3><span class="menu-group-count">Only at Raha</span></div>',
  servicesCard(sig, 'RAHA SIGNATURE', 'rose', ' signature-wide'),
].join('\n');
let services = fs.readFileSync(path.join(root, 'specialization.html'), 'utf8');
services = replaceRegion(services, 'menu:services', [sigBlock, ...serviceGroups.map((g) => [heading(g), ...g.items.map((t) => servicesCard(t, `${g.num} · ${g.title.toUpperCase()}`, g.tone))].join('\n'))].join('\n'), 'specialization.html');
services = services.replace(/(<div><strong>)\d+(<\/strong><span>Spa treatments<\/span>)/, `$1${allGrouped.length}$2`);
fs.writeFileSync(path.join(root, 'specialization.html'), services);

console.log(`Menu built: ${homeItems.length} treatments on the home page, ${allGrouped.length} on the services page.`);

// Menu order, for structured data and other builders.
module.exports = { menuTreatments: allGrouped };
