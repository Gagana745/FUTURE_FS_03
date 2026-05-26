const menuToggle = document.querySelector('.menu-toggle');
const siteNav = document.getElementById('siteNav');
const contactForm = document.getElementById('contactForm');
const formFeedback = document.getElementById('formFeedback');
const darkBtn = document.getElementById('darkMode') || document.getElementById('darkmode');

darkBtn?.addEventListener('click', () => {
  document.body.classList.toggle('dark');
});

menuToggle?.addEventListener('click', () => {
  siteNav.classList.toggle('active');
});

contactForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const name = contactForm.name.value.trim();
  const email = contactForm.email.value.trim();
  const message = contactForm.message.value.trim();

  if (!name || !email) {
    formFeedback.textContent = 'Please enter your name and email.';
    formFeedback.style.color = '#c45f33';
    return;
  }

  formFeedback.textContent = 'Thanks for reaching out! I will respond within 24 hours.';
  formFeedback.style.color = '#17682f';
  contactForm.reset();
});
