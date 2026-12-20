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

const menuButton = document.querySelector('.menu-button');
const navigation = document.querySelector('.nav');
const bookingModal = document.querySelector('#booking-modal');
const bookingForm = document.querySelector('#booking-form');
const bookingStatus = document.querySelector('#booking-status');
const promoModal = document.querySelector('#promo-modal');

const scrollProgress = document.querySelector('.scroll-progress span');
let progressFrame = 0;

function updateScrollProgress() {
  if (progressFrame) return;
  progressFrame = window.requestAnimationFrame(() => {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
    scrollProgress.style.transform = `scaleX(${progress})`;
    progressFrame = 0;
  });
}

window.addEventListener('scroll', updateScrollProgress, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();

const revealTargets = document.querySelectorAll(
  '.intro, .services .section-heading, .service-card, .massage-menu, .experience-heading, .experience-story, .therapists .section-heading, .therapist-card, .booking-strip, .faq, .careers, .areas-served'
);

document.querySelectorAll('.experience-story').forEach((card) => {
  const image = card.querySelector('.experience-story-image');
  const photo = image.querySelector('img');
  const frame = image.querySelector('.experience-image-frame');
  const shade = image.querySelector('.experience-image-shade');
  const label = image.querySelector('.experience-image-label');
  const setHovered = (isHovered) => {
    frame.style.opacity = isHovered ? '1' : '0';
    frame.style.transform = isHovered ? 'scale(1)' : 'scale(.96)';
    shade.style.backgroundColor = isHovered ? 'rgba(3, 20, 16, .46)' : 'rgba(3, 20, 16, .12)';
    photo.style.transform = isHovered ? 'scale(1.06)' : 'scale(1)';
    label.style.opacity = isHovered ? '1' : '0';
  };

  card.addEventListener('pointerenter', () => setHovered(true));
  card.addEventListener('pointerleave', () => setHovered(false));
  card.addEventListener('focusin', () => setHovered(true));
  card.addEventListener('focusout', (event) => {
    if (!card.contains(event.relatedTarget)) setHovered(false);
  });
});

if ('IntersectionObserver' in window && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' });

  revealTargets.forEach((element) => {
    element.classList.add('scroll-reveal');
    revealObserver.observe(element);
  });
} else {
  revealTargets.forEach((element) => element.classList.add('is-visible'));
}

const carousel = document.querySelector('.spa-carousel');
const carouselTrack = carousel.querySelector('.spa-carousel-track');
const carouselSlides = [...carouselTrack.children];
const carouselDots = [...carousel.querySelectorAll('.spa-carousel-pagination button')];
const carouselLastClone = carouselSlides[carouselSlides.length - 1].cloneNode(true);
const carouselFirstClone = carouselSlides[0].cloneNode(true);
let carouselPosition = 1;
let carouselAnimating = false;
let carouselTimer = 0;
let carouselResetTimer = 0;
const reducedMotionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');

[carouselLastClone, carouselFirstClone].forEach((clone) => {
  clone.setAttribute('aria-hidden', 'true');
  clone.setAttribute('inert', '');
});
carouselLastClone.setAttribute('data-carousel-clone', 'last');
carouselFirstClone.setAttribute('data-carousel-clone', 'first');
carouselTrack.prepend(carouselLastClone);
carouselTrack.append(carouselFirstClone);
carouselTrack.style.transform = `translateX(${-carouselPosition * 100}%)`;

function syncCarouselState() {
  const activePosition = carouselPosition === 0
    ? carouselSlides.length - 1
    : carouselPosition === carouselSlides.length + 1
      ? 0
      : carouselPosition - 1;

  carouselSlides.forEach((slide, index) => {
    slide.setAttribute('aria-hidden', String(index !== activePosition));
  });
  carouselDots.forEach((dot, index) => {
    if (index === activePosition) dot.setAttribute('aria-current', 'true');
    else dot.removeAttribute('aria-current');
  });
}

syncCarouselState();

function stopCarouselTimer() {
  window.clearInterval(carouselTimer);
  carouselTimer = 0;
}

function updateCarouselTimer() {
  stopCarouselTimer();
  if (document.hidden || reducedMotionPreference.matches) return;
  carouselTimer = window.setInterval(() => moveCarousel(1), 3500);
}

function finishCarouselTransition() {
  window.clearTimeout(carouselResetTimer);
  if (carouselPosition === 0 || carouselPosition === carouselSlides.length + 1) {
    const normalizedPosition = carouselPosition === 0 ? carouselSlides.length : 1;
    carouselTrack.style.transition = 'none';
    carouselPosition = normalizedPosition;
    carouselTrack.style.transform = `translateX(${-carouselPosition * 100}%)`;
    carouselTrack.offsetHeight;
    carouselTrack.style.removeProperty('transition');
    syncCarouselState();
  }
  carouselAnimating = false;
}

function moveCarousel(direction, destination) {
  if (carouselAnimating) return;
  carouselAnimating = true;
  carouselPosition = destination ?? carouselPosition + direction;
  syncCarouselState();
  carouselTrack.style.transform = `translateX(${-carouselPosition * 100}%)`;
  window.clearTimeout(carouselResetTimer);
  carouselResetTimer = window.setTimeout(finishCarouselTransition, 850);
}

carouselTrack.addEventListener('transitionend', (event) => {
  if (event.target === carouselTrack && event.propertyName === 'transform') {
    finishCarouselTransition();
  }
});
carouselDots.forEach((dot, index) => {
  dot.addEventListener('click', () => moveCarousel(0, index + 1));
});
document.addEventListener('visibilitychange', updateCarouselTimer);
reducedMotionPreference.addEventListener('change', updateCarouselTimer);
updateCarouselTimer();

menuButton.addEventListener('click', () => {
  const isOpen = navigation.classList.toggle('open');
  menuButton.setAttribute('aria-expanded', String(isOpen));
});

document.querySelectorAll('.nav a').forEach((link) => {
  link.addEventListener('click', () => {
    navigation.classList.remove('open');
    menuButton.setAttribute('aria-expanded', 'false');
  });
});

document.querySelectorAll('[data-book]').forEach((button) => {
  button.addEventListener('click', () => bookingModal.showModal());
});

document.querySelector('.modal-close').addEventListener('click', () => {
  bookingModal.close();
});

bookingModal.addEventListener('click', (event) => {
  if (event.target === bookingModal) bookingModal.close();
});

bookingForm.addEventListener('submit', (event) => {
  event.preventDefault();
  const formData = new FormData(bookingForm);
  const name = formData.get('name').toString().trim();
  const phone = formData.get('phone').toString().trim();
  const email = formData.get('email').toString().trim();
  const service = formData.get('service').toString();
  const coupon = formData.get('coupon').toString().trim();
  const subject = `Appointment request from ${name}`;
  const body = [
    'Hello Raha Spa,',
    '',
    'I would like to request an appointment.',
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email}`,
    `Preferred service: ${service}`,
    `Coupon code: ${coupon || 'None'}`,
  ].join('\n');
  const mailto = `mailto:info@rahaspa.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  bookingStatus.textContent = 'Your email app should open with this request addressed to Raha Spa. Please review and send the email to complete your request.';
  window.location.href = mailto;
});

function showWelcomeOffer() {
  if (bookingModal.open || profileModal.open) {
    window.setTimeout(showWelcomeOffer, 1000);
    return;
  }
  promoModal.showModal();
}

window.setTimeout(showWelcomeOffer, 1800);

document.querySelector('[data-show-offer]').addEventListener('click', () => {
  if (!promoModal.open) promoModal.showModal();
});

document.querySelector('.promo-close').addEventListener('click', () => promoModal.close());
promoModal.addEventListener('click', (event) => {
  if (event.target === promoModal) promoModal.close();
});

document.querySelector('[data-claim-coupon]').addEventListener('click', () => {
  promoModal.close();
  bookingForm.querySelector('input[name="coupon"]').value = 'RAHA999';
  bookingModal.showModal();
  bookingForm.querySelector('input[name="name"]').focus();
});

const profileModal = document.querySelector('#profile-modal');
const profileGallery = document.querySelector('#profile-gallery');
const profileRole = document.querySelector('#profile-role');
const profileName = document.querySelector('#profile-name');
const profileIntro = document.querySelector('#profile-intro');
const profileSpecialties = document.querySelector('#profile-specialties');

const profiles = {
  saloni: {
    role: 'Senior Therapist', name: 'Saloni',
    intro: 'Saloni provides attentive, well-balanced treatments with a calm approach and a focus on comfort.',
    specialties: ['Four Hands Massage', 'Swedish Massage', 'Aromatherapy', 'Relaxation Care'],
    photos: [
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.25 PM (2).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.24 PM (2).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.25 PM (1).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.24 PM (1).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.23 PM.jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.22 PM (3).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.22 PM.jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.23 PM (1).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.23 PM (2).jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.24 PM.jpeg',
      'Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.25 PM.jpeg'
    ]
  },
  sneha: {
    role: 'Massage Specialist', name: 'Sneha',
    intro: 'Sneha uses fluid, restorative techniques to ease tension and create a deeply relaxing session.',
    specialties: ['Balinese Massage', 'Lomi Lomi Massage', 'Exotic Massage', 'Stress Relief'],
    photos: [
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.25 PM (3).jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.26 PM.jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.27 PM.jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.28 PM.jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.29 PM.jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.31 PM.jpeg',
      'Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.32 PM.jpeg'
    ]
  },
  dolly: {
    role: 'Signature Therapist', name: 'Dolly',
    intro: 'Dolly offers thoughtful, reassuring bodywork with an unhurried approach to relaxation.',
    specialties: ['Raha Signature', 'Couple Massage', 'Red Wine Massage', 'Jacuzzi Ritual'],
    photos: [
      'Models-photos/Dolly/Suchi.jpeg',
      'Models-photos/Dolly/Suchi1.jpeg',
      'Models-photos/Dolly/Swathi.jpeg',
      'Models-photos/Dolly/Swathi1.jpeg',
      'Models-photos/Dolly/Swathi12.jpeg'
    ]
  },
  kavya: {
    role: 'Body Care Therapist', name: 'Kavya',
    intro: 'Kavya focuses on rejuvenating body care, gentle pressure and personalised comfort.',
    specialties: ['Full Body Scrub', 'Detox Massage', 'Aromatherapy', 'Body Rituals'],
    photos: [
      'Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.33 PM (1).jpeg',
      'Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.33 PM.jpeg',
      'Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.34 PM.jpeg',
      'Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.36 PM.jpeg',
      'Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.38 PM.jpeg'
    ]
  },
  lilly: {
    role: 'Relaxation Therapist', name: 'Lilly',
    intro: 'Lilly offers soothing, unhurried care designed to help guests settle into complete relaxation.',
    specialties: ['Relaxation Massage', 'Aromatherapy', 'Swedish Massage', 'Stress Recovery'],
    photos: [
      'Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.21 PM (1).jpeg',
      'Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.21 PM (2).jpeg',
      'Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.21 PM.jpeg',
      'Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.22 PM (1).jpeg',
      'Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.22 PM (2).jpeg'
    ]
  },
  naila: {
    role: 'Spa Ritual Therapist', name: 'Naila',
    intro: 'Naila blends restorative touch with a reassuring approach for jacuzzi and body ritual experiences.',
    specialties: ['Jacuzzi Ritual', 'Couple Massage', 'Body Scrub', 'Relaxation Care'],
    photos: [
      'Models-photos/Naila/Naila.jpeg',
      'Models-photos/Naila/Naila1.jpeg',
      'Models-photos/Naila/Naila2.jpeg',
      'Models-photos/Naila/Naila4.jpeg'
    ]
  },
  neha: {
    role: 'Massage Therapist', name: 'Neha',
    intro: 'Neha combines careful technique with focused pressure to support tired muscles and everyday recovery.',
    specialties: ['Deep Tissue', 'Trigger Point', 'Sports Massage', 'Muscle Relief'],
    photos: [
      'Models-photos/Neha/WhatsApp Image 2026-12-13 at 12.14.35 PM (1).jpeg',
      'Models-photos/Neha/WhatsApp Image 2026-12-13 at 12.14.35 PM (2).jpeg',
      'Models-photos/Neha/WhatsApp Image 2026-12-13 at 12.14.35 PM.jpeg',
      'Models-photos/Neha/WhatsApp Image 2026-12-13 at 12.14.36 PM (1).jpeg'
    ]
  },
  sapna: {
    role: 'Wellness Therapist', name: 'Sapna',
    intro: 'Sapna brings a warm, reassuring approach to full-body wellness and relaxation rituals.',
    specialties: ['Full Body Massage', 'Aromatherapy', 'Relaxation Therapy', 'Wellness Care'],
    photos: [
      'Models-photos/Sapna/WhatsApp Image 2026-12-13 at 12.14.33 PM (2).jpeg',
      'Models-photos/Sapna/WhatsApp Image 2026-12-13 at 12.14.34 PM (1).jpeg',
      'Models-photos/Sapna/WhatsApp Image 2026-12-13 at 12.14.34 PM (2).jpeg',
      'Models-photos/Sapna/WhatsApp Image 2026-12-13 at 12.14.34 PM (3).jpeg'
    ]
  },
  'pooja-singh': {
    role: 'Spa Therapist', name: 'Pooja Singh',
    intro: 'Pooja Singh provides attentive spa care with soothing touch and a focus on comfort.',
    specialties: ['Exotic Massage', 'Balinese Massage', 'Red Wine Massage', 'Spa Rituals'],
    photos: [
      'Models-photos/Pooja Singh/WhatsApp Image 2026-12-13 at 12.14.37 PM (1).jpeg',
      'Models-photos/Pooja Singh/WhatsApp Image 2026-12-13 at 12.14.37 PM (2).jpeg',
      'Models-photos/Pooja Singh/WhatsApp Image 2026-12-13 at 12.14.37 PM.jpeg'
    ]
  },
  shruthi: {
    role: 'Massage Therapist', name: 'Shruthi',
    intro: 'Shruthi offers thoughtful full-body care and relaxing techniques tailored to each guest.',
    specialties: ['Thai Massage', 'Full Body Massage', 'Foot Reflexology', 'Relaxation'],
    photos: [
      'Models-photos/shruthi/Dolly.jpeg',
      'Models-photos/shruthi/Sweety.jpeg'
    ]
  },
  swathi: {
    role: 'Senior Therapist', name: 'Swathi',
    intro: 'Swathi creates a calm, attentive experience with thoughtful pressure, clear communication and a focus on long-lasting muscle relief.',
    specialties: ['Deep Tissue', 'Swedish Massage', 'Aromatherapy', 'Stress Recovery'],
    photos: ['Models-photos/Swathi.jpeg', 'Models-photos/Swathi1.jpeg', 'Models-photos/Swathi12.jpeg']
  },
  suchi: {
    role: 'Massage Specialist', name: 'Suchi',
    intro: 'Suchi specializes in releasing tension through intuitive, balanced bodywork. Each session is adapted to comfort, sensitivity and personal wellness needs.',
    specialties: ['Full Body Massage', 'Back & Neck Care', 'Relaxation Therapy', 'Foot Rituals'],
    photos: ['Models-photos/Suchi.jpeg', 'Models-photos/Suchi1.jpeg', 'Models-photos/Sweety.jpeg']
  },
  naila: {
    role: 'Wellness Therapist', name: 'Naila',
    intro: 'Naila blends restorative touch with a reassuring approach, helping guests unwind while addressing tired muscles and everyday strain.',
    specialties: ['Aromatherapy', 'Swedish Massage', 'Couples Spa', 'Relaxation Care'],
    photos: ['assets/img/naila-jacuzzi-portrait.jpg', 'Models-photos/Naila1.jpeg', 'Models-photos/Naila2.jpeg', 'Models-photos/Naila4.jpeg']
  },
  dolly: {
    role: 'Relaxation Therapist', name: 'Dolly',
    intro: 'Dolly offers gentle, unhurried treatments designed to quiet the senses and make each guest feel settled, respected and completely at ease.',
    specialties: ['Classic Relaxation', 'Jacuzzi Rituals', 'Couples Care', 'Foot Reflexology'],
    photos: ['Models-photos/Dolly.jpeg', 'Models-photos/Sweety.jpeg', 'Models-photos/Naila4.jpeg']
  },
  sweety: {
    role: 'Body Care Therapist', name: 'Sweety',
    intro: 'Sweety brings focused, nurturing care to rejuvenating body rituals, with a warm approach and attention to the areas where tension is held.',
    specialties: ['Body Massage', 'Deep Relaxation', 'Foot Care', 'Wellness Rituals'],
    photos: ['Models-photos/Sweety.jpeg', 'Models-photos/Suchi1.jpeg', 'Models-photos/Naila1.jpeg']
  }
};

function openProfile(profileKey) {
  const profile = profiles[profileKey];
  if (!profile) return;
  profileRole.textContent = profile.role;
  profileName.textContent = profile.name;
  profileIntro.textContent = profile.intro;
  profileSpecialties.innerHTML = profile.specialties.map((item) => `<li>${item}</li>`).join('');
  profileGallery.innerHTML = profile.photos.map((photo, index) => `<img src="${photo}" alt="${profile.name} ${index === 0 ? 'portrait' : 'therapy profile'}">`).join('');
  profileModal.dataset.profile = profile.name;
  profileModal.showModal();
}

document.querySelectorAll('[data-profile]').forEach((card) => {
  card.addEventListener('click', () => openProfile(card.dataset.profile));
  card.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      openProfile(card.dataset.profile);
    }
  });
});

document.querySelector('.profile-close').addEventListener('click', () => profileModal.close());
profileModal.addEventListener('click', (event) => {
  if (event.target === profileModal) profileModal.close();
});

document.querySelector('#profile-book').addEventListener('click', () => {
  profileModal.close();
  bookingModal.showModal();
  const nameField = bookingForm.querySelector('input[name="name"]');
  nameField?.focus();
});

document.querySelectorAll('[data-service]').forEach((button) => {
  button.addEventListener('click', () => {
    const select = bookingForm.querySelector('select');
    const option = Array.from(select.options).find((item) => item.value === button.dataset.service || item.textContent === button.dataset.service);
    if (option) select.value = option.value;
    bookingModal.showModal();
  });
});

// Area dropdown under "Venue" in the menu (nav-areas.js).
(() => {
  const me = document.currentScript;
  if (!me || document.querySelector('script[data-nav-areas]')) return;
  const s = document.createElement('script');
  s.src = new URL('nav-areas.js', me.src).href;
  s.dataset.navAreas = '';
  document.body.appendChild(s);
})();