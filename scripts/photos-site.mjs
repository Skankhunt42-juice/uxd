// Télécharge les grandes photos des pages d'un site existant (client réel), pour une maquette de refonte.
// Usage : node scripts/photos-site.mjs <dossier> <adresse> [adresse …]
// Une adresse est soit une page (on y cherche les images : balises img, srcset, fonds CSS), soit directement une photo (.jpg, .png, .webp).
// Garde les images d'au moins 1000 px de large, sans doublon, réduites à 1600 px, et écrit <dossier>/sources.md
// (fichier → adresse d'origine). Le dossier ne doit jamais être commité. Il faut ffmpeg et ffprobe.
import { createRequire } from 'node:module';
import { mkdirSync, writeFileSync, appendFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { execFileSync } from 'node:child_process';
import { tmpdir } from 'node:os';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [, , dossier, ...pages] = process.argv;
if (!dossier || !pages.length) { console.error('Usage : node scripts/photos-site.mjs <dossier> <page> [page …]'); process.exit(2); }
mkdirSync(dossier, { recursive: true });
writeFileSync(`${dossier}/sources.md`, '# Photos du site actuel (propriété du client, ne pas commiter)\n\n');

const navigateur = await chromium.launch();
const ctx = await navigateur.newContext({ viewport: { width: 1920, height: 1080 }, deviceScaleFactor: 2, locale: 'fr-CH' });
const vues = new Set(); let n = 0;
const estPhoto = u => /\.(jpe?g|png|webp)(\?|$)/i.test(u);
async function garder(u) {
  if (vues.has(u)) return; vues.add(u);
  // curl plutôt que le navigateur : il passe par le proxy et ses certificats sans réglage.
  let corps;
  try { corps = execFileSync('curl', ['-sfL', '-m', '60', u], { maxBuffer: 64 * 1024 * 1024 }); } catch { return; }
  const empreinte = createHash('md5').update(corps).digest('hex').slice(0, 8);
  if (vues.has(empreinte)) return; vues.add(empreinte);
  const tmp = `${tmpdir()}/photo-${empreinte}`;
  writeFileSync(tmp, corps);
  let l = 0, h = 0;
  try { [l, h] = execFileSync('ffprobe', ['-v', 'error', '-select_streams', 'v:0', '-show_entries', 'stream=width,height', '-of', 'csv=p=0', tmp]).toString().trim().split(',').map(Number); } catch { return; }
  if (Math.max(l, h) < 1000) return;
  const nom = `client-${String(++n).padStart(2, '0')}.jpg`;
  execFileSync('ffmpeg', ['-v', 'error', '-y', '-i', tmp, '-vf', "scale='min(1600,iw)':-2", '-q:v', '3', `${dossier}/${nom}`]);
  appendFileSync(`${dossier}/sources.md`, `- ${nom} (${l}×${h}) : ${u}\n`);
}
for (const adresse of pages) {
  if (estPhoto(adresse)) { await garder(adresse); continue; }
  const page = await ctx.newPage();
  await page.goto(adresse, { waitUntil: 'networkidle', timeout: 45000 }).catch(() => {});
  // Fait défiler pour déclencher le chargement différé.
  const hauteur = await page.evaluate(() => document.documentElement.scrollHeight);
  for (let y = 0; y < hauteur; y += 800) { await page.evaluate(y => window.scrollTo(0, y), y); await page.waitForTimeout(250); }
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
  await page.close();
  for (const u of urls) await garder(u);
}
await navigateur.close();
console.log(`${n} photos d'au moins 1000 px → ${dossier}`);
