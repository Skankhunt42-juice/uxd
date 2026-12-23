// Fait d'une maquette un seul fichier HTML autonome : photos, GSAP, Lenis et polices Google intégrés.
// Usage : node scripts/page-autonome.mjs <page.html> <sortie.html> [largeur max des photos, 1600 par défaut]
// Sert à livrer une maquette sans la publier (client réel) : le fichier s'ouvre partout, même hors ligne.
// Il faut ffmpeg. Les photos sont cherchées dans img/ et video/ à côté de la page.
import { readFileSync, writeFileSync, existsSync, unlinkSync } from 'node:fs';
import { dirname, resolve, extname } from 'node:path';
import { createRequire } from 'node:module';
import { execFileSync } from 'node:child_process';

const require = createRequire(import.meta.url);
const [, , entree, sortie, largeurArg] = process.argv;
if (!entree || !sortie) { console.error('Usage : node scripts/page-autonome.mjs <page.html> <sortie.html> [largeur]'); process.exit(2); }
const largeur = Number(largeurArg) || 1600;
const base = dirname(resolve(entree));
let html = readFileSync(entree, 'utf8');
let integres = 0;

// 1. Photos et vidéos locales, où qu'elles soient citées (src, srcset, CSS, chaînes JS) : une data URI chacune.
const TYPES = { '.png': 'image/png', '.webp': 'image/webp', '.gif': 'image/gif', '.svg': 'image/svg+xml', '.avif': 'image/avif', '.mp4': 'video/mp4', '.webm': 'video/webm' };
const cache = new Map();
function versDataUri(abs) {
  const ext = extname(abs).toLowerCase();
  if (ext === '.jpg' || ext === '.jpeg') {
    const jpeg = execFileSync('ffmpeg', ['-v', 'error', '-i', abs, '-vf', `scale='min(${largeur},iw)':-2`, '-q:v', '4', '-f', 'image2pipe', '-vcodec', 'mjpeg', '-'], { maxBuffer: 64 << 20 });
    return `data:image/jpeg;base64,${jpeg.toString('base64')}`;
  }
  return `data:${TYPES[ext] || 'application/octet-stream'};base64,${readFileSync(abs).toString('base64')}`;
}
html = html.replace(/(?:\.\/)?(?:img|video)\/[\w%.\-]+\.(?:jpe?g|png|webp|gif|svg|avif|mp4|webm)/gi, chemin => {
  if (cache.has(chemin)) return cache.get(chemin);
  const abs = resolve(base, decodeURI(chemin));
  if (!existsSync(abs)) { console.warn('introuvable :', chemin); cache.set(chemin, chemin); return chemin; }
  const uri = versDataUri(abs);
  integres++;
  cache.set(chemin, uri);
  return uri;
});

// 2. Polices Google : la feuille de style et ses fichiers woff2 (alphabets latins seulement).
const NAVIGATEUR = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124.0 Safari/537.36';
for (const [balise, href] of [...html.matchAll(/<link[^>]+href="(https:\/\/fonts\.googleapis\.com\/css2?\?[^"]+)"[^>]*>/g)]) {
  let css = execFileSync('curl', ['-sfL', '-m', '30', '-A', NAVIGATEUR, href.replace(/&amp;/g, '&')]).toString();
  css = css.replace(/\/\* ([\w-]+) \*\/\s*@font-face\s*\{[^}]*\}/g, (bloc, alphabet) => (alphabet === 'latin' || alphabet === 'latin-ext' ? bloc : ''));
  for (const url of new Set(css.match(/https:\/\/fonts\.gstatic\.com\/[^)\s]+/g) || [])) {
    const woff2 = execFileSync('curl', ['-sfL', '-m', '30', url], { maxBuffer: 32 << 20 });
    css = css.split(url).join(`data:font/woff2;base64,${woff2.toString('base64')}`);
    integres++;
  }
  html = html.replace(balise, () => `<style>${css}</style>`);
}
html = html.replace(/<link[^>]+rel="preconnect"[^>]*>\s*/g, '');

// 3. GSAP, ScrollTrigger et Lenis : le code de node_modules à la place du CDN.
const LOCAL = { 'gsap.min.js': 'gsap/dist/gsap.min.js', 'ScrollTrigger.min.js': 'gsap/dist/ScrollTrigger.min.js', 'lenis.min.js': 'lenis/dist/lenis.min.js' };
html = html.replace(/<script([^>]*?)\ssrc="([^"]+)"([^>]*)><\/script>/g, (balise, avant, src, apres) => {
  const nom = Object.keys(LOCAL).find(n => new RegExp(`/${n.replace('.', '\\.')}(\\?|$)`).test(src));
  if (!nom) return balise;
  integres++;
  const code = readFileSync(require.resolve(LOCAL[nom]), 'utf8').replace(/<\/script/gi, '<\\/script');
  const nettoyer = attributs => attributs.replace(/\s(?:defer|async|crossorigin(?:="[^"]*")?|integrity="[^"]*"|referrerpolicy="[^"]*")(?=[\s>]|$)/g, '');
  return `<script${nettoyer(avant)}${nettoyer(apres)}>${code}</script>`;
});

// 4. Fichiers dont la page construit l'adresse en JS (séquences d'images…) : on charge la page, on note chaque
//    fichier local demandé en défilant (ordinateur et mobile), puis une petite table les sert à la place.
const essai = resolve(base, `.autonome-${process.pid}.html`);
writeFileSync(essai, html);
const { chromium } = require('playwright');
const navigateur = await chromium.launch();
const demandes = new Set();
for (const viewport of [{ width: 1440, height: 900 }, { width: 390, height: 844 }]) {
  const page = await navigateur.newPage({ viewport });
  page.on('request', r => { const u = r.url(); if (u.startsWith('file://' + base + '/') && !u.endsWith('.html')) demandes.add(decodeURI(u.slice(('file://' + base + '/').length))); });
  await page.goto('file://' + essai, { waitUntil: 'load' }).catch(() => {});
  await page.waitForTimeout(800);
  const hauteur = await page.evaluate(() => document.documentElement.scrollHeight).catch(() => 0);
  for (let y = 0; y <= hauteur; y += 400) { await page.mouse.wheel(0, 400); await page.waitForTimeout(40); }
  await page.waitForTimeout(800);
  await page.close();
}
await navigateur.close();
unlinkSync(essai);
const table = {};
for (const rel of demandes) { const abs = resolve(base, rel); if (existsSync(abs)) { table[rel] = versDataUri(abs); integres++; } else console.warn('introuvable :', rel); }
if (Object.keys(table).length) {
  const shim = `<script>(()=>{const t=${JSON.stringify(table)};const n=v=>t[String(v).replace(/^\\.\\//,'')]||v;`
    + `for(const C of [HTMLImageElement,HTMLMediaElement,HTMLSourceElement]){const d=Object.getOwnPropertyDescriptor(C.prototype,'src');if(d)Object.defineProperty(C.prototype,'src',{get(){return d.get.call(this)},set(v){d.set.call(this,n(v))},configurable:true});}`
    + `const a=Element.prototype.setAttribute;Element.prototype.setAttribute=function(k,v){return a.call(this,k,(k==='src'||k==='poster')?n(v):v)};`
    + `const f=window.fetch;window.fetch=(u,o)=>f(typeof u==='string'?n(u):u,o);})();<\/script>`;
  html = html.replace(/<head[^>]*>/i, m => m + shim);
  console.log(`${Object.keys(table).length} fichiers chargés par le JS de la page, servis par une table`);
}

const restes = [...new Set(html.match(/(?:src|href)="https?:\/\/[^"]+"/g) || [])];
writeFileSync(sortie, html);
console.log(`${sortie} : ${(Buffer.byteLength(html) / 1e6).toFixed(1)} Mo, ${integres} fichiers intégrés`);
if (restes.length) console.log(`Encore en ligne (liens normaux ou ressources non intégrées) : ${restes.length}\n  ${restes.slice(0, 8).join('\n  ')}`);
