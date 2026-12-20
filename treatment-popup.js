// Treatment popup: clicking a massage card opens its full details in a popup card
// instead of leaving the page. The details are read from the treatment's own page
// in /treatments, so there is only one copy of the text to keep up to date.
// If the page cannot be loaded (for example when index.html is opened straight
// from the disk), the link simply opens the full page as before.
(() => {
  const cache = new Map();
  let lastFocus = null;

  const modal = document.createElement('div');
  modal.className = 'txm';
  modal.hidden = true;
  modal.innerHTML = `
    <div class="txm-backdrop" data-txm-close></div>
    <div class="txm-card" role="dialog" aria-modal="true" aria-labelledby="txm-title" tabindex="-1">
      <button type="button" class="txm-close" data-txm-close aria-label="Close">&times;</button>
      <div class="txm-content"></div>
    </div>`;
  document.body.appendChild(modal);
  const card = modal.querySelector('.txm-card');
  const content = modal.querySelector('.txm-content');

  const treatmentHref = (el) => {
    if (el.closest('header, footer, nav, .page-footer, .site-footer')) return null;
    const link = el.closest('a[href*="treatments/"]');
    if (link) return link.getAttribute('href');
    const menuCard = el.closest('.menu-card');
    if (menuCard) {
      const inner = menuCard.querySelector('a[href*="treatments/"]');
      return inner ? inner.getAttribute('href') : null;
    }
    return null;
  };

  // Turn "../assets/x.jpg" from the treatment page into a path that works here.
  const fixUrls = (root, pageUrl) => {
    root.querySelectorAll('[src], [href]').forEach((node) => {
      ['src', 'href'].forEach((attr) => {
        const value = node.getAttribute(attr);
        if (!value || /^(https?:|tel:|mailto:|#|data:)/.test(value)) return;
        node.setAttribute(attr, new URL(value, pageUrl).href);
      });
    });
  };

  const pick = (doc, selector) => {
    const node = doc.querySelector(selector);
    return node ? node.cloneNode(true) : null;
  };

  const build = (html, pageUrl) => {
    const doc = new DOMParser().parseFromString(html, 'text/html');
    const title = doc.querySelector('h1');
    if (!title) throw new Error('No treatment content');
    fixUrls(doc.body, pageUrl);

    const wrap = document.createElement('div');
    const img = doc.querySelector('.tx-hero-media img');
    if (img) {
      const media = document.createElement('div');
      media.className = 'txm-media';
      const copy = img.cloneNode(true);
      copy.removeAttribute('fetchpriority');
      media.appendChild(copy);
      wrap.appendChild(media);
    }

    const body = document.createElement('div');
    body.className = 'txm-body';
    const h2 = document.createElement('h2');
    h2.id = 'txm-title';
    h2.textContent = title.textContent.replace(/\s+in (Bangalore|Bengaluru)$/i, '');
    body.appendChild(h2);

    const tagline = pick(doc, '.tx-tagline');
    if (tagline) { tagline.className = 'txm-tagline'; body.appendChild(tagline); }

    const facts = pick(doc, '.tx-facts');
    if (facts) {
      facts.className = 'txm-facts';
      facts.querySelectorAll('div').forEach((row) => { if (/find us/i.test(row.textContent)) row.remove(); });
      body.appendChild(facts);
    }

    const actions = pick(doc, '.tx-actions');
    if (actions) { actions.className = 'txm-actions'; body.appendChild(actions); }

    doc.querySelectorAll('.tx-body > .tx-section').forEach((section) => {
      if (section.querySelector('.tx-related')) return; // skip "You may also like"
      const copy = section.cloneNode(true);
      copy.className = 'txm-section';
      copy.querySelectorAll('.eyebrow').forEach((e) => e.remove());
      // Drop the FAQ about the address; it is shown elsewhere on the site.
      copy.querySelectorAll('details').forEach((d) => { if (/where is raha spa/i.test(d.textContent)) d.remove(); });
      copy.querySelectorAll('h2').forEach((h) => { const h3 = document.createElement('h3'); h3.textContent = h.textContent; h.replaceWith(h3); });
      copy.querySelectorAll('.tx-steps h3').forEach((h) => { const s = document.createElement('strong'); s.textContent = h.textContent; h.replaceWith(s); });
      body.appendChild(copy);
    });

    const note = pick(doc, '.tx-note');
    if (note) { note.className = 'txm-note'; body.appendChild(note); }

    const full = document.createElement('a');
    full.className = 'txm-full';
    full.href = pageUrl;
    full.innerHTML = 'Open full page <b>&rarr;</b>';
    body.appendChild(full);

    wrap.appendChild(body);
    return wrap.innerHTML;
  };

  const open = (html) => {
    lastFocus = document.activeElement;
    content.innerHTML = html;
    modal.hidden = false;
    document.documentElement.classList.add('txm-open');
    content.scrollTop = 0;
    card.scrollTop = 0;
    requestAnimationFrame(() => modal.classList.add('is-visible'));
    card.focus();
  };

  const close = () => {
    modal.classList.remove('is-visible');
    document.documentElement.classList.remove('txm-open');
    setTimeout(() => { modal.hidden = true; content.innerHTML = ''; }, 200);
    if (lastFocus) lastFocus.focus();
  };

  document.addEventListener('click', async (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (event.target.closest('[data-service], .txm')) return; // booking buttons keep their own behaviour
    const href = treatmentHref(event.target);
    if (!href) return;
    event.preventDefault();
    const pageUrl = new URL(href, location.href).href;
    try {
      if (!cache.has(pageUrl)) {
        const response = await fetch(pageUrl);
        if (!response.ok) throw new Error(response.status);
        cache.set(pageUrl, build(await response.text(), pageUrl));
      }
      open(cache.get(pageUrl));
    } catch (error) {
      location.href = pageUrl; // fall back to the full page
    }
  });

  modal.addEventListener('click', (event) => {
    if (event.target.closest('[data-txm-close]')) close();
  });

  document.addEventListener('keydown', (event) => {
    if (modal.hidden) return;
    if (event.key === 'Escape') { close(); return; }
    if (event.key === 'Tab') {
      const items = [...card.querySelectorAll('a[href], button, summary, [tabindex]:not([tabindex="-1"])')].filter((n) => n.offsetParent !== null);
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (event.shiftKey && (document.activeElement === first || document.activeElement === card)) { event.preventDefault(); last.focus(); }
      else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
    }
  });
})();
