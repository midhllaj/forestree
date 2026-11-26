// Forestree logo, redrawn as vector art from the original artwork:
// a rust-brown tree in small green leaves, a fan palm on the left, a butterfly,
// and three white flowers on the right. Everything stands on y = 206, so the
// emblem can sit directly on top of the FORESTREE wordmark.
// Deterministic (seeded), so every build draws exactly the same tree.

const f = (n) => +n.toFixed(1);
function rng(seed) { let s = seed % 2147483647; return () => ((s = (s * 16807) % 2147483647) - 1) / 2147483646; }

const C = {
  bark: '#9B4526', barkDark: '#7A3219',
  leaf: '#8DC63F', leafDark: '#5E9E2F', leafLight: '#A9D85C',
  wingRed: '#D9542B', wingGold: '#EBB43C', wingEdge: '#4A2418',
  petal: '#FFFFFF', petalShade: '#E7E7E2', eye: '#3A2A20',
};

// quadratic Bézier helpers
const qp = (a, c, b, t) => [(1 - t) ** 2 * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
const qt = (a, c, b, t) => { const x = 2 * (1 - t) * (c[0] - a[0]) + 2 * t * (b[0] - c[0]); const y = 2 * (1 - t) * (c[1] - a[1]) + 2 * t * (b[1] - c[1]); const l = Math.hypot(x, y) || 1; return [x / l, y / l]; };

// a tapered limb: filled outline of a quadratic curve, w0 wide at the start, w1 at the end
function limb(a, c, b, w0, w1) {
  const n = (t, w) => { const [tx, ty] = qt(a, c, b, t); const p = qp(a, c, b, t); return [[p[0] - ty * w / 2, p[1] + tx * w / 2], [p[0] + ty * w / 2, p[1] - tx * w / 2]]; };
  const [l0, r0] = n(0, w0), [lm, rm] = n(0.5, (w0 + w1) / 2), [l1, r1] = n(1, w1);
  // control points so the edges pass through the mid-points
  const cl = [2 * lm[0] - (l0[0] + l1[0]) / 2, 2 * lm[1] - (l0[1] + l1[1]) / 2];
  const cr = [2 * rm[0] - (r0[0] + r1[0]) / 2, 2 * rm[1] - (r0[1] + r1[1]) / 2];
  return `M${f(l0[0])} ${f(l0[1])}Q${f(cl[0])} ${f(cl[1])} ${f(l1[0])} ${f(l1[1])}A${f(w1 / 2)} ${f(w1 / 2)} 0 0 0 ${f(r1[0])} ${f(r1[1])}Q${f(cr[0])} ${f(cr[1])} ${f(r0[0])} ${f(r0[1])}Z`;
}

const leafAt = (x, y, deg, len, fill) => `<path d="M0 0C2.6-3.4 8.4-4.2 12 0C8.4 4.2 2.6 3.4 0 0Z" transform="translate(${f(x)} ${f(y)}) rotate(${f(deg)}) scale(${f(len / 12)})" fill="${fill}"/>`;

function tree() {
  const r = rng(2024);
  // [start, control, end, startWidth, endWidth]
  const limbs = [
    [[129, 207], [127, 168], [124, 132], 15, 9],   // trunk
    [[124, 136], [104, 98], [98, 30], 8, 2.2],      // main left leader
    [[126, 140], [146, 122], [166, 86], 7, 2],      // right limb
    [[110, 92], [124, 76], [138, 52], 3.6, 1.4],    // twig off the leader
    [[103, 66], [90, 54], [80, 44], 3, 1.2],        // small twig, top left
    [[150, 108], [162, 104], [176, 104], 3, 1.2],   // twig off the right limb
    [[113, 104], [97, 96], [84, 92], 3.2, 1.2],     // low left twig
  ];
  let wood = '', leaves = [];
  limbs.forEach(([a, c, b, w0, w1], i) => {
    wood += `<path d="${limb(a, c, b, w0, w1)}" fill="${C.bark}"/>`;
    if (i === 0) return; // no leaves on the trunk
    const steps = Math.max(3, Math.round(Math.hypot(b[0] - a[0], b[1] - a[1]) / 9));
    for (let k = 1; k <= steps; k++) {
      const t = 0.2 + (0.8 * k) / steps;
      const [x, y] = qp(a, c, b, t); const [tx, ty] = qt(a, c, b, t);
      const ang = Math.atan2(ty, tx) * 180 / Math.PI;
      const len = 11 + r() * 4 - t * 2;
      leaves.push([x, y, ang - 52 - r() * 14, len], [x, y, ang + 52 + r() * 14, len]);
    }
    const [tx, ty] = qt(a, c, b, 1);
    leaves.push([b[0], b[1], Math.atan2(ty, tx) * 180 / Math.PI + (r() - 0.5) * 20, 12]);
  });
  // fill out the crown, so it reads as one leafy canopy like the original
  for (let i = 0; i < 66; i++) {
    const a = r() * Math.PI * 2, d = Math.sqrt(r());
    const x = 124 + Math.cos(a) * 50 * d, y = 88 + Math.sin(a) * 60 * d;
    if (y > 168) continue;
    const out = Math.atan2(y - 120, x - 124) * 180 / Math.PI;
    leaves.push([x, y, out + (r() - 0.5) * 70, 10 + r() * 4]);
  }
  // darker leaves underneath, lighter ones on top: gives the crown depth
  const palette = [C.leafDark, C.leaf, C.leaf, C.leafLight];
  const back = leaves.filter((_, i) => i % 3 === 0).map(([x, y, a, l]) => leafAt(x, y, a, l, C.leafDark)).join('');
  const front = leaves.filter((_, i) => i % 3 !== 0).map(([x, y, a, l], i) => leafAt(x, y, a, l, palette[1 + (i % 3)])).join('');
  return `<g class="lg-tree"><g class="lg-crown-back">${back}</g>${wood}<g class="lg-crown">${front}</g></g>`;
}

function palm() {
  const r = rng(77);
  let out = '';
  const n = 12;
  for (let i = 0; i < n; i++) {
    const t = i / (n - 1);
    const deg = -168 + t * 156 + (r() - 0.5) * 6;
    const len = 30 + Math.sin(t * Math.PI) * 22 + r() * 4;
    out += `<path d="M0 0C${f(len * 0.25)}-3.8 ${f(len * 0.7)}-3.6 ${f(len)} 0C${f(len * 0.7)} 3.6 ${f(len * 0.25)} 3.8 0 0Z" transform="translate(62 205) rotate(${f(deg)})" fill="${i % 2 ? C.leaf : C.leafDark}"/>`;
  }
  return `<g class="lg-palm">${out}</g>`;
}

function flower(x, y, s, rot) {
  let p = '';
  for (let i = 0; i < 5; i++) p += `<ellipse cx="0" cy="-5.6" rx="4.6" ry="5.8" transform="rotate(${i * 72})" fill="${i % 2 ? C.petal : C.petalShade}"/>`;
  return `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${p}<circle r="3.4" fill="${C.eye}"/><circle r="1.4" fill="#6B4A2E"/></g>`;
}

function flowers() {
  const stems = [
    ['M204 206C204 188 214 168 222 146', 222, 144, 1.05, 10],
    ['M206 206C212 192 226 180 238 168', 238, 166, 0.85, -14],
    ['M202 206C198 194 194 184 192 172', 192, 170, 1, 20],
  ];
  return `<g class="lg-flowers">
<path d="M200 206C190 198 180 196 172 198 180 190 194 192 202 202Z" fill="${C.leafDark}"/>
<path d="M207 206C214 196 226 192 236 194 228 200 216 202 208 207Z" fill="${C.leaf}"/>
${stems.map(([d]) => `<path d="${d}" fill="none" stroke="${C.leafDark}" stroke-width="2.2" stroke-linecap="round"/>`).join('')}
${stems.map(([, x, y, s, rot]) => flower(x, y, s, rot)).join('')}
</g>`;
}

function butterfly() {
  const wing = (side) => `<g class="lg-wing lg-wing--${side}"${side === 'l' ? ' transform="scale(-1 1)"' : ''}>
<path d="M1 1C5-9 17-15 24-10C28-6 22 2 1 3Z" fill="${C.wingRed}" stroke="${C.wingEdge}" stroke-width="1.4" stroke-linejoin="round"/>
<path d="M1 3C10 4 17 9 14 16C11 20 4 14 1 5Z" fill="${C.wingGold}" stroke="${C.wingEdge}" stroke-width="1.4" stroke-linejoin="round"/>
<circle cx="20" cy="-8" r="1.3" fill="#fff"/><circle cx="23.5" cy="-5" r="1" fill="#fff"/><circle cx="16" cy="-10.5" r=".9" fill="#fff"/>
</g>`;
  return `<g class="lg-fly" transform="translate(30 104) rotate(-24)"><g class="lg-fly__flap">${wing('r')}${wing('l')}<ellipse cx="0" cy="2" rx="1.6" ry="8" fill="${C.wingEdge}"/><path d="M-.6-5L-4-12M.6-5L4-12" stroke="${C.wingEdge}" stroke-width=".9" stroke-linecap="round"/></g></g>`;
}

const EMBLEM = `${palm()}${tree()}${flowers()}${butterfly()}`;

// The full emblem (tree, palm, flowers, butterfly). viewBox width 252, height 210.
export const emblem = (cls = 'logo__mark') =>
  `<svg class="${cls}" viewBox="0 0 252 210" aria-hidden="true" focusable="false">${EMBLEM}</svg>`;

// Favicon: just the tree, on the site's forest green.
export const faviconSvg = () =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#1F2E25"/><g transform="translate(-8 -5) scale(.32)">${tree()}</g></svg>`;
