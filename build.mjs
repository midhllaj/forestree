// Build the static site into ./site.  Usage:  node build.mjs
import { faviconSvg } from './src/logo.mjs';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { SITE, STAYS } from './src/data.mjs';
import { layout, homeBody, stayBody, lodgingSchema, faqSchema, staySchema, treeline } from './src/render.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), 'site');
const out = (rel, content) => {
  const p = join(root, rel);
  mkdirSync(dirname(p), { recursive: true });
  writeFileSync(p, content);
  console.log('  wrote', rel);
};

console.log('Building Forestree…');

// minify the stylesheet (conservative: comments + whitespace only)
import { readFileSync } from 'node:fs';
const css = readFileSync(join(root, 'assets/css/main.css'), 'utf8')
  .replace(/\/\*[\s\S]*?\*\//g, '')
  .replace(/\s+/g, ' ')
  .replace(/\s*([{};,>])\s*/g, '$1')
  .replace(/;}/g, '}')
  .trim();
out('assets/css/main.min.css', css);

out('index.html', layout({
  title: 'Forest Stay in Wayanad | Jungle Huts near Sulthan Bathery | Forestree Wilderness Holidays',
  description: 'Sleep where the wild things roam. Two jungle huts, a treehouse and a two-bedroom villa on a 4-acre forest farm bordering the Wayanad Forest Reserve near Sulthan Bathery, Kerala. Rated 4.5★ by 280 Google reviewers. Book direct on WhatsApp.',
  path: '/',
  base: '',
  hero: 'hutNight',
  page: 'home',
  preloader: true,
  schema: [lodgingSchema(), faqSchema(), { '@context': 'https://schema.org', '@type': 'WebSite', name: SITE.name, url: SITE.url + '/' }],
  body: homeBody(''),
}));

for (const s of STAYS) {
  out(`stays/${s.slug}/index.html`, layout({
    title: `${s.full} | Jungle Stay near Sulthan Bathery, Wayanad | Forestree`,
    description: `${s.intro} ${s.rating ? `Rated ${s.rating.value}★ on ${s.rating.source}. ` : ''}A wildlife homestay in Kerala by Forestree Wilderness Holidays. Book direct on WhatsApp.`,
    path: `/stays/${s.slug}/`,
    base: '../../',
    hero: s.photos[0] || null,
    heroMobile: s.heroMobile || null,
    page: 'stay',
    schema: staySchema(s),
    body: stayBody(s, '../../'),
  }));
}

out('404.html', layout({
  title: 'Lost in the forest | Forestree Wilderness Holidays',
  description: 'This trail doesn’t lead anywhere. Head back to Forestree.',
  path: '/404',
  base: '/',
  page: 'error',
  body: `<section class="lost section section--dark">
  <div class="wrap lost__inner">
    <svg class="lost__print" aria-hidden="true"><use href="#pm-tiger"/></svg>
    <p class="eyebrow">404 · trail ends here</p>
    <h1 class="h-xl">You’ve wandered <em>off the path.</em></h1>
    <p class="lead">Don’t worry, it happens to the best trekkers. Let’s get you back to camp.</p>
    <a class="btn btn--amber" href="/">Back to Forestree</a>
  </div>
  ${treeline({ seed: 5, n: 40, min: 0.3, max: 1, h: 300 }, 'wild__trees')}
</section>`,
}));

const today = new Date().toISOString().slice(0, 10);
out('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
  <url><loc>${SITE.url}/</loc><lastmod>${today}</lastmod><priority>1.0</priority></url>
${STAYS.map((s) => `  <url><loc>${SITE.url}/stays/${s.slug}/</loc><lastmod>${today}</lastmod><priority>0.8</priority></url>`).join('\n')}
</urlset>
`);
out('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE.url}/sitemap.xml\n`);
out('manifest.webmanifest', JSON.stringify({
  name: SITE.name, short_name: SITE.short, start_url: '/', display: 'standalone',
  background_color: '#1F2E25', theme_color: '#1F2E25',
  icons: [{ src: '/assets/img/favicon.svg', sizes: 'any', type: 'image/svg+xml' }],
}, null, 2));
out('assets/img/favicon.svg', faviconSvg());

console.log('Done.');
