# Critique · REEL-hotel-balance-01 · v2

*23.12.2026, rôle critique. Lu : `design/gout.md`, `design/grille.md`, la fiche DA « Posé sur l'eau », `critique-v1.md`, le journal, le rapport de la v2 et ses 3 planches, les planches de la v1, de l'étalon (v5, photos en aplats gris) et du site actuel, le CSS de l'en-tête et des voiles. Captures isolées regardées : ordinateur-04 (v1 et v2), mobile-00. Pas de passage séparé du vérificateur sur la v2 : les bloquants ci-dessous sont constatés par moi.*

## Note : 7,5/10

- **Bloquants : aucun.**
  - Rapport : 0 erreur JS, 0 débordement, 2 épinglages, 2,7 écrans captifs.
  - **Contraste, ordinateur** : re-mesuré par moi sur le fichier final, avec le script de l'intégrateur. Tous les textes mesurés ont 0 % de pixels sous le seuil. Le résumé de l'en-tête descend au plus bas à 5,32:1 (janvier). Le fichier `contraste-v2.json` de l'intégrateur date d'avant le dégradé : il y montrait 54 à 100 % de pixels sous 4,5:1.
  - **Contraste, mobile** : la dernière retouche (le dégradé) ne touche que l'ordinateur, donc la mesure de l'intégrateur reste valable.
  - **Accroche du haut sur mobile (3 % des pixels sous 4,5:1, minimum 2,75:1) : pas un bloquant.** Les pixels en défaut forment une bande étroite, le reflet clair d'un balcon, derrière « et vé » (mobile-00). La médiane est à 9,3:1 et le 10e centile à 6,75:1. Toutes les lettres se lisent. Le vérificateur de la v1 avait fait passer « Janvier » avec 5 % de pixels sous le seuil, au bord : je garde la même règle.
  - Tokens : le dégradé de l'en-tête utilise `--eau-nuit-rgb` et `--v85`. Rien hors des tokens.
- **Plafonds : aucun appliqué.**
  - « Photos sans unité » est levé, de justesse. Le buffet est retiré, et avec lui les deux raccords de la v1. Restent deux coutures franches, mais dans la famille de l'hiver : la verrière contre la nuit (ordinateur-08), la neige contre le plafond en bois de la chambre (mobile-05). Elles sont comptées en Photo.
  - « Page sage » : non. Il y a 3 moments wahou, et la photo fait le fond.
  - « Moins bien que l'étalon » : non (voir la comparaison).

## Le goût d'abord

**Ce que la v2 a gagné :**
- **Peu d'interface.** Sur ordinateur, la barre de 1312 × 64 px a disparu, et plus aucun texte n'est caché dessous (ordinateur-02 à 08). Le résumé de l'en-tête se fond dans la page.
- **Le fil.** Sans la table, la page finit en hiver. La verrière enneigée mène à la nuit de janvier, et janvier est le mois de la lettre.
- **« Ici, on respire » sur mobile.** La phrase encadre la photo au lieu de passer dessus (mobile-07).
- **L'AA partout sur photo.** En v1, une dizaine de textes passaient sous le seuil.

**Ce qu'elle a perdu :**
- **L'eau des saisons.** Le voile dense assombrit la moitié basse (0,55 puis 0,85), et c'est là qu'est le bassin.
  - Sur ordinateur-04, la neige du bassin vire à l'ardoise ; elle était blanche en v1.
  - La crainte de l'intégrateur est fondée, mais la perte est modérée : le haut des photos (soleil, arbres, montagnes) garde sa lumière, et le rendu fait crépuscule, pas photo bouchée.
  - **Le vrai sujet est la direction** (voir plus bas).
- **Le prix à côté de l'action persistante, sur ordinateur.** Il reste au premier écran et dans la lettre, ce qui suffit.

**Le dégradé sous l'en-tête : à garder.** C'est un écart à la consigne « sans fond », mais il est justifié.
- Sans lui, le résumé tombe sous l'AA sur 5 fonds sur 7.
- Il n'a ni bord ni forme : on le voit seulement comme un haut de ciel plus sombre (ordinateur-04).
- C'est un voile, pas un fond. Il est bien retiré sur le lin.

**Les 5 points de `gout.md` :**
1. **Appels à l'action originaux : tenu.** La lettre à trous, le mot qui roule, « Venir en janvier → ».
2. **Fondu dans les photos : tenu**, au prix de l'eau assombrie.
3. **Vivant : tenu.** Après « Ici, on respire », il ne reste que deux écrans calmes : la légende de la verrière, puis la lettre.
4. **Peu d'interface : tenu.** Sur mobile, la barre compacte d'une ligne fait partie des formes admises (« une barre qui suit le visiteur »).
5. **Facile : pas tenu.** `gout.md` demande que « tout se fasse au clavier et au toucher ». Deux défauts, signalés et non traités :
   - au Tab, le focus se perd dans la persienne, et « Venir en octobre / janvier » ne sont jamais atteints ;
   - les noms des chambres font 35 px de haut au toucher, au lieu de 44.

## Détail par critère

| Critère | Note | Justification |
|---|---|---|
| Goût | 1,5 / 2 | 4 points sur 5. Le point « facile » manque : clavier dans la persienne et chambres à 35 px au toucher (journal v2, « non traités »). |
| Idée et fil | 1,25 / 1,5 | L'année autour du bassin tient jusqu'à la lettre de janvier (ordinateur-08 à 10). La verrière reste le seul écart à l'eau. |
| Motion | 1,25 / 1,5 | Le reflet et la persienne servent le fil. Le mobile de « respire » est réparé (mobile-07, 0 chevauchement à 390 dans `test2.txt`). Mais ce 3e moment reste la signature de l'étalon. |
| Photo | 1 / 1,5 | La photo fait le fond, et le buffet est parti. Mais le ciel saturé du premier écran est inchangé (ordinateur-00), l'eau est assombrie (04), et deux coutures restent sans fondu (ordinateur-08, mobile-05). |
| Appel à l'action et parcours | 1,5 / 1,5 | Une action par écran, la lettre à 1 clic de partout, le prix au premier écran et dans la lettre. |
| Lisibilité | 0,5 / 1 | Sur mobile, le titre du manifeste casse mal : « vient » et « ralentir, » sont seuls sur leur ligne (mobile-01). Sur ordinateur, la colonne « Ici, on ne réserve pas » est isolée à droite (01-02). |
| Finition | 0,5 / 1 | Le résumé de l'en-tête passe sur le texte du manifeste (ordinateur-02). « Balance » apparaît deux fois au premier écran (00, mobile-00). « Juillet » passe sous la barre (mobile-02). Il reste les coutures sans fondu. |
| **Total** | **7,5 / 10** | Aucun plafond. |

## La direction elle-même

L'idée reste bonne : l'hôtel posé sur son reflet, l'année autour du bassin, une lettre au lieu d'un moteur de réservation.

La v2 montre pourtant sa limite. La fiche pose le texte **sur l'eau**, et l'eau des photos est claire (reflets, neige). Pour lire, il faut donc éteindre l'eau, c'est-à-dire le sujet même de la direction. Le voile est une bonne exécution d'un mauvais placement.

Une v3 pourrait poser la phrase et le lien là où la photo est déjà sombre, plutôt que de foncer tout le bas. C'est une décision de direction, hors des 3 corrections, et je ne l'ai pas essayée.

## Comparaisons

- **Étalon v5**, côte à côte :
  - **mieux** : la photo est le fond partout, et la lettre est plus originale que la pastille « Réserver » ; la v5 garde des cartes, des onglets et une pastille.
  - **moins bien** : son premier écran est plus maîtrisé, avec plus d'air. Ici, le mot « Balance » lutte toujours avec la façade et un ciel de téléphone (ordinateur-00), et c'est le premier écran que verra le propriétaire.
  - Pas moins belle dans l'ensemble : le plafond ne s'applique pas.
- **Site actuel** :
  - **mieux** : tout ce qui se voit. Des photos plein cadre au lieu de vignettes de 150 px, une façon claire d'écrire, une vraie typographie. Pas de bloquant.
  - **moins bien** : les soins, le calendrier des stages et maintenant la table se réduisent à une ligne ou un lien.

## Ce qu'il faut retirer (avant d'ajouter)

1. **Le logo « Balance » de l'en-tête tant que le grand mot est à l'écran** (ordinateur-00, mobile-00). C'était déjà demandé en v1.
2. **Le résumé de l'en-tête sur le lin** (`.entete.sur-lin`). Le manifeste dit déjà « La lettre vous attend en bas de page », et c'est ce résumé qui croise son texte (ordinateur-02). « Écrire → » reste.
3. **Les retours à la ligne forcés du titre du manifeste sous 700 px** : laisser la phrase couler (mobile-01).

## 3 corrections, par gain de note

**Aucune n'a été essayée sur le rendu, faute de temps.** Seule la re-mesure du contraste a été faite. La 3e fixe une durée de fondu : elle s'essaie à 1440 et à 390 px avant d'être appliquée.

1. **Clavier et toucher.**
   - Le focus ne doit plus se perdre au Tab dans la persienne, et chaque « Venir en … » doit être atteignable.
   - Les noms des chambres passent à 44 px de haut au toucher sur mobile : c'est la cible demandée par le vérificateur, pas un choix de goût.
   - Critères : Goût (le point « facile » est alors tenu) et Finition.
   - Gain estimé : +0,5 à +0,75.
2. **Les 3 retraits ci-dessus.**
   - Critères : Finition et Lisibilité.
   - Gain estimé : +0,5.
3. **Fondre en eau-nuit les deux coutures de photos** : la verrière vers la nuit (ordinateur-08), la neige vers la chambre (mobile-05).
   - Critère : Photo.
   - Gain estimé : +0,25.

**Note attendue après ces 3 corrections : 8 à 8,5**, à confirmer sur les planches.

**La note est sous 8/10 : nouvelle boucle recommandée** avant de montrer la maquette au propriétaire. Le premier écran reste le risque principal face à son goût, même si la grille ne le pénalise plus que par le critère Photo.

## À ajouter à la grille

- Un seuil chiffré pour le contraste sur photo mesuré au pixel. Aujourd'hui, on tolère 3 à 5 % de pixels sous le seuil quand ils sont en bord de lettre, mais la règle n'est écrite nulle part.
