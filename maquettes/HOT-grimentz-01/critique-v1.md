# Critique de v1.html · HOT-grimentz-01

Date : 22.12.2026 · Grille : `design/grille.md` · Sources : fiche DA, brief, rapport du vérificateur, les 3 planches, 3 captures de détail (`ordinateur-00`, `qa/mobile-sig-7`, `qa/mobile-conflit`), le code de `v1.html`, et un test du calendrier dans le navigateur (toutes les arrivées libres, tous les départs).

## Note : 6,5/10 (aucun bloquant)

L'idée est bonne et la signature la sert. Mais le calendrier est faux sur 8 nuits, le verre est coupé sur mobile, et la section « La table » finit sur un grand vide noir.

**Ce qui limite la note est surtout l'exécution : un tour de plus se justifie.** Sur 3,5 points perdus, environ 2,5 viennent de l'exécution et 1 de la direction.

## Bloquants : aucun

- **Erreur JS, débordement, scroll déplacé** : aucun (rapport du vérificateur).
- **Épinglages** : 1 (`#soir`), 2,5 écrans captifs sur 3.
- **Effet signature** : 1 seul, la vidéo pilotée par le scroll (l. 698-757).
- **Tokens** : couleurs, polices et rayons passent par les variables de la fiche (l. 15-67).
- **Contenu inventé** : prix, carte, disponibilités et adresse sont marqués « exemple » ou « fictif ».
- **Réserver en plus de 3 écrans sur mobile** : bloquant réservé à la location, mais respecté ici (environ 2 écrans de `#reserver` jusqu'au bouton d'envoi).

## Budget de motion, compté dans le code

| | Fiche | Code |
|---|---|---|
| Signature | 1 | 1 |
| Épinglages / écrans captifs | 1 / 2,5 | 1 / 2,5 (l. 350, 745) |
| Recette d'apparition | 1 | 1 : 24 px, 800 ms (l. 150-152) |
| Micro-interactions | 3 | 3 : bouton et jour, carte, panneau |

## Détail par critère

| Critère | Note | Justification |
|---|---|---|
| **Idée** | 1,5/2 | « Le jour à la montagne, le soir à l'hôtel » se lit du titre du hero jusqu'au verre plein (ordinateur 00 à 06). Une contradiction nette : la page raconte octobre (mélèzes dorés, vendanges) et ne vend que janvier et février 2027 (l. 519). Une faiblesse : « Le soir dure ce que vous voulez », puis les chambres reviennent sur le fond du jour (ordinateur 09). |
| **Motion** | 1,5/2 | Le geste de verser est juste, linéaire et sans recalage (`scrub: true`, l. 745), et le reste est discret. Sur mobile, le bord du verre sort de l'écran des deux côtés (`qa/mobile-sig-7`) : on voit moins bien un verre qui se remplit. |
| **Hiérarchie** | 1/1,5 | Titres nets, une idée par section, de l'air. Mais « La table » laisse environ 700 px de noir vide à gauche sous la carte, avec une seule photo à droite (ordinateur 08, mouvement réduit 06). C'est un trou, pas une respiration. |
| **Photo** | 1/1,5 | Le soir est très tenu : verre, feu et chambres sont dans le même ambre. Le jour l'est moins : jaune citron et bleu vif dans le hero (`ordinateur-00`), village dur et contrasté (ordinateur 01). On passe de la photo de randonnée à la photo de studio. |
| **Parcours** | 0,5/1,5 | L'accès est excellent : prix dès le premier écran, « Réserver » toujours visible. Mais la réservation se trompe : 8 nuits affichées libres ne peuvent pas être réservées (correction 1). Sur mobile, le départ choisi devient l'arrivée, et l'explication est environ 1 370 px sous le haut du calendrier (`qa/mobile-conflit`). |
| **Finition** | 1/1,5 | Typo propre, survols et focus présents, textes en AA (Mélèze sur Neige 6,4:1, Schiste sur Lin 6,2:1). Trois défauts visibles : bord net sous la vidéo (ordinateur 07, mobile 07), bordures de champs presque invisibles (Grisé sur Neige, 1,6:1), phrases décalées de 20 px en mouvement réduit (planche 04). |
| **Total** | **6,5/10** | |

## Poids des 5 défauts du vérificateur

1. **Message du calendrier hors écran : grave.** Il cache un défaut plus sérieux, que le vérificateur n'a pas vu (correction 1).
2. **Bord net sous la vidéo : moyen.** Il est visible à chaque passage, juste après le meilleur moment de la page.
3. **Verre coupé sur mobile : moyen à fort.** C'est l'image centrale du site, sur l'écran le plus utilisé.
4. **Champs obligatoires non signalés : léger.** Le message d'envoi rattrape l'erreur. `aria-invalid` vide est à corriger au passage.
5. **Alignement en mouvement réduit : léger.** Une ligne de CSS.

## Comparaison aux références

`references/location/` et `references/viticole/` sont vides : aucun site noté 5/5, aucune capture. Les seules notes 5/5 utiles sont des démos de `references/motion-code.csv`. Je les compare **sur leur description seulement**, sans les avoir vues :

- **Scroll-Synced Video with Timed Cues (Luis Riancho)** : les textes y arrivent à des moments précis de la vidéo. Ici, ils se partagent la durée en parts égales, et les phrases 2 et 3 ne sont pleinement lisibles que sur 0,3 écran chacune.
- **Consecutive Scroll Animations with One Element (Codrops)** : un même élément y relie plusieurs sections. Ici, le verre s'arrête net au bord de « La table ».

## Ce qu'il faut retirer (avant d'ajouter)

1. **Le vide noir de « La table »** : la seconde rangée de la grille, qui ne contient que la photo du feu (l. 211).
2. **La conversion silencieuse du départ en arrivée** dans le calendrier (l. 619-621).
3. **Le recadrage « cover » de la vidéo sur mobile** (l. 720).

## 3 corrections, classées par gain de note

### 1. Réparer le calendrier · Parcours · gain estimé : +1

- **Le défaut** : une nuit complète est aussi interdite comme jour de départ (`disabled`, l. 581). Or on peut partir le matin d'une nuit complète, et `traverseComplet` l'admet déjà (l. 594).
- **L'effet** : les nuits des 07.01, 15.01, 21.01, 29.01, 04.02, 11.02, 19.02 et 26.02 sont affichées libres mais n'ont aucun départ possible. Le 28.02 est aussi sans issue, car mars n'est pas affiché.
- **À faire** :
  - Une fois l'arrivée choisie, rendre cliquable la première nuit complète qui suit, comme départ seulement, et l'annoncer dans son `aria-label`.
  - Accepter le 01.03.2027 comme départ.
  - Si la période traverse une nuit complète, garder l'arrivée choisie et ne rien convertir.
  - Afficher « Arrivée · Départ » et le message **au-dessus** des mois, visibles avec le calendrier sur mobile.
  - Au passage : écrire « (obligatoire) » après « Nom » et « E-mail », poser `aria-invalid="true"` et refuser un nom fait d'espaces.

### 2. Montrer le verre entier et fondre sa sortie · Motion, Finition · gain estimé : +0,5 à +1

- **Mobile** : le ballon mesure environ 396 px dans l'image de 1 280 px, soit 463 px à l'écran pour 390 disponibles. Sous 700 px, dessiner l'image à l'échelle 0,88 (environ 1 130 × 636 px), centrée et calée en bas. Le verre fait alors 350 px de large. Le haut de l'image est presque noir : il se fond dans Cave, et le texte garde sa bande.
- **Sortie** : estomper les 160 derniers pixels du canvas vers Cave avec un `mask-image` en dégradé, y compris en mouvement réduit. Statique, donc aucun effet de plus au budget.
- **Mouvement réduit** : donner aux phrases la même marge que la grille, `max(var(--marge), calc((100% - var(--max)) / 2))` (l. 205).
- **À faire valider par la DA avant de coder** : la fiche demande à la fois un recadrage « cover » et un verre entier, ce qui est impossible en portrait. Elle interdit aussi tout voile sur le canvas : le masque doit y être autorisé en une ligne.

### 3. Refermer « La table » sur ordinateur · Hiérarchie · gain estimé : +0,5

- Mettre les deux photos côte à côte à droite du texte : raclette en colonnes 7 à 9, feu en colonnes 10 à 12, toutes deux sur la première rangée, au format d'origine 9:16.
- Décaler le feu de 104 px vers le bas pour garder un rythme. L'ensemble fait environ 690 px de haut, comme le texte (706 px).
- La section passe d'environ 1 530 à 920 px, et les chambres arrivent plus tôt. Mobile inchangé.

Note attendue si les 3 corrections sont faites : **8,5/10**, avec une marge d'erreur d'un demi-point.

## La direction elle-même

- **L'idée est bonne, à garder.** Le geste du visiteur est le sujet du site. Le risque annoncé, « on croit voir une cave », est évité grâce à la place du verre, après les mélèzes.
- **Ce qui lui revient (environ 1 point)** :
  - Le calendrier d'hiver sur un récit d'automne : la fiche impose janvier et février 2027.
  - Les photos du jour, moins tenues que celles du soir : la fiche les choisit et interdit tout filtre.
- **Ce qu'elle partage avec l'exécution** : le cadrage mobile (la fiche affirme, à tort, que le verre reste entier) et les bordures de champs en Grisé, trop pâles.
- **Ces points ne justifient pas de changer de direction.** Ils plafonnent la page autour de 9/10, pas sous 8.

## Recommandation

Sous 8/10 : **nouvelle boucle, côté intégrateur**. La DA tranche d'abord, en deux lignes de fiche, le cadrage mobile et le masque de sortie. Aucune nouvelle direction, aucun nouvel effet.

## À ajouter à la grille (hors critères actuels)

- **Saison** : les dates proposées à la réservation doivent correspondre à la saison que la page raconte.
- **Vérificateur** : tester chaque nuit affichée libre, et pas seulement un parcours réussi. Le défaut du calendrier est passé à travers.
