# Critique · REEL-hotel-balance-01 · v1

*23.12.2026, rôle critique. Lu : `design/gout.md`, `design/grille.md`, la fiche DA « Posé sur l'eau », le journal, le rapport du vérificateur, les planches de la maquette, de l'étalon (v5, photos en aplats gris) et du site actuel, le CSS. Captures isolées regardées : ordinateur-00, ordinateur-08, mobile-07.*

## Note : 6/10

- **Bloquants** : aucun constaté.
  - Tokens tenus : 5 couleurs, 1 rayon, aucune ombre dans le CSS.
  - Le rapport du vérificateur ne contenait pas encore ses tests de plus (options, focus, contraste) quand je l'ai lu. Un contraste sous AA qu'il trouverait plafonnerait la note à 5/10.
- **Plafond appliqué : photos sans unité (6/10 au plus).**
  - Capture ordinateur-08 : la verrière froide sous la neige (client-03) est posée bord à bord sur le gros plan chaud du buffet (client-05), sans fondu. Ce buffet a une autre source, un autre genre et une affiche « Energetisiertes Wasser » dans le cadre.
  - Capture ordinateur-09 : le même buffet touche la nuit de janvier (client-14).
  - Capture ordinateur-00 : un ciel bleu saturé de photo de téléphone. `saturate(.82)` ne suffit pas à faire un seul étalonnage.
  - Le changement de lumière des saisons est voulu et passe une saison à la fois : je ne le compte pas.
- **Plafonds non appliqués** :
  - « Page sage » : la page a 3 moments wahou, et la photo reste le fond. Mais la deuxième moitié devient sage (voir la question tranchée).
  - « Moins bien que l'étalon » : voir la comparaison.
- **Les critères donnent 7/10**, que le plafond ramène à 6.

## Le goût d'abord (sur les 5 points)

1. **Appels à l'action originaux : tenu.** C'est le meilleur de la maquette.
   - La lettre à trous (ordinateur-10) est une vraie idée, et elle vient du lieu : l'hôtel ne réserve pas en ligne.
   - Il y a aussi « Venir en janvier → » et le mois qui suit la saison regardée.
   - Le prix d'exemple est à côté de l'action.
2. **Fondu dans les photos : tenu dans la forme, pas dans la lumière.** 8 écrans sur 9 sont en photo plein cadre, mais les photos ne partagent ni la lumière ni la source (voir le plafond).
3. **Vivant : tenu jusqu'aux chambres, puis l'élan retombe.**
   - Le reflet, la persienne des saisons (ordinateur-02 à 04) et le mot qui roule font avancer l'année.
   - Après « Ici, on respire », trois écrans immobiles se suivent, construits pareil.
4. **Peu d'interface : à moitié.** L'en-tête est léger. Mais la barre « Votre lettre » est un bandeau sombre de 1312 × 64 px, opaque à 0,92 (`.barre`, l. 208), posé sur 8 écrans.
   - Elle cache du contenu pendant le scroll : la phrase de *Juillet* sous la barre (ordinateur-02), « Juillet » coupé (mobile-02), « Ici, on » dessous (mobile-06).
   - Elle répète le lien « Écrire » de l'en-tête.
5. **Facile et lisible : presque.** Les titres sont immenses, le texte fait 17 à 19 px, et le scroll ne retient que 2,7 écrans. Trois accrocs :
   - « Balance » en Fraunces 300 lin sur une façade chargée : « nce » est posé sur le crépi blanc (ordinateur-00). C'est un logotype, donc il est exempté de l'AA, mais il se lit mal.
   - « Ici, on respire » sur mobile : la photo ne tient pas entre les mots, qui passent en gris par-dessus (mobile-07).
   - La barre sur le texte.

## Détail par critère

| Critère | Note | Justification |
|---|---|---|
| Goût | 1,5 / 2 | 4 points sur 5. Les actions, le fondu et le vivant tiennent ; le peu d'interface est à moitié, à cause de la barre. Facile, avec réserves (ordinateur-00, mobile-07). |
| Idée et fil | 1 / 1,5 | L'idée se dit en une phrase et tient jusqu'à l'écran 5. Ensuite, la verrière (passage emprunté à la v5) et le buffet quittent l'eau et l'année. |
| Motion | 1 / 1,5 | Le reflet et la persienne servent le fil, et le mouvement réduit est correct (0 épinglage). Mais « Ici, on [photo] respire » reprend la signature de l'étalon, et il casse à 390 px (mobile-07). |
| Photo | 1 / 1,5 | La photo est le fond, et le premier écran montre le vrai lieu. Mais l'étalonnage est trop faible pour unifier, il y a un ciel saturé (00), et deux raccords brusques (08, 09). |
| Appel à l'action et parcours | 1,5 / 1,5 | Une action par écran, et l'écriture à 1 clic de partout. Le prix est visible. Sur la même ligne, WhatsApp et le téléphone dépannent le `mailto` si l'ordinateur n'a pas d'application de courrier. |
| Lisibilité | 0,5 / 1 | La densité est inégale. Le manifeste (ordinateur-01) a trois blocs, dont une colonne de 24ch isolée à droite. Ajoutez le mot du premier écran et mobile-07. |
| Finition | 0,5 / 1 | Il y a du texte sous la barre (02, mobile-02, mobile-06), des raccords de photos sans fondu (08, 09), le chevauchement de mobile-07, et « Balance » deux fois au premier écran (logo et titre). |
| **Total** | **7 / 10** | **Le plafond « photos sans unité » ramène la note à 6/10.** |

## La question de l'intégrateur : est-ce le gabarit répété ?

**Oui.** Les chambres (ordinateur-05), la table (09) et la lettre (10-11) montrent le même écran :
- une colonne de texte à gauche, sur un voile qui assombrit la gauche, avec la photo visible à droite ;
- c'est « texte à gauche, photo à droite », de Grimentz, en version plein cadre ;
- avec la légende d'« Ici, on respire », posée elle aussi en haut à gauche (08), quatre écrans de suite mettent le texte au même endroit.

Le plafond « page sage » n'est pas appliqué, parce que la première moitié est variée. Mais c'est là que la page s'endort. La correction 1 règle le cas sans rien ajouter : sans la table, il reste deux occurrences, séparées par le moment « Ici, on respire ». Et la lettre garde sa colonne de gauche, parce qu'elle est la destination.

## La direction elle-même

L'idée est bonne et propre au lieu : l'hôtel posé sur son reflet, l'année autour du bassin, une lettre plutôt qu'un moteur de réservation. Les problèmes viennent de deux choix de la direction, pas de l'exécution :
1. **Le casting photo.** La fiche a retenu le buffet 05 et accepte le ciel de 09 avec un étalonnage minimal. Or `gout.md` dit : « une photo qui ne s'y plie pas est retirée ».
2. **Le 3e moment wahou est la signature de l'étalon** (l'image glissée entre les mots), sans lien avec l'eau. Pour un essai qui demandait un double effort d'innovation, c'est le seul moment emprunté. Je ne le retire pas dans ce tour, faute de mieux essayé. Une v2 devrait chercher un 3e moment tiré de l'eau.

Le reflet du premier écran est une bonne idée posée sur une photo trop chargée : à midi, le mot recouvre la façade. C'est à garder en tête si le client a une photo plus calme du bassin.

## Comparaisons

- **Étalon v5**, côte à côte :
  - mieux : la photo fait le fond partout, les actions sont plus originales (la lettre contre la pastille « Réserver »), sans cartes ni onglets ;
  - moins bien : moins de maîtrise et moins d'air, et une seule palette mais pas une seule lumière ; la v5 tient son premier écran, ici le mot lutte avec la façade.
  - Je ne la juge pas moins belle : le plafond de 7 ne s'applique pas.
- **Site actuel** :
  - mieux : tout ce qui se voit. Des photos plein cadre au lieu de vignettes de 150 px, une façon claire d'écrire au lieu d'une info cachée dans Contact, une grande typographie. La maquette est nettement meilleure, donc pas de bloquant.
  - moins bien : les soins et le calendrier des stages sont réduits à un seul lien.

## Ce qu'il faut retirer (avant d'ajouter)

1. **La section « La table » et la photo client-05.**
   - « Ouverte aux non-résidents, sur réservation » passe dans la ligne « Une cuisine 100 % bio et végétarienne » du manifeste.
   - La lettre propose déjà « une table au restaurant ».
2. **Le fond plein de la barre sur ordinateur** (voir la correction 2).
3. **Le logo « Balance » de l'en-tête tant que le grand mot est à l'écran** : un seul « Balance » au premier écran.

## 3 corrections, par gain de note

Aucune n'a été essayée sur le rendu, faute de temps. Elles ne fixent aucune valeur chiffrée : toute taille choisie pour les appliquer s'essaie d'abord à 1440 et à 390 px.

1. **Retirer la table et le buffet.** C'est la correction qui rapporte le plus.
   - La verrière sous la neige enchaîne alors sur la nuit de janvier, dans la même famille d'hiver, et le fil finit sur le mois de la lettre.
   - Critères : Photo et Idée et fil. Elle lève le plafond « photos sans unité » si la planche le confirme, et répond à la question du gabarit.
   - Gain estimé : +1 (le plafond saute), +0,5 sur les critères.
2. **Sur ordinateur (1024 px et plus), mettre « Votre lettre : *en janvier · à deux · la suite* — Écrire → » dans l'en-tête, à droite, sans fond, à la place de « Écrire ».**
   - Le mot qui roule est gardé. La barre du bas est supprimée sur ordinateur, et gardée compacte sur mobile.
   - Critères : Goût (peu d'interface) et Finition, puisque plus aucun texte n'est caché.
   - Gain estimé : +0,5 à +0,75.
3. **« Ici, on respire » sur mobile : la phrase en trois lignes, « Ici, on », puis la photo seule sur sa ligne, puis « respire. ».** La photo grandit ensuite comme sur ordinateur, sans passer sous les mots.
   - Critères : Motion et Lisibilité.
   - Gain estimé : +0,25 à +0,5.

**Note attendue après ces 3 corrections : 7,5 à 8**, à confirmer sur les planches. **La note est sous 8/10 : nouvelle boucle recommandée** avant de montrer la maquette au propriétaire.

## À ajouter à la grille

- Reprendre une recette validée qui est aussi la signature de l'étalon (l'image glissée entre les mots) : est-ce « ressembler à la v5 » ? La grille ne le dit pas.
