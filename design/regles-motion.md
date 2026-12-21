# Règles de motion

Elles valent pour tous les secteurs et toutes les directions. Les durées et les courbes viennent de la fiche DA.

## Le budget

- **1 effet signature** : le seul moment « wahou » de la page. Il illustre l'idée de la fiche DA.
- **2 sections épinglées au plus** (signature comprise) et **3 écrans de scroll captif au plus** au total.
- **1 recette d'apparition** pour toute la page (par exemple : montée de 24 px et fondu, 800 ms).
- **3 micro-interactions au plus** (survol de carte, bouton, ouverture de panneau). Elles restent sous 450 ms.

Pour ajouter un effet, retirer d'abord un effet du même rang.

## Interdits

- Recaler ou « aimanter » le scroll après que l'utilisateur s'est arrêté.
- Un scroll en retard sur le doigt (`scrub` au-dessus de 1).
- Animer autre chose que `transform` et `opacity` (pas de padding, de width, de top).
- Rebond (`back`, `elastic`) sur une interface haut de gamme.
- Une mécanique de jeu pour naviguer : viser, collecter, attendre, ou toucher deux fois pour ouvrir. Un menu peut prendre le **style** d'un menu de jeu (entrée sélectionnée éclairée, aperçu, flèches du clavier en plus), à condition que chaque entrée reste un vrai lien, ouvert au premier clic et accessible par Tab (voir `motion/menu-jeu`).
- Boucles décoratives qui tournent hors écran.
- Préchargeur de plus de 1,5 s, WebGL au premier écran sur mobile.

## Recettes autorisées

Elles sont dans la bibliothèque `motion/` : chaque recette y a sa démo testée et sa fiche (`motion/README.md`). L'intégrateur copie le code entre les marques `RECETTE : début` et `RECETTE : fin`, et remplace les tokens par ceux de la fiche DA.

Un effet absent de la bibliothèque peut être codé pour une maquette, sur le même plan. Il est signalé dans le journal, et n'entre dans `motion/` qu'après avoir passé `npm run verifier`.

## Mobile

- Lenis est coupé sur mobile : la page doit rester juste sans lui.
- Aucun survol nécessaire pour comprendre ou agir : tout survol a son équivalent au toucher.
