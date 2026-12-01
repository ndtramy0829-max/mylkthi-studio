// mylkthi studio — "Design your setup" color preview
{
const SVGNS = 'http://www.w3.org/2000/svg';

// Balloon colors. hi / base / dark drive the drawn ceiling balloons and the swatches.
const COLORS = {
  silver:   { name: 'Silver',    hi: '#ffffff', base: '#c3c7cc', dark: '#787e85' },
  white:    { name: 'White',     hi: '#ffffff', base: '#f3f1ed', dark: '#c9c5bd' },
  gold:     { name: 'Gold',      hi: '#fff3bf', base: '#d8a72b', dark: '#8a6110' },
  rosegold: { name: 'Rose Gold', hi: '#fff1ea', base: '#e4b09f', dark: '#a26d5a' },
  pink:     { name: 'Pink',      hi: '#ffd6f4', base: '#d76ac5', dark: '#8f3380' },
  red:      { name: 'Red',       hi: '#ff9d8e', base: '#d4251e', dark: '#860e0b' },
  purple:   { name: 'Purple',    hi: '#dccbff', base: '#7d54d4', dark: '#432789' },
  blue:     { name: 'Blue',      hi: '#a7d4ff', base: '#1d6fd6', dark: '#0a3d85' },
  green:    { name: 'Green',     hi: '#a6e8b6', base: '#1c9346', dark: '#0c5524' },
  black:    { name: 'Black',     hi: '#7a7e84', base: '#25272b', dark: '#050506' },
};
const ORDER = Object.keys(COLORS);
const SILVER_ALLOWED = ['red', 'pink', 'white', 'silver', 'gold'];

// Banner photos per occasion (one image per color, same framing).
const BANNERS = {
  // box = where the banner sits on the wall (room is 1024 x 1536). All letters are 16" balloons,
  // so every phrase is sized to the same letter height (~88 units), bottoms just above the headboard.
  // (True scale against the ~82" king headboard would be ~125 units.)
  'girlfriend-en': { label: 'Will You Be My Girlfriend?', words: 'WILL YOU BE MY GIRLFRIEND', occasion: 'be-mine',
                     dir: 'images/design/banner/girlfriend-en', box: [212, 418, 600, 298] },
  'girlfriend-es': { label: '¿Quieres Ser Mi Novia?', words: 'QUIERES SER MI NOVIA', occasion: 'be-mine',
                     dir: 'images/design/banner/girlfriend-es', box: [311, 420, 402, 296] },
};
const PACKAGES = { silver: 'Silver', gold: 'Gold', diamond: 'Diamond' };
// Ceiling balloons: each color is its own photo of the same room (same framing),
// so picking a balloon color swaps the room photo and the letter banner sits on top.
// To add a color: save images/design/rooms/<key>.jpg and add it here.
const BALLOON_COLORS = {
  white:       { name: 'White',        room: 'images/design/rooms/white.jpg',       hi: '#ffffff', base: '#f1eeec', dark: '#c8c0bb' },
  beige:       { name: 'Beige',        room: 'images/design/rooms/beige.jpg',       hi: '#fffbf2', base: '#efe5d2', dark: '#c2b08e' },
  pinkpetal:   { name: 'Pink Petal',   room: 'images/design/rooms/pinkpetal.jpg',   hi: '#ffe3ef', base: '#f4adcb', dark: '#c97b9d' },
  pink:        { name: 'Pink',         room: 'images/design/rooms/pink.jpg',        hi: '#ffd9e0', base: '#ee93a6', dark: '#b45a70' },
  red:         { name: 'Red',          room: 'images/design/rooms/red.jpg',         hi: '#ff7a6e', base: '#d4100c', dark: '#7d0303' },
  burgundy:    { name: 'Burgundy',     room: 'images/design/rooms/burgundy.jpg',    hi: '#a8434f', base: '#6b0715', dark: '#33010a' },
  lightpurple: { name: 'Light Purple', room: 'images/design/rooms/lightpurple.jpg', hi: '#ebe6ff', base: '#b5abe6', dark: '#8378bf' },
  darkpurple:  { name: 'Dark Purple',  room: 'images/design/rooms/darkpurple.jpg',  hi: '#9a52d6', base: '#4d0a80', dark: '#25003f' },
  babyblue:    { name: 'Baby Blue',    room: 'images/design/rooms/babyblue.jpg',    hi: '#e3f1fc', base: '#abd1ec', dark: '#7aa9cc' },
  oceanblue:   { name: 'Ocean Blue',   room: 'images/design/rooms/oceanblue.jpg',   hi: '#5c80ff', base: '#0a33cf', dark: '#001475' },
  navy:        { name: 'Navy',         room: 'images/design/rooms/navy.jpg',        hi: '#40548f', base: '#13235c', dark: '#040b2a' },
  silver:      { name: 'Silver',       room: 'images/design/rooms/silver.jpg',      hi: '#ffffff', base: '#c4c7cb', dark: '#7c8187' },
  gold:        { name: 'Gold',         room: 'images/design/rooms/gold.jpg',        hi: '#fff1b0', base: '#d6a92c', dark: '#8a6312' },
  black:       { name: 'Black',        room: 'images/design/rooms/black.jpg',       hi: '#6e7176', base: '#202226', dark: '#050506' },
};
// Silver package balloon colors (from red, pink, white, silver, gold)
const SILVER_BALLOONS = ['white', 'pinkpetal', 'pink', 'red', 'silver', 'gold'];

const form = document.getElementById('design-form');
const bannerLayer = document.getElementById('layer-banner');

const state = { occasion: null, pkg: 'gold', banner: 'rosegold', balloons: ['pink'], request: '' };

// ---- swatches --------------------------------------------------------------
function swatchBg(c, list = COLORS) {
  const k = list[c];
  return `radial-gradient(circle at 35% 30%, ${k.hi} 0%, ${k.base} 45%, ${k.dark} 100%)`;
}
function buildSwatches(container, group) {
  const list = group === 'balloons' ? BALLOON_COLORS : COLORS;
  for (const c of Object.keys(list)) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = 'swatch';
    b.dataset.color = c;
    b.dataset.group = group;
    b.setAttribute('aria-pressed', 'false');
    b.innerHTML = `<i style="background:${swatchBg(c, list)}"></i><span>${list[c].name}</span>`;
    container.appendChild(b);
  }
}
buildSwatches(document.getElementById('banner-swatches'), 'banner');
buildSwatches(document.getElementById('balloon-swatches'), 'balloons');

// ---- drawing ---------------------------------------------------------------
// Swap the room photo for the chosen balloon color, crossfading from the old one.
// The newest photo always goes on top (just under the banner); older ones are
// removed once it has faded in, so quick repeated taps can't stack them out of order.
let roomSrc = null, roomToken = 0;
function drawRoom() {
  const src = BALLOON_COLORS[state.balloons[0]].room;
  if (src === roomSrc) return;
  const first = roomSrc === null;
  roomSrc = src;
  const token = ++roomToken;
  const imgs = document.querySelectorAll('.room image.room-img');
  const top = imgs[imgs.length - 1];
  if (first && top.getAttribute('href') === src) return;
  const next = top.cloneNode();
  next.removeAttribute('id');
  next.setAttribute('href', src);
  next.style.opacity = '0';
  next.style.transition = 'opacity .45s ease';
  bannerLayer.before(next);
  const show = () => {
    if (token !== roomToken) { next.remove(); return; }      // a newer choice won
    requestAnimationFrame(() => { next.style.opacity = '1'; });
    setTimeout(() => {
      if (token !== roomToken) return;
      document.querySelectorAll('.room image.room-img').forEach(i => { if (i !== next) i.remove(); });
    }, 500);
  };
  const probe = new Image();
  probe.onload = show; probe.onerror = show; probe.src = src;
}

function drawBanner() {
  const def = BANNERS[state.occasion];
  if (!def) { bannerLayer.classList.remove('show'); bannerLayer.textContent = ''; return; }
  let img = bannerLayer.querySelector('image');
  const changed = img && img.dataset.occasion !== state.occasion;
  if (!img) {
    img = document.createElementNS(SVGNS, 'image');
    img.setAttribute('filter', 'url(#f-banner-shadow)');
    bannerLayer.appendChild(img);
  }
  // sits on the wall between the crown molding and the headboard
  const [x, y, w, h] = def.box;
  img.setAttribute('x', x); img.setAttribute('y', y);
  img.setAttribute('width', w); img.setAttribute('height', h);
  img.setAttribute('href', `${def.dir}/${state.banner}.webp`);
  img.dataset.occasion = state.occasion;
  if (changed) bannerLayer.classList.remove('show');   // replay the drop-in for a new phrase
  requestAnimationFrame(() => requestAnimationFrame(() => bannerLayer.classList.add('show')));
}

// ---- state & UI ------------------------------------------------------------
function allowed(c) { return state.pkg !== 'silver' || SILVER_ALLOWED.includes(c); }
function balloonAllowed(c) { return state.pkg !== 'silver' || SILVER_BALLOONS.includes(c); }

function enforceRules() {
  if (!allowed(state.banner)) state.banner = 'silver';
  // one balloon color (one room photo), allowed by the package
  state.balloons = state.balloons.filter(c => BALLOON_COLORS[c] && balloonAllowed(c)).slice(-1);
  if (!state.balloons.length) state.balloons = [Object.keys(BALLOON_COLORS).find(balloonAllowed)];
}

function render() {
  enforceRules();
  document.querySelectorAll('.swatch').forEach(b => {
    const c = b.dataset.color, isBalloon = b.dataset.group === 'balloons';
    const name = (isBalloon ? BALLOON_COLORS : COLORS)[c].name;
    const ok = isBalloon ? balloonAllowed(c) : allowed(c);
    const on = isBalloon ? state.balloons.includes(c) : state.banner === c;
    b.disabled = !ok;
    b.classList.toggle('is-locked', !ok);
    b.setAttribute('aria-pressed', on);
    b.title = ok ? name : `${name} isn't available with Silver`;
  });
  const names = state.balloons.map(c => BALLOON_COLORS[c].name);
  document.getElementById('banner-picked').textContent = COLORS[state.banner].name;
  document.getElementById('balloon-picked').textContent = names.join(' & ');
  document.getElementById('pkg-hint').textContent = state.pkg === 'silver'
    ? 'Silver includes 1 color, chosen from red, pink, white, silver or gold.'
    : 'Your package includes any 2 colors.';
  document.getElementById('balloon-hint').textContent = state.pkg === 'silver'
    ? 'Silver balloons come in white, pink, red, silver or gold.'
    : 'Choose your ceiling balloon color.';

  drawRoom();
  drawBanner();

  const occ = BANNERS[state.occasion];
  document.getElementById('preview-caption').textContent = occ
    ? `${PACKAGES[state.pkg]} package · ${COLORS[state.banner].name} banner · ${names.join(' & ')} balloons`
    : 'Choose an occasion to see your banner';

  // carry the choices into the booking page
  const q = new URLSearchParams({ package: state.pkg });
  q.set('colors', `Banner: ${COLORS[state.banner].name}; Ceiling balloons: ${names.join(' & ')}` +
    (state.request ? `; Requested balloon color: ${state.request}` : ''));
  if (occ) { q.set('banner', occ.words); q.set('occasion', occ.occasion); }
  document.getElementById('book-this').href = 'book.html?' + q.toString();
}

// "Request another color" from the full balloon color chart
document.getElementById('color-request').addEventListener('input', e => {
  state.request = e.target.value.trim().slice(0, 60);
  render();
});

form.addEventListener('change', e => {
  if (e.target.name === 'occasion') state.occasion = e.target.value;
  if (e.target.name === 'package') state.pkg = e.target.value;
  render();
});
form.addEventListener('click', e => {
  const b = e.target.closest('.swatch');
  if (!b || b.disabled) return;
  const c = b.dataset.color;
  if (b.dataset.group === 'banner') {
    state.banner = c;
  } else {
    state.balloons = [c];
  }
  render();
});

// preload every banner color for instant switching
for (const def of Object.values(BANNERS)) {
  for (const c of ORDER) { const i = new Image(); i.src = `${def.dir}/${c}.webp`; }
}
for (const b of Object.values(BALLOON_COLORS)) { const i = new Image(); i.src = b.room; }
render();
}
