import { emblem } from './logo.mjs';
import {
  SITE, IMG, PHOTOS, GALLERY, STAYS, PROPERTY_AMENITIES, HOUSE_RULES, EXPERIENCES,
  ANIMALS, SAFETY, DAY, PLACES, ROUTES, REVIEWS, FAQ, MENU, EXTRAS_NOTE,
} from './data.mjs';

// ── helpers ──────────────────────────────────────────────────────────────────
export const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const attr = esc;
// Missing facts are never invented. On the public build they are simply left
// out; run `TBC=1 node build.mjs` to see every gap as an amber chip.
export const SHOW_TBC = !!process.env.TBC;
export const tbc = (label = 'TBC') => (SHOW_TBC ? `<span class="ph" title="Placeholder: to be confirmed">${esc(label)}</span>` : '');
// public build: drop any sentence that still contains a {{TBC: …}} gap
const fillTBC = (s) => (SHOW_TBC
  ? s.replace(/\{\{TBC:\s*([^}]+)\}\}/g, (_, l) => tbc(l.trim()))
  : s.split(/(?<=[.!?])\s+/).filter((x) => !x.includes('{{TBC')).join(' '));
const wa = (text) => `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(text)}`;
const pad = (n) => String(n).padStart(2, '0');
const inr = (n) => '₹' + Number(n).toLocaleString('en-IN');

// Two photo sources: Wix media (cropped server-side) and Forestree's own Airbnb
// listing photos (resized by Airbnb's CDN; cropping is done with object-fit).
const WIDTHS = [480, 640, 800, 1200, 1600, 2200];
const AIR = 'https://a0.muscache.com/im/pictures/';
const AIR_W = [480, 720, 960, 1200, 1440, 1920];
const ratioOf = (p) => p.r || p.w / p.h;
const airW = (w) => AIR_W.find((x) => x >= w) || AIR_W[AIR_W.length - 1];
export function imgUrl(p, w, ratio) {
  if (p.air) return `${AIR}${p.air}?im_w=${airW(w)}`;
  const r = ratio || p.w / p.h;
  const h = Math.round(w / r);
  const q = w >= 1600 ? 58 : r < 1 ? 52 : 62;
  return `${IMG.base}${p.id}/v1/fill/w_${w},h_${h},al_c,q_${q},enc_auto/forestree-wayanad.jpg`;
}
const srcset = (p, ratio, max = 2200) => (p.air
  ? AIR_W.filter((w) => w <= Math.max(480, max)).map((w) => `${imgUrl(p, w)} ${w}w`).join(', ')
  : WIDTHS.filter((w) => w <= Math.min(max, p.w)).map((w) => `${imgUrl(p, w, ratio)} ${w}w`).join(', '));

export function img(key, { sizes = '100vw', ratio, cls = '', eager = false, alt, max } = {}) {
  const p = PHOTOS[key];
  const r = ratio || ratioOf(p);
  const fit = p.air && ratio ? ` style="aspect-ratio:${+ratio.toFixed(4)};object-fit:cover"` : '';
  return `<img class="${cls}" src="${imgUrl(p, 1200, r)}" srcset="${srcset(p, r, max)}" sizes="${sizes}" width="1200" height="${Math.round(1200 / r)}"${fit} alt="${attr(alt ?? p.alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy"'} decoding="async">`;
}

const MOBILE_HERO = { ratio: 3 / 4, widths: [420, 560, 720] };
const mSrcset = (p) => (p.air
  ? [480, 720, 960].map((w) => `${imgUrl(p, w)} ${w}w`).join(', ')
  : MOBILE_HERO.widths.map((w) => `${imgUrl(p, w, MOBILE_HERO.ratio)} ${w}w`).join(', '));
// An uncropped (Airbnb) photo is shown object-fit: cover in a tall hero, so on
// phones it is drawn at roughly viewport-height × its ratio, not 100vw.
const heroSizes = (p, mobile) => (p.air ? `max(100vw, ${Math.round((mobile ? 90 : 100) * ratioOf(p))}vh)` : '100vw');
// Phones get their own (ideally portrait) photo: `mKey`, else the same one.
const mobileSet = (p) => (p.air ? srcset(p, null, 960) : mSrcset(p));
const mobileSizes = (p) => (p.air ? heroSizes(p, true) : '100vw');
export function heroPicture(key, cls, mKey) {
  const p = PHOTOS[key], mp = PHOTOS[mKey] || p;
  return `<picture><source media="(max-width: 699px)" srcset="${mobileSet(mp)}" sizes="${mobileSizes(mp)}">${img(key, { eager: true, cls, sizes: heroSizes(p) })}</picture>`;
}
const heroPreload = (p, mp = p) => `<link rel="preload" as="image" media="(max-width: 699px)" imagesrcset="${mobileSet(mp)}" imagesizes="${mobileSizes(mp)}" fetchpriority="high">
<link rel="preload" as="image" media="(min-width: 700px)" imagesrcset="${srcset(p)}" imagesizes="${heroSizes(p)}" fetchpriority="high">`;

// ── icons (24px line set) ────────────────────────────────────────────────────
const ICONS = {
  campfire: 'M4 20l16-4M4 16l16 4M12 3c2 3 4 4.5 4 7.5a4 4 0 0 1-8 0c0-1.6.8-2.8 1.8-3.8.2 1.4.9 2.3 2 2.6C11 7.5 11.3 5 12 3z',
  bbq: 'M4 10h16a8 8 0 0 1-16 0zM8 17l-2 4M16 17l2 4M12 18v3M9 3c-.8 1 .8 2 0 3M12 3c-.8 1 .8 2 0 3M15 3c-.8 1 .8 2 0 3',
  kitchen: 'M4 9h16v7a4 4 0 0 1-4 4H8a4 4 0 0 1-4-4zM2 9h20M10 9V7a2 2 0 0 1 4 0v2',
  snow: 'M12 2v20M4.9 7l14.2 10M4.9 17L19.1 7M9 4l3 2 3-2M9 20l3-2 3 2',
  droplet: 'M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11zM9.5 14.5a2.5 2.5 0 0 0 2.5 2.5',
  tv: 'M3 6h18v12H3zM8 21h8M9 2l3 4 3-4',
  towel: 'M6 3h12v18H6zM6 7h12M9 13h6',
  washer: 'M4 3h16v18H4zM4 7h16M12 10a4.5 4.5 0 1 0 0 9 4.5 4.5 0 1 0 0-9zM7 5h1',
  parking: 'M4 4h16v16H4zM10 16V8h3a2.5 2.5 0 0 1 0 5h-3',
  caretaker: 'M12 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0',
  tower: 'M7 21l3-12h4l3 12M6 9h12M8 9l4-5 4 5M8.5 15h7',
  laptop: 'M5 5h14v10H5zM2 19h20l-2-4H4z',
  food: 'M3 11h18a9 9 0 0 1-18 0zM8 20h8M9 7c0-2 2-2 2-4M13 7c0-2 2-2 2-4',
  bed: 'M3 18V7M3 14h18v4M21 18v-4a3 3 0 0 0-3-3h-8v3M6.5 11.5a1.5 1.5 0 1 0 0-3 1.5 1.5 0 0 0 0 3z',
  bath: 'M4 12h16v3a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM6 12V5a2 2 0 0 1 4 0M7 20l-1 2M17 20l1 2',
  users: 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M16 3.5a4 4 0 0 1 0 7.5M18 14.5a7 7 0 0 1 4 6.5',
  door: 'M3 11l9-7 9 7M5 9.5V20h14V9.5M10 20v-6h4v6',
  duplex: 'M3 21L12 3l9 18M7.5 12h9M10 21v-4h4v4',
  compass: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM15.5 8.5l-2 5-5 2 2-5z',
  binoculars: 'M6.5 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM17.5 20a3.5 3.5 0 1 0 0-7 3.5 3.5 0 0 0 0 7zM3 16.5L5 6h4v10M21 16.5L19 6h-4v10M10 13h4',
  bird: 'M3 13c3 0 5-1 7-4 1.5-2.2 3.5-3 5.5-3S19 7 20 8l2 1-2 1c0 4-3 8-9 8-3 0-5.5-1.5-7-5zM10 18l-1 3M13 18l1 3M17.5 8h.01',
  camera: 'M3 8h4l2-3h6l2 3h4v12H3zM12 17a4 4 0 1 0 0-8 4 4 0 0 0 0 8z',
  jeep: 'M2 15v-5h3l2-4h8l1 4h6v5zM6.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM17.5 18a2 2 0 1 0 0-4 2 2 0 0 0 0 4zM9 6v4',
  leaf: 'M5 19C5 10 11 4 20 4c0 9-6 15-15 15zM5 19l9-9',
  trail: 'M8 3c1.5 0 2.5 2 2.5 4.5S9.5 11 8 11 5.5 9.5 5.5 7.5 6.5 3 8 3zM6 13.5h4M16 10c1.5 0 2.5 2 2.5 4.5S17.5 18 16 18s-2.5-1.5-2.5-3.5S14.5 10 16 10zM14 20.5h4',
  star: 'M12 2.5l2.9 6 6.6.9-4.8 4.6 1.2 6.5L12 17.4l-5.9 3.1 1.2-6.5L2.5 9.4l6.6-.9z',
  phone: 'M5 3h4l2 5-2.5 1.5a11 11 0 0 0 6 6L16 13l5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 5a2 2 0 0 1 2-2z',
  whatsapp: 'M3.5 20.5l1.3-4.2A8.5 8.5 0 1 1 8 19.4zM9 8.3c0 3.2 2.6 6.7 6.2 6.7l1-1.6-2.1-1-1 1c-1.1-.4-2.6-2-3-3l1-1-1-2.1z',
  pin: 'M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21zM12 12a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  facebook: 'M14 8h3V4h-3a4 4 0 0 0-4 4v3H7v4h3v7h4v-7h3l1-4h-4V8z',
  instagram: 'M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4zM12 16a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM17.5 6.5h.01',
  youtube: 'M2.5 7.5c.2-1.6 1.4-2.8 3-3C8 4.2 10 4 12 4s4 .2 6.5.5c1.6.2 2.8 1.4 3 3 .3 2.9.3 6.1 0 9-.2 1.6-1.4 2.8-3 3-2.5.3-4.5.5-6.5.5s-4-.2-6.5-.5c-1.6-.2-2.8-1.4-3-3-.3-2.9-.3-6.1 0-9zM10 9v6l5-3z',
  arrow: 'M5 12h14M13 6l6 6-6 6',
  arrowUR: 'M7 17L17 7M8 7h9v9',
  close: 'M6 6l12 12M18 6L6 18',
  chevL: 'M15 5l-7 7 7 7',
  chevR: 'M9 5l7 7-7 7',
  plus: 'M12 5v14M5 12h14',
  calendar: 'M4 5h16v16H4zM4 10h16M8 3v4M16 3v4',
  shield: 'M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6zM9 12l2 2 4-4',
  moon: 'M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z',
  clock: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM12 7v5l3 2',
  plane: 'M12 2c1 0 1.5 1 1.5 2v5l7 4v2l-7-2v4l2 1.5V20l-3.5-1-3.5 1v-1.5l2-1.5v-4l-7 2v-2l7-4V4c0-1 .5-2 1.5-2z',
  car: 'M3 17v-5l2.5-5h13l2.5 5v5zM3 12h18M6.5 17v2.5M17.5 17v2.5M7 14.5h.01M17 14.5h.01',
  train: 'M6 3h12v13H6zM6 10h12M9 20l-2 2M15 20l2 2M9 13.5h.01M15 13.5h.01',
  alert: 'M12 3l10 18H2zM12 10v5M12 18h.01',
  tbc: 'M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18zM9.5 9a2.5 2.5 0 1 1 3.5 2.3c-.6.3-1 .9-1 1.7M12 17h.01',
};
export const icon = (name, cls = '') =>
  `<svg class="i ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="${ICONS[name] || ICONS.leaf}"/></svg>`;

// CSS-drawn rating (one element, no SVG): a star mask filled to --n stars.
// eslint-disable-next-line no-unused-vars
const stars = (n, _cls = '') => `<span class="stars" role="img" aria-label="${n} out of 5 stars" style="--n:${n}"></span>`;

// ── generative tree-lines & scenes ───────────────────────────────────────────
function rng(seed) { let s = seed % 2147483647; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }
const f = (n) => +n.toFixed(1);
const circ = (cx, cy, r) => `M${f(cx - r)} ${f(cy)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`;
// Jungle horizon: one continuous canopy edge (clean paper-cut silhouette, no
// holes) with areca palms rising above it, like the tree-line around Forestree.
export function treePath({ w = 1600, h = 320, seed = 7, n = 36, min = 0.35, max = 1, palms } = {}) {
  const r = rng(seed);
  const P = palms ?? Math.max(2, Math.round(n / 8));
  const ridge = (x) => {
    const t = Math.min(1, Math.max(0, 0.5 + 0.3 * Math.sin((x / w) * Math.PI * 2.3 + seed) + 0.2 * Math.sin((x / w) * Math.PI * 6.1 + seed * 2)));
    return h * (1 - (min + (max - min) * t) * 0.78);
  };
  let x = 0, d = `M0 ${h}L0 ${f(ridge(0))}`;
  while (x < w) {
    let bw = (w / n) * (0.45 + r() * 0.9);
    let lift = h * 0.05 * (0.4 + r());
    if (r() < 0.12) { bw *= 1.7; lift += h * 0.1; } // emergent crown
    const nx = Math.min(w, x + bw);
    const peak = ridge(x + bw / 2) - lift;
    const ny = ridge(nx) + r() * h * 0.035;
    d += `C${f(x + bw * 0.04)} ${f(peak)} ${f(nx - bw * 0.04)} ${f(peak)} ${f(nx)} ${f(ny)}`;
    x = nx;
  }
  d += `L${w} ${h}Z`;
  for (let i = 0; i < P; i++) {
    const px = ((i + 0.2 + r() * 0.6) / P) * w;
    const base = ridge(px) + h * 0.08;
    const ty = Math.max(h * 0.06, ridge(px) - h * (0.12 + r() * 0.16));
    const lean = (r() - 0.5) * h * 0.08, tx = px + lean, tw = Math.max(1.4, h * 0.007);
    d += `M${f(px - tw)} ${f(base)}Q${f(px + lean * 0.3 - tw)} ${f((base + ty) / 2)} ${f(tx - tw * 0.5)} ${f(ty)}L${f(tx + tw * 0.5)} ${f(ty)}Q${f(px + lean * 0.3 + tw)} ${f((base + ty) / 2)} ${f(px + tw)} ${f(base)}Z`;
    const L = h * (0.08 + r() * 0.03), fr = 9;
    for (let k = 0; k < fr; k++) {
      const a = Math.PI + (k / (fr - 1)) * Math.PI + (r() - 0.5) * 0.25;
      const side = Math.abs(Math.cos(a));
      const ex = tx + Math.cos(a) * L, ey = ty + Math.sin(a) * L * 0.45 + L * 0.6 * side;
      const mx = tx + Math.cos(a) * L * 0.55, my = ty + Math.sin(a) * L * 0.5 - L * 0.08;
      const wd = L * 0.08;
      d += `M${f(tx)} ${f(ty)}Q${f(mx)} ${f(my - wd)} ${f(ex)} ${f(ey)}Q${f(mx)} ${f(my + wd)} ${f(tx)} ${f(ty + wd)}Z`;
    }
  }
  return d;
}
export const treeline = (opts = {}, cls = '') =>
  `<svg class="${cls}" viewBox="0 0 ${opts.w || 1600} ${opts.h || 320}" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false"><path d="${treePath(opts)}" fill="currentColor"/></svg>`;

const HOUSES = {
  hut: `<path d="M146 362L205 310l59 52z" fill="#6B4F3A"/><path d="M160 360h90v72h-90z" fill="#33281f"/><path d="M174 375h22v20h-22z" fill="#F2B163"/><path d="M214 381h22v51h-22z" fill="#F2B163" opacity=".8"/><path d="M160 345l45-28 45 28" stroke="#3a2b20" stroke-width="2" fill="none"/>`,
  duplex: `<path d="M136 432l69-170 69 170z" fill="#6B4F3A"/><path d="M158 432l47-118 47 118z" fill="#33281f"/><path d="M196 330h18v22h-18z" fill="#F2B163"/><path d="M178 382h18v18h-18zM214 382h18v18h-18z" fill="#F2B163" opacity=".9"/><path d="M196 404h18v28h-18z" fill="#F2B163" opacity=".7"/>`,
  cabin: `<path d="M214 380h84v52h-84z" fill="#33281f"/><path d="M204 383l52-38 52 38z" fill="#6B4F3A"/><path d="M228 394h18v16h-18zM264 394h18v16h-18z" fill="#F2B163"/><path d="M196 250h12v190h-12zM304 270h12v170h-12z" fill="#0f1712"/>${circ(202, 250, 38)}${circ(310, 262, 34)}`.replace(/(M\d+ \d+a[^Z]+Z)/g, '<path d="$1" fill="#0f1712"/>'),
  villa: `<path d="M95 360h210v72H95z" fill="#33281f"/><path d="M85 350h230v12H85z" fill="#6B4F3A"/><path d="M122 302h120v48H122z" fill="#2c231b"/><path d="M112 292h140v10H112z" fill="#6B4F3A"/><path d="M110 378h26v22h-26zM152 378h26v22h-26zM222 378h26v22h-26zM264 378h26v22h-26z" fill="#F2B163"/><path d="M140 314h30v20h-30zM196 314h30v20h-30z" fill="#F2B163" opacity=".85"/><path d="M190 400h20v32h-20z" fill="#F2B163" opacity=".7"/>`,
};
export function scene(kind = 'hut', seed = 11) {
  const id = `${kind}${seed}`;
  const st = rng(seed + 3);
  let starsSvg = '';
  for (let i = 0; i < 26; i++) starsSvg += `<circle cx="${f(st() * 400)}" cy="${f(st() * 230)}" r="${f(0.5 + st() * 1.1)}" fill="#F3EFE6" opacity="${f(0.25 + st() * 0.6)}"/>`;
  return `<svg class="scene" viewBox="0 0 400 500" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false">
<defs><linearGradient id="sk${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#121b16"/><stop offset=".62" stop-color="#26382c"/><stop offset="1" stop-color="#3b4c35"/></linearGradient>
<radialGradient id="gl${id}"><stop offset="0" stop-color="#E39A4B" stop-opacity=".5"/><stop offset="1" stop-color="#E39A4B" stop-opacity="0"/></radialGradient>
<linearGradient id="ms${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F3EFE6" stop-opacity="0"/><stop offset="1" stop-color="#F3EFE6" stop-opacity=".2"/></linearGradient></defs>
<rect width="400" height="500" fill="url(#sk${id})"/>${starsSvg}
<circle cx="${70 + (seed % 5) * 14}" cy="${110 + (seed % 3) * 16}" r="22" fill="#F3EFE6" opacity=".9"/><circle cx="${70 + (seed % 5) * 14}" cy="${110 + (seed % 3) * 16}" r="48" fill="#F3EFE6" opacity=".06"/>
<svg x="-10" y="190" width="420" height="250" viewBox="0 0 1600 320" preserveAspectRatio="none"><path d="${treePath({ seed: seed * 3, n: 22, min: 0.45, max: 1 })}" fill="#22332a"/></svg>
<rect y="300" width="400" height="140" fill="url(#ms${id})"/>
<ellipse cx="205" cy="390" rx="150" ry="90" fill="url(#gl${id})"/>
${HOUSES[kind] || HOUSES.hut}
<svg x="-20" y="360" width="440" height="140" viewBox="0 0 1600 320" preserveAspectRatio="none"><path d="${treePath({ seed: seed * 7, n: 30, min: 0.2, max: 0.85 })}" fill="#0c140f"/></svg>
</svg>`;
}

// ── pugmarks & silhouettes ───────────────────────────────────────────────────
const TIGER = '<path d="M30 64c0-13 10-19 20-19s20 6 20 19c0 10-6 15-12 14-3 0-5 3-8 3s-5-3-8-3c-6 1-12-4-12-14z"/><ellipse cx="26" cy="40" rx="7" ry="9.5" transform="rotate(-18 26 40)"/><ellipse cx="41" cy="27" rx="7" ry="10"/><ellipse cx="59" cy="27" rx="7" ry="10"/><ellipse cx="74" cy="40" rx="7" ry="9.5" transform="rotate(18 74 40)"/>';
export const PUGMARKS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true" focusable="false"><defs>
<symbol id="pm-tiger" viewBox="0 0 100 100">${TIGER}</symbol>
<symbol id="pm-leopard" viewBox="0 0 100 100"><g transform="translate(14 14) scale(.72)">${TIGER}</g></symbol>
<symbol id="pm-elephant" viewBox="0 0 100 100"><path d="M50 14c21 0 36 15 36 37S71 88 50 88 14 73 14 51s15-37 36-37z" fill-opacity=".22" stroke="currentColor" stroke-width="3"/><path d="M30 42l12 8 10-6 14 10M28 64l14-4 8 8 14-4M40 78l8-6" fill="none" stroke="currentColor" stroke-width="2" opacity=".55"/><ellipse cx="30" cy="22" rx="6" ry="4" transform="rotate(-30 30 22)"/><ellipse cx="44" cy="15" rx="6" ry="4"/><ellipse cx="58" cy="15" rx="6" ry="4"/><ellipse cx="71" cy="22" rx="6" ry="4" transform="rotate(30 71 22)"/></symbol>
<symbol id="pm-deer" viewBox="0 0 100 100"><path d="M46 14c-9 10-13 26-12 44 1 12 5 22 11 27 3-10 4-28 3-46-.5-10-1-18-2-25zM54 14c9 10 13 26 12 44-1 12-5 22-11 27-3-10-4-28-3-46 .5-10 1-18 2-25z"/></symbol>
<symbol id="pm-bison" viewBox="0 0 100 100"><path d="M47 12C30 16 20 36 22 58c2 16 12 28 25 30 2-22 2-52 0-76zM53 12c17 4 27 24 25 46-2 16-12 28-25 30-2-22-2-52 0-76z"/></symbol>
<symbol id="pm-boar" viewBox="0 0 100 100"><path d="M46 14c-8 8-11 22-10 36 1 8 4 14 9 17 2-16 3-36 1-53zM54 14c8 8 11 22 10 36-1 8-4 14-9 17-2-16-3-36-1-53z"/><ellipse cx="34" cy="82" rx="5" ry="7"/><ellipse cx="66" cy="82" rx="5" ry="7"/></symbol>
<symbol id="pm-bear" viewBox="0 0 100 100"><path d="M24 54c0-6 6-9 13-9h26c7 0 13 3 13 9 0 18-8 34-26 34S24 72 24 54z"/><ellipse cx="22" cy="38" rx="6" ry="7"/><ellipse cx="35" cy="30" rx="6" ry="7.5"/><ellipse cx="50" cy="27" rx="6" ry="7.5"/><ellipse cx="65" cy="30" rx="6" ry="7.5"/><ellipse cx="78" cy="38" rx="6" ry="7"/><path d="M20 29l-3-9M34 21l-2-10M50 18V8M66 21l2-10M80 29l3-9" stroke="currentColor" stroke-width="3" stroke-linecap="round" fill="none"/></symbol>
<symbol id="pm-monkey" viewBox="0 0 100 100"><path d="M32 52c0-8 6-12 19-12s19 4 19 12v16c0 12-8 20-19 20s-19-8-19-20z"/><rect x="33" y="16" width="8" height="28" rx="4"/><rect x="43" y="10" width="8" height="32" rx="4"/><rect x="53" y="11" width="8" height="31" rx="4"/><rect x="63" y="18" width="8" height="26" rx="4"/><rect x="14" y="46" width="8" height="24" rx="4" transform="rotate(-35 18 58)"/></symbol>
<symbol id="pm-reptile" viewBox="0 0 100 100"><path d="M50 6c-16 10 16 22 0 32s16 22 0 32-8 18 0 26" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round"/></symbol>
</defs></svg>`;

// Jointed silhouettes, so the footer animals can actually walk and graze.
// Asian elephant (twin-domed head, arched back), facing right, feet on y=196.
const eLeg = (x, w, top) => {
  const L = 196 - top;
  return `<path d="M${x} ${top}h${w}c1 ${f(L * 0.35)} 1 ${f(L * 0.7)} 2 ${L - 6}c0 4-2 6-6 6h-${w - 6}c-4 0-6-2-6-6 1-${f(L * 0.3)} 1-${f(L * 0.65)} 4-${L - 6}z"/>`;
};
const ELEPHANT = `<svg class="beast__svg" viewBox="0 0 300 200" aria-hidden="true" focusable="false">
<g class="leg leg--a far">${eLeg(74, 24, 108)}</g><g class="leg leg--b far">${eLeg(178, 23, 112)}</g>
<g class="body">
<path class="tail" d="M46 78c-7 14-9 32-8 50l-3 10 5 2 3-11c1-16 3-32 8-46z"/>
<path d="M44 74C58 40 112 26 152 30c36 2 52 16 60 14 6-16 20-22 32-18 8-6 20-2 22 8 6 12 8 28 6 44-1 20 4 50 10 76 3 12 8 20 14 18 2 6-6 12-14 8-10-6-18-32-24-60-2-10-6-16-12-14-6 4-10 0-12-6-2 10-6 20-10 26-22 14-100 16-126 8-20-4-44-12-52-28-6-10-6-22-2-32z"/>
<path class="flap" d="M226 52c-12 6-16 28-10 46 8 6 18 2 22-6 2-16-2-32-12-40z" fill="#17201a"/>
<path d="M252 112c10 6 18 10 26 8-8 6-20 4-28-2z" fill="#E9E1CF" opacity=".85"/>
</g>
<g class="leg leg--b">${eLeg(98, 26, 106)}</g><g class="leg leg--a">${eLeg(200, 25, 112)}</g>
</svg>`;
// Chital (spotted deer), facing left, feet on y=136. Stag gets antlers.
const deer = (stag) => `<svg class="beast__svg" viewBox="0 -34 150 172" aria-hidden="true" focusable="false">
<path d="M52 86h6l-1 26-2 23h-5l1-23zM110 84h12c1 14-3 22-1 31l-1 20h-5l1-20c-3-9-7-19-6-31z"/>
<path class="tail" d="M133 64c5 3 6 10 3 16h-4c1-5 0-10-2-14z"/>
<path d="M50 60c10-6 46-8 70-4 10 2 15 10 14 20-1 8-6 14-14 14-10 0-18-4-28-4-12 0-22 4-34 4-8 0-12-8-12-16 0-6 2-12 4-14z"/>
<path d="M62 86h6l-2 26-2 23h-5l1-23zM100 84h12c1 14-3 22-1 31l-1 20h-5l1-20c-3-9-7-19-6-31z"/>
<g class="neck">
<path d="M60 62c-6-14-11-26-14-34l-2-6c-4-4-10-4-14-2-6 2-14 6-18 10-3 3-1 7 3 7 7 0 15-1 21 1 4 8 8 20 12 34z"/>
<path class="ear" d="M42 22c6-8 14-10 18-8-4 6-10 10-16 12z"/>
${stag ? '<path d="M40 20c-2-12 2-26 10-36M39 13c-5-4-10-5-14-5M47 -6c0-6-2-12-6-16M50 -16c2-4 6-8 10-10" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"/>' : ''}
</g>
</svg>`;
const fireflies = (n, r = rng(4242)) => Array.from({ length: n }, () => {
  r(); r();
  return `<i style="--x:${f(4 + r() * 92)}%;--y:${f(8 + r() * 62)}%;--d:${f(r() * 6)}s;--t:${f(3.5 + r() * 4)}s"></i>`;
}).join('');
const ftrScene = () => `<div class="ftr__scene" aria-hidden="true" data-ftr-scene>
  <div class="ftr__glow"></div>
  ${treeline({ seed: 91, n: 54, min: 0.35, max: 1, h: 260 }, 'ftr__far')}
  <div class="ftr__flies">${fireflies(16)}</div>
  <div class="ftr__herd">
    <div class="beast beast--elephant">${ELEPHANT}</div>
    <div class="beast beast--elephant beast--calf">${ELEPHANT}</div>
  </div>
  <div class="beast beast--deer beast--stag">${deer(true)}</div>
  <div class="beast beast--deer beast--doe">${deer(false)}</div>
  ${treeline({ seed: 44, n: 90, min: 0.05, max: 0.3, h: 160, palms: 0 }, 'ftr__near')}
</div>`;

// ── shared chrome ────────────────────────────────────────────────────────────
const logo = (stack = false) => `${emblem(stack ? 'logo__mark logo__mark--stack' : 'logo__mark')}<span class="logo__type"><span class="logo__name">Forestree</span> <span class="logo__sub">Wilderness Holidays</span></span>`;

const NAV = [['stays', 'Stays'], ['wildlife', 'Wildlife'], ['experiences', 'Experiences'], ['gallery', 'Gallery'], ['wayanad', 'Wayanad'], ['reach', 'Getting here'], ['faq', 'FAQ']];

function header(base) {
  return `<a class="skip" href="#main">Skip to content</a>
<header class="hdr" data-hdr>
  <a class="hdr__logo logo" href="${base || './'}" aria-label="Forestree Wilderness Holidays, home">${logo()}</a>
  <nav class="hdr__nav" aria-label="Primary"><ul>${NAV.slice(0, 6).map(([id, l]) => `<li><a href="${base}#${id}">${l}</a></li>`).join('')}</ul></nav>
  <div class="hdr__actions">
    <button class="sound" type="button" aria-pressed="false" data-sound title="Forest ambience (synthesised, off by default)"><span class="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span><span class="sound__label">Sound <span class="sound__state">off</span></span></button>
    <a class="btn btn--amber btn--sm hdr__book" href="${base}#book" data-magnetic>Book direct</a>
    <button class="menu-btn" type="button" aria-expanded="false" aria-controls="menu" data-menu-btn><span class="menu-btn__lines" aria-hidden="true"><i></i><i></i></span><span class="sr-only">Open menu</span></button>
  </div>
</header>
<div class="menu" id="menu" data-menu hidden>
  <nav aria-label="Menu"><ol class="menu__list">${NAV.map(([id, l], i) => `<li><a href="${base}#${id}" data-menu-link><span class="menu__num">${pad(i + 1)}</span>${l}</a></li>`).join('')}<li><a href="${base}#book" data-menu-link><span class="menu__num">${pad(NAV.length + 1)}</span>Book</a></li></ol></nav>
  <div class="menu__foot">
    <a class="btn btn--amber" href="${wa(SITE.waDefault)}" target="_blank" rel="noopener">${icon('whatsapp')}Book on WhatsApp</a>
    <a class="btn btn--ghost" href="${SITE.phoneHref}">${icon('phone')}${SITE.phone}</a>
  </div>
</div>`;
}

function footer(base) {
  const soc = (name, url) => url
    ? `<li><a href="${url}" target="_blank" rel="noopener" aria-label="Forestree on ${name}">${icon(name.toLowerCase())}<span>${name}</span></a></li>`
    : SHOW_TBC ? `<li><span class="soc-ph">${icon(name.toLowerCase())}<span>${name}</span> ${tbc('link TBC')}</span></li>` : '';
  return `<footer class="ftr" id="contact">
  <div class="ftr__cta wrap">
    <p class="eyebrow">Sulthan Bathery, Wayanad</p>
    <h2 class="ftr__title" data-split><a href="${wa(SITE.waDefault)}" target="_blank" rel="noopener" data-cursor="Book">Come and stay a while</a></h2>
    <div class="ftr__btns">
      <a class="btn btn--amber btn--lg" href="${wa(SITE.waDefault)}" target="_blank" rel="noopener" data-magnetic>${icon('whatsapp')}Book on WhatsApp</a>
      <a class="btn btn--ghost btn--lg" href="${SITE.phoneHref}" data-magnetic>${icon('phone')}Call ${SITE.phone}</a>
    </div>
    <p class="ftr__direct">${icon('leaf')} Hosted by ${esc(SITE.owner.name)} and the Forestree caretakers</p>
  </div>
  <div class="ftr__grid wrap">
    <div class="ftr__col">
      <a class="logo logo--stack ftr__logo" href="${base || './'}" aria-label="Forestree Wilderness Holidays, home">${logo(true)}</a>
      <address class="ftr__addr">${SITE.address.street},<br>${SITE.address.locality}, ${SITE.address.district},<br>Kerala ${SITE.address.postal}, India</address>
      <a class="link-u" href="${SITE.mapsDirections}" target="_blank" rel="noopener">${icon('pin')}Get directions</a>
    </div>
    <div class="ftr__col">
      <h3 class="ftr__h">Talk to us</h3>
      <ul class="ftr__list">
        <li><a href="${SITE.phoneHref}">${icon('phone')}${SITE.phone}</a></li>
        <li><a href="${wa(SITE.waDefault)}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp</a></li>
        <li><a href="mailto:${SITE.email}">${icon('mail')}${SITE.email}</a></li>
      </ul>
      <h3 class="ftr__h">Follow</h3>
      <ul class="ftr__list ftr__soc">${soc('Instagram', SITE.social.instagram)}${soc('Facebook', SITE.social.facebook)}${soc('YouTube', SITE.social.youtube)}</ul>
    </div>
    <div class="ftr__col">
      <h3 class="ftr__h">Stays</h3>
      <ul class="ftr__list">${STAYS.map((s) => `<li><a href="${base}stays/${s.slug}/">${esc(s.full)}</a></li>`).join('')}</ul>
      <h3 class="ftr__h">Explore</h3>
      <ul class="ftr__list ftr__list--inline">${NAV.slice(1).map(([id, l]) => `<li><a href="${base}#${id}">${l}</a></li>`).join('')}</ul>
    </div>
    <div class="ftr__map" data-map>
      <iframe title="Map showing Forestree Wilderness Holidays near Sulthan Bathery" data-src="${SITE.mapsEmbed}" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      <a class="ftr__map-btn btn btn--ghost btn--sm" href="${SITE.mapsLink}" target="_blank" rel="noopener">Open in Google Maps ${icon('arrowUR')}</a>
    </div>
  </div>
  <div class="ftr__base wrap">
    <p class="ftr__copy">© ${new Date().getFullYear()} ${SITE.name}.<br>A way station in the Wayanad forest.</p>
    <p class="ftr__quote">“Habitat for wildlife is continually shrinking.”</p>
    <a href="#top" class="link-u ftr__top" data-top>Back to top ↑</a>
  </div>
  ${ftrScene()}
</footer>
<a class="wa-float" href="${wa(SITE.waDefault)}" target="_blank" rel="noopener" aria-label="Chat with Forestree on WhatsApp" data-magnetic>${icon('whatsapp')}<span class="wa-float__label">Book on WhatsApp</span></a>
<nav class="mbar" aria-label="Quick booking">
  <a href="${SITE.phoneHref}">${icon('phone')}<span>Call</span></a>
  <a href="${wa(SITE.waDefault)}" target="_blank" rel="noopener">${icon('whatsapp')}<span>WhatsApp</span></a>
  <a class="mbar__book" href="${base}#book">${icon('calendar')}<span>Book</span></a>
</nav>
<div class="cursor" aria-hidden="true"><span class="cursor__label"></span></div>
<div class="grain" aria-hidden="true"></div>
${lightbox()}`;
}

const lightbox = () => `<dialog class="lb" data-lb aria-label="Photo viewer">
  <figure class="lb__fig"><img class="lb__img" alt="" data-lb-img><figcaption class="lb__cap"><span data-lb-cap></span><span class="lb__count" data-lb-count></span></figcaption></figure>
  <button class="lb__btn lb__prev" type="button" data-lb-prev aria-label="Previous photo">${icon('chevL')}</button>
  <button class="lb__btn lb__next" type="button" data-lb-next aria-label="Next photo">${icon('chevR')}</button>
  <button class="lb__btn lb__close" type="button" data-lb-close aria-label="Close photo viewer">${icon('close')}</button>
</dialog>`;

const FONTS = 'https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,144,300..400;1,144,300..400&family=Manrope:wght@400..700&family=Poppins:wght@300;800&display=swap';
const LIBS = [
  'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/gsap.min.js',
  'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/ScrollTrigger.min.js',
  'https://cdn.jsdelivr.net/npm/gsap@3.13.0/dist/SplitText.min.js',
  'https://cdn.jsdelivr.net/npm/lenis@1.3.4/dist/lenis.min.js',
];

export function layout({ title, description, path, base, body, schema = [], hero, heroMobile, page = 'home', preloader = false }) {
  const url = SITE.url + path;
  const og = imgUrl(PHOTOS[hero || 'hutNight'], 1200, 1200 / 630);
  const heroP = hero && PHOTOS[hero];
  return `<!doctype html>
<html lang="en-IN">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${esc(title)}</title>
<meta name="description" content="${attr(description)}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#1F2E25">
<meta name="robots" content="index, follow, max-image-preview:large">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${SITE.name}">
<meta property="og:title" content="${attr(title)}">
<meta property="og:description" content="${attr(description)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${og}">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:locale" content="en_IN">
<meta name="twitter:card" content="summary_large_image">
<meta name="geo.region" content="IN-KL">
<meta name="geo.placename" content="Sulthan Bathery, Wayanad">
<meta name="geo.position" content="${SITE.geo.lat};${SITE.geo.lng}">
<link rel="icon" href="${base}assets/img/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${base}assets/img/favicon.svg">
<link rel="manifest" href="${base}manifest.webmanifest">
<link rel="preconnect" href="https://static.wixstatic.com">
<link rel="preconnect" href="https://a0.muscache.com">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="preconnect" href="https://cdn.jsdelivr.net" crossorigin>
${heroP ? heroPreload(heroP, PHOTOS[heroMobile] || heroP) : ''}
<script>/* web fonts are requested right after first paint (text paints at once in the fallback face, display=swap) */(function(){var on;function f(){if(on)return;on=1;var l=document.createElement('link');l.rel='stylesheet';l.href=${JSON.stringify(FONTS).replace(/&/g, '\\u0026')};document.head.appendChild(l)}try{new PerformanceObserver(function(x){if(x.getEntriesByName('first-contentful-paint').length)setTimeout(f,0)}).observe({type:'paint',buffered:true})}catch(e){}addEventListener('load',function(){setTimeout(f,800)})})()</script>
<noscript><link rel="stylesheet" href="${FONTS}"></noscript>
<link rel="stylesheet" href="${base}assets/css/main.min.css">
<script>(function(d){var h=d.documentElement;h.classList.add('js');if(!matchMedia('(prefers-reduced-motion: reduce)').matches){h.classList.add('anim');setTimeout(function(){if(!window.__ft)h.classList.remove('anim')},3500)}try{if(sessionStorage.getItem('ft-seen'))h.classList.add('seen')}catch(e){}})(document)</script>
${schema.map((s) => `<script type="application/ld+json">${JSON.stringify(s)}</script>`).join('\n')}
${LIBS.map((s) => `<script defer src="${s}"></script>`).join('\n')}
<script defer src="${base}assets/js/main.js"></script>
</head>
<body class="page-${page}">
${PUGMARKS}
${preloader ? `<div class="preloader" aria-hidden="true">
  <svg class="preloader__line" viewBox="0 0 300 100" fill="none"><path pathLength="1" d="M0 80H18L28 46L38 80H46C46 60 52 52 60 52S74 60 74 72V80H84L96 26L108 80H118C118 66 124 58 131 58S144 66 144 80H152L160 56L168 80H178C176 52 186 40 198 40S220 52 218 80H228L238 50L248 80H256C256 68 262 62 268 62S280 68 280 80H300"/></svg>
  <p class="preloader__word">Forestree</p>
</div>` : ''}
${header(base)}
<main id="main">
${body}
</main>
${footer(base)}
</body>
</html>`;
}

// ── HOME SECTIONS ────────────────────────────────────────────────────────────
const sectionHead = (_num, eyebrow, title, lede = '', cls = '') => `<header class="shead ${cls}">
  <p class="eyebrow">${eyebrow}</p>
  <h2 class="h-xl" data-split>${title}</h2>
  ${lede ? `<p class="shead__lede" data-reveal>${lede}</p>` : ''}
</header>`;

const stayOptions = (selected = '') => `<option value="">Any stay</option>${STAYS.map((s) => `<option value="${attr(s.full)}"${s.full === selected ? ' selected' : ''}>${esc(s.full)}</option>`).join('')}`;
const guestOptions = (sel = 2) => Array.from({ length: 10 }, (_, i) => `<option value="${i + 1}"${i + 1 === sel ? ' selected' : ''}>${i + 1} guest${i ? 's' : ''}</option>`).join('');

function availBar() {
  return `<form class="avail" data-wa-form aria-label="Check availability" novalidate>
  <div class="avail__field"><label for="av-stay">Stay</label><select id="av-stay" name="stay">${stayOptions()}</select></div>
  <div class="avail__field"><label for="av-in">Check-in</label><input id="av-in" name="checkin" type="date" data-date-in></div>
  <div class="avail__field"><label for="av-out">Check-out</label><input id="av-out" name="checkout" type="date" data-date-out></div>
  <div class="avail__field"><label for="av-g">Guests</label><select id="av-g" name="guests">${guestOptions(2)}</select></div>
  <button class="btn btn--amber avail__btn" type="submit" data-magnetic>${icon('whatsapp')}<span>Check availability</span></button>
  <p class="avail__hint">Opens WhatsApp with your dates filled in. Check-in after ${SITE.checkIn}, check-out by ${SITE.checkOut}.</p>
</form>`;
}

function hero() {
  return `<section class="hero" id="top" aria-labelledby="hero-title" data-intro="preloader">
  <div class="hero__media" data-hero-media>${heroPicture('hutNight', 'hero__img')}</div>
  <div class="hero__shade" aria-hidden="true"></div>
  <div class="hero__fog hero__fog--a" aria-hidden="true" data-speed="0.25"></div>
  <div class="hero__fog hero__fog--b" aria-hidden="true" data-speed="0.5"></div>
  ${treeline({ seed: 23, n: 46, min: 0.18, max: 0.62, h: 320 }, 'hero__trees')}
  <div class="hero__inner wrap">
    <p class="eyebrow hero__eyebrow" data-hero-fade>${icon('pin')}Forest homestay · Sulthan Bathery, Wayanad</p>
    <h1 class="hero__title" id="hero-title" data-hero-split>Sleep where the <em>wild things</em> roam</h1>
    <div class="hero__meta" data-hero-fade>
      <p class="hero__lede">Two jungle huts, a treehouse and a villa on a 4-acre forest farm bordering the Wayanad Forest Reserve.</p>
      <a class="rating-chip" href="#reviews">${stars(SITE.google.rating, 'hero')}<span><b>${SITE.google.rating}</b> · ${SITE.google.count} Google reviews</span></a>
    </div>
  </div>
  <div class="hero__avail wrap" data-hero-fade>${availBar()}</div>
  <a class="hero__scroll" href="#story" aria-label="Scroll to the story"><span>Scroll</span><i aria-hidden="true"></i></a>
</section>`;
}

function story() {
  const o = SITE.owner;
  const owner = o && o.story
    ? `<p class="story__owner">${esc(o.story)} <b>— ${esc(o.name)}</b></p>`
    : o ? `<p class="story__owner">Your host is ${esc(o.name)}, who has been welcoming guests here for ${o.years} years. Day to day, the caretakers on site look after you, around the clock.</p>`
      : SHOW_TBC ? `<div class="ph-card"><p>${tbc('Owner story TBC')}</p></div>` : '';
  return `<section class="story section" id="story" aria-labelledby="story-title">
  <div class="wrap story__grid">
    <header class="story__head">
      <p class="eyebrow">About Forestree</p>
      <h2 class="h-xl" id="story-title" data-split>Four acres of forest, and a reserve next door</h2>
    </header>
    <figure class="story__img" data-wipe>${img('hutTall', { sizes: '(min-width: 900px) 30vw, 70vw', max: 1600 })}<figcaption>Jaguar Paw, beneath the canopy</figcaption></figure>
    <div class="story__body">
      <p class="lead" data-reveal>Forestree is a 4-acre private forestry farm on the edge of the Wayanad Forest Reserve. You drive in along our own 200-metre private road, and the town of Sulthan Bathery, about 3 km away, falls quiet behind you.</p>
      <p data-reveal>The forest here is not a backdrop. Elephants, deer, gaur and the occasional big cat share this land, and the huts are built to let you live quietly alongside them: a campfire in the evening, birdsong in the morning, a pool under the trees, and a caretaker on hand day and night.</p>
      <div data-reveal>${owner}</div>
    </div>
    <blockquote class="quote" data-reveal>
      <svg class="quote__mark" viewBox="0 0 60 44" aria-hidden="true"><path d="M0 44V26C0 11 8 2 24 0l2 6C16 9 12 15 12 22h12v22zm34 0V26C34 11 42 2 58 0l2 6c-10 3-14 9-14 16h12v22z" fill="currentColor"/></svg>
      <p data-split>Habitat for wildlife is continually shrinking. I can at least provide a way station.</p>
      <footer>Peter Coyote <span>· the thought behind Forestree</span></footer>
    </blockquote>
    <dl class="facts">
      <div data-reveal><dt>4<small>acres</small></dt><dd>Private forest farm</dd></div>
      <div data-reveal><dt>200<small>m</small></dt><dd>Our own private road in</dd></div>
      <div data-reveal><dt>24<small>h</small></dt><dd>Caretaker on site</dd></div>
      <div data-reveal><dt>${SITE.google.rating}<small>★</small></dt><dd>${SITE.google.count} Google reviews</dd></div>
    </dl>
  </div>
</section>`;
}

const stayMedia = (s, sizes, i = 0) => s.cardPhoto
  ? img(s.cardPhoto, { sizes, ratio: 4 / 5, max: 1600, cls: 'stay-card__img' })
  : `${scene(s.scene, 11 + i * 7)}${tbc(`Photos of ${s.name} TBC`).replace('class="ph"', 'class="ph ph--on-media"')}`;

const priceLine = (s) => (s.price
  ? `from <b>${inr(s.price)}</b> / night`
  : SHOW_TBC ? `from <b>${tbc('₹ TBC')}</b> / night` : 'Rates on request, by date');
const ratingLine = (s) => s.rating
  ? `${icon('star', 'i--fill')}<b>${s.rating.value}</b> <span>(${s.rating.count} ${s.rating.source} reviews)</span>`
  : `${icon('star', 'i--fill')}<span>New on the forest floor</span>`;
const guestsLine = (s) => s.guests ? `Up to ${s.guests} guests` : `Guests ${tbc('TBC')}`;

function stays(base) {
  return `<section class="stays" id="stays" aria-labelledby="stays-title" data-stays>
  <div class="stays__viewport" data-stays-viewport>
    <div class="stays__track" data-stays-track style="--n:${STAYS.length + 1}">
      <header class="stays__intro">
        <p class="eyebrow">The stays</p>
        <h2 class="h-xl" id="stays-title" data-split>Four places to stay</h2>
        <p class="shead__lede">A hut for four, a duplex for two, a treehouse and a two-bedroom villa. Each one is private, and each one faces the trees.</p>
        <p class="stays__hint" aria-hidden="true"><span>Scroll</span><i></i></p>
        <div class="stays__nav">
          <p class="stays__count" aria-hidden="true"><b data-stays-now>01</b><span>/ ${pad(STAYS.length)}</span></p>
          <p class="stays__swipe" aria-hidden="true">Swipe<i></i></p>
          <div class="stays__btns">
            <button type="button" class="stays__btn stays__btn--prev" data-stays-prev aria-label="Previous stay" disabled>${icon('arrow')}</button>
            <button type="button" class="stays__btn" data-stays-next aria-label="Next stay">${icon('arrow')}</button>
          </div>
        </div>
      </header>
      ${STAYS.map((s, i) => `<article class="stay-card" data-stay-card>
        <a class="stay-card__link" href="${base}stays/${s.slug}/" data-cursor="Explore">
          <div class="stay-card__media">${stayMedia(s, '(min-width: 900px) 34vw, 82vw', i)}</div>
          <div class="stay-card__body">
            <p class="stay-card__kind">${esc(s.kind)}</p>
            <h3 class="stay-card__name">${esc(s.name)}</h3>
            <p class="stay-card__tag">${esc(s.tagline)}</p>
            <ul class="stay-card__meta">
              <li>${icon('users')}${guestsLine(s)}</li>
              <li class="stay-card__rating">${ratingLine(s)}</li>
            </ul>
            <p class="stay-card__price">${priceLine(s)}</p>
            <span class="stay-card__cta">Explore the stay ${icon('arrow')}</span>
          </div>
        </a>
      </article>`).join('')}
      <aside class="stays__outro">
        <p class="h-md">Can’t decide?</p>
        <p>Tell us who’s coming and when. We’ll suggest the right hut.</p>
        <a class="btn btn--amber" href="${wa("Hi Forestree, which stay would suit us? We are [number] guests, dates [dates].")}" target="_blank" rel="noopener" data-magnetic>${icon('whatsapp')}Ask on WhatsApp</a>
      </aside>
    </div>
  </div>
  <div class="stays__progress" aria-hidden="true"><i data-stays-bar></i></div>
</section>`;
}

function trail() {
  // a tiger's line of pugmarks wandering across the section
  let prints = '';
  const N = 16;
  for (let i = 0; i < N; i++) {
    const t = i / (N - 1);
    const x = 40 + t * 1120;
    const yC = 520 - t * 380 + Math.sin(t * Math.PI * 2.2) * 70;
    const dx = 1120, dy = -380 + Math.cos(t * Math.PI * 2.2) * 70 * Math.PI * 2.2;
    const ang = (Math.atan2(dy, dx) * 180) / Math.PI + 90;
    const side = i % 2 ? 1 : -1;
    const ox = Math.cos((ang * Math.PI) / 180) * 18 * side, oy = Math.sin((ang * Math.PI) / 180) * 18 * side;
    prints += `<use href="#pm-tiger" class="print" width="40" height="40" x="-20" y="-20" transform="translate(${f(x + ox)} ${f(yC + oy)}) rotate(${f(ang)})"/>`;
  }
  return `<svg class="wild__trail" viewBox="0 0 1200 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true" focusable="false">${prints}</svg>`;
}

function wildlife() {
  return `<section class="wild section section--dark" id="wildlife" aria-labelledby="wild-title">
  ${trail()}
  <div class="wrap">
    <div class="wild__top">
      <header class="shead">
        <p class="eyebrow">Living with wildlife</p>
        <h2 class="h-xl" id="wild-title" data-split>Who else lives here</h2>
      </header>
      <div class="wild__intro" data-reveal>
        <p class="lead">Our land borders the Wayanad Forest Reserve, part of one of India’s richest wildlife corridors. Guests call it an active tiger zone, and yet Sulthan Bathery town is only minutes away.</p>
        <p>You will rarely see the big animals. You will hear them, and in the morning you may find their tracks.</p>
      </div>
    </div>
    <div class="wild__body">
      <figure class="wild__photo" data-wipe>${img('sign', { sizes: '(min-width: 900px) 40vw, 92vw', ratio: 4 / 3, max: 1440 })}
        <figcaption>
          <blockquote><p>“The forest walk just behind the property was crazy, we even spotted a pugmark.”</p></blockquote>
          <span>Siddharth, Peaking Jungle · Airbnb review</span>
        </figcaption>
      </figure>
      <div class="ledger-wrap">
        <p class="ledger__hint" aria-hidden="true"><span>Swipe through who lives here</span><i></i></p>
        <dl class="ledger" data-ledger tabindex="0" aria-label="Animals around Forestree">
          ${ANIMALS.map((a, i) => `<div class="ledger__row" data-ledger-row><svg class="ledger__print" aria-hidden="true" focusable="false"><use href="#pm-${a.key}"/></svg><span class="ledger__n" aria-hidden="true">${pad(i + 1)} / ${pad(ANIMALS.length)}</span><dt>${a.name}</dt><dd>${a.note}</dd></div>`).join('')}
        </dl>
        <div class="ledger__bar" aria-hidden="true"><i data-ledger-bar></i></div>
      </div>
    </div>
    <div class="safety" id="safety">
      <header class="safety__head">
        <h3 class="h-lg" data-split>Staying safe</h3>
        <p>Six rules keep you and the animals safe. The caretaker will go through them with you when you arrive.</p>
      </header>
      <ol class="safety__list">
        ${SAFETY.map(([ic, t, d], i) => `<li class="safety__card" data-safety><div class="safety__top"><span class="safety__n" aria-hidden="true">${pad(i + 1)}</span><span class="safety__ic">${icon(ic)}</span></div><div><h4>${t}</h4><p>${d}</p></div></li>`).join('')}
      </ol>
    </div>
  </div>
  <div class="wild__sil" aria-hidden="true">
    ${treeline({ seed: 57, n: 40, min: 0.3, max: 1, h: 300 }, 'wild__trees')}
  </div>
</section>`;
}

function experiences() {
  const tile = (e) => `<li class="exp-tile${e.photo ? '' : ' exp-tile--art'}" data-cursor="Explore">
    <div class="exp-tile__bg">${e.photo ? img(e.photo, { sizes: '(min-width: 900px) 40vw, 92vw', max: 1440 }) : ''}</div>
    <div class="exp-tile__content">
      <h3 class="exp-tile__title">${esc(e.title)}${e.tbc ? ` ${tbc('confirm we offer this')}` : ''}</h3>
      <div class="exp-tile__more">
        <p>${esc(e.text)}</p>
        ${e.href
          ? `<a class="link-u" href="${e.href}">${e.href === '#food' ? 'See the menu' : 'Places nearby'} ${icon('arrow')}</a>`
          : `<a class="link-u" href="${wa(`Hi Forestree, I'd like to know more about: ${e.title}`)}" target="_blank" rel="noopener">Ask about this ${icon('arrowUR')}</a>`}
      </div>
    </div>
  </li>`;
  return `<section class="exp section" id="experiences" aria-labelledby="exp-title">
  <div class="wrap">
    ${sectionHead('', 'Experiences', 'What to do here', 'Nothing is scheduled. Most of it starts at your door.').replace('data-split>', 'id="exp-title" data-split>')}
    <ul class="exp__rows" role="list">
      <li class="exp__row"><ul class="exp__row-inner" role="list">${EXPERIENCES.slice(0, 4).map(tile).join('')}</ul></li>
      <li class="exp__row"><ul class="exp__row-inner" role="list">${EXPERIENCES.slice(4).map(tile).join('')}</ul></li>
    </ul>
  </div>
</section>`;
}

// ── menu artwork: engraved-style line drawings (stroke only, drawn in on scroll)
const drawn = (body) => body.replace(/<path /g, '<path pathLength="1" ');
const MENU_ART = {
  // filter coffee: tumbler standing in its davara, steam rising
  Breakfast: drawn('<path d="M17 13h14l-1.6 19H18.6z"/><path d="M16.4 13h15.2"/><path d="M8 31h32"/><path d="M9.5 31c2 7 7 10 14.5 10s12.5-3 14.5-10"/><path d="M19 41.5h10"/><path d="M21 9c-1.6-1.6 1.6-3.2 0-5"/><path d="M27 9c-1.6-1.6 1.6-3.2 0-5"/>'),
  // biryani handi with its lid on
  'Lunch & dinner': drawn('<path d="M8 25h32"/><path d="M10 25c0 9 6 15 14 15s14-6 14-15"/><path d="M12 25c1-7 6-11 12-11s11 4 12 11"/><path d="M24 14v-3"/><path d="M21.5 11h5"/><path d="M10 29H6.5M38 29h3.5"/><path d="M18 8c-1.4-1.4 1.4-2.8 0-4.4"/><path d="M30 8c-1.4-1.4 1.4-2.8 0-4.4"/>'),
  // two samosas
  'Little bites': drawn('<path d="M5 37l12-21 12 21z"/><path d="M8 33.5h18"/><path d="M17 16v3"/><path d="M21 37l10-17 11 17z"/><path d="M24 33.5h15"/><path d="M31 20v3"/>'),
  // charcoal grill with flames
  BBQ: drawn('<path d="M7 28h34"/><path d="M8 28c2 6 8 9 16 9s14-3 16-9"/><path d="M16 36l-4 7M32 36l4 7"/><path d="M18 24c-4-4 0-8-1-13 4 3 6 8 3 13"/><path d="M27 24c-3-3 0-7 0-10 3 2 5 6 3 10"/><path d="M12 31h24"/>'),
};
// curry-leaf sprig for the card's corner
const sprig = () => {
  let leaves = '';
  for (let i = 0; i < 9; i++) {
    const t = i / 8, x = 10 + t * 150, y = 20 + Math.sin(t * 2.4) * 26, side = i % 2 ? 1 : -1, a = -18 + t * 30 + side * 52;
    leaves += `<path d="M0 0C6-7 20-8 30 0C20 8 6 7 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(1 - t * 0.35)})"/><path d="M0 0H26" transform="translate(${f(x)} ${f(y)}) rotate(${f(a)}) scale(${f(1 - t * 0.35)})" fill="none"/>`;
  }
  return `<svg class="menu-card__sprig" viewBox="-10 -30 200 110" aria-hidden="true" focusable="false"><path d="M0 18C50 22 110 50 170 34" fill="none"/>${leaves}</svg>`;
};
const BANANA_LEAF = `<svg class="menu-card__leaf" viewBox="0 0 400 160" aria-hidden="true" focusable="false"><path d="M6 96C70 18 250 -6 394 44 330 130 140 170 6 96Z"/><path d="M6 96C120 70 260 50 394 44" fill="none"/>${Array.from({ length: 16 }, (_, i) => { const x = 40 + i * 21; const y = 96 - (x / 394) * 52; return `<path d="M${f(x)} ${f(y + 4 - i * 0.6)}l${f(14 + i)} -${f(40 - i * 1.4)}M${f(x)} ${f(y + 4 - i * 0.6)}l${f(10 + i)} ${f(40 - i * 1.6)}" fill="none"/>`; }).join('')}</svg>`;
const ORNAMENT = `<svg class="menu-card__orn" viewBox="0 0 240 20" aria-hidden="true" focusable="false"><path pathLength="1" d="M4 10H96M144 10H236"/><path pathLength="1" d="M120 2C112 6 112 14 120 18 128 14 128 6 120 2Z"/><path pathLength="1" d="M120 10C112 6 104 6 100 10 104 14 112 14 120 10ZM120 10C128 6 136 6 140 10 136 14 128 14 120 10Z"/></svg>`;

function food() {
  return `<section class="food section section--dark" id="food" aria-labelledby="food-title">
  <div class="wrap food__grid">
    <div class="food__side">
      ${sectionHead('', 'From the kitchen', 'The menu').replace('data-split>', 'id="food-title" data-split>')}
      <p class="food__lede" data-reveal>South Indian breakfasts, Kerala parotta and biryani, and a whole chicken for the grill. The caretaker orders it for you from a kitchen nearby.</p>
      <figure class="food__img" data-wipe>${img('pjDeck', { sizes: '(min-width: 900px) 34vw, 92vw', ratio: 4 / 3, max: 1440 })}</figure>
    </div>
    <div class="menu-card" data-reveal data-menu-card>
      ${sprig()}${BANANA_LEAF}
      <header class="menu-card__head">
        <p class="menu-card__kicker">Forestree · Wayanad</p>
        <p class="menu-card__title">Menu</p>
        <p class="menu-card__sub">Kerala cooking, ordered for your stay</p>
        ${ORNAMENT}
      </header>
      <div class="menu-card__body">
      ${MENU.sections.map((s) => `<section class="menu-card__sec">
        <header>${MENU_ART[s.name] ? `<svg class="menu-card__art" viewBox="0 0 48 48" aria-hidden="true" focusable="false">${MENU_ART[s.name]}</svg>` : ''}<div><h3>${esc(s.name)}</h3><p>${esc(s.time)}</p></div></header>
        <ul role="list">${s.items.map(([n, p]) => `<li><span>${esc(n)}</span><i aria-hidden="true"></i><b>₹${esc(p)}</b></li>`).join('')}</ul>
      </section>`).join('')}
      </div>
      <p class="menu-card__note">${esc(MENU.note)}</p>
      <a class="btn btn--amber menu-card__btn" href="${wa('Hi Forestree, I would like to order food for my stay: ')}" target="_blank" rel="noopener">${icon('whatsapp')}Order on WhatsApp</a>
    </div>
  </div>
</section>`;
}

function day() {
  const first = DAY[0];
  return `<section class="day" id="day" aria-labelledby="day-title" data-day style="--day-bg:${first.bg};--day-fg:${first.fg};--day-accent:${first.accent}">
  <div class="day__sticky" aria-hidden="true">
    <div class="day__visual">
      <svg class="day__sky" viewBox="0 0 400 210" data-day-sky>
        <path class="day__arc" d="M20 200A180 180 0 0 1 380 200" fill="none" stroke="currentColor" stroke-dasharray="2 6" data-day-arc/>
        <g class="day__stars">${Array.from({ length: 14 }, (_, i) => `<circle cx="${30 + ((i * 97) % 340)}" cy="${20 + ((i * 53) % 120)}" r="${1 + (i % 3) * 0.4}"/>`).join('')}</g>
        <circle class="day__sun" r="13" cx="20" cy="200" data-day-sun/>
      </svg>
      <div class="day__frame">${DAY.map((d, i) => `<div class="day__photo${i ? '' : ' is-active'}" data-day-photo>${img(d.photo, { sizes: '(min-width: 900px) 38vw, 1px', ratio: 4 / 5, max: 1200, alt: '' })}</div>`).join('')}</div>
      <p class="day__clock" data-day-clock>${first.time}</p>
    </div>
  </div>
  <div class="day__steps">
    <header class="day__intro">
      <p class="eyebrow">A day at Forestree</p>
      <h2 class="h-xl" id="day-title" data-split>From misty dawn to campfire night</h2>
    </header>
    <div class="day__list">
    <div class="day__line" aria-hidden="true"><i data-day-line></i></div>
    ${DAY.map((d, i) => `<article class="day__step" data-day-step data-bg="${d.bg}" data-fg="${d.fg}" data-accent="${d.accent}" data-time="${d.time}" data-sun="${d.sun}" style="--step-bg:${d.bg};--step-fg:${d.fg};--step-accent:${d.accent}">
      <span class="day__dot" aria-hidden="true"></span>
      <p class="day__time">${d.time}</p>
      <h3 class="day__label">${d.label}</h3>
      <div class="day__mphoto" data-day-mphoto>${img(d.photo, { sizes: '(min-width: 900px) 1px, 84vw', ratio: 4 / 3, max: 1200 })}</div>
      <p class="day__text">${d.text}</p>
    </article>`).join('')}
    </div>
  </div>
</section>`;
}

function gallery() {
  return `<section class="gallery section" id="gallery" aria-labelledby="gal-title">
  <div class="wrap">
    ${sectionHead('', 'Gallery', 'The farm in pictures').replace('data-split>', 'id="gal-title" data-split>')}
    <ul class="masonry" role="list" data-lb-group="home">
      ${GALLERY.map((k, i) => `<li class="masonry__item" data-reveal><button type="button" class="masonry__btn" data-lb-open="${i}" data-cursor="View" data-full="${imgUrl(PHOTOS[k], 2200)}" data-alt="${attr(PHOTOS[k].alt)}" aria-label="View photo: ${attr(PHOTOS[k].alt)}">${img(k, { sizes: '(min-width: 1100px) 31vw, (min-width: 640px) 46vw, 92vw', max: 1600 })}</button></li>`).join('')}
    </ul>
  </div>
</section>`;
}

function reviews() {
  const badges = [
    { label: 'Google', value: SITE.google.rating, count: SITE.google.count, sub: 'Forestree Wilderness Holidays', href: SITE.mapsLink },
    ...STAYS.filter((s) => s.rating).map((s) => ({ label: 'Airbnb', value: s.rating.value, count: s.rating.count, sub: s.full, href: s.airbnb })),
  ];
  return `<section class="reviews section" id="reviews" aria-labelledby="rev-title">
  <div class="wrap">
    ${sectionHead('', 'Guest reviews', 'What guests say').replace('data-split>', 'id="rev-title" data-split>')}
    <ul class="badges" role="list">
      ${badges.map((b, i) => `<li class="badge${i === 0 ? ' badge--main' : ''}" data-reveal>
        ${b.href ? `<a href="${b.href}" target="_blank" rel="noopener">` : '<div>'}
          <span class="badge__src">${b.label}</span>
          <span class="badge__val">${b.value}</span>
          ${stars(b.value, 'b' + i)}
          <span class="badge__count">${b.count} reviews</span>
          <span class="badge__sub">${esc(b.sub)}</span>
        ${b.href ? '</a>' : '</div>'}
      </li>`).join('')}
    </ul>
    <div class="rv" data-slider aria-roledescription="carousel" aria-label="Guest reviews">
      <div class="rv__track" data-slider-track tabindex="0" aria-label="Reviews: scroll horizontally">
        ${REVIEWS.map((r, i) => `<figure class="rv__slide${r.text.length > 150 ? ' rv__slide--long' : r.text.length > 90 ? ' rv__slide--mid' : ''}" data-slide aria-roledescription="slide" aria-label="${i + 1} of ${REVIEWS.length}">
          ${stars(r.stars, 'r' + i)}
          <blockquote><p>${esc(r.text)}</p></blockquote>
          <figcaption><b>${esc(r.name)}</b> · ${r.stay ? `stayed at ${esc(r.stay)} · ` : ''}${r.source} review${r.date ? `, ${esc(r.date)}` : ''}</figcaption>
        </figure>`).join('')}
      </div>
      <div class="rv__ctrl">
        <button class="rv__btn" type="button" data-slider-prev aria-label="Previous review">${icon('chevL')}</button>
        <p class="rv__count" aria-live="polite"><span data-slider-cur>1</span> / ${REVIEWS.length}</p>
        <button class="rv__btn" type="button" data-slider-next aria-label="Next review">${icon('chevR')}</button>
        <a class="link-u rv__all" href="${SITE.mapsLink}" target="_blank" rel="noopener">Read all ${SITE.google.count} reviews on Google ${icon('arrowUR')}</a>
      </div>
    </div>
  </div>
</section>`;
}

function mapSvg() {
  const roads = `<path class="map__road" d="M370 240C330 270 260 300 214 310S170 360 147 400 120 470 90 500"/>
  <path class="map__road" d="M370 240C430 250 480 248 526 250S580 246 600 240"/>
  <path class="map__road" d="M214 310C190 260 160 180 126 120S90 40 70 0"/>
  <path class="map__road map__road--minor" d="M370 240C380 262 372 285 366 300"/>
  <path class="map__road map__road--minor" d="M214 310C250 330 270 370 296 405"/>`;
  return `<svg class="map__svg" viewBox="0 0 600 500" role="img" aria-labelledby="map-t map-d">
  <title id="map-t">Illustrated map of Wayanad</title>
  <desc id="map-d">Forestree near Sulthan Bathery in east Wayanad, with Muthanga to the east, Edakkal Caves to the south, Kalpetta, Chembra Peak, Soochipara Falls and Pookode Lake to the south-west, Banasura Sagar Dam to the west and Kuruva Island to the north-west.</desc>
  <path class="map__land" d="M60 70C120 30 200 40 260 60S380 70 440 110 560 160 580 220 560 330 520 380 420 450 340 470 200 480 130 440 50 380 30 280 30 160 60 70z"/>
  <path class="map__hatch" d="M150 420c20-10 40-30 70-28M120 380c25-6 40-20 60-20M470 200c20 10 40 8 60 0M500 300c10 20 30 30 50 26M300 90c20 14 50 10 70 22"/>
  <g class="map__trees">${[[460, 170], [490, 320], [270, 140], [160, 300], [330, 430], [100, 200], [420, 380], [540, 200]].map(([x, y]) => `<path d="M${x} ${y - 14}l7 12h-4l6 10h-18l6-10h-4z"/>`).join('')}</g>
  ${roads}
  <circle class="map__river" cx="0" cy="0" r="0"/>
  <path class="map__water" d="M60 236c10-10 30-12 40-2s6 24-8 26-36-12-32-24z"/>
  <path class="map__water" d="M196 92c8-6 24-6 30 4s-4 18-16 16-20-12-14-20z"/>
  <text class="map__town" x="214" y="330">Kalpetta</text>
  <text class="map__town" x="104" y="140">Mananthavady</text>
  <text class="map__town" x="424" y="282">Sulthan Bathery</text>
  <text class="map__dir" x="590" y="226" text-anchor="end">Mysuru · Bengaluru →</text>
  <text class="map__dir" x="20" y="490">↙ Kozhikode airport</text>
  <text class="map__dir" x="20" y="24">↖ Kannur airport</text>
  ${PLACES.map((p, i) => `<g class="map__pin" data-pin="${i}" transform="translate(${p.x} ${p.y})"><circle r="13"/><text y="4.5" text-anchor="middle">${i + 1}</text></g>`).join('')}
  <g class="map__home" transform="translate(370 240)"><circle class="map__pulse" r="22"/><circle r="15"/><path d="M0 -9l6 8h-3l4 6H-7l4-6h-3z"/></g>
  <text class="map__home-label" x="346" y="212" text-anchor="end">Forestree</text>
  <g class="map__compass" transform="translate(548 452)"><circle r="22"/><path d="M0 -16l5 16h-10z"/><text y="-24" text-anchor="middle">N</text></g>
</svg>`;
}

function wayanad() {
  return `<section class="explore section" id="wayanad" aria-labelledby="way-title">
  <div class="wrap">
    ${sectionHead('', 'Explore Wayanad', 'Caves, peaks &amp; elephant country', 'Forestree sits in east Wayanad, close to Sulthan Bathery. Most of the district’s icons are an easy day out.').replace('data-split>', 'id="way-title" data-split>')}
    <div class="explore__grid">
      <figure class="map" data-reveal>${mapSvg()}</figure>
      <ol class="places" role="list">
        ${PLACES.map((p, i) => `<li class="place" data-place="${i}" tabindex="0">
          <span class="place__n">${i + 1}</span>
          <div class="place__body"><h3 class="place__name">${p.name}</h3><p class="place__sub">${p.sub}</p><p class="place__text">${p.text}</p></div>
          <span class="place__km">≈ ${p.km}<small>km</small></span>
        </li>`).join('')}
      </ol>
    </div>
    <p class="note">${icon('alert')} Distances are approximate road distances from Forestree ${tbc('verify')}. Opening hours vary by season, so check before you go, or ask our caretaker to take you (at a fee).</p>
  </div>
</section>`;
}

function reach() {
  return `<section class="reach section section--moss" id="reach" aria-labelledby="reach-title">
  <div class="wrap">
    ${sectionHead('', 'How to reach', 'Getting here').replace('data-split>', 'id="reach-title" data-split>')}
    <ul class="routes" role="list">
      ${ROUTES.map((r) => `<li class="route" data-reveal>
        ${icon(r.icon, 'route__icon')}
        <h3 class="route__from">${r.from}</h3>
        <p class="route__stats"><span>${r.dist}</span><span>${r.time}</span>${r.tbc ? tbc('verify') : ''}</p>
        <p class="route__text">${r.text}</p>
      </li>`).join('')}
    </ul>
    <div class="alert" data-reveal>
      ${icon('moon', 'alert__icon')}
      <div>
        <h3 class="alert__title">Driving from Mysuru or Bengaluru? Mind the night closure.</h3>
        <p>The NH 766 stretch through the Bandipur and Muthanga forests is closed to traffic at night, usually <b>9 pm to 6 am</b>, to protect wildlife. Plan to cross the checkposts before 9 pm. <span class="muted">Timings can change, so check locally before you set out.</span></p>
      </div>
    </div>
    <div class="reach__cta" data-reveal>
      <p>The last stretch is our own 200 m private road. We’ll send you the exact location pin on WhatsApp.</p>
      <div class="reach__btns">
        <a class="btn btn--amber" href="${SITE.mapsDirections}" target="_blank" rel="noopener" data-magnetic>${icon('pin')}Directions in Google Maps</a>
        <a class="btn btn--ghost" href="${wa('Hi Forestree, could you send me your location pin and directions?')}" target="_blank" rel="noopener">${icon('whatsapp')}Send me the pin</a>
      </div>
    </div>
  </div>
</section>`;
}

function faq() {
  return `<section class="faq section" id="faq" aria-labelledby="faq-title">
  <div class="wrap faq__grid">
    <div class="faq__side">
      ${sectionHead('', 'FAQ', 'Good to know').replace('data-split>', 'id="faq-title" data-split>')}
      <p class="faq__ask" data-reveal>Something else? <a class="link-u" href="${wa('Hi Forestree, I have a question: ')}" target="_blank" rel="noopener">Ask us on WhatsApp</a></p>
    </div>
    <div class="faq__list">
      ${FAQ.map((q) => `<details class="qa" data-reveal><summary><span>${esc(q.q)}</span>${icon('plus', 'qa__icon')}</summary><div class="qa__a"><p>${fillTBC(q.a)}</p></div></details>`).join('')}
    </div>
  </div>
</section>`;
}

function book() {
  return `<section class="book section section--dark" id="book" aria-labelledby="book-title">
  <div class="wrap book__grid">
    <div class="book__copy">
      <p class="eyebrow">Reservations</p>
      <h2 class="h-xl" id="book-title" data-split>Book with us directly</h2>
      <p class="lead" data-reveal>Send your dates and we reply on WhatsApp with availability and the rate. No booking platform in between.</p>
      <ul class="perks" data-reveal>
        <li>${icon('clock')}Check-in after ${SITE.checkIn}, check-out by ${SITE.checkOut}</li>
        <li>${icon('users')}Families and groups welcome: tell us your numbers</li>
        <li>${icon('food')}Meals, campfire and BBQ arranged ahead, charged separately</li>
        <li>${icon('pin')}Location pin and arrival help on WhatsApp</li>
      </ul>
      <div class="book__alt" data-reveal>
        <a class="btn btn--ghost" href="${SITE.phoneHref}">${icon('phone')}Call ${SITE.phone}</a>
        <a class="link-u" href="mailto:${SITE.email}">${icon('mail')}${SITE.email}</a>
      </div>
    </div>
    <form class="enquiry" data-wa-form data-reveal aria-labelledby="enq-title" novalidate>
      <h3 class="enquiry__title" id="enq-title">Enquiry</h3>
      <div class="field"><label for="eq-name">Your name</label><input id="eq-name" name="name" autocomplete="name" required></div>
      <div class="field"><label for="eq-phone">Phone / WhatsApp</label><input id="eq-phone" name="phone" type="tel" autocomplete="tel" inputmode="tel" pattern="[0-9+()\\-\\s]{7,}" required></div>
      <div class="field-row">
        <div class="field"><label for="eq-in">Check-in</label><input id="eq-in" name="checkin" type="date" required data-date-in></div>
        <div class="field"><label for="eq-out">Check-out</label><input id="eq-out" name="checkout" type="date" required data-date-out></div>
      </div>
      <div class="field-row">
        <div class="field"><label for="eq-g">Guests</label><select id="eq-g" name="guests">${guestOptions(2)}</select></div>
        <div class="field"><label for="eq-stay">Stay</label><select id="eq-stay" name="stay">${stayOptions()}</select></div>
      </div>
      <div class="field"><label for="eq-msg">Anything else? <span class="muted">(optional)</span></label><textarea id="eq-msg" name="message" rows="3" placeholder="Meals, campfire, arrival time, celebrations…"></textarea></div>
      <p class="form-err" role="alert" data-form-err></p>
      <button class="btn btn--amber btn--block" type="submit" data-magnetic>${icon('whatsapp')}Send enquiry on WhatsApp</button>
      <p class="enquiry__fine">Opens WhatsApp with your details filled in. Nothing is stored on this website.</p>
    </form>
  </div>
</section>`;
}

export function homeBody(base = '') {
  return [hero(), story(), stays(base), wildlife(), experiences(), food(), day(), gallery(), reviews(), wayanad(), reach(), faq(), book()].join('\n');
}

// ── STAY DETAIL PAGE ─────────────────────────────────────────────────────────
// strip items are clamp(220px, 34vw, 460px) tall, so width = height × ratio
const stripSizes = (p) => {
  const r = ratioOf(p);
  return `(min-width: 1353px) ${Math.round(460 * r)}px, (max-width: 647px) ${Math.round(220 * r)}px, ${(34 * r).toFixed(1)}vw`;
};
export function stayBody(s, base) {
  const idx = STAYS.indexOf(s);
  const has = s.photos.length > 0;
  const facts = [
    ['users', 'Guests', s.guests ? `Up to ${s.guests}` : null],
    ['door', 'Bedrooms', s.bedrooms],
    ['bed', 'Beds', s.beds],
    ['bath', 'Bathrooms', s.baths],
  ];
  const heroMedia = has ? heroPicture(s.photos[0], 'sp-hero__img', s.heroMobile) : scene(s.scene, 11 + idx * 7);
  // the hero already shows the first photo, so the strip starts from the second
  const galleryKeys = has ? (s.photos.length > 3 ? s.photos.slice(1) : s.photos) : ['forest', 'campfire', 'caterpillar', 'roofNight'];
  const others = STAYS.filter((o) => o !== s);
  const rules = HOUSE_RULES.map(([ic, text, key]) => {
    if (key) return `<li>${icon(ic)}<span><b>${text}</b> ${SITE[key] ? esc(SITE[key]) : tbc('time TBC')}</span></li>`;
    if (ic === 'tbc') return SHOW_TBC ? `<li>${icon(ic)}<span>${text}: ${tbc('policy TBC')}</span></li>` : '';
    return `<li>${icon(ic)}<span>${text}</span></li>`;
  }).join('');
  const amen = s.amenities
    ? `<ul class="amen" role="list">${s.amenities.map(([ic, t]) => `<li>${icon(ic)}<span>${esc(t)}</span></li>`).join('')}</ul>`
    : `<div class="ph-card"><p>${tbc('Amenities TBC')}</p><p>Add this stay’s amenity list in <code>src/data.mjs</code> (beds, bathroom, kitchen, campfire, AC, etc.).</p></div>`;

  return `<article class="sp" data-stay="${s.slug}">
  <section class="sp-hero" aria-labelledby="sp-title" data-intro="${has ? 'photo' : 'none'}">
    <div class="sp-hero__media" data-hero-media>${heroMedia}</div>
    <div class="hero__shade" aria-hidden="true"></div>
    ${has || !SHOW_TBC ? '' : `<span class="ph ph--on-media sp-hero__ph">Photos of ${esc(s.name)} TBC (illustration shown)</span>`}
    <div class="sp-hero__inner wrap">
      <nav class="crumbs" aria-label="Breadcrumb" data-hero-fade><ol><li><a href="${base}">Home</a></li><li><a href="${base}#stays">Stays</a></li><li aria-current="page">${esc(s.name)}</li></ol></nav>
      <p class="eyebrow" data-hero-fade>${esc(s.kind)} · Sulthan Bathery, Wayanad</p>
      <h1 class="sp-hero__title" id="sp-title" data-hero-split>${esc(s.full)}</h1>
      <div class="sp-hero__meta" data-hero-fade>
        <p class="sp-hero__tag">${esc(s.tagline)}</p>
        <p class="rating-chip">${s.rating ? `${stars(s.rating.value, 'sp')}<span><b>${s.rating.value}</b> · ${s.rating.count} ${s.rating.source} reviews</span>` : `${icon('star', 'i--fill')}<span>Rated ${SITE.google.rating}★ on Google across Forestree</span>`}</p>
      </div>
    </div>
  </section>

  <section class="sp-strip" aria-label="${has ? 'Photo gallery' : 'Around Forestree'}">
    ${has ? '' : `<p class="sp-strip__label wrap">${icon('camera')} Around the property, while we add photos of ${esc(s.name)} ${tbc('stay photos TBC')}</p>`}
    <ul class="strip" role="list" data-lb-group="stay">
      ${galleryKeys.map((k, i) => `<li class="strip__item"><button type="button" class="strip__btn" data-lb-open="${i}" data-cursor="View" data-full="${imgUrl(PHOTOS[k], 2200)}" data-alt="${attr(PHOTOS[k].alt)}" aria-label="View photo: ${attr(PHOTOS[k].alt)}">${img(k, { sizes: stripSizes(PHOTOS[k]), max: 1600 }).replace('loading="lazy"', 'loading="lazy" fetchpriority="low"')}</button></li>`).join('')}
    </ul>
  </section>

  <div class="wrap sp-grid">
    <div class="sp-main">
      <ul class="sp-facts" role="list">
        ${facts.map(([ic, l, v]) => `<li>${icon(ic)}<span class="sp-facts__v">${v ?? tbc('TBC')}</span><span class="sp-facts__l">${l}</span></li>`).join('')}
      </ul>
      ${s.guestsNote ? `<p class="muted sp-note">${esc(s.guestsNote)}</p>` : ''}

      <section class="sp-sec">
        <h2 class="h-lg" data-split>Highlights</h2>
        <ul class="hl" role="list">${s.highlights.map(([ic, t, d]) => `<li data-reveal>${icon(ic)}<h3>${t}</h3><p>${d}</p></li>`).join('')}</ul>
      </section>

      <section class="sp-sec">
        <h2 class="h-lg" data-split>The stay</h2>
        <p class="lead" data-reveal>${esc(s.intro)}</p>
        ${s.body.map((p) => `<p data-reveal>${esc(p)}</p>`).join('')}
        ${s.sleeping ? `<p data-reveal><b>Sleeping:</b> ${esc(s.sleeping)}.</p>` : `<p data-reveal><b>Sleeping:</b> ${tbc('beds & layout TBC')}</p>`}
      </section>

      <section class="sp-sec">
        <h2 class="h-lg" data-split>Amenities</h2>
        ${amen}
        <h3 class="sp-sub">Across Forestree</h3>
        <ul class="amen amen--soft" role="list">${PROPERTY_AMENITIES.map(([ic, t]) => `<li>${icon(ic)}<span>${esc(t)}</span></li>`).join('')}</ul>
      </section>

      <section class="sp-sec">
        <h2 class="h-lg" data-split>House rules</h2>
        <ul class="rules" role="list">${rules}</ul>
        <p class="muted">${esc(EXTRAS_NOTE)} Read our <a class="link-u" href="${base}#safety">wildlife safety guidelines</a> before you arrive.</p>
      </section>

      <section class="sp-sec">
        <h2 class="h-lg" data-split>Where you’ll be</h2>
        <p data-reveal>On a 4-acre private forest farm off Kattayad Road, bordering the Wayanad Forest Reserve, a short drive from Sulthan Bathery town. Muthanga, Edakkal Caves and the Jain Temple are all close by.</p>
        <p data-reveal><a class="link-u" href="${base}#wayanad">Explore Wayanad</a> · <a class="link-u" href="${base}#reach">How to reach</a> · <a class="link-u" href="${SITE.mapsDirections}" target="_blank" rel="noopener">Directions</a></p>
      </section>
    </div>

    <aside class="sp-book" aria-label="Book ${attr(s.full)}">
      <div class="sp-book__card">
        <p class="sp-book__price">${priceLine(s)}</p>
        <p class="sp-book__rating">${ratingLine(s)}</p>
        <form class="sp-book__form" data-wa-form novalidate>
          <input type="hidden" name="stay" value="${attr(s.full)}">
          <div class="field-row">
            <div class="field"><label for="sb-in">Check-in</label><input id="sb-in" name="checkin" type="date" data-date-in></div>
            <div class="field"><label for="sb-out">Check-out</label><input id="sb-out" name="checkout" type="date" data-date-out></div>
          </div>
          <div class="field"><label for="sb-g">Guests</label><select id="sb-g" name="guests">${guestOptions(2)}</select></div>
          <p class="form-err" role="alert" data-form-err></p>
          <button class="btn btn--amber btn--block" type="submit">${icon('whatsapp')}Book on WhatsApp</button>
        </form>
        <a class="btn btn--ghost btn--block" href="${SITE.phoneHref}">${icon('phone')}Call ${SITE.phone}</a>
        ${s.airbnb
          ? `<a class="btn btn--line btn--block" href="${s.airbnb}" target="_blank" rel="noopener">View on Airbnb ${icon('arrowUR')}</a>`
          : SHOW_TBC ? `<p class="sp-book__air">Airbnb listing ${tbc('link TBC')}</p>` : ''}
        <p class="sp-book__direct">${icon('clock')} Check-in after ${SITE.checkIn} · check-out by ${SITE.checkOut}</p>
      </div>
    </aside>
  </div>

  <section class="sp-next section" aria-labelledby="next-title">
    <div class="wrap">
      <h2 class="h-lg" id="next-title" data-split>More ways to stay</h2>
      <ul class="next-grid" role="list">
        ${others.map((o) => `<li><a class="next-card" href="${base}stays/${o.slug}/" data-cursor="Explore">
          <div class="next-card__media">${stayMedia(o, '(min-width: 900px) 30vw, 90vw', STAYS.indexOf(o))}</div>
          <p class="stay-card__kind">${esc(o.kind)}</p>
          <h3 class="next-card__name">${esc(o.name)} ${icon('arrow')}</h3>
        </a></li>`).join('')}
      </ul>
    </div>
  </section>
</article>`;
}

// ── STRUCTURED DATA ──────────────────────────────────────────────────────────
export function lodgingSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'LodgingBusiness',
    '@id': SITE.url + '/#lodging',
    name: SITE.name,
    alternateName: 'Forestree Holidays',
    description: 'Forest homestay and nature retreat with private jungle huts, a forest cabin and a villa on a 4-acre forest farm bordering the Wayanad Forest Reserve, near Sulthan Bathery, Kerala.',
    url: SITE.url + '/',
    telephone: SITE.phone.replace(/\s/g, ''),
    email: SITE.email,
    image: [imgUrl(PHOTOS.hutNight, 1600), imgUrl(PHOTOS.pjDusk, 1440), imgUrl(PHOTOS.waNight, 1440), imgUrl(PHOTOS.poolNight, 1440)],
    checkinTime: '13:00',
    checkoutTime: '11:00',
    petsAllowed: true,
    address: {
      '@type': 'PostalAddress',
      streetAddress: SITE.address.street,
      addressLocality: SITE.address.locality,
      addressRegion: SITE.address.region,
      postalCode: SITE.address.postal,
      addressCountry: SITE.address.country,
    },
    geo: { '@type': 'GeoCoordinates', latitude: SITE.geo.lat, longitude: SITE.geo.lng },
    hasMap: SITE.mapsLink,
    aggregateRating: { '@type': 'AggregateRating', ratingValue: SITE.google.rating, bestRating: 5, reviewCount: SITE.google.count },
    amenityFeature: ['Outdoor pool', 'Campfire', 'BBQ', 'Kitchen', 'Free parking', 'Wi-Fi', 'Caretaker 24 hours', 'Watch tower', 'Nature trails']
      .map((n) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true })),
    priceRange: '₹₹',
    sameAs: [SITE.social.facebook, SITE.social.instagram, SITE.social.youtube].filter(Boolean),
    containsPlace: STAYS.map((s) => ({ '@type': 'Accommodation', name: s.full, url: `${SITE.url}/stays/${s.slug}/` })),
  };
}

export function faqSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: FAQ.filter((q) => !q.a.includes('{{TBC')).map((q) => ({
      '@type': 'Question', name: q.q, acceptedAnswer: { '@type': 'Answer', text: q.a },
    })),
  };
}

export function staySchema(s) {
  const o = {
    '@context': 'https://schema.org',
    '@type': 'Accommodation',
    name: s.full,
    description: s.intro,
    url: `${SITE.url}/stays/${s.slug}/`,
    containedInPlace: { '@id': SITE.url + '/#lodging' },
    address: lodgingSchema().address,
    image: (s.photos.length ? s.photos : ['hutNight']).slice(0, 4).map((k) => imgUrl(PHOTOS[k], 1600)),
  };
  if (s.guests) o.occupancy = { '@type': 'QuantitativeValue', maxValue: s.guests };
  if (s.bedrooms) o.numberOfBedrooms = s.bedrooms;
  if (s.baths) o.numberOfBathroomsTotal = s.baths;
  if (s.amenities) o.amenityFeature = s.amenities.map(([, n]) => ({ '@type': 'LocationFeatureSpecification', name: n, value: true }));
  if (s.rating) o.aggregateRating = { '@type': 'AggregateRating', ratingValue: s.rating.value, bestRating: 5, reviewCount: s.rating.count };
  return [o, {
    '@context': 'https://schema.org', '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: SITE.url + '/' },
      { '@type': 'ListItem', position: 2, name: 'Stays', item: SITE.url + '/#stays' },
      { '@type': 'ListItem', position: 3, name: s.full, item: `${SITE.url}/stays/${s.slug}/` },
    ],
  }];
}
