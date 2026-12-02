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
// Full balloon color list customers can request (numbered 1-72).
// Colors were sampled from the supplier's color chart; metallic ones get a sheen.
const CHART_COLORS = [
  [1, 'Silver-s35', '#b9b8bb', true],
  [2, 'Gold-s31', '#d5af19', true],
  [3, 'Gold-s30', '#c8ac8d', true],
  [4, 'Rose gold-s19', '#cb9a7f', true],
  [5, 'Red-s41', '#b66469', true],
  [6, 'Brown-s172', '#90646d', true],
  [7, 'Pink-s142', '#b6628c', true],
  [8, 'Pink-s143', '#b36f9f', true],
  [9, 'Purple-s116', '#ac9fcc', true],
  [10, 'Purple-s119', '#9277b8', true],
  [11, 'Green-s98', '#b5ca76', true],
  [12, 'Blue-s68', '#79aac9', true],
  [13, 'Blue-s73', '#498dc4', true],
  [14, 'Blue-s75', '#4e6697', true],
  [15, 'Blue-a77', '#2c98e1'],
  [16, 'Blue-a76', '#a4cbde'],
  [17, 'Purple-a120', '#c2b8de'],
  [18, 'Pink-a140', '#f197d1'],
  [19, 'Pink-a141', '#e45aa0'],
  [20, 'Black-g10', '#1b1c20'],
  [21, 'Clear-a15', '#e9e8ed'],
  [22, 'White-a22', '#ededed'],
  [23, 'White-g20', '#ececec'],
  [24, 'White-g23', '#dfe1d3'],
  [25, 'White-p21', '#dbceb6'],
  [26, 'Red-d43', '#ea737d'],
  [27, 'Red-g40', '#eb0919'],
  [28, 'Red-g42', '#9c2b32'],
  [29, 'Yellow-d56', '#e5ddad'],
  [30, 'Yellow-g55', '#f2e236'],
  [31, 'Yellow-p57', '#b9dc50'],
  [32, 'Yellow-p58', '#e1bb3a'],
  [33, 'Blue-d69', '#aecde2'],
  [34, 'Blue-g65', '#3daceb'],
  [35, 'Blue-g66', '#023ece'],
  [36, 'Blue-g67', '#1a2d60'],
  [37, 'Blue-g72', '#1471d2'],
  [38, 'Blue-m71', '#98adc0'],
  [39, 'Blue-p70', '#a4bcc0'],
  [40, 'Blue-p74', '#3e8382'],
  [41, 'Teal-g90', '#02d9d5'],
  [42, 'Green-g100', '#82d338'],
  [43, 'Green-g95', '#07ad29'],
  [44, 'Green-g97', '#04662b'],
  [45, 'Green-p101', '#a4cbb5'],
  [46, 'Green-p102', '#c8d2b0'],
  [47, 'Green-p103', '#85935c'],
  [48, 'Green-p104', '#5d9b6d'],
  [49, 'Green-p96', '#16705c'],
  [50, 'Purple-d118', '#d2b9dc'],
  [51, 'Purple-g115', '#7e47b7'],
  [52, 'Purple-g117', '#591d9c'],
  [53, 'Purple-p121', '#a05281'],
  [54, 'Pink-d136', '#efbbcf'],
  [55, 'Pink-g135', '#fd95c0'],
  [56, 'Pink-g139', '#da0c72'],
  [57, 'Pink-j138', '#dabdc1'],
  [58, 'Pink-p137', '#eb8379'],
  [59, 'Pink-p144', '#d8a4bb'],
  [60, 'Orange-d156', '#f2bda4'],
  [61, 'Orange-g155', '#eb632d'],
  [62, 'Orange-p157', '#d27533'],
  [63, 'Brown-g167', '#cabfb4'],
  [64, 'Brown-g169', '#985348'],
  [65, 'Brown-g170', '#c08452'],
  [66, 'Brown-p165', '#d1ba7d'],
  [67, 'Brown-p166', '#c18454'],
  [68, 'Brown-p168', '#785b33'],
  [69, 'Brown-p171', '#5e4332'],
  [70, 'Nude-g180', '#f2bd8d'],
  [71, 'Gray-d186', '#aeb6df'],
  [72, 'Gray-g185', '#aeaeae']
];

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

// "Request another color": numbered list of every available balloon color
const requestInput = document.getElementById('color-request');
const chartList = document.getElementById('chart-list');
for (const [n, name, hex, metal] of CHART_COLORS) {
  const li = document.createElement('li');
  li.innerHTML = `<button type="button" class="chart-color${metal ? ' is-metal' : ''}${name.startsWith('Clear') ? ' is-clear' : ''}" data-name="${name}" style="--c:${hex}" aria-pressed="false">` +
    `<i aria-hidden="true"></i><span><b>${n}</b> ${name}</span></button>`;
  chartList.appendChild(li);
}
function syncChart() {
  chartList.querySelectorAll('.chart-color').forEach(b => b.setAttribute('aria-pressed', b.dataset.name === state.request));
}
chartList.addEventListener('click', e => {
  const b = e.target.closest('.chart-color');
  if (!b) return;
  state.request = state.request === b.dataset.name ? '' : b.dataset.name;   // tap again to clear
  requestInput.value = state.request;
  syncChart();
  render();
});
requestInput.addEventListener('input', e => {
  state.request = e.target.value.trim().slice(0, 60);
  syncChart();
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
