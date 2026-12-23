# UX.D : règles du projet

Laboratoire d'agents qui génèrent des sites web premium pour le Valais (vin, chalets, hôtels et spas de montagne). Les clients sont fictifs, ou réels pour une refonte de leur site (`briefs/_modele-refonte.md`). Les maquettes sont des pages HTML autonomes. Le projet est en phase d'expérimentation : on cherche des automatismes qui produisent un bon site **sans direction donnée au départ**. Toute session lit ce fichier en premier.

## Ce qui est obligatoire, ce qui est libre

**Obligatoire, pour chaque site :**

- `design/gout.md` : le goût du propriétaire (appels à l'action originaux, site fondu dans ses photos, vivant, peu d'interface, facile). Il passe avant tout le reste.
- `design/grille.md` : la note sur 10, ses bloquants et ses plafonds de goût.
- `design/regles-motion.md` : le budget de motion.
- `npm run verifier` : aucun site n'est livré sans son rapport. Si la page a un menu, un panneau ou des cartes qui s'ouvrent, `npm run interactions` en plus.
- Une fiche DA (`maquettes/<code>/fiche-da.md`) écrite **avant** le code, avec ses propres tokens. Le site ne s'en écarte pas.

**Libre :**

- La direction artistique : idée, palette, typo, fil et moments wahou. Le directeur artistique l'invente.
- Les fiches `design/location/DESIGN.md` et `design/viticole/DESIGN.md` : des points de départ possibles, pas des règles. Une direction peut les suivre, les détourner ou les ignorer, à condition de le dire dans la fiche DA.
- Les skills GitHub et les références : des conseils.

Une demande qui contredit le budget de motion n'est pas appliquée en silence : dis ce qu'elle remplacerait, et laisse trancher.

## Le budget d'une page

Revu le 23.12.2026 : un seul effet rendait les pages sages. Détail dans `design/regles-motion.md`.

- **Un fil** : tout ce qui bouge sert la même idée. **3 moments wahou au plus**, répartis dans la page.
- **2 sections épinglées au plus** et **3 écrans de scroll captif au plus** au total : ces limites gardent le scroll confortable.
- **1 famille d'apparition** (reveal) pour toute la page.
- **Aucun recalage automatique du scroll** : la page ne déplace jamais le scroll de l'utilisateur.
- Les tokens de la fiche DA seulement : aucune couleur, police, rayon ou durée en dehors.

## Générer un site : `/generer-site`

La commande `/generer-site <secteur> <lieu> [contrainte]` enchaîne seule toute la chaîne (détail : `.claude/skills/generer-site/SKILL.md`). Chaque étape a son agent (`.claude/agents/`), et un agent ne fait pas le travail d'un autre :

1. `directeur-artistique` : propose 3 directions contrastées, en retient une et écrit la fiche DA. Il n'écrit pas de code.
2. `integrateur` : code le site à partir de la fiche DA, et de rien d'autre.
3. `verificateur` : lance `npm run verifier` et lit les captures. Tout bloquant renvoie à l'intégrateur.
4. `critique` : note avec `design/grille.md` et rend 3 corrections au plus.

La boucle 2 → 3 → 4 tourne 1 fois par défaut (`tours=2` ou `tours=3` pour plus), et s'arrête dès 8/10. Chaque essai laisse une ligne dans `essais.md` : c'est ainsi qu'on apprend ce qui marche.

`curateur` est à part : il transforme des liens de référence en captures annotées dans `references/`.

## Les bibliothèques

- `/traduire-motion` (agent `traducteur-motion`) : réécrit les démos de `references/motion-code.csv` et de `references/veille.md` en recettes `motion/`, statut « à valider ».
- `/veille` (agent `veilleur`) : repère les nouveaux effets et écrans, et les note dans `references/veille.md`.
- Seul le propriétaire du projet valide une recette. Les tâches en cours et les rôles sont dans `chantiers.md` : chaque session le lit et ne prend qu'un chantier.

## Conventions

- Motion : les recettes testées sont dans `motion/` (catalogue `motion/README.md`). On part d'une recette quand elle sert l'idée ; quand rien ne convient, on invente, avec les mêmes tests. La bibliothèque est un plancher, pas un plafond.
- Français d'abord, puis allemand et anglais. Prix « CHF 1'250.– », dates « 14.12.2026 », altitudes « 1'466 m ».
- Aucun avis, chiffre ou label inventé présenté comme réel : le marquer « exemple ».
- Photos : choisir dans `references/mediatheque.csv` (291 fichiers, colonnes Domaine, Sous-thème, Lieu, Sujet, Licence), puis `node scripts/photos.mjs maquettes/<code>/img <fichier> …`. Le script écrit aussi `credits.md`. Une photo sert une seule fois par page. Les vidéos : `references/videos/README.md` (planches, identifiants Drive, celles que la chaîne peut télécharger). Client réel : ses photos viennent de son site (`node scripts/photos-site.mjs`), dans un code `REEL-…` dont ni les photos ni les pages ne sont commitées (GitHub Pages met le dépôt en ligne) : la maquette part au propriétaire en un fichier autonome (`node scripts/page-autonome.mjs`).
- Jamais d'image de valais.ch, ni du dossier `99_References-internes_NE-PAS-PUBLIER`.
- Chaque version d'un site garde son fichier (`v1.html`, `v2.html`…) et une ligne dans `maquettes/<code>/journal.md`.
- Une session cloud est effacée après inactivité : commiter et pousser à la fin de chaque essai.
