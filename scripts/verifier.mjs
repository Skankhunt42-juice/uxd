// Vérifie une maquette HTML dans un vrai navigateur, sur ordinateur et sur mobile.
// Usage : node scripts/verifier.mjs <maquette.html | url> [dossier-de-sortie]
// Sortie : captures PNG + rapport.md (erreurs, débordements, scroll captif, scroll déplacé par la page).
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, basename, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
// Playwright est préinstallé dans les sessions Claude Code en ligne : on le charge par require.
const { chromium } = require('playwright');
const [, , cible, sortieArg] = process.argv;
if (!cible) { console.error('Usage : node scripts/verifier.mjs <maquette.html | url> [dossier-de-sortie]'); process.exit(2); }
const url = /^https?:/.test(cible) ? cible : pathToFileURL(resolve(cible)).href;
const nomCourt = /^https?:/.test(cible) ? new URL(cible).hostname : `${basename(dirname(resolve(cible)))}-${basename(cible).replace(/\.html?$/, '')}`;
const sortie = resolve(sortieArg || `verifications/${nomCourt}`);
mkdirSync(sortie, { recursive: true });

// Les CDN (cdnjs, jsdelivr) ne sont pas toujours joignables depuis une session cloud :
// on sert GSAP et Lenis depuis node_modules pour que le motion tourne vraiment.
const LOCAL = {
  'gsap.min.js': 'gsap/dist/gsap.min.js',
  'ScrollTrigger.min.js': 'gsap/dist/ScrollTrigger.min.js',
  'lenis.min.js': 'lenis/dist/lenis.min.js',
};

const VUES = [
  { nom: 'ordinateur', options: { viewport: { width: 1440, height: 900 } } },
  { nom: 'mobile', options: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, deviceScaleFactor: 1 } },
  { nom: 'mouvement-reduit', options: { viewport: { width: 1440, height: 900 }, reducedMotion: 'reduce' }, rapide: true },
];
const attendre = ms => new Promise(r => setTimeout(r, ms));
const navigateur = await chromium.launch();
const lignes = [`# Vérification de ${basename(cible)}`, '', `Date : ${new Date().toLocaleString('fr-CH')}`, ''];
let bloquants = 0;

for (const vue of VUES) {
  const ctx = await navigateur.newContext(vue.options);
  const page = await ctx.newPage();
  const erreurs = [];
  const ressourcesKo = new Set();
  // Une ressource absente (photo hors ligne) n'est pas une erreur de code : elle est comptée à part.
  page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) erreurs.push(m.text()); });
  page.on('pageerror', e => erreurs.push(String(e)));
  page.on('requestfailed', r => ressourcesKo.add(r.url().split('?')[0]));
  await page.route(/\/(gsap|ScrollTrigger|lenis)\.min\.js(\?.*)?$/, route => {
    const fichier = Object.keys(LOCAL).find(f => route.request().url().includes('/' + f));
    route.fulfill({ contentType: 'application/javascript', body: readFileSync(require.resolve(LOCAL[fichier])) });
  });

  await page.goto(url, { waitUntil: 'load', timeout: 60000 });
  await attendre(1500);

  const largeur = vue.options.viewport.width;
  const m = await page.evaluate(largeur => {
    const H = innerHeight, ST = window.ScrollTrigger;
    const epingles = ST ? ST.getAll().filter(t => t.pin).map(t => ({
      element: (t.pin.id ? '#' + t.pin.id : t.pin.className ? '.' + String(t.pin.className).split(' ').join('.') : t.pin.tagName.toLowerCase()),
      ecrans: +((t.end - t.start) / H).toFixed(1),
    })) : null;
    return {
      ecrans: +(document.documentElement.scrollHeight / H).toFixed(1),
      debordement: Math.max(document.documentElement.scrollWidth, innerWidth) - largeur,
      gsap: !!window.gsap, lenis: !!window.Lenis,
      epingles,
    };
  }, largeur);

  // Défilement par paliers : capture et détection d'un scroll que la page déplace toute seule.
  const max = await page.evaluate(() => document.documentElement.scrollHeight - innerHeight);
  const pas = Math.round(vue.options.viewport.height * 0.9);
  const deplacements = [];
  let n = 0;
  for (let y = 0; y <= max && n < (vue.rapide ? 3 : 40); y += pas, n++) {
    await page.evaluate(v => window.scrollTo(0, v), y);
    await attendre(vue.rapide ? 300 : 1300);
    const reel = await page.evaluate(() => Math.round(scrollY));
    if (Math.abs(reel - y) > 8 && y < max - 8) deplacements.push(`demandé ${y} px, la page est allée à ${reel} px`);
    await page.screenshot({ path: `${sortie}/${vue.nom}-${String(n).padStart(2, '0')}.png` });
  }

  const captif = m.epingles ? m.epingles.reduce((s, e) => s + e.ecrans, 0) : 0;
  const pb = [];
  if (erreurs.length) pb.push(`${erreurs.length} erreur(s) JavaScript`);
  if (m.debordement > 1) pb.push(`débordement horizontal de ${m.debordement} px`);
  if (deplacements.length) pb.push(`la page déplace le scroll de l'utilisateur (${deplacements.length} fois)`);
  if (!vue.rapide && m.epingles && m.epingles.length > 2) pb.push(`${m.epingles.length} sections épinglées (maximum 2)`);
  if (!vue.rapide && captif > 3) pb.push(`${captif.toFixed(1)} écrans de scroll captif (maximum 3)`);
  bloquants += pb.length;

  lignes.push(`## ${vue.nom} (${vue.options.viewport.width}×${vue.options.viewport.height})`, '');
  lignes.push(pb.length ? `**Bloquants : ${pb.join(' ; ')}.**` : '**Aucun bloquant.**', '');
  lignes.push(`- Longueur de la page : ${m.ecrans} écrans`);
  lignes.push(`- GSAP chargé : ${m.gsap ? 'oui' : 'non'} · Lenis : ${m.lenis ? 'oui' : 'non'}`);
  if (m.epingles) lignes.push(`- Sections épinglées : ${m.epingles.length ? m.epingles.map(e => `${e.element} (${e.ecrans} écran${e.ecrans > 1 ? 's' : ''})`).join(', ') : 'aucune'} · total captif : ${captif.toFixed(1)} écrans`);
  if (deplacements.length) lignes.push(`- Scroll déplacé : ${deplacements.slice(0, 5).join(' ; ')}`);
  if (erreurs.length) lignes.push(`- Erreurs : ${[...new Set(erreurs)].slice(0, 5).map(e => '`' + e.slice(0, 160) + '`').join(' ; ')}`);
  if (ressourcesKo.size) lignes.push(`- Ressources non chargées (souvent des photos absentes hors ligne) : ${ressourcesKo.size}`);
  lignes.push(`- Captures : ${vue.nom}-00.png à ${vue.nom}-${String(n - 1).padStart(2, '0')}.png`, '');
  await ctx.close();
}
await navigateur.close();

lignes.splice(3, 0, bloquants ? `**Verdict : ${bloquants} bloquant(s). La maquette ne passe pas à la critique avant correction.**` : '**Verdict : aucun bloquant technique. La maquette peut passer à la critique.**', '');
writeFileSync(`${sortie}/rapport.md`, lignes.join('\n'));
console.log(lignes.join('\n'));
console.log(`\nRapport et captures : ${sortie}`);
process.exit(bloquants ? 1 : 0);
