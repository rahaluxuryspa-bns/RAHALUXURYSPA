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
    const mailto = `mailto:rahaluxuryspa@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
    document.querySelector('#contact-status').textContent = 'Your email app should open with this enquiry prepared. Please review and send it to contact Raha Spa.';
    window.location.href = mailto;
  });
}
