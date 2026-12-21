// Télécharge des photos de la Médiathèque VALAIS à partir de leur nom de fichier (colonne « Fichier » de references/mediatheque.csv).
// Usage : node scripts/photos.mjs <dossier-img> <fichier1.jpg> [fichier2.jpg …]
// Écrit chaque photo en 1600 px de large (même nom de fichier) et ajoute son crédit dans <dossier-img>/credits.md.
import { readFileSync, writeFileSync, appendFileSync, mkdirSync, existsSync } from 'node:fs';
import { createHash } from 'node:crypto';

const [, , dossier, ...fichiers] = process.argv;
if (!dossier || !fichiers.length) { console.error('Usage : node scripts/photos.mjs <dossier-img> <fichier.jpg> …'); process.exit(2); }

// Lecture du CSV (champs entre guillemets, virgules et retours à la ligne possibles).
function lireCsv(texte) {
  const lignes = []; let champ = '', ligne = [], guillemets = false;
  for (let i = 0; i < texte.length; i++) {
    const c = texte[i];
    if (guillemets) { if (c === '"' && texte[i + 1] === '"') { champ += '"'; i++; } else if (c === '"') guillemets = false; else champ += c; }
    else if (c === '"') guillemets = true;
    else if (c === ',') { ligne.push(champ); champ = ''; }
    else if (c === '\n') { ligne.push(champ); lignes.push(ligne); ligne = []; champ = ''; }
    else if (c !== '\r') champ += c;
  }
  if (champ || ligne.length) { ligne.push(champ); lignes.push(ligne); }
  const [tete, ...reste] = lignes;
  return reste.map(l => Object.fromEntries(tete.map((t, i) => [t, l[i] ?? ''])));
}
const index = lireCsv(readFileSync(new URL('../references/mediatheque.csv', import.meta.url), 'utf8'));

// Adresses à essayer selon la source. Les vidéos et Flickr ne sont pas gérés ici.
function adresses(ligne) {
  const nom = ligne['Fichier'];
  const px = nom.match(/_PX-(\d+)\./);
  if (px) return [`https://images.pexels.com/photos/${px[1]}/pexels-photo-${px[1]}.jpeg?auto=compress&cs=tinysrgb&w=1600`];
  if (/_WM-/.test(nom)) {
    const fichier = decodeURIComponent(ligne['Page source'].split('File:')[1] || '').replace(/ /g, '_');
    if (!fichier) return [];
    const h = createHash('md5').update(fichier).digest('hex');
    const base = `https://upload.wikimedia.org/wikipedia/commons/thumb/${h[0]}/${h.slice(0, 2)}/${encodeURIComponent(fichier)}`;
    return [1920, 1280].map(l => `${base}/${l}px-${encodeURIComponent(fichier)}`);
  }
  return [];
}

mkdirSync(dossier, { recursive: true });
const credits = `${dossier}/credits.md`;
if (!existsSync(credits)) writeFileSync(credits, '# Crédits photo\n\n');
let echecs = 0;
for (const nom of fichiers) {
  const ligne = index.find(l => l['Fichier'] === nom);
  if (!ligne) { console.log(`✗ ${nom} : absent de l'index`); echecs++; continue; }
  if (ligne['Type'] !== 'Photo') { console.log(`✗ ${nom} : vidéo, à récupérer depuis le Drive`); echecs++; continue; }
  let ok = false;
  for (const url of adresses(ligne)) {
    const r = await fetch(url, { headers: { 'User-Agent': 'uxd-maquettes/1.0' } });
    if (r.ok && (r.headers.get('content-type') || '').startsWith('image/')) {
      writeFileSync(`${dossier}/${nom}`, Buffer.from(await r.arrayBuffer()));
      appendFileSync(credits, `- ${nom} : ${ligne['Mention à afficher'] || ligne['Source']} (${ligne['Licence']})\n`);
      console.log(`✓ ${nom}`); ok = true; break;
    }
  }
  if (!ok) { console.log(`✗ ${nom} : téléchargement impossible (source ${ligne['Source']})`); echecs++; }
}
process.exit(echecs ? 1 : 0);
