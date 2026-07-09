// Mobile nav toggle
const navToggle = document.querySelector('.nav-toggle');
const navMenu = document.getElementById('nav-menu');
navToggle.addEventListener('click', function() {
  const open = navMenu.classList.toggle('open');
  navToggle.setAttribute('aria-expanded', open ? 'true' : 'false');
});
// Close mobile nav on link click (for single-page navigation)
navMenu.addEventListener('click', (e) => {
  if (e.target.tagName === 'A' && navMenu.classList.contains('open')) {
    navMenu.classList.remove('open');
    navToggle.setAttribute('aria-expanded','false');
  }
});
// Smooth scroll for anchor links
const internalLinks = document.querySelectorAll('a[href^="#"]');
for (const link of internalLinks) {
  link.addEventListener('click', function(e) {
    const targetId = this.getAttribute('href').slice(1);
    if (targetId !== '' && document.getElementById(targetId)) {
      e.preventDefault();
      document.getElementById(targetId).scrollIntoView({behavior:'smooth'});
    }
  });
}
// Contact form dummy handler
const contactForm = document.querySelector('.contact-form');
contactForm.addEventListener('submit', function(e) {
  e.preventDefault();
  alert('Danke für deine Anfrage! Wir melden uns schnellstmöglich.');
  contactForm.reset();
});
