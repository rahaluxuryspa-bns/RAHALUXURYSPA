const profileImages = [
  'assets/img/naila-jacuzzi-portrait.jpg',
  'Models-photos/Swathi.jpeg',
  'Models-photos/Suchi.jpeg',
  'Models-photos/Dolly.jpeg',
  'Models-photos/Sweety.jpeg',
];

const profileDirectory = document.querySelector('#profile-directory');
if (profileDirectory) {
  const cards = Array.from({ length: 30 }, (_, index) => {
    const number = String(index + 1).padStart(2, '0');
    const image = profileImages[index % profileImages.length];
    return `<article class="directory-card flip-card" tabindex="0" aria-label="Therapist ${number}, sample profile. Press Enter to flip.">
      <div class="flip-inner">
        <div class="flip-front">
          <img src="${image}" alt="Sample therapist photograph placeholder" loading="lazy">
          <span class="flip-name">Therapist ${number}</span>
          <span class="flip-hint" aria-hidden="true">↻</span>
        </div>
        <div class="flip-back">
          <div class="flip-details">
            <span class="flip-number">Sample · No. ${number}</span>
            <h3>Therapist ${number}</h3>
            <p>Wellness Therapist</p>
            <ul class="flip-skills"><li>Swedish</li><li>Deep tissue</li><li>Aromatherapy</li></ul>
            <a href="contact.html">BOOK</a>
          </div>
          <div class="flip-pop" aria-hidden="true"><img src="${image}" alt="" loading="lazy"></div>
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
