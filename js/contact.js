// Contact form — no backend. On submit it checks the fields, then opens the
// visitor's own email app (mailto:) with a message to info@kidtrack.dev that
// already contains their name, email and message. Nothing is sent from this
// page: the visitor still presses Send in their email app, and the note shown
// afterwards says exactly that.
const KT_CONTACT_TO = 'info@kidtrack.dev';
const KT_EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function ktContactText(key, fallback) {
  const c = (typeof KT_I18N !== 'undefined' && KT_I18N.dict && KT_I18N.dict.contact) || {};
  return c[key] || fallback;
}

document.addEventListener('DOMContentLoaded', () => {
  const form = document.getElementById('contactForm');
  const ready = document.getElementById('contactSuccess');
  if (!form) return;
  const name = document.getElementById('cfName');
  const email = document.getElementById('cfEmail');
  const message = document.getElementById('cfMessage');

  // Clear a field's error as soon as the visitor edits it.
  [name, email, message].forEach((field) => field.addEventListener('input', () => field.setCustomValidity('')));

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const required = ktContactText('errRequired', 'Please fill in this field.');
    [name, email, message].forEach((field) => field.setCustomValidity(field.value.trim() ? '' : required));
    if (email.value.trim() && !KT_EMAIL_RE.test(email.value.trim())) {
      email.setCustomValidity(ktContactText('errEmail', 'Please enter a valid email address.'));
    }
    if (!form.checkValidity()) { form.reportValidity(); return; }

    const n = name.value.trim();
    const m = email.value.trim();
    const subject = `${ktContactText('mailSubject', 'KidTrack website message from')} ${n}`;
    const body = `${ktContactText('mailName', 'Name')}: ${n}\n`
      + `${ktContactText('mailEmail', 'Email')}: ${m}\n\n`
      + `${ktContactText('mailMessage', 'Message')}:\n${message.value.trim()}`;
    window.location.href = `mailto:${KT_CONTACT_TO}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

    // The form keeps its contents, in case no email app is set up.
    ready.classList.add('show');
    ready.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });
});
