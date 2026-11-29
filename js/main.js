// KidTrack — shared page interactions (mobile nav, scroll-reveal, active
// nav link, current year). Independent of i18n.js and demo.js.

function ktInitNavToggle() {
  const toggle = document.querySelector('.nav-toggle');
  const links = document.querySelector('.nav-links');
  if (!toggle || !links) return;
  toggle.addEventListener('click', () => {
    const isOpen = links.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
  });
  links.querySelectorAll('a').forEach((a) => a.addEventListener('click', () => links.classList.remove('open')));
}

function ktInitActiveNav() {
  const here = document.body.dataset.page;
  if (!here) return;
  document.querySelectorAll(`.nav-links a[data-page="${here}"]`).forEach((a) => a.classList.add('active'));
}

function ktInitScrollReveal() {
  const items = document.querySelectorAll('.reveal');
  if (!items.length) return;
  if (!('IntersectionObserver' in window)) { items.forEach((el) => el.classList.add('in')); return; }
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add('in'); observer.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}

function ktInitYear() {
  document.querySelectorAll('[data-year]').forEach((el) => { el.textContent = new Date().getFullYear(); });
}

document.addEventListener('DOMContentLoaded', () => {
  ktInitNavToggle();
  ktInitActiveNav();
  ktInitScrollReveal();
  ktInitYear();
});
