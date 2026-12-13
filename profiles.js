// The Raha team. Original therapist photos live in Models-photos/.
const team = [
  {
    "key": "saloni",
    "name": "Saloni",
    "role": "Senior Therapist",
    "skills": [
      "Four Hands Massage",
      "Swedish Massage",
      "Aroma Massage"
    ],
    "photo": "Models-photos/Saloni/WhatsApp Image 2026-12-13 at 12.14.25 PM (2).jpeg",
    "photos": 11
  },
  {
    "key": "sneha",
    "name": "Sneha",
    "role": "Massage Specialist",
    "skills": [
      "Balinese Massage",
      "Lomi Lomi Massage",
      "Exotic Massage"
    ],
    "photo": "Models-photos/Sneha/WhatsApp Image 2026-12-13 at 12.14.25 PM (3).jpeg",
    "photos": 7
  },
  {
    "key": "dolly",
    "name": "Dolly",
    "role": "Signature Therapist",
    "skills": [
      "Raha Signature",
      "Couple Massage with Jacuzzi",
      "Red Wine Massage"
    ],
    "photo": "Models-photos/Dolly/Swathi.jpeg",
    "photos": 5
  },
  {
    "key": "kavya",
    "name": "Kavya",
    "role": "Body Care Therapist",
    "skills": [
      "Full Body Scrub Massage",
      "Detoxifying Massage",
      "Aroma Massage"
    ],
    "photo": "Models-photos/Kavya/WhatsApp Image 2026-12-13 at 12.14.33 PM (1).jpeg",
    "photos": 5
  },
  {
    "key": "lilly",
    "name": "Lilly",
    "role": "Relaxation Therapist",
    "skills": [
      "Relaxation Massage",
      "Aroma Therapy",
      "Swedish Massage"
    ],
    "photo": "Models-photos/lilly/WhatsApp Image 2026-12-13 at 12.14.21 PM (1).jpeg",
    "photos": 5
  },
  {
    "key": "naila",
    "name": "Naila",
    "role": "Spa Ritual Therapist",
    "skills": [
      "Jacuzzi Ritual",
      "Couple Massage",
      "Body Scrub"
    ],
    "photo": "Models-photos/Naila/Naila.jpeg",
    "photos": 4
  },
  {
    "key": "neha",
    "name": "Neha",
    "role": "Massage Therapist",
    "skills": [
      "Deep Tissue Massage",
      "Trigger Point Therapy",
      "Sports Massage"
    ],
    "photo": "Models-photos/Neha/WhatsApp Image 2026-12-13 at 12.14.35 PM (1).jpeg",
    "photos": 4
  },
  {
    "key": "sapna",
    "name": "Sapna",
    "role": "Wellness Therapist",
    "skills": [
      "Full Body Massage",
      "Aroma Massage",
      "Relaxation Therapy"
    ],
    "photo": "Models-photos/Sapna/WhatsApp Image 2026-12-13 at 12.14.33 PM (2).jpeg",
    "photos": 4
  },
  {
    "key": "pooja-singh",
    "name": "Pooja Singh",
    "role": "Spa Therapist",
    "skills": [
      "Exotic Massage",
      "Balinese Massage",
      "Red Wine Massage"
    ],
    "photo": "Models-photos/Pooja Singh/WhatsApp Image 2026-12-13 at 12.14.37 PM (1).jpeg",
    "photos": 3
  },
  {
    "key": "shruthi",
    "name": "Shruthi",
    "role": "Massage Therapist",
    "skills": [
      "Thai Massage",
      "Full Body Massage",
      "Foot Reflexology"
    ],
    "photo": "Models-photos/shruthi/Dolly.jpeg",
    "photos": 2
  }
];

const profileDirectory = document.querySelector('#profile-directory');
if (profileDirectory) {
  const cards = team.map((t, index) => {
    const number = String(index + 1).padStart(2, '0');
    return `<article class="directory-card flip-card" tabindex="0" aria-label="${t.name}, ${t.role}. Press Enter to flip.">
      <div class="flip-inner">
        <div class="flip-front">
          <img src="${t.photo}" alt="${t.name}, ${t.role.toLowerCase()} at Raha Spa" loading="lazy">
          <span class="flip-name">${t.name}</span>
          <span class="flip-count">${t.photos} photos</span>
          <span class="flip-hint" aria-hidden="true">↻</span>
        </div>
        <div class="flip-back">
          <div class="flip-details">
            <span class="flip-number">No. ${number}</span>
            <h3>${t.name}</h3>
            <p>${t.role}</p>
            <ul class="flip-skills">${t.skills.map((s) => `<li>${s}</li>`).join('')}</ul>
            <a href="direction.html">BOOK</a>
          </div>
          <div class="flip-pop" aria-hidden="true"><img src="${t.photo}" alt="" loading="lazy"></div>
        </div>
      </div>
    </article>`;
  });
  profileDirectory.innerHTML = cards.join('');

  // Tap / Enter flips a card (touch screens can't hover).
  profileDirectory.addEventListener('click', (event) => {
    if (event.target.closest('a') || !window.matchMedia('(hover: none)').matches) return;
    const card = event.target.closest('.flip-card');
    if (card) card.classList.toggle('is-flipped');
  });
  profileDirectory.addEventListener('keydown', (event) => {
    if ((event.key === 'Enter' || event.key === ' ') && event.target.classList.contains('flip-card')) {
      event.preventDefault();
      event.target.classList.toggle('is-flipped');
    }
  });
}
