// mylkthi studio — booking request page
// Sends through the same Web3Forms access key as the landing page form
// (WEB3FORMS_KEY in script.js), so requests land in the studio inbox.
// Wrapped in a block so its names don't clash with script.js.
{
const BOOKING_EMAIL = 'mylkthi.studio@gmail.com';
const BOOKING_KEY = typeof WEB3FORMS_KEY !== 'undefined' ? WEB3FORMS_KEY : '';

const PACKAGES = {
  silver:  { name: 'Silver Package',  price: 250 },
  gold:    { name: 'Gold Package',    price: 350 },
  diamond: { name: 'Diamond Package', price: 550 },
  unsure:  { name: 'Package not chosen yet', price: null },
};
const ADDONS = {
  photos:   { name: '6 Hanging Printed Photos', price: 15 },
  fairy:    { name: 'Fairy Light Curtain', price: 20 },
  helium:   { name: '6 Helium Heart or Star Balloons', price: 30 },
  roses:    { name: '2-Dozen Rose Bouquet', price: 50 },
  luxroses: { name: '2-Dozen Rose Bouquet with Luxury Wrapping', price: 80 },
  curated:  { name: 'Curated Bouquet', price: 100 },
  arch:     { name: 'Rose Heart Arch', price: 200 },
  cleanup:  { name: 'Clean-Up', price: null },
};
// Already part of the Diamond Package, so they can't be added twice.
const INCLUDED_IN = { diamond: ['photos', 'fairy', 'luxroses'] };

const form = document.getElementById('book-form');
const $ = sel => form.querySelector(sel);
const money = n => '$' + n.toLocaleString('en-US');

// ---- state helpers ---------------------------------------------------------
const occasionInput = () => form.querySelector('input[name="occasion"]:checked');
const isHotel = () => !!occasionInput()?.hasAttribute('data-hotel');
const chosenPackage = () => (isHotel() ? form.querySelector('input[name="package"]:checked')?.value : null);

function daysUntil(dateStr) {
  if (!dateStr) return null;
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date(); today.setHours(0, 0, 0, 0);
  return Math.round((target - today) / 86400000);
}
function rushFee(days) {
  if (days == null || days < 0) return null;
  if (days < 3) return { label: 'Last-minute fee (under 3 days)', price: 100 };
  if (days < 7) return { label: 'Rush fee (under 7 days)', price: 50 };
  return null;
}

// ---- keep the form in sync -------------------------------------------------
function syncSteps() {
  const occ = occasionInput();
  const hotel = isHotel();
  $('#step-package').hidden = !hotel;
  form.querySelector('#outdoor-note').hidden = !occ || hotel || occ.value === 'Something else';
  // renumber the remaining steps so they always read 01, 02, 03…
  form.querySelectorAll('[data-step-no]').forEach((el, i) => {
    el.textContent = String(i + (hotel ? 3 : 2)).padStart(2, '0');
  });
  // add-ons already included in the chosen package
  const included = INCLUDED_IN[chosenPackage()] || [];
  form.querySelectorAll('input[name="addons"]').forEach(cb => {
    const label = cb.closest('.addon-choice');
    const inc = included.includes(cb.value);
    if (inc) cb.checked = false;
    cb.disabled = inc;
    label.classList.toggle('is-included', inc);
    label.querySelector('.addon-price').textContent = inc
      ? 'Included'
      : (ADDONS[cb.value].price == null ? 'Quoted' : money(ADDONS[cb.value].price));
  });
  $('#arch-color').hidden = !form.querySelector('input[value="arch"]').checked;
  // color guidance follows the package
  const pkg = chosenPackage();
  $('#color-hint').textContent =
    pkg === 'silver' ? 'Silver includes 1 color: red, pink, white, silver or gold.'
    : pkg === 'gold' || pkg === 'diamond' ? 'Your package includes any 2 colors.'
    : 'Silver: 1 color (red, pink, white, silver or gold). Gold & Diamond: any 2 colors.';
  // date guidance
  const days = daysUntil(form.elements.date.value);
  const fee = rushFee(days);
  $('#date-hint').textContent =
    days != null && days < 0 ? 'That date has already passed.'
    : fee ? `${fee.label}: +${money(fee.price)}. Please check availability with us soon.`
    : '';
  updateSummary();
}

function collect() {
  const lines = [];
  let total = 0, complete = true;
  const occ = occasionInput();
  const pkgKey = chosenPackage();
  if (pkgKey) {
    const p = PACKAGES[pkgKey];
    lines.push({ name: p.name, price: p.price });
    if (p.price == null) complete = false; else total += p.price;
  } else if (occ && !isHotel()) {
    lines.push({ name: 'Custom setup', price: null });
    complete = false;
  }
  form.querySelectorAll('input[name="addons"]:checked').forEach(cb => {
    const a = ADDONS[cb.value];
    let name = a.name;
    if (cb.value === 'arch') name += ` (${form.querySelector('input[name="arch_color"]:checked').value})`;
    lines.push({ name, price: a.price });
    if (a.price == null) complete = false; else total += a.price;
  });
  const fee = rushFee(daysUntil(form.elements.date.value));
  if (fee) { lines.push({ name: fee.label, price: fee.price }); total += fee.price; }
  return { lines, total, complete, occ: occ?.value || '' };
}

function updateSummary() {
  const { lines, total, complete, occ } = collect();
  const list = $('#summary-lines');
  list.innerHTML = '';
  if (!lines.length) {
    list.innerHTML = '<li class="summary-empty">Choose your setup to see an estimate.</li>';
  }
  for (const l of lines) {
    const li = document.createElement('li');
    li.innerHTML = `<span></span><b>${l.price == null ? 'Quoted' : money(l.price)}</b>`;
    li.firstChild.textContent = l.name;
    list.appendChild(li);
  }
  const text = !lines.length ? '—' : complete ? money(total) : total ? `${money(total)}+` : 'Quoted';
  $('#summary-total').textContent = text;
  document.getElementById('bar-total').textContent = text;
  $('#summary-deposit').textContent = complete && total
    ? `${money(Math.round(total / 2))} deposit (50%) secures your date.`
    : occ ? 'A 50% deposit secures your date once your quote is confirmed.' : '';
}

// ---- validation ------------------------------------------------------------
function validate() {
  let firstBad = null;
  form.querySelectorAll('.is-invalid').forEach(el => el.classList.remove('is-invalid'));
  const occErr = form.querySelector('[data-error-for="occasion"]');
  occErr.classList.toggle('show', !occasionInput());
  if (!occasionInput()) firstBad = $('#step-occasion');
  for (const el of form.querySelectorAll('input[required]:not([type=radio]), textarea[required]')) {
    if (!el.checkValidity()) {
      (el.type === 'checkbox' ? el.closest('.agree') : el.closest('.field')).classList.add('is-invalid');
      firstBad = firstBad || el;
    }
  }
  if (firstBad) {
    firstBad.scrollIntoView({ behavior: 'smooth', block: 'center' });
    if (firstBad.focus && firstBad.tagName !== 'FIELDSET') firstBad.focus({ preventScroll: true });
  }
  return !firstBad;
}

// ---- sending ---------------------------------------------------------------
function buildMessage() {
  const f = form.elements;
  const { lines, total, complete } = collect();
  return [
    `Occasion: ${collect().occ}`,
    `Date: ${f.date.value}${f.time.value ? ' at ' + f.time.value : ''}`,
    `Location: ${f.location.value}`,
    '',
    'Selection:',
    ...lines.map(l => `  - ${l.name}: ${l.price == null ? 'quoted' : money(l.price)}`),
    `Estimated total: ${complete ? money(total) : (total ? money(total) + '+' : 'to be quoted')}`,
    '',
    `Colors: ${f.colors.value || '-'}`,
    `Banner wording: ${f.banner.value || '-'}`,
    `Notes: ${f.notes.value || '-'}`,
    '',
    `Name: ${f.name.value}`,
    `Email: ${f.email.value}`,
    `Phone: ${f.phone.value || '-'}`,
    `Instagram/TikTok: ${f.social.value || '-'}`,
    `Read booking policies: ${f.policies.checked ? 'Yes' : 'No'}`,
  ].join('\n');
}

form.addEventListener('submit', async e => {
  e.preventDefault();
  if (!validate()) return;
  const status = $('#form-status');
  const buttons = form.querySelectorAll('button[type=submit]');
  const f = form.elements;
  const subject = `Booking request: ${collect().occ} on ${f.date.value} (${f.name.value})`;
  const message = buildMessage();

  const mailto = `mailto:${BOOKING_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(message)}`;
  if (f._gotcha.value) return;            // honeypot: real visitors never fill this
  if (!BOOKING_KEY) {
    window.location.href = mailto;
    status.textContent = "If your email app didn't open, please DM us on Instagram or TikTok.";
    return;
  }

  buttons.forEach(b => (b.disabled = true));
  status.textContent = 'Sending…';
  try {
    const { lines, total, complete } = collect();
    const res = await fetch('https://api.web3forms.com/submit', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({
        access_key: BOOKING_KEY,
        subject,
        from_name: 'mylkthi studio booking page',
        replyto: f.email.value,
        Name: f.name.value,
        Email: f.email.value,
        Phone: f.phone.value || '-',
        'Instagram/TikTok': f.social.value || '-',
        Occasion: collect().occ,
        Date: f.date.value + (f.time.value ? ' at ' + f.time.value : ''),
        Location: f.location.value,
        Selection: lines.map(l => `${l.name} (${l.price == null ? 'quoted' : money(l.price)})`).join('; '),
        'Estimated total': complete ? money(total) : (total ? money(total) + '+' : 'To be quoted'),
        Colors: f.colors.value || '-',
        'Banner wording': f.banner.value || '-',
        Notes: f.notes.value || '-',
        'Read booking policies': f.policies.checked ? 'Yes' : 'No',
      }),
    });
    const json = await res.json().catch(() => ({}));
    if (!res.ok || !json.success) throw new Error(json.message || res.statusText);
    document.getElementById('done-name').textContent = f.name.value.trim().split(/\s+/)[0] || 'love';
    form.hidden = true;
    document.querySelector('.book-hero').hidden = true;
    const done = document.getElementById('book-done');
    done.hidden = false;
    window.scrollTo({ top: 0, behavior: 'smooth' });
  } catch (err) {
    console.error('Booking request failed to send:', err);
    status.innerHTML = `Sorry, that didn't go through. Please try again, <a href="${mailto}">email us</a>, or DM us on Instagram or TikTok.`;
    buttons.forEach(b => (b.disabled = false));
  }
});

// ---- wire up ---------------------------------------------------------------
form.addEventListener('change', syncSteps);
form.addEventListener('input', e => {
  e.target.closest('.is-invalid')?.classList.remove('is-invalid');
  if (e.target.name === 'occasion') form.querySelector('[data-error-for="occasion"]').classList.remove('show');
});

// Pre-select from links like book.html?package=gold or book.html?type=outdoor
const params = new URLSearchParams(location.search);
const pkgParam = params.get('package');
if (PACKAGES[pkgParam]) {
  // remembered and shown as soon as they pick a hotel setup
  form.querySelector(`input[name="package"][value="${pkgParam}"]`).checked = true;
}
if (params.get('type') === 'outdoor') {
  form.querySelector('input[name="occasion"][value="Outdoor marriage proposal"]').checked = true;
}
// Coming from design.html: carry over the occasion, colors and banner wording
const OCCASION_FROM_DESIGN = {
  'be-mine': 'Hotel “be mine” setup',
  'proposal': 'Hotel proposal',
  'birthday': 'Hotel birthday setup',
};
const occFromDesign = OCCASION_FROM_DESIGN[params.get('occasion')];
if (occFromDesign) {
  const radio = [...form.querySelectorAll('input[name="occasion"]')].find(r => r.value === occFromDesign);
  if (radio) radio.checked = true;
}
if (params.get('colors')) form.elements.colors.value = params.get('colors').slice(0, 200);
if (params.get('banner')) form.elements.banner.value = params.get('banner').slice(0, 80);
// no past dates
const t = new Date();
form.elements.date.min = `${t.getFullYear()}-${String(t.getMonth() + 1).padStart(2, '0')}-${String(t.getDate()).padStart(2, '0')}`;
syncSteps();
}
