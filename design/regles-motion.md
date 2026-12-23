# Règles de motion

Elles valent pour tous les secteurs et toutes les directions. Les durées et les courbes viennent de la fiche DA.

## Le budget

Revu le 23.12.2026 à la demande du propriétaire : un seul effet rendait les pages sages. La page doit être vivante, mais le scroll reste confortable.

- **Un fil** : tout ce qui bouge raconte la même chose (la journée qui passe, la montée, la saison…). Un effet sans lien avec le fil est retiré, même s'il est beau.
- **3 moments wahou au plus**, répartis dans la page (pas deux à la suite). Chacun est écrit dans la fiche DA avec la recette utilisée ou « nouvelle recette ».
- **2 sections épinglées au plus** et **3 écrans de scroll captif au plus** au total. Ces deux limites ne bougent pas : ce sont elles qui gardent le scroll confortable.
- **1 famille d'apparition** pour toute la page (par exemple : montée de 24 px et fondu, 800 ms). Elle peut varier en durée, pas en nature.
- **Micro-interactions libres** si elles restent sous 450 ms et servent une action (appel à l'action, menu, réservation).

## Interdits

- Recaler ou « aimanter » le scroll après que l'utilisateur s'est arrêté.
- Un scroll en retard sur le doigt (`scrub` au-dessus de 1).
- Animer autre chose que `transform` et `opacity` (pas de padding, de width, de top).
- Rebond (`back`, `elastic`) sur une interface haut de gamme.
- Une mécanique de jeu pour naviguer : viser, collecter, attendre, ou toucher deux fois pour ouvrir. Un menu peut prendre le **style** d'un menu de jeu (entrée sélectionnée éclairée, aperçu, flèches du clavier en plus), à condition que chaque entrée reste un vrai lien, ouvert au premier clic et accessible par Tab (voir `motion/menu-jeu`).
- Boucles décoratives qui tournent hors écran.
- Préchargeur de plus de 1,5 s, WebGL au premier écran sur mobile.

## La bibliothèque : un plancher, pas un plafond

La bibliothèque `motion/` contient des recettes testées (démo et fiche dans `motion/README.md`). Quand une recette sert l'idée, on part d'elle : l'intégrateur copie le code entre `RECETTE : début` et `RECETTE : fin` et remplace les tokens par ceux de la fiche DA. Les recettes « validées » sont sûres ; les recettes « à valider » sont permises, signalées dans le journal.

Quand rien ne convient, on invente. Un effet inventé suit les mêmes interdits, passe les mêmes tests (`npm run verifier`, et `npm run interactions` s'il réagit aux clics), et se signale dans le journal. Il n'entre dans `motion/` qu'après validation du propriétaire.

## Mobile

- Lenis est coupé sur mobile : la page doit rester juste sans lui.
- Aucun survol nécessaire pour comprendre ou agir : tout survol a son équivalent au toucher.
