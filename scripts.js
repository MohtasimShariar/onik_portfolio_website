// Mobile menu toggle
const burger = document.querySelector('.burger');
const drawer = document.getElementById('drawer');
burger.addEventListener('click', () => {
  const open = drawer.classList.toggle('open');
  burger.setAttribute('aria-expanded', open);
});

// Close drawer when a link is clicked (better UX)
drawer.querySelectorAll('a').forEach(a => {
  a.addEventListener('click', () => {
    drawer.classList.remove('open');
    burger.setAttribute('aria-expanded', 'false');
  });
});

// Reveal-on-scroll with IntersectionObserver
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

// Back-to-top button visibility
const topLink = document.querySelector('.top-link');
window.addEventListener('scroll', () => {
  topLink.style.display = window.scrollY > 600 ? 'block' : 'none';
});

// Current year in footer
document.getElementById('year').textContent = new Date().getFullYear();
