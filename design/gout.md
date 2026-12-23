# Le goût du projet

Écrit le 23.12.2026, d'après les mots du propriétaire et la comparaison de deux maquettes. Le directeur artistique le suit, le critique le vérifie en premier.

## Ce que veut le propriétaire (ses mots)

1. **Des appels à l'action originaux.**
2. **Un site fondu dans ses photos.**
3. **Un site vivant, d'action.**
4. **Peu d'interface.**
5. **Facile à prendre en main.** Lisible, avec un scroll confortable.

L'originalité passe après : si une idée originale rend la page moins lisible ou moins facile, on garde la version simple.

## Ce que cela veut dire, en règles vérifiables

**Appels à l'action**
- Pas de bouton « Réserver » posé seul en coin comme seule action. L'action principale prend une forme propre au lieu : une ligne de menu (« Réserver un séjour », avec le prix), une phrase qui se termine en lien, un geste dans la photo, une barre qui suit le visiteur.
- Chaque écran propose **une** action, pas trois. L'action dit ce qui se passe (« Voir les nuits libres en janvier »), pas « En savoir plus ».
- Le prix ou la disponibilité est visible à côté de l'action, sans clic.

**Fondu dans les photos**
- La photo est le fond, pas une vignette : plein écran ou à fond perdu, le texte posé dessus (avec un voile pour le contraste).
- Pas de grilles de cartes à bordure, pas de photos en timbre-poste décalées autour d'un texte.
- Un seul étalonnage pour toute la page (même lumière, même chaleur). Une photo qui ne s'y plie pas est retirée.

**Vivant**
- La page bouge pendant tout le parcours, au rythme du scroll, en suivant **un fil** (la journée qui passe, la montée en altitude, la saison qui tourne…). Voir `design/regles-motion.md`.
- Les données du lieu se montrent en grand quand elles racontent quelque chose (« −4 °C dehors, 34 °C dans le bassin »).

**Peu d'interface**
- Pas d'encadrés, de bordures, d'ombres ni de pastilles en série. Le texte et la photo suffisent.
- Le menu se replie ; l'en-tête reste léger sur la photo.
- Les formulaires sont courts (3 champs avant l'envoi) et dessinés avec les tokens, jamais des champs bruts du navigateur.

**Facile et lisible**
- Texte courant de 17 px au moins sur ordinateur et de 16 px sur mobile, titres très grands (au moins 3 fois le texte courant).
- Contraste AA partout, y compris le texte posé sur photo.
- Scroll confortable : rien ne recale le scroll, rien ne retarde le doigt, pas plus de 3 écrans captifs, pas d'écran vide en attente d'une animation.
- Ce qui se clique a l'air cliquable, et tout se fait au clavier et au toucher.

## L'étalon : Hôtel des Sources v5

`maquettes/L5-hotel-des-sources/v5.html`, la meilleure maquette du projet selon le propriétaire. Ce qu'elle fait bien :

- Premier écran façon menu de jeu : le titre, puis la liste « Réserver un séjour, Les chambres, Les bains, La table, Les saisons », le prix en pastille, les flèches du clavier.
- Une typographie immense : « là où l'eau se réchauffe », avec l'image glissée entre les mots ; « −4 °C » contre « 11 °C ».
- Une seule palette tenue partout (vert sapin et lin), beaucoup d'air.
- Des idées qui se voient : les saisons en onglets, la réservation toujours à portée.

On en prend les **principes**, jamais la mise en page : une maquette qui ressemble à la v5 avec un autre nom est un échec.

## Le contre-exemple : HOT-grimentz-01 v2

Notée 8/10 par le critique, « hideuse » pour le propriétaire. À ne pas refaire :

- Le gabarit « texte à gauche, photo à droite », section après section.
- Des petits titres et un texte minuscule.
- Des photos de sources et de lumières différentes côte à côte (ciel bleu saturé, photos d'amateur, photos sombres de banque d'images).
- Un effet signature sans lien avec le lieu (un verre de vin sur fond noir de studio, 2,5 écrans).
- Des passages brusques du clair au noir, et une réservation en champs bruts.
