# UX.D

Laboratoire d'agents Claude qui génèrent des sites web premium pour le Valais (vin, chalets, hôtels et spas de montagne), à partir d'un brief minimal. Ce dépôt est la source unique du projet : règles, agents, outils et historique des essais.

## Générer un site

Ouvre une session Claude Code sur ce dépôt (claude.ai/code), puis tape :

```
/generer-site hôtel Ovronnaz
```

La chaîne tourne seule :

```
brief → directeur-artistique → 3 directions → fiche DA
                                                  ↓
                     intégrateur → vérificateur → critique
                          ↑___ 1 tour par défaut, tours=3 au plus ___|
                                                  ↓
                                   site + note + ligne dans essais.md
```

Un essai fait 1 tour par défaut, pour maîtriser la consommation de tokens. Pour en faire plus : `/generer-site hôtel Ovronnaz tours=3`. Le coût de chaque essai est noté dans `essais.md`.

Ajoute une contrainte si tu veux orienter l'essai : `/generer-site domaine Fully "sans aucune photo de vigne"`.

Quand tu as déjà une direction artistique, copie `briefs/_modele-direction.md` dans `briefs/<nom>.md`, remplis ce que tu sais (3 lignes suffisent : secteur, lieu, idée), et choisis la liberté laissée à l'agent : stricte, interprétation ou libre. Puis :

```
/generer-site briefs/<nom>.md
```

## Ce qu'il y a dedans

```
CLAUDE.md                      règles lues par Claude à chaque session
essais.md                      une ligne par site généré : ce qui a marché, ce qui a coincé
design/
  grille.md                    notation /10 avec critères fixes et bloquants (obligatoire)
  regles-motion.md             budget de motion et interdits (obligatoire)
  location/DESIGN.md           point de départ facultatif
  viticole/DESIGN.md           point de départ facultatif
.claude/
  skills/generer-site/         la commande /generer-site
  agents/                      les 5 agents, un fichier chacun
references/
  mediatheque.csv              index des 291 photos et vidéos (source, licence, crédit)
  <secteur>/                   fiches de référence avec captures (agent curateur)
briefs/_modele-direction.md    document de direction à remplir quand tu en as une
maquettes/<code>/              brief, directions, fiche DA, versions, critiques, journal
scripts/
  verifier.mjs                 test dans un vrai navigateur
  photos.mjs                   téléchargement d'une photo de la médiathèque avec son crédit
```

Le Drive « Agence » garde les originaux, les vidéos et les tableurs de veille.

## Les outils, à la main

```bash
npm install
```

```bash
npm run verifier -- maquettes/L5-hotel-des-sources/v5.html
```

Le rapport, les captures et 3 planches (une image par écran testé, pour que les agents lisent peu d'images) arrivent dans `verifications/`. Le script bloque une maquette qui a une erreur JavaScript, un débordement horizontal, plus de 2 sections épinglées, plus de 3 écrans de scroll captif, ou qui déplace le scroll de l'utilisateur.

```bash
node scripts/photos.mjs maquettes/essai/img LOC-04_ambiance_spa-piscine_PX-123456.jpg
```

Les noms de fichiers viennent de `references/mediatheque.csv`. Les photos Pexels et Wikimedia se téléchargent directement ; les vidéos et la photo Flickr restent sur le Drive.

## Prochaines étapes

- [ ] Lancer un premier essai : `/generer-site hôtel Ovronnaz`, et lire sa ligne dans `essais.md`.
- [ ] Lancer 2 ou 3 autres essais (domaine viticole, chalet) pour comparer les notes et ce qui coince.
- [ ] Thomas relit `design/grille.md` : c'est elle qui décide de ce qu'est un bon site.
- [ ] Passer les meilleures références au curateur pour remplir `references/`.
