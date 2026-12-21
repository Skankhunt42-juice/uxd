# Critique de v1.html · HOT-ovronnaz-01

Date : 21.12.2026 · Grille : `design/grille.md` · Sources : fiche DA, directions, rapport du vérificateur, les 3 planches, la capture isolée `ordinateur-01.png`, les 2 photos du hero dans `img/` et le code de `v1.html`.

## Note : 5/10 (aucun bloquant)

La page est propre techniquement et respecte le budget. Mais le moment qui porte toute l'idée, le passage du gris au soleil, **ne se voit pas** : on passe d'une photo sombre à une autre photo sombre. Le défaut vient surtout de la direction (choix des photos et voile imposé par la fiche), et moins de l'intégration.

Je recommande une nouvelle boucle, en commençant par la fiche DA et pas par le code.

## Bloquants : aucun

- Erreur JS, débordement, scroll déplacé : aucun (rapport du vérificateur).
- Sections épinglées : 1 (`#percee`), 1,5 écran sur ordinateur et 1 sur mobile. C'est conforme à la fiche.
- Effet signature : 1 seul, « La percée » (l. 733-755).
- Tokens : toutes les couleurs, polices, rayons et durées passent par les variables (l. 18-75). Les seuls ajouts, le trait de 1 px et le décalage de 80 ms, sont déclarés dans le journal. Rien n'est hors liste.
- Contenu inventé : prix, plats, surfaces, repères et téléphone sont marqués « exemple » ou « à vérifier ». Le pied de page dit « Maquette, client fictif ».

## Budget de motion (compté dans le code) et fiche DA

| | Fiche | Code |
|---|---|---|
| Signature | 1 | 1 : `.percee__bas` en fondu et en descente, `.percee__haut` en fondu et en scale (l. 747-749) |
| Épinglages / écrans captifs | 1 / 1,5 | 1 / 1,5 sur ordinateur, 1 sur mobile (l. 738, 743) |
| Recette d'apparition | 1 | 1 : 24 px, 800 ms, à 85 %, décalage 80 ms (l. 298-304, 758-760) |
| Micro-interactions | 3 | 3 : bouton (l. 124-129), carte (l. 207-208), panneau (l. 266-275) |

Le budget est tenu. Le problème n'est pas la quantité de motion, c'est ce que la signature montre.

## Détail par critère

| Critère | Note | Justification |
|---|---|---|
| **Idée** | 1/2 | L'idée se dit en une phrase et le texte la sert (« L'hiver, la plaine reste grise. Ici, on la regarde d'en haut. », l. 526). Mais 2 endroits la contredisent. Le hero, d'abord : son état « en haut » est terne, sans soleil visible (ordinateur 01-02). Les bains, ensuite : « la tête au soleil » est illustré par une piscine sous un ciel couvert, gris et lourd (ordinateur 05, mobile 05). |
| **Motion** | 1/2 | Le cadre est correct : `scrub: true`, linéaire, sans recalage, et le mouvement réduit empile proprement les deux états (planche mouvement réduit 00-01). Mais la signature se réduit à un fondu entre deux photos sombres, sans percée de lumière. Les deux titres en display passent en fondu en même temps (l. 747-748) : « brouillard » reste lisible sous « En haut, L'Adret. » (ordinateur-01.png). C'est la note la plus généreuse de cette critique, accordée parce que le reste du motion est discret et conforme. |
| **Hiérarchie** | 1/1,5 | L'échelle typo est respectée et il y a de l'air. La densité est inégale. « Au soleil » met 3 puces en petit corps dans une colonne de 5/12 (ordinateur 03), comme une fiche produit. « L'été aussi » sépare surtitre, titre et texte sur deux colonnes sans lien, sous une photo panoramique (ordinateur 07). Texte à gauche et photo à droite se répètent 3 fois (03, 06, 08). Enfin, les nombreux « EXEMPLE » ont le même style que les surtitres (`.ex`, l. 111) et brouillent le premier niveau de lecture. |
| **Photo** | 0,5/1,5 | Il n'y a pas d'étalonnage commun. Le hero est bleu nuit sous le voile, « Au soleil » est rose d'aube, les bains sont gris et couverts, la raclette est orange au flash (06), l'été est vert saturé (07). Les 3 chambres viennent de 3 mondes : blanc moderne, ombres dramatiques, cabane en pin sombre (04). Et le hero n'est pas fort, pour deux raisons. (1) La photo « en bas » (TER-04) est prise **au-dessus** de la mer de brouillard : ciel bleu, sommets au soleil, toit de chalet. Elle est recadrée à scale 1,6 (l. 153) puis assombrie, ce qui cache précisément ce qu'elle montre. (2) La photo « en haut » (LOC-04) est un grand hôtel Belle Époque situé ailleurs (le journal dit « Engadine »), en lumière rasante, puis voilé à 45 % (l. 151) : il ne dit ni Ovronnaz ni le soleil. |
| **Parcours** | 1/1,5 | L'action est bonne : « Réserver » est fixe dans l'en-tête, et sur mobile un bouton fixe affiche le prix dès le premier écran (mobile 00). Une carte chambre ouvre le panneau sur la bonne chambre, avec un total calculé (l. 671-677). Le prix est donc à 1 clic. Deux limites cependant. Aucune disponibilité n'est montrée (« Voir les disponibilités » ouvre un formulaire de demande, et le token Brume « jours complets » n'est pas utilisé). Et sur ordinateur, la barre du hero n'apparaît qu'après 1,5 écran captif. |
| **Finition** | 0,5/1,5 | Plus de 3 défauts visibles. Sur mobile, il n'y a aucune navigation (l. 142) : les liens Chambres, Bains, Table et Accès disparaissent sans remplacement. DE et EN sont des `<span>` inertes (l. 327). Le bouton « Fermer » mesure 47×22 px (l. 277). Des écrans sont à moitié vides parce que le titre arrive après son paragraphe (ordinateur 02 et 07 : chaque élément a son propre déclencheur à 85 %, l. 758). Les états de survol et de focus, eux, sont présents, et les contrastes sont AA (Mélèze sur Adret : environ 5,4:1). |
| **Total** | **5/10** | |

## Comparaison aux références

Je la saute : `references/location/` et `references/viticole/` sont vides. Aucune référence notée 5/5 n'existe encore.

## La direction elle-même

- **L'idée est bonne.** C'est la meilleure des 3 directions. Elle est propre au lieu (Ovronnaz est un adret au-dessus de la plaine), vraie (la mer de brouillard d'hiver en Valais central) et vendeuse (on vend du soleil en hiver). Je la garderais.
- **Le casting photo de la direction est faux.** `directions.md` donne 4/5 aux photos sans les avoir regardées. La médiathèque n'a **aucune** photo prise dans le brouillard : TER-04 est prise au-dessus. Et LOC-04 n'est ni à Ovronnaz ni vraiment au soleil. L'intégrateur l'a signalé dans le journal (questions 1 et 2), mais personne n'a renvoyé la question à la DA avant la vérification.
- **La fiche impose elle-même l'échec.** Le token « Voile photo : Ardoise à 45 % » s'applique aux deux couches. Or une idée fondée sur un **contraste de lumière** ne peut pas mettre le même voile sombre sur le gris et sur le soleil.
- **Le mécanisme est plus faible que l'idée.** L'idée parle de monter. Le mécanisme est un fondu enchaîné entre deux photos, l'effet le plus générique qui soit. Or TER-04 contient déjà toute l'histoire dans un seul cadre : la nappe grise en bas, les sommets au soleil et le ciel bleu en haut. Une montée du cadre dans cette seule image dirait « on monte pour en sortir » mieux que deux photos.
- **Verdict.** Environ 2/3 de l'écart à 8/10 vient de la direction (photos, voile, mécanisme). Le reste vient de l'exécution (titres superposés, apparitions désynchronisées, navigation mobile).

## Ce qu'il faut retirer (avant d'ajouter)

1. **La photo LOC-04 (grand hôtel en Engadine)** dans le hero. C'est un établissement réel et reconnaissable, situé ailleurs, présenté comme « L'Adret ». La licence Pexels interdit en plus de « laisser croire à l'aval des marques visibles ».
2. **Le voile Ardoise à 45 % sur l'état « en haut »** du hero. Le voile ne doit rester que derrière le texte, et seulement dans l'état « en bas ».
3. **Le fondu simultané des deux titres** en display (l. 747-748).
4. **La photo des bains** (LOC-04 piscine-exterieure-vue-hiver) : son ciel couvert contredit le titre.
5. **Les puces de « Au soleil »** (l. 196-199, 373) : 3 phrases suffisent en prose.

## 3 corrections, classées par gain de note

1. **Refaire « La percée » sur la seule photo TER-04 (fiche DA, puis intégrateur).**
   - Le hero part serré sur la nappe de brouillard, avec le voile. Au scroll, le cadre monte vers les sommets et le ciel bleu (scale 1,6 → 1 et translateY de l'image, puis opacité du voile 1 → 0). Tout reste en `transform` et `opacity`, sur un seul épinglage, avec le même budget.
   - Les titres se suivent : « En bas » sort entièrement avant que « En haut » n'entre.
   - Il faut aussi re-télécharger TER-04 en pleine définition (3072 px à la source, 1920 px dans `img/`), car le scale 1,6 l'adoucit. La légende reste honnête : « La plaine du Rhône sous le brouillard, vue d'en haut ».
   - **Critères : Idée, Motion, Photo. Gain estimé : +1,5 à +2.**
2. **Un casting photo au soleil, pour toute la page (fiche DA).**
   - Ajouter une règle à la fiche : chaque photo montre du soleil direct ou un ciel dégagé. Remplacer les bains (candidates à regarder : `LOC-04_ambiance_piscine-debordement-vue-alpes_PX-20868196.jpg`, `LOC-04_ambiance_jacuzzi-terrasse-panorama_PX-30777517.jpg`).
   - Choisir 3 chambres dans une même lumière, au lieu de 3 styles.
   - Le créneau libéré par LOC-04 peut servir à un second cadrage d'Ovronnaz.
   - **Critères : Photo, Idée. Gain estimé : +1.**
3. **Finition mobile et apparitions (intégrateur).**
   - Remettre les 4 ancres sur mobile, en liens simples et sans animation (pas de 4e micro-interaction).
   - Porter « Fermer » à 44 px de haut.
   - Rendre DE et EN réels, ou les afficher clairement comme indisponibles.
   - Déclencher l'apparition par bloc (un déclencheur par parent, enfants décalés de 80 ms) pour que le titre n'arrive jamais après son texte. Cela reste la même recette.
   - **Critère : Finition. Gain estimé : +0,5 à +1.**

Note attendue si les 3 corrections sont faites : 7,5 à 8/10.

## Recommandation

Sous 8/10 : **nouvelle boucle**. Elle doit repartir du `directeur-artistique` (fiche DA v2 : hero sur une seule photo, voile limité, règle de casting) avant l'`integrateur`. Corriger seulement le code laisserait le problème de fond en place.

## À ajouter à la grille (hors critères actuels)

- **Photo d'un lieu ou d'un établissement réel et identifiable, situé ailleurs, présentée comme celui du client** : à traiter comme bloquant, au même titre que le contenu inventé (risque de licence et de confusion).
- **Questions ouvertes du journal** : quand l'intégrateur signale un problème de direction, celui-ci devrait revenir à la DA avant la vérification. C'est une règle de chaîne plus que de grille.
- **Vérificateur** : prendre les captures en locale `fr-CH`. Les champs de date affichent « 01/04/2027 » au format américain, alors que la convention est « 04.01.2027 ». Couvrir aussi toute la page en mouvement réduit (3 captures sur 7,7 écrans seulement).
