// Adds an area list dropdown under "Venue" in the main menu, on every page.
// Loaded by pages.js and script.js. Keep the list in step with tools/location-areas.js.
(() => {
  const AREAS = [
    { group: 'Nearby', items: [
      ['Bilekahalli', 'bilekahalli'], ['IIM Bangalore', 'iim-bangalore'], ['Bannerghatta Road', 'bannerghatta-road'],
      ['JP Nagar', 'jp-nagar'], ['Arekere', 'arekere'], ['Hulimavu', 'hulimavu'], ['Gottigere', 'gottigere'],
      ['Akshaya Nagar', 'akshaya-nagar'], ['Begur', 'begur'], ['Bommanahalli', 'bommanahalli'],
    ] },
    { group: 'South Bengaluru', items: [
      ['Vijaya Bank Layout', 'vijaya-bank-layout'], ['Devarachikkanahalli', 'devarachikkanahalli'], ['Doddakallasandra', 'doddakallasandra'],
      ['Kumaraswamy Layout', 'kumaraswamy-layout'], ['Uttarahalli', 'uttarahalli'], ['BTM Layout', 'btm-layout'],
      ['Banashankari', 'banashankari'], ['Basavanagudi', 'basavanagudi'],
    ] },
    { group: 'Premium neighbourhoods', items: [
      ['Jayanagar', 'jayanagar'], ['HSR Layout', 'hsr-layout'], ['Koramangala', 'koramangala'], ['Indiranagar', 'indiranagar'],
      ['Sarjapur Road', 'sarjapur-road'], ['Richmond Town', 'richmond-town'], ['Lavelle Road', 'lavelle-road'],
    ] },
  ];
  window.RAHA_AREAS = AREAS;

  const nav = document.querySelector('.nav');
  const venue = nav && nav.querySelector('a[href$="venue.html"]');
  if (!venue || venue.closest('.nav-drop')) return;

  // Styles live next to this script.
  const here = document.currentScript ? document.currentScript.src : '';
  if (here && !document.querySelector('link[data-nav-areas]')) {
    const css = document.createElement('link');
    css.rel = 'stylesheet';
    css.href = new URL('nav-areas.css', here).href;
    css.dataset.navAreas = '';
    document.head.appendChild(css);
  }

  const base = venue.getAttribute('href').replace(/venue\.html$/, '');
  const current = location.pathname.split('/').pop();

  const wrap = document.createElement('div');
  wrap.className = 'nav-drop';
  venue.replaceWith(wrap);
  wrap.appendChild(venue);

  const toggle = document.createElement('button');
  toggle.type = 'button';
  toggle.className = 'nav-drop-toggle';
  toggle.setAttribute('aria-expanded', 'false');
  toggle.setAttribute('aria-controls', 'nav-areas-panel');
  toggle.innerHTML = '<span class="sr-only">Show areas</span><svg viewBox="0 0 12 8" aria-hidden="true"><path d="M1 1.5l5 5 5-5" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/></svg>';
  wrap.appendChild(toggle);

  const panel = document.createElement('div');
  panel.className = 'nav-drop-panel';
  panel.id = 'nav-areas-panel';
  panel.innerHTML = AREAS.map((g) => `
    <div class="nav-drop-group">
      <p>${g.group}</p>
      ${g.items.map(([name, slug]) => `<a href="${base}locations/${slug}.html"${current === `${slug}.html` ? ' aria-current="page"' : ''}>${name}</a>`).join('')}
    </div>`).join('') + `<a class="nav-drop-all" href="${base}venue.html">All locations &rarr;</a>`;
  wrap.appendChild(panel);

  const setOpen = (open) => {
    wrap.classList.toggle('is-open', open);
    toggle.setAttribute('aria-expanded', String(open));
  };
  toggle.addEventListener('click', (event) => {
    event.stopPropagation();
    setOpen(!wrap.classList.contains('is-open'));
  });
  document.addEventListener('click', (event) => { if (!wrap.contains(event.target)) setOpen(false); });
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && wrap.classList.contains('is-open')) { setOpen(false); toggle.focus(); }
  });
  // Desktop: open on hover as well.
  const desktop = window.matchMedia('(min-width: 901px) and (hover: hover)');
  wrap.addEventListener('mouseenter', () => { if (desktop.matches) setOpen(true); });
  wrap.addEventListener('mouseleave', () => { if (desktop.matches) setOpen(false); });
})();
