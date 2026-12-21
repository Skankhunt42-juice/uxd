// Joue une suite d'actions sur une page (clics, survols, touches) et prend une capture après chacune,
// sur ordinateur et sur mobile. Complète verifier.mjs, qui ne fait que défiler.
// Usage : node scripts/interactions.mjs <page.html> "<action>" ["<action>" …]
// Actions : clic:<sélecteur> · survol:<sélecteur> · touche:<Touche> (Escape, ArrowDown, Tab…) · attente:<ms>
// Bloquants signalés : erreur JS, page qui bouge le scroll pendant les actions, cible trop petite (< 44 px).
import { createRequire } from 'node:module';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve, basename, dirname } from 'node:path';
import { pathToFileURL } from 'node:url';

const require = createRequire(import.meta.url);
const { chromium } = require('playwright');
const [, , cible, ...actions] = process.argv;
if (!cible || !actions.length) { console.error('Usage : node scripts/interactions.mjs <page.html> "clic:#bouton" "touche:Escape" …'); process.exit(2); }
const nom = `${basename(dirname(resolve(cible)))}-${basename(cible).replace(/\.html?$/, '')}`;
const sortie = resolve(`verifications/${nom}/interactions`);
mkdirSync(sortie, { recursive: true });
const LOCAL = { 'gsap.min.js': 'gsap/dist/gsap.min.js', 'ScrollTrigger.min.js': 'gsap/dist/ScrollTrigger.min.js', 'lenis.min.js': 'lenis/dist/lenis.min.js' };
const VUES = [
  { nom: 'ordinateur', options: { viewport: { width: 1440, height: 900 } } },
  { nom: 'mobile', options: { viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true } },
];
const attendre = ms => new Promise(r => setTimeout(r, ms));
const navigateur = await chromium.launch();
const lignes = [`# Interactions sur ${basename(cible)}`, '', `Actions : ${actions.join(' → ')}`, ''];
let bloquants = 0;

for (const vue of VUES) {
  const ctx = await navigateur.newContext({ ...vue.options, locale: 'fr-CH' });
  const page = await ctx.newPage();
  const erreurs = [];
  page.on('console', m => { if (m.type() === 'error' && !/^Failed to load resource/.test(m.text())) erreurs.push(m.text()); });
  page.on('pageerror', e => erreurs.push(String(e)));
  await page.route(/\/(gsap|ScrollTrigger|lenis)\.min\.js(\?.*)?$/, route => {
    const f = Object.keys(LOCAL).find(k => route.request().url().includes('/' + k));
    route.fulfill({ contentType: 'application/javascript', body: readFileSync(require.resolve(LOCAL[f])) });
  });
  await page.goto(pathToFileURL(resolve(cible)).href, { waitUntil: 'load' });
  await attendre(800);
  lignes.push(`## ${vue.nom}`, '');
  let n = 0;
  for (const action of actions) {
    const [type, ...reste] = action.split(':');
    const valeur = reste.join(':');
    // L'outil amène d'abord la cible à l'écran : ce défilement-là n'est pas celui de la page
    if (type === 'clic' || type === 'survol') await page.locator(valeur).first().scrollIntoViewIfNeeded().catch(() => {});
    const avant = await page.evaluate(() => scrollY);
    let note = '';
    try {
      if (type === 'clic' || type === 'survol') {
        const el = page.locator(valeur).first();
        const boite = await el.boundingBox();
        if (boite && (boite.width < 44 || boite.height < 44)) note = ` · cible de ${Math.round(boite.width)}×${Math.round(boite.height)} px (moins de 44 px)`;
        if (type === 'clic') await (vue.options.hasTouch ? el.tap() : el.click()); else await el.hover();
      } else if (type === 'touche') await page.keyboard.press(valeur);
      else if (type === 'attente') await attendre(+valeur);
    } catch (e) { erreurs.push(`Action « ${action} » impossible : ${e.message.split('\n')[0]}`); }
    await attendre(700);
    const apres = await page.evaluate(() => ({ y: scrollY, focus: document.activeElement ? (document.activeElement.id ? '#' + document.activeElement.id : document.activeElement.tagName.toLowerCase() + (document.activeElement.className ? '.' + String(document.activeElement.className).split(' ')[0] : '') + ' « ' + (document.activeElement.textContent || '').trim().slice(0, 30) + ' »') : '' }));
    const bouge = Math.abs(apres.y - avant) > 2 && !/^clic:.*a\[href\^?="?#/.test(action);
    if (bouge) bloquants++;
    const fichier = `${vue.nom}-${String(n++).padStart(2, '0')}.png`;
    await page.screenshot({ path: `${sortie}/${fichier}` });
    lignes.push(`- ${action} → ${fichier} · focus : ${apres.focus || 'aucun'}${bouge ? ` · **le scroll a bougé (${avant} → ${apres.y})**` : ''}${note}`);
  }
  if (erreurs.length) { bloquants += erreurs.length; lignes.push('', ...erreurs.map(e => `- **Erreur** : ${e}`)); }
  lignes.push('');
  await ctx.close();
}
await navigateur.close();
lignes.splice(4, 0, bloquants ? `**${bloquants} bloquant(s).**` : '**Aucun bloquant.**', '');
writeFileSync(`${sortie}/rapport.md`, lignes.join('\n'));
console.log(lignes.join('\n'));
console.log(`\nCaptures et rapport : ${sortie}`);
process.exit(bloquants ? 1 : 0);
