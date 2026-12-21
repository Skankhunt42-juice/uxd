# UX.D : règles du projet

Templates de sites web premium pour le Valais (vin, chalets, hôtels et spas de montagne). Les clients sont fictifs, les maquettes sont des pages HTML autonomes. Toute session lit ce fichier en premier.

## Ordre de priorité des sources

1. La demande de la personne dans la conversation en cours.
2. `design/grille.md` et `design/regles-motion.md` : critères fixes, valables pour tous les secteurs.
3. Le `DESIGN.md` du secteur (`design/location/`, `design/viticole/`) : couleurs, typo, rayons, durées.
4. La fiche DA de la maquette (`maquettes/<code>/fiche-da.md`).
5. Les skills GitHub et les références : des conseils, jamais des règles.

Une demande qui contredit le niveau 2 ou 3 n'est pas appliquée en silence : dis quelle règle elle enfreint, propose ce qu'elle remplacerait, et laisse trancher.

## Le budget fixe d'une page

Le budget ne grossit jamais. Ajouter un effet, c'est en retirer un autre.

- **1 effet signature** par page, au service de l'idée de la fiche DA.
- **2 sections épinglées au plus**, signature comprise, et **3 écrans de scroll captif au plus** au total.
- **1 seule recette d'apparition** (reveal) pour toute la page.
- **Aucun recalage automatique du scroll** : la page ne déplace jamais le scroll de l'utilisateur.
- Les tokens du DESIGN.md seulement : aucune couleur, police, rayon ou durée en dehors.

## La chaîne de production

Chaque étape a son agent (`.claude/agents/`). Un agent ne fait pas le travail d'un autre.

1. `curateur` : transforme des liens de référence en captures annotées dans `references/`.
2. `directeur-artistique` : écrit la fiche DA (une idée, une signature, des tokens, une direction photo). Il n'écrit pas de code.
3. `integrateur` : code la maquette à partir de la fiche DA, et de rien d'autre.
4. `verificateur` : lance `npm run verifier -- maquettes/<code>/index.html` et lit les captures. Tout bloquant renvoie à l'intégrateur.
5. `critique` : note la maquette avec `design/grille.md` et rend 3 corrections au plus.

La boucle 3 → 4 → 5 tourne au plus 3 fois avant de montrer la maquette. La note et le rapport sont livrés avec la maquette.

## Conventions

- Français d'abord, puis allemand et anglais. Prix « CHF 1'250.– », dates « 14.12.2026 », altitudes « 1'466 m ».
- Aucun avis, chiffre ou label inventé présenté comme réel : le marquer « exemple ».
- Photos : la Médiathèque VALAIS (Drive « Agence ») et son Index font foi. Une photo sert une seule fois par page. Pour les fichiers `PX-<id>`, télécharger depuis `https://images.pexels.com/photos/<id>/pexels-photo-<id>.jpeg?auto=compress&w=1600` plutôt que de passer le fichier par le Drive.
- Jamais d'image de valais.ch, ni du dossier `99_References-internes_NE-PAS-PUBLIER`.
- Chaque version d'une maquette garde son fichier (`v1.html`, `v2.html`…) et une ligne dans `maquettes/<code>/journal.md` : la demande, ce qui a changé, la note.
- Toute dérive (police, couleur, durée) est reportée dans le DESIGN.md du secteur, ou annulée.
