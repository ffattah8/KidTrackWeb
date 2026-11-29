// Contact form — client-side validation only. Explicitly does NOT send
// anything anywhere (no backend is connected): on submit, it just shows a
// clearly-labeled "demo only" success note. See contact.formNote in the
// locale files for the user-facing disclosure.
document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const success = document.getElementById('contactSuccess');
  if (!form) return;
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    if (!form.checkValidity()) { form.reportValidity(); return; }
    success.classList.add('show');
    form.reset();
    success.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
