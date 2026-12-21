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
- Raccourcis clavier ou mécaniques de jeu en guise de navigation principale.
- Boucles décoratives qui tournent hors écran.
- Préchargeur de plus de 1,5 s, WebGL au premier écran sur mobile.

## Recettes autorisées

Elles sont testées et réutilisables d'une maquette à l'autre. À compléter avec Thomas : une recette n'entre ici qu'après avoir passé `npm run verifier` dans une maquette notée 8/10 ou plus.

| Recette | Rôle | Testée dans |
|---|---|---|
| Image entre les mots qui s'ouvre en plein écran | Signature possible (Location) | L5 v5 (à extraire) |
| Lettres qui se rassemblent en titre | Signature possible (Viticole) | V1 v2 (à extraire) |
| Carte qui s'ouvre en plein écran (clip-path, 0,6 s) | Micro-interaction | L5 v5 (à extraire) |
| Panneau de réservation latéral (0,45 s) | Micro-interaction | L5 v5 (à extraire) |

## Mobile

- Lenis est coupé sur mobile : la page doit rester juste sans lui.
- Aucun survol nécessaire pour comprendre ou agir : tout survol a son équivalent au toucher.
