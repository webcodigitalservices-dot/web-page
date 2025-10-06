// Wait for DOM
document.addEventListener('DOMContentLoaded', function() {
  // smooth scroll to contact form when CTA clicked
  document.querySelector('.cta-btn').addEventListener('click', function(e) {
    e.preventDefault();
    document.querySelector('#contact').scrollIntoView({ behavior: 'smooth' });
  });

  // Toggle privacy & terms
  const togglePrivacy = document.getElementById('togglePrivacy');
  const toggleTerms = document.getElementById('toggleTerms');
  const privacyContent = document.getElementById('privacyContent');
  const termsContent = document.getElementById('termsContent');

  togglePrivacy.addEventListener('click', function(e) {
    e.preventDefault();
    privacyContent.style.display = (privacyContent.style.display === 'block') ? 'none' : 'block';
    termsContent.style.display = 'none';
  });
  toggleTerms.addEventListener('click', function(e) {
    e.preventDefault();
    termsContent.style.display = (termsContent.style.display === 'block') ? 'none' : 'block';
    privacyContent.style.display = 'none';
  });

  // Fade‐in sections on scroll
  const sections = document.querySelectorAll('section');
  const revealOnScroll = function() {
    const triggerBottom = window.innerHeight * 0.8;
    sections.forEach(sec => {
      const secTop = sec.getBoundingClientRect().top;
      if (secTop < triggerBottom) {
        sec.classList.add('visible');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // initial
});