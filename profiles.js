const profileImages = [
  'Models-photos/Naila.jpeg',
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
    return `<article class="directory-card">
      <img src="${image}" alt="Sample therapist photograph placeholder" loading="lazy">
      <div><span>Sample profile · ${number}</span><h3>Therapist ${number}</h3><p>Profile details coming soon</p></div>
    </article>`;
  });
  profileDirectory.innerHTML = cards.join('');
}
