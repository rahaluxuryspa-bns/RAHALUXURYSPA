const navigationLabels = {
  About: 'Attention',
  Services: 'Specialization',
  Location: 'Venue',
  Contact: 'Direction'
};

document.querySelectorAll('.nav a').forEach((link) => {
  if (navigationLabels[link.textContent.trim()]) {
    link.textContent = navigationLabels[link.textContent.trim()];
  }
});

const venueGrid = document.querySelector('.venue-directory');

if (venueGrid) {
  const venueCards = [...venueGrid.querySelectorAll('a')];
  const venueFilterButtons = [...document.querySelectorAll('[data-venue-filter]')];
  const venuePages = document.querySelector('[data-venue-pages]');
  const venuePrev = document.querySelector('[data-venue-prev]');
  const venueNext = document.querySelector('[data-venue-next]');
  const pageSize = venueCards.length; // show every area at once
  let venueFilter = 'all';
  let venuePage = 1;

  // Tag each card with its area group so CSS can colour-code it.
  venueCards.forEach((card) => {
    const label = card.querySelector('span').textContent.toLowerCase();
    card.dataset.group = ['premium', 'south', 'nearby'].find((group) => label.includes(group)) || 'nearby';
  });

  function visibleVenueCards() {
    if (venueFilter === 'all') return venueCards;
    return venueCards.filter((card) => card.querySelector('span').textContent.toLowerCase().includes(venueFilter));
  }

  function renderVenues() {
    const filteredCards = visibleVenueCards();
    const pageCount = Math.max(1, Math.ceil(filteredCards.length / pageSize));
    venuePage = Math.min(venuePage, pageCount);

    venueCards.forEach((card) => { card.hidden = true; });
    filteredCards.slice((venuePage - 1) * pageSize, venuePage * pageSize).forEach((card) => { card.hidden = false; });

    venuePages.innerHTML = '';
    for (let index = 1; index <= pageCount; index += 1) {
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = String(index);
      button.classList.toggle('is-active', index === venuePage);
      button.setAttribute('aria-label', `Venue page ${index}`);
      button.addEventListener('click', () => {
        venuePage = index;
        renderVenues();
      });
      venuePages.append(button);
    }

    venuePrev.disabled = venuePage === 1;
    venueNext.disabled = venuePage === pageCount;
  }

  venueFilterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      venueFilter = button.dataset.venueFilter;
      venuePage = 1;
      venueFilterButtons.forEach((item) => {
        const active = item === button;
        item.classList.toggle('is-active', active);
        item.setAttribute('aria-pressed', String(active));
      });
      renderVenues();
    });
  });

  venuePrev.addEventListener('click', () => {
    if (venuePage > 1) {
      venuePage -= 1;
      renderVenues();
    }
  });

  venueNext.addEventListener('click', () => {
    const pageCount = Math.max(1, Math.ceil(visibleVenueCards().length / pageSize));
    if (venuePage < pageCount) {
      venuePage += 1;
      renderVenues();
    }
  });

  renderVenues();
}

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

navigation.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

const serviceShowcase = document.querySelector('[data-service-showcase]');

if (serviceShowcase) {
  const showcaseMain = serviceShowcase.querySelector('.service-showcase-main');
  const showcaseImage = showcaseMain.querySelector('img');
  const showcaseLabel = serviceShowcase.querySelector('[data-service-label]');
  const leftPreview = serviceShowcase.querySelector('.service-preview-left img');
  const rightPreview = serviceShowcase.querySelector('.service-preview-right img');
  const showcaseButtons = [...serviceShowcase.querySelectorAll('[data-service-index]')];
  const pauseButton = serviceShowcase.querySelector('[data-service-pause]');
  const showcaseItems = [
    {
      src: 'assets/img/rose-petal-bath-luxury-spa-bengaluru.jpg',
      alt: 'A serene spa bath experience',
      label: 'Spa bath'
    },
    {
      src: 'assets/img/thai-herbal-compress-massage-bengaluru.jpg',
      alt: 'A restorative spa massage',
      label: 'Massage ritual'
    },
    {
      src: 'assets/img/foot-massage-therapy-closeup.jpg',
      alt: 'A relaxing foot massage',
      label: 'Foot ritual'
    }
  ];

  let currentServiceIndex = 0;
  let isPaused = false;
  let showcaseTimer;

  function showService(index) {
    currentServiceIndex = index;
    const item = showcaseItems[index];
    const leftItem = showcaseItems[(index - 1 + showcaseItems.length) % showcaseItems.length];
    const rightItem = showcaseItems[(index + 1) % showcaseItems.length];

    showcaseMain.classList.add('is-changing');
    window.setTimeout(() => {
      showcaseImage.src = item.src;
      showcaseImage.alt = item.alt;
      showcaseLabel.textContent = item.label;
      leftPreview.src = leftItem.src;
      rightPreview.src = rightItem.src;
      showcaseMain.classList.remove('is-changing');
    }, 120);

    showcaseButtons.forEach((button, buttonIndex) => {
      button.classList.toggle('is-active', buttonIndex === index);
    });
  }

  function restartShowcaseTimer() {
    window.clearInterval(showcaseTimer);
    if (!isPaused) {
      showcaseTimer = window.setInterval(() => {
        showService((currentServiceIndex + 1) % showcaseItems.length);
      }, 3500);
    }
  }

  showcaseButtons.forEach((button) => {
    const index = Number(button.dataset.serviceIndex);
    button.addEventListener('pointerenter', () => showService(index));
    button.addEventListener('focus', () => showService(index));
    button.addEventListener('click', () => {
      showService(index);
      restartShowcaseTimer();
    });
  });

  pauseButton.addEventListener('click', () => {
    isPaused = !isPaused;
    pauseButton.classList.toggle('is-paused', isPaused);
    pauseButton.setAttribute('aria-label', isPaused ? 'Play automatic showcase' : 'Pause automatic showcase');
    restartShowcaseTimer();
  });

  serviceShowcase.addEventListener('mouseenter', () => window.clearInterval(showcaseTimer));
  serviceShowcase.addEventListener('mouseleave', restartShowcaseTimer);
  serviceShowcase.addEventListener('focusin', () => window.clearInterval(showcaseTimer));
  serviceShowcase.addEventListener('focusout', (event) => {
    if (!serviceShowcase.contains(event.relatedTarget)) restartShowcaseTimer();
  });

  if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) restartShowcaseTimer();
}

const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const formData = new FormData(contactForm);
    const subject = `Raha Spa enquiry from ${formData.get('name').toString().trim()}`;
    const message = [
      'Hello Raha Spa,',
      '',
      `Name: ${formData.get('name').toString().trim()}`,
      `Phone: ${formData.get('phone').toString().trim()}`,
      `Email: ${formData.get('email').toString().trim()}`,
      `Interested in: ${formData.get('service').toString() || 'Not specified'}`,
      '',
      formData.get('message').toString().trim(),
    ].join('\n');
    const mailto = `mailto:info@rahaspa.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    document.querySelector('#contact-status').textContent = 'Your email app should open with this enquiry prepared. Please review and send it to contact Raha Spa.';
    window.location.href = mailto;
  });
}

// Therapist categories (services page): tap to open on phones / touch screens.
const categoryCards = [...document.querySelectorAll('.category-card')];
if (categoryCards.length) {
  const tapMode = window.matchMedia('(max-width: 760px), (hover: none)');
  const openCard = (card) => categoryCards.forEach((c) => c.classList.toggle('is-open', c === card));
  openCard(categoryCards[0]);
  categoryCards.forEach((card) => {
    card.addEventListener('click', (event) => {
      if (!tapMode.matches) return;
      if (!card.classList.contains('is-open')) {
        event.preventDefault(); // first tap opens the card instead of following the link
        openCard(card);
      }
    });
  });
}

// Area dropdown under "Venue" in the menu (nav-areas.js).
(() => {
  const me = document.currentScript;
  if (!me || document.querySelector('script[data-nav-areas]')) return;
  const s = document.createElement('script');
  s.src = new URL('nav-areas.js', me.src).href;
  s.dataset.navAreas = '';
  document.body.appendChild(s);
})();