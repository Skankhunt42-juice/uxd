// Télécharge les grandes photos des pages d'un site existant (client réel), pour une maquette de refonte.
// Usage : node scripts/photos-site.mjs <dossier> <adresse de page> [autre page …]
// Garde les images d'au moins 1000 px de large (balises img, srcset et fonds CSS), sans doublon,
// et écrit <dossier>/sources.md (fichier → adresse d'origine). Le dossier ne doit jamais être commité.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [, , dossier, ...pages] = process.argv;
if (!dossier || !pages.length) { console.error('Usage : node scripts/photos-site.mjs <dossier> <page> [page …]'); process.exit(2); }
mkdirSync(dossier, { recursive: true });
writeFileSync(`${dossier}/sources.md`, '# Photos du site actuel (propriété du client, ne pas commiter)\n\n');

const navigateur = await chromium.launch();
const ctx = await navigateur.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, locale: 'fr-CH' });
const vues = new Set(); let n = 0;
for (const adresse of pages) {
  const page = await ctx.newPage();
  await page.goto(adresse, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  // Fait défiler pour déclencher le chargement différé.
  const h = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < h; y += 800) { await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(250); }
  const urls = await page.evaluate(() => {
    const plus = new Set();
    for (const img of document.images) {
      if (img.srcset) { const c = img.srcset.split(',').map(s => s.trim().split(/\s+/)); c.sort((a, b) => parseInt(b[1]) - parseInt(a[1])); if (c[0]?.[0]) plus.add(new URL(c[0][0], location.href).href); }
      if (img.currentSrc || img.src) plus.add(img.currentSrc || img.src);
    }
    for (const el of document.querySelectorAll('*')) {
      const m = getComputedStyle(el).backgroundImage.match(/url\("?([^")]+)"?\)/);
      if (m) plus.add(new URL(m[1], location.href).href);
    }
    return [...plus].filter(u => /^https?:/.test(u) && !/\.svg(\?|$)/i.test(u));
  });
  for (const u of urls) {
    if (vues.has(u)) continue; vues.add(u);
    const r = await ctx.request.get(u).catch(() => null);
    if (!r || !r.ok()) continue;
    const corps = await r.body();
    const empreinte = createHash('md5').update(corps).digest('hex').slice(0, 8);
    if (vues.has(empreinte)) continue; vues.add(empreinte);
    const taille = await page.evaluate(async b64 => { const i = new Image(); i.src = 'data:image;base64,' + b64; await i.decode().catch(() => {}); return [i.naturalWidth, i.naturalHeight]; }, corps.toString('base64'));
    if (taille[0] < 1000) continue;
    const ext = (r.headers()['content-type'] || '').includes('png') ? 'png' : (r.headers()['content-type'] || '').includes('webp') ? 'webp' : 'jpg';
    const nom = `client-${String(++n).padStart(2, '0')}.${ext}`;
    writeFileSync(`${dossier}/${nom}`, corps);
    appendFileSync(`${dossier}/sources.md`, `- ${nom} (${taille[0]}×${taille[1]}) : ${u}\n`);
  }
  await page.close();
}
await navigateur.close();
console.log(`${n} photos d'au moins 1000 px → ${dossier}`);
