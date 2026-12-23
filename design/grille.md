# Grille de notation des maquettes

Revue le 23.12.2026 : l'ancienne grille comptait surtout les défauts, et une page sage, sans erreur, montait à 8/10 alors que le propriétaire la trouvait laide. Le goût passe maintenant en premier. Le critique note toujours avec cette grille, jamais « au feeling ».

## 1. Bloquants

Un seul bloquant plafonne la note à **5/10**, quoi que vaille le reste.

| Bloquant | Comment le constater |
|---|---|
| Erreur JavaScript, débordement horizontal | `npm run verifier` |
| La page déplace le scroll de l'utilisateur | `npm run verifier` |
| Plus de 2 sections épinglées ou plus de 3 écrans de scroll captif | `npm run verifier` |
| Plus de 3 moments wahou, ou un effet sans lien avec le fil de la fiche DA | Lecture de la page et des captures |
| Couleur, police ou rayon hors des tokens de la fiche DA | Lecture du CSS |
| Contenu inventé présenté comme réel (avis, chiffres, labels) | Lecture du texte |
| Une date, une option ou un champ de réservation qui accepte ou refuse à tort | Test de chaque date et de chaque option (vérificateur) |
| Texte courant sous 16 px sur mobile, ou contraste sous AA (texte sur photo compris) | Captures et code |
| Location : réserver prend plus de 3 écrans sur mobile | Captures mobile |
| Client réel : la maquette n'est pas nettement meilleure que son site actuel | Captures côte à côte |

## 2. Plafonds de goût

- **Page sage : 6/10 au plus.** Une page sans aucun moment wahou, ou bâtie sur le gabarit « texte à côté d'une photo » répété de section en section.
- **Photos sans unité : 6/10 au plus.** Des photos de lumières ou de sources visiblement différentes côte à côte.
- **Moins bien que l'étalon : 7/10 au plus.** Une page que le critique juge, côte à côte, moins belle que `maquettes/L5-hotel-des-sources/v5.html`.

## 3. Critères notés (10 points)

| Critère | Points | Plein score | Moitié | Zéro |
|---|---|---|---|---|
| **Goût** | 2 | Les 5 points de `design/gout.md` sont tenus : appels à l'action originaux, page fondue dans ses photos, vivante, peu d'interface, facile | 3 points sur 5 | 2 points ou moins |
| **Idée et fil** | 1,5 | L'idée se dit en une phrase ; le motion et chaque section la servent | L'idée existe, mais 1 ou 2 sections ou effets la contredisent | On ne peut pas dire de quoi parle le site |
| **Motion** | 1,5 | Les moments wahou surprennent et servent le fil ; le reste est fluide ; le scroll reste confortable ; le mouvement réduit fonctionne | Joli, mais un effet est gratuit, trop long ou saccadé | Le motion gêne la lecture ou bugue |
| **Photo** | 1,5 | Un seul étalonnage, la photo est le fond de la page, un premier écran fort | Belles photos, mais posées en vignettes ou sans unité | Photos de banque d'images sans lien entre elles |
| **Appel à l'action et parcours** | 1,5 | Une action par écran, originale et claire ; prix et disponibilités en 2 clics, aussi sur mobile | Possible, mais banal, caché ou long | Impossible ou confus |
| **Lisibilité** | 1 | Grands titres, texte confortable, beaucoup d'air, une idée par écran | Densité inégale | Tout se vaut, rien ne guide l'œil |
| **Finition** | 1 | Alignements, coupures de mots, états survol et focus (jamais cachés sous une barre), formulaires dessinés | 1 à 3 défauts visibles | Défauts partout |

Les demi-points sont permis. La note se donne avec une ligne de justification par critère, qui cite une capture.

## 4. Ce que rend le critique

1. La note sur 10, le détail critère par critère, les bloquants et les plafonds s'il y en a.
2. La comparaison côte à côte avec l'étalon (v5) et, pour un client réel, avec son site actuel : ce qui est mieux, ce qui est moins bien, en une ligne chacun.
3. **3 corrections au plus**, classées par gain de note, chacune avec le critère qu'elle améliore. Toute consigne chiffrée (taille, recadrage, fondu, durée) est d'abord essayée sur le vrai rendu, à 1440 et à 390 px de large.
4. Ce qu'il faut **retirer** avant ce qu'il faut ajouter.
