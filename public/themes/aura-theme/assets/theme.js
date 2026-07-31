// AURA Custom JavaScript

document.addEventListener('DOMContentLoaded', () => {
  // Reveal sections on scroll using Intersection Observer
  const revealOptions = {
    threshold: 0.05,
    rootMargin: '0px 0px -50px 0px'
  };

  const revealObserver = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        observer.unobserve(entry.target);
      }
    });
  }, revealOptions);

  document.querySelectorAll('.reveal-on-scroll').forEach(el => {
    revealObserver.observe(el);
  });

  // Parallax scroll effect for Hero Images
  const heroImg = document.querySelector('.hero-parallax-img');
  if (heroImg) {
    window.addEventListener('scroll', () => {
      const scrolled = window.pageYOffset;
      // Safeguard threshold
      if (scrolled < window.innerHeight) {
        heroImg.style.transform = `translateY(${scrolled * 0.12}px) scale(1.05)`;
      }
    }, { passive: true });
  }

  // Magnetic button calculations (optional custom effect from Stitch markup)
  document.querySelectorAll('.btn-magnetic').forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      btn.style.setProperty('--x', `${x}px`);
      btn.style.setProperty('--y', `${y}px`);
    });
  });

  // Mobile Menu Toggle
  const menuButton = document.getElementById('MobileMenuToggle');
  const mobileNav = document.getElementById('MobileNavDrawer');
  if (menuButton && mobileNav) {
    menuButton.addEventListener('click', () => {
      const isExpanded = menuButton.getAttribute('aria-expanded') === 'true';
      menuButton.setAttribute('aria-expanded', !isExpanded);
      mobileNav.classList.toggle('hidden');
      document.body.classList.toggle('overflow-hidden');
    });
  }
});
