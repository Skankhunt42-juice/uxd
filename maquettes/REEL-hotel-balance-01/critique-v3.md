# Critique · REEL-hotel-balance-01 · v3

*23.12.2026, rôle critique, tour 3 (dernier prévu). Lu : `design/gout.md`, `design/grille.md`, `critique-v2.md`, le journal, le rapport de la v3 et ses planches ordinateur et mobile, les planches de l'étalon (v5, photos en aplats gris) et du site actuel, les mesures de l'intégrateur (`contraste-v3-final.json`, `test-v3-final.txt`), ses captures des coutures en v3, et le code du focus clavier et des fondus. La planche « mouvement réduit » n'a pas été regardée en détail ; son rapport dit 0 bloquant et 0 épinglage. Pas de passage séparé du vérificateur : les bloquants ci-dessous sont constatés par moi.*

## Note : 8,5/10

- **Bloquants : aucun.**
  - Rapport : 0 erreur JS, 0 débordement, 2 épinglages, 2,7 écrans captifs (ordinateur et mobile).
  - **Contraste, ordinateur** : 38 textes mesurés, 0 % de pixels sous le seuil. Seul le logo de l'en-tête n'est pas mesuré : il est à opacité 0 sur le grand mot, comme demandé.
  - **Contraste, mobile** : l'accroche du haut a toujours 3 % de pixels sous 4,5:1 (minimum 2,75:1). C'est le reflet du balcon, inchangé depuis la v2. J'applique la même règle qu'en v2 : pas un bloquant.
  - **Le scroll au Tab (question 1) : pas un bloquant.** Voir plus bas.
  - Tokens : `--fondu-haut` et `--fondu-bas` sont faits de `--eau-nuit` et `--e6`. Rien hors des tokens.
  - Client réel : la maquette est nettement meilleure que le site actuel.
- **Plafonds : aucun appliqué.**
  - « Page sage » : non. Il y a 3 moments wahou, et la photo fait le fond.
  - « Photos sans unité » : non. Les deux coutures sont maintenant fondues. Les lumières changent avec les saisons, et c'est le fil qui le veut. Le ciel du premier écran reste à part (compté en Photo).
  - « Moins bien que l'étalon » : non (voir la comparaison).

## Le goût d'abord

**La v3 est plus propre que la v2. Elle n'est pas plus belle.** Le point gagné vient de la facilité, de la finition et des coutures. Les deux risques de goût de la v2 restent entiers : le premier écran, et l'eau assombrie.

**Ce que la v3 a gagné :**
- **Facile.** Le parcours au clavier fait 24 arrêts à 1440 et à 390, tous visibles et jamais couverts (test de l'intégrateur). Les noms des chambres font 44 px au toucher. Le 5e point de `gout.md` est tenu.
- **Un seul « Balance » au premier écran** (ordinateur-00, mobile-00). Le logo revient ensuite.
- **Le manifeste sur mobile coule bien** (mobile-01) : 7 lignes, plus de mot seul sur sa ligne.
- **L'en-tête est plus léger sur le lin** (ordinateur-02) : il ne reste que « Écrire → » et « Menu ».
- **La verrière fond dans la nuit de la lettre** (capture `ordinateur-verriere-nuit-v3`). Avant, il y avait un bord. On lit maintenant une seule nuit.

**Ce qu'elle a perdu : rien de visible.**
- Le fondu du bas de la persienne assombrit un peu plus le bas de chaque saison, là où est l'eau.
- Mais il tombe sous un voile déjà à 0,85 : l'écart ne se voit pas sur les planches 02 à 04.

**Ce qui n'a pas bougé (et que le propriétaire verra) :**
- **Le premier écran.** Le ciel est saturé, comme sur une photo de téléphone, et le mot « Balance » est posé sur une façade chargée (ordinateur-00). C'est le premier écran que verra le propriétaire, et le plus faible face à l'étalon.
- **L'eau des saisons** est assombrie par le voile dense (03, 04). La page fait crépuscule d'un bout à l'autre.
- **« Ici, on [photo] respire. »** (ordinateur-06 et 07) reprend la signature de la v5 (« là où l'eau [image] se réchauffe »). La recette est validée, mais le propriétaire la reconnaîtra.

**Les 5 points de `gout.md` :**
1. **Appels à l'action originaux : tenu.** La lettre à trous, le mot qui roule, « Venir en janvier → ».
2. **Fondu dans les photos : tenu en partie.** La photo est le fond partout, et les coutures fondent. Mais le premier écran n'a pas la lumière du reste de la page.
3. **Vivant : tenu.**
4. **Peu d'interface : tenu**, et mieux qu'en v2 (logo et résumé retirés là où ils gênaient).
5. **Facile : tenu** (clavier et toucher, voir plus haut).

## Les deux questions de l'intégrateur

**1. Le scroll au focus clavier : acceptable. Ni bloquant, ni défaut.**
- **Ce n'est pas un recalage.** La règle vise la page qui prend la main sur le geste du visiteur (aimantation, retour forcé). Ici, la page ne bouge que si le visiteur appuie sur Tab. Elle fait alors ce que le navigateur fait pour tout lien hors écran.
- **Le code est sobre** (`montrer()`, ligne 664) :
  - rien ne bouge si le lien est déjà visible ;
  - sinon la page va au point le plus proche où il l'est, sans animation ;
  - jamais à la souris ni au toucher (`:focus-visible`).
- **Il n'y a pas mieux.** Sans ce scroll, le focus tombe sur un lien invisible, ce qui est un défaut d'accessibilité. Avec l'ancien `autoAlpha`, octobre et janvier n'étaient pas atteignables (défaut de la v2).
- **Limite** : `npm run verifier` ne teste pas le Tab. Seul le test de l'intégrateur couvre ce cas (24 arrêts).

**2. Le fondu sur les deux coutures et les deux largeurs : bon choix, à garder.**
- Les deux passages existent aux deux largeurs. Un fondu sur une seule largeur laissait un bord net sur l'autre.
- Rien n'est abîmé : les bandes assombries font 104 px, aucun texte n'y passe, et en bas de la persienne le fondu tombe sous le voile de 0,85.
- **Réserve, sur mobile, de la neige à la chambre** (capture `mobile-neige-chambre-v3`) : le bord a disparu, mais on passe toujours d'une neige bleue à un bois orange. Un fondu ne change pas la chaleur d'une photo.

## Détail par critère

| Critère | Note | Justification |
|---|---|---|
| Goût | 1,75 / 2 | 4,5 points sur 5. « Facile » est maintenant tenu (24 arrêts au Tab, cibles de 44 px). Le point 2 n'est tenu qu'en partie : le ciel du premier écran n'a pas la lumière du reste (ordinateur-00). |
| Idée et fil | 1,25 / 1,5 | L'année autour du bassin tient jusqu'à la lettre de janvier. La verrière reste le seul écart à l'eau (07, 08). |
| Motion | 1,25 / 1,5 | Le reflet et la persienne servent le fil, et le Tab y marche maintenant. Le 3e moment reste la signature de l'étalon (06, 07). |
| Photo | 1,25 / 1,5 | Les coutures sont fondues (+0,25). Le ciel saturé du premier écran (00) et l'eau assombrie (03, 04) restent. |
| Appel à l'action et parcours | 1,5 / 1,5 | Une action par écran, la lettre à 1 clic de partout, le prix au premier écran et dans la lettre. Chaque « Venir en … » est atteignable au clavier. |
| Lisibilité | 0,75 / 1 | Le manifeste mobile est réparé (mobile-01). Sur ordinateur, la colonne « Ici, on ne réserve pas en ligne » reste isolée à droite (01, 02). |
| Finition | 0,75 / 1 | Le doublon du logo et le résumé sur le lin ont disparu. Il reste 2 défauts visibles : (1) des textes passent sous l'en-tête sans fond, et en bas de page la lettre reste à l'arrêt sous le logo (ordinateur-09, 10) ; (2) sur mobile, « Juillet » et « On nage… » passent sous la barre (mobile-02, `test-v3-final.txt` : 1477 et 1688 px). |
| **Total** | **8,5 / 10** | Aucun bloquant, aucun plafond. |

## La direction elle-même

Le constat de la v2 tient. L'idée est bonne : l'hôtel posé sur son reflet, l'année autour du bassin, une lettre au lieu d'un moteur de réservation.

Mais la fiche pose le texte sur l'eau, et l'eau des photos est claire. Pour lire, il faut donc éteindre l'eau, c'est-à-dire le sujet même de la direction. C'est un problème de direction, pas d'exécution, et trois tours de corrections ne pouvaient pas le régler.

**Pour le prochain essai** : poser la phrase là où la photo est déjà sombre, et tirer le 3e moment du lieu (le reflet) plutôt que de l'étalon.

## Comparaisons

- **Étalon v5**, côte à côte :
  - **mieux** : la photo fait le fond partout, et la lettre est plus originale que la pastille « Réserver ». La v5 garde des cartes, des onglets et une pastille.
  - **moins bien** : son premier écran est plus maîtrisé que le ciel de téléphone et la façade chargée d'ici (00), et la v3 reprend sa signature au 3e moment.
- **Site actuel** :
  - **mieux** : tout ce qui se voit. Des photos plein cadre au lieu de vignettes de 150 px, une vraie typographie, une action par écran, et une palette tenue au lieu des boutons jaunes.
  - **moins bien** : les soins, le calendrier des stages et la table se réduisent à une ligne ou un lien.

## Ce qu'il faut retirer (avant d'ajouter)

1. **La colonne isolée à droite du manifeste** (ordinateur-01, 02). « La lettre vous attend en bas de page » double « Écrire → » dans l'en-tête. Il faut la retirer, ou la ramener sous les chiffres, dans la même colonne.
2. **Le logo de l'en-tête quand un texte passe dessous**, comme le résumé l'a été sur le lin. En bas de page, il ne doit pas rester posé sur la lettre (ordinateur-10).

## 3 corrections, par gain de note

**Seule la 1re a été essayée sur le rendu**, à 1440 et à 390 px (`/tmp/claude-0/s/730912290377/scratchpad/critique3/comparaison.png`, avant et après). Les deux autres ne sont pas essayées.

1. **Calmer la photo du premier écran** avec `filter: saturate(.72) brightness(.94)` sur `.reflet__photo`.
   - Résultat de l'essai : le ciel et les verts perdent leur air de photo de téléphone, le reflet reste intact, et le texte gagne un peu de contraste (sur mobile, il ne peut que réduire les 3 % du balcon).
   - Le gain est modeste : le mot reste posé sur une façade chargée.
   - À poser comme token dans la fiche (par exemple `--etalonnage`). L'étendre aux autres photos n'est pas essayé.
   - Critères : Photo et Goût (point 2). Gain estimé : +0,25.
2. **Plus aucun texte à l'arrêt sous l'en-tête ou sous la barre** : le retrait 2 ci-dessus, et vérifier « Juillet » et « On nage… » sous la barre mobile.
   - Non essayée.
   - Critère : Finition. Gain estimé : +0,25.
3. **Le retrait 1 ci-dessus** : la colonne du manifeste ramenée à une seule colonne.
   - Non essayée.
   - Critère : Lisibilité. Gain estimé : +0,25.

**La note est à 8/10 ou plus : la maquette peut être montrée au propriétaire, qui seul la valide.**

Le risque principal face à son goût n'est pas dans la grille : la page reste sombre, et son premier écran est le moins maîtrisé.

## À ajouter à la grille

- **Une précision à la règle « aucun recalage automatique du scroll »** (`CLAUDE.md`, `gout.md`), à faire trancher par le propriétaire : « sauf l'amenée à l'écran d'un élément focalisé au clavier, comme le fait le navigateur ». Il faudrait aussi un test au Tab dans `npm run verifier`, qui ne le couvre pas.
- **Le seuil de contraste sur photo mesuré au pixel**, toujours pas écrit. On tolère 3 à 5 % de pixels sous le seuil quand ils sont en bord de lettre (accroche mobile, ici et en v2).
