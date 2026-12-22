# Guide de validation des 44 recettes

Préparé le 22.12.2026. **Rien n'est validé ici** : les avis ci-dessous sont ceux de Claude, le propriétaire décide. Tant qu'une recette n'est pas validée, `/generer-site` ne s'en sert pas.

Ouvrir la galerie (`motion/index.html`, ou l'artifact « Bibliothèque motion UX.D »), puis suivre l'ordre des lots.

## Ce qui a été contrôlé

- `npm run verifier` sur les 45 pages, toutes passées à la suite : 0 bloquant (ordinateur, mobile, mouvement réduit).
- `npm run interactions` sur les 14 recettes qui réagissent aux clics : 0 bloquant sur les parcours essayés. Réserve connue : dans `micro-onglets` et `micro-plan-a-deplacer`, la touche Tab peut faire défiler la page vers l'élément suivant (comportement du navigateur).
- Scroll captif mesuré par `verifier` sur les recettes épinglées avec GSAP : 1,5 à 2,5 écrans selon la recette, comme annoncé au catalogue, sous la limite de 3. L'outil ne compte pas les éléments collés en CSS (voir les décisions de règle).
- Captures relues, un écran par recette et par format. Deux défauts corrigés : le texte de `signature-video-scroll` touchait le verre, la rangée de `scroll-element-voyageur` était illisible sur mobile.
- `ux-choix-chambre`, ajoutée ensuite (chantier 2) : `verifier` et `interactions` sans bloquant, rendu regardé de 360 à 1920 px, pendant le mouvement et sans JavaScript.

**Pas contrôlé** : un vrai téléphone, Safari, Firefox, un vrai lecteur d'écran. C'est le principal risque restant.

## Lot 1 : les briques utiles à presque tous les sites

Le plus rentable à valider d'abord. Risque faible.

| Recette | À regarder avant de dire oui |
|---|---|
| `apparition-fondu-montant` | Assez discret ? C'est la recette d'apparition la plus neutre |
| `apparition-lignes-masquees` | Pour les titres courts seulement |
| `micro-panneau-lateral` | Réservation : ouvrir, Échap, Fermer |
| `micro-accordeon` | Ouvrir une question pendant qu'une autre se ferme |
| `micro-onglets` | Le contenu glisse du bon côté |
| `micro-carte-plein-ecran` | La photo ne se déforme pas |
| `micro-grille-qui-se-range` | Cliquer vite sur plusieurs filtres |
| `ux-choix-chambre` | Passer d'une petite à une grande chambre : la comparaison des jauges se lit-elle ? Regarder aussi une chambre complète |
| `micro-ajout-panier` | Demande des bouteilles détourées, que la médiathèque n'a pas |

## Lot 2 : choisir une recette par famille

Ces recettes se ressemblent. En garder une ou deux par famille suffit, et évite que les sites générés se ressemblent par accident.

| Famille | Recettes | Avis |
|---|---|---|
| Menu plein écran | `menu-jeu`, `micro-menu-rideau` | `menu-jeu` a plus de caractère, `micro-menu-rideau` est plus sobre |
| Zoom vers le plein écran | `signature-image-qui-s-ouvre`, `signature-trou-de-serrure`, `signature-bento-qui-s-ouvre`, `signature-colonnes-qui-se-croisent` | Les deux premières sont les plus lisibles. Les deux dernières se ressemblent : en garder une |
| Galerie à attraper | `micro-rangee-a-lancer`, `micro-plan-a-deplacer` | La rangée est plus sûre. Le plan doit être essayé au doigt |
| Grille au scroll | `scroll-colonnes-en-retard`, `signature-grille-qui-bascule`, `signature-mur-de-photos` | La première est la plus discrète |
| Pile de photos | `intro-pile-de-photos`, `signature-polaroids-empiles` | Ton « souvenirs », moins premium que le reste |
| Carte du domaine | `signature-carte-trace`, `signature-dessin-encre` | Le tracé raconte un parcours, l'encre pose une ambiance |
| Cuvées en 3D | `signature-carrousel-3d`, `signature-cartes-en-profondeur` | La seconde laisse mieux lire chaque nom. Le carrousel est coupé sur les bords sur mobile |
| Transition de page | `transition-page-rideau`, `transition-page-pile` | Une seule par site. Voir la décision n° 1 |
| Photo vers fiche | `micro-galerie-vers-fiche` (et `micro-carte-plein-ecran`, lot 1) | Pas les deux sur la même galerie |

## Lot 3 : les effets de caractère

À juger au goût, un par un. Un seul par page.

| Recette | Point d'attention |
|---|---|
| `signature-video-scroll` | 2,5 écrans captifs : il ne reste qu'un demi-écran pour le reste de la page |
| `signature-persienne` | 2 écrans captifs pour 3 photos |
| `signature-grappe-au-verre` | Dessin, pas photo : à accorder avec la direction artistique |
| `scroll-sections-empilees` | Voir la décision n° 3 |
| `scroll-element-voyageur` | Demande une photo qui supporte 4 recadrages |
| `scroll-parallaxe-cadre` | Grandes photos : fluidité à juger sur téléphone |
| `micro-sommaire-photos` | L'effet n'existe qu'à la souris et au clavier, les photos sont fixes au toucher |
| `micro-logo-qui-s-adapte` | Le sceau cache brièvement le début des lignes alignées avec lui |
| `typo-mot-qui-change` | Dépend d'un vrai jeu de mots, à refaire en allemand et en anglais |
| `typo-texte-mise-au-point` | Texte illisible tant qu'il n'a pas défilé : un paragraphe court |
| `typo-phrase-illustree` | Une seule phrase par page |
| `typo-mots-geants` | 2 écrans captifs pour 3 mots |
| `typo-lignes-en-vague` | Lignes coupées à la main, à refaire dans chaque langue |
| `typo-surligneur` | Le plus discret du lot |
| `typo-accords-en-miroir` | Accords mets et vins. À 320 px, l'effet disparaît presque |

## Décisions de règle à prendre

1. **Transitions de page** : elles durent environ 1,1 s, le plafond d'une micro-interaction est de 450 ms. Les accepter comme exception, ou les ramener à 450 ms ?
2. **Effets discrets sans épinglage** (`typo-surligneur`, `scroll-colonnes-en-retard`, `scroll-parallaxe-cadre`) : comptent-ils comme l'effet signature de la page, ou comme une micro-interaction ?
3. **Éléments collés en CSS** : `scroll-sections-empilees` compte-t-elle pour 1 épinglage, ou pour 1 par section (elle dépasse alors la limite de 2) ? Même question pour la photo de `typo-accords-en-miroir`.
4. **`signature-dessin-encre`** repeint une image à chaque instant pendant 2,6 s, au lieu d'animer `transform` et `opacity`. Exception acceptée ?
5. **`micro-logo-qui-s-adapte`** part du scroll et non d'un geste : est-ce une micro-interaction ?

## Essai sur téléphone (10 minutes)

Ouvrir la galerie sur le téléphone et essayer dans cet ordre, du plus risqué au moins risqué :

1. `micro-plan-a-deplacer` : tirer de côté, puis faire défiler la page en partant du plan. La page doit défiler.
2. `micro-rangee-a-lancer` : lancer la rangée, puis toucher une photo.
3. `signature-dessin-encre` et `signature-video-scroll` : y a-t-il des saccades ?
4. `scroll-parallaxe-cadre`, `scroll-colonnes-en-retard`, `signature-grille-qui-bascule` : le mouvement suit-il le doigt ?
5. `ux-choix-chambre` : faire glisser la rangée, choisir une chambre. Le bouton « Réserver » reste-t-il visible ?
6. `transition-page-rideau` : aller, puis retour arrière du téléphone.

## Message à copier

> Je valide apparition-fondu-montant, micro-panneau-lateral, micro-accordeon, … ; je refuse … parce que … . Décisions : 1 = …, 2 = …, 3 = …, 4 = …, 5 = … .
