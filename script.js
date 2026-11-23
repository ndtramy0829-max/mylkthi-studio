// Mobile menu
const toggle = document.querySelector('.nav-toggle');
const links = document.getElementById('nav-links');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('open');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a =>
  a.addEventListener('click', () => {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  })
);

// Reveal on scroll
const observer = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      e.target.classList.add('visible');
      observer.unobserve(e.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll('.reveal').forEach(el => observer.observe(el));

// Inquiry form: sends each inquiry straight to the studio inbox through Web3Forms
// (https://web3forms.com, free). The access key is public by design: it can only send
// to the inbox it was created for. Until a key is set, the form falls back to opening
// the visitor's email app.
const INQUIRY_EMAIL = 'mylkthi.studio@gmail.com';
const WEB3FORMS_KEY = '1254a619-cda9-4259-a773-b05d0c83b57b'; // paste the access key Web3Forms emails you
const form = document.getElementById('inquiry-form');

// Package field: only shown for hotel room setups (packages don't apply outdoors).
const PACKAGE_OPTIONS = { silver: 'Silver — $250', gold: 'Gold — $350', diamond: 'Diamond — $550' };
const pkgParam = new URLSearchParams(location.search).get('package');
let pendingPackage = PACKAGE_OPTIONS[pkgParam] || null; // from packages.html, e.g. ?package=gold

function syncPackageField() {
  const field = form.querySelector('.pkg-field');
  const select = form.elements.package;
  const isHotel = !!form.elements.occasion.selectedOptions[0]?.hasAttribute('data-hotel');
  field.hidden = !isHotel;
  select.disabled = !isHotel; // disabled fields are left out of the email
  if (isHotel && pendingPackage) {
    select.value = pendingPackage;
    pendingPackage = null;
  }
}

if (form) {
  if (pkgParam === 'custom') form.elements.occasion.value = 'Outdoor marriage proposal';
  form.elements.occasion.addEventListener('change', syncPackageField);
  syncPackageField();
}

function inquiryEmail(d) {
  const subject = `New inquiry: ${d.occasion} — ${d.name}`;
  const body = [
    `Name: ${d.name}`,
    `Contact: ${d.contact}`,
    `Occasion: ${d.occasion}`,
    ...(d.package ? [`Package: ${d.package}`] : []),
    `Date: ${d.date || 'Not decided'}`,
    `Location: ${d.location || 'Not decided'}`,
    '',
    d.message || '',
  ].join('\n');
  return { subject, body };
}

function setStatus(type, text) {
  const el = form.querySelector('.form-status');
  el.className = `form-status ${type}`;
  el.textContent = text;
}

form?.addEventListener('submit', async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(form));
  if (d.botcheck) return; // honeypot: real visitors never see or fill this field
  const { subject, body } = inquiryEmail(d);
  const mailto = `mailto:${INQUIRY_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;

  if (!WEB3FORMS_KEY) {
    window.location.href = mailto;
    return;
  }

  const button = form.querySelector('button[type="submit"]');
  button.disabled = true;
  setStatus('sending', 'Sending…');
  try {
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: WEB3FORMS_KEY,
        subject,
        from_name: 'mylkthi studio website',
        ...(/^\S+@\S+\.\S+$/.test(d.contact) ? { replyto: d.contact } : {}),
        Name: d.name,
        Contact: d.contact,
        Occasion: d.occasion,
        ...(d.package ? { Package: d.package } : {}),
        Date: d.date || 'Not decided',
        Location: d.location || 'Not decided',
        Message: d.message || '—',
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || res.statusText);
    form.reset();
    syncPackageField();
    setStatus('success', "Thank you! Your inquiry is in — we'll reply within 24 hours.");
  } catch (err) {
    console.error('Inquiry failed to send:', err);
    form.querySelector('.form-status').innerHTML =
      `Sorry, that didn't go through. Please try again, or <a href="${mailto}">email us directly</a>.`;
    form.querySelector('.form-status').className = 'form-status error';
  } finally {
    button.disabled = false;
  }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();
