// Capture un site existant (celui d'un client réel) écran par écran, sur ordinateur et sur mobile.
// Sert à voir le site actuel du client et à le comparer à la maquette.
// Usage : node scripts/capture-site.mjs <url> <dossier> [nombre d'écrans, 8 par défaut]
// Écrit <dossier>/ordinateur-00.png…, <dossier>/mobile-00.png…, puis lancer scripts/planche.mjs sur chaque série si besoin.
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [, , url, dossier, max = '8'] = process.argv;
if (!url || !dossier) { console.error('Usage : node scripts/capture-site.mjs <url> <dossier> [écrans]'); process.exit(2); }
mkdirSync(dossier, { recursive: true });

const vues = [
  { nom: 'ordinateur', viewport: { width: 1440, height: 900 } },
  { nom: 'mobile', viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true },
];
const navigateur = await chromium.launch();
for (const vue of vues) {
  const ctx = await navigateur.newContext({ viewport: vue.viewport, isMobile: vue.isMobile, hasTouch: vue.hasTouch, locale: 'fr-CH' });
  const page = await ctx.newPage();
  await page.goto(url, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  await page.waitForTimeout(1500);
  const hauteur = await page.evaluate(() => document.documentElement.scrollHeight);
  let n = 0;
  for (let y = 0; y < hauteur && n < Number(max); y += vue.viewport.height) {
    await page.evaluate(y => window.scrollTo(0, y), y);
    await page.waitForTimeout(600);
    await page.screenshot({ path: `${dossier}/${vue.nom}-${String(n).padStart(2, '0')}.png` });
    n++;
  }
  console.log(`${vue.nom} : ${n} captures (page de ${hauteur} px)`);
  await ctx.close();
}
await navigateur.close();
