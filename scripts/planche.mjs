// Planche contact de photos : toutes les images d'un dossier en une seule image, chacune légendée par son nom de fichier.
// Sert au directeur artistique à regarder les photos candidates avant de les choisir (1 image lue au lieu de 20).
// Usage : node scripts/planche.mjs <dossier> <sortie.png> [début du nom de fichier, par exemple « mobile- »]
import { createRequire } from 'node:module';
import { readdirSync, readFileSync } from 'node:fs';
import { join, extname } from 'node:path';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');

const [, , dossier, sortie, prefixe = ''] = process.argv;
if (!dossier || !sortie) { console.error('Usage : node scripts/planche.mjs <dossier> <sortie.png>'); process.exit(2); }

const types = { '.jpg': 'jpeg', '.jpeg': 'jpeg', '.png': 'png', '.webp': 'webp' };
const fichiers = readdirSync(dossier).filter(f => types[extname(f).toLowerCase()] && f.startsWith(prefixe) && join(dossier, f) !== sortie).sort();
if (!fichiers.length) { console.error(`Aucune image dans ${dossier}`); process.exit(1); }

const mobile = prefixe.startsWith('mobile');
const colonnes = mobile ? 6 : 4, largeur = mobile ? 220 : 360, hauteur = mobile ? 476 : 240;
const cases = fichiers.map((f, i) => {
  const donnees = readFileSync(join(dossier, f)).toString('base64');
  return `<figure><img src="data:image/${types[extname(f).toLowerCase()]};base64,${donnees}"><figcaption>${String(i + 1).padStart(2, '0')} · ${f}</figcaption></figure>`;
}).join('');
const html = `<style>body{margin:0;background:#222;font:12px sans-serif;color:#fff}div{display:grid;grid-template-columns:repeat(${colonnes},${largeur}px);gap:8px;padding:8px;width:max-content}figure{margin:0}img{width:100%;height:${hauteur}px;object-fit:cover;object-position:top;display:block}figcaption{padding:4px 2px;word-break:break-all}</style><div>${cases}</div>`;

const navigateur = await chromium.launch();
const page = await navigateur.newPage({ viewport: { width: colonnes * (largeur + 8) + 8, height: 600 } });
await page.setContent(html, { waitUntil: 'load' });
await page.screenshot({ path: sortie, fullPage: true });
await navigateur.close();
console.log(`${fichiers.length} photos → ${sortie}`);
