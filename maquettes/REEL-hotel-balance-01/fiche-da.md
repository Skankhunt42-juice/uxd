# Fiche DA · Hôtel Balance (refonte, client réel)

*Direction A, « Posé sur l'eau ». Voir `directions.md`. Les fiches `design/location/DESIGN.md` ne sont pas suivies : la direction a ses propres tokens. Textes repris du site actuel ; tout prix ou délai inventé porte « exemple ».*

## L'idée (une phrase)
L'hôtel tient en équilibre sur son reflet : le visiteur doit sentir l'eau calme du bassin naturel et l'année qui tourne autour d'elle, puis écrire à l'hôtel aussi simplement qu'on écrit une carte.

## Le fil et les moments wahou
**Le fil** : l'année tourne autour du même bassin, du printemps au premier écran jusqu'à une nuit de janvier à la fin. La ligne d'eau reste le repère, et **le mois de la lettre suit la saison regardée** (dans la barre et dans la lettre), tant que le visiteur ne l'a pas choisi lui-même.

1. **« Balance » sort de l'eau** : écran 1, 0 épinglage, 0 écran captif. **Nouvelle recette**, tirée de `apparition-lignes-masquees` (validée).
   - La photo client-09 est en plein écran (100svh), `object-position: 50% 62%`. Sa ligne d'eau est à 62 % de sa hauteur, donc elle tombe à 62 % de l'écran à toutes les largeurs (essayé à 1440 et à 390).
   - Le mot « Balance » est en lin, Fraunces 300, taille `--t-mot`, centré, **ligne de base à 62 % de la hauteur de l'écran**. Il doit tenir sur une ligne à 390 px avec 20 px de marge.
   - Le reflet est une copie du mot (`aria-hidden`), retournée par `scaleY(-1)`, posée sous la ligne avec un écart de 4 % de la taille du mot. Son opacité vaut 0,34 en haut et descend à 0 aux 70 % de sa hauteur : un masque en dégradé fixe, qui ne s'anime pas.
   - L'entrée se joue une fois au chargement, 200 ms après l'affichage de la photo, en `--d-mot` avec `--c-sortie`. Le mot monte depuis sous la ligne : il est dans un cadre `overflow: hidden` dont le bord bas est la ligne d'eau, et passe de `translateY(100%)` à 0. En même temps, le reflet descend depuis la ligne : son cadre a pour bord haut la ligne d'eau, et il passe de `translateY(-100%)` à 0.
   - Le reste de l'écran est visible tout de suite. En mouvement réduit, le mot et le reflet sont posés sans mouvement.
   - Un `h1` accessible dit « Hôtel Balance, Les Granges ».
2. **L'année autour du bassin** : vers les écrans 3 à 5, 1 épinglage, 1,5 écran captif. Recette **`signature-persienne`** (à valider : à signaler dans le journal), réglée sur `data-lames="1"` et `data-ecrans="1.5"`.
   - Une seule lame, donc deux demi-lames : chaque nouvelle saison s'ouvre depuis le milieu de l'écran, vers le haut et vers le bas à la fois, comme un reflet. Courbe `--c-douce`.
   - Trois vues : client-10 « *Juillet* », client-13 « *Octobre* », client-16 « *Janvier* ». Le mois est en Fraunces italique 300, taille `--t-mot`, centré sur la ligne d'ouverture ; la phrase et l'action sont en dessous.
   - Quand une vue est affichée, la barre passe à ce mois (micro « mot qui roule »).
3. **« Ici, on [photo] respire. »** : vers l'écran 7, 1 épinglage, 1,2 écran captif. Recette **`signature-image-qui-s-ouvre`** (validée), `data-ecrans="1.2"`.
   - client-03 (la verrière sous la neige) est glissée entre « on » et « respire ». Elle grandit jusqu'au plein écran (`object-position` 50% 50%, et 55% 50% sous 600 px).
   - La légende et l'action apparaissent sur la photo pleine, avec le voile V2.

## Les appels à l'action
- **Action principale : écrire au Balance.** L'hôtel ne réserve pas en ligne, alors la page écrit le message à la place du visiteur. Nouvelle recette UX, « la lettre à trous », en section 8 :
  - Une phrase en Fraunces 300 (`--t-lettre`) : « Bonjour, nous aimerions venir **[en janvier]**, **[à deux]**, pour **[la suite]**. Avez-vous de la place ? »
  - Les 3 mots entre crochets sont des `<select>` dessinés comme des mots : `appearance: none`, même police, soulignés en pointillé iris de 2 px, sans flèche ni cadre.
    - Mois : janvier à décembre.
    - Personnes : seul·e, à deux, à trois, à quatre, en famille, en groupe.
    - Pour : la suite, une chambre double, la chambre supérieure, la chambre honeymoon, une chambre individuelle, la chambre familiale, l'appartement, une retraite, une table au restaurant.
  - Dessous, une seule action forte : « **Envoyer la lettre par e-mail →** ». C'est un lien `mailto:info@hotel-balance.ch` : l'objet « Demande de séjour · janvier, à deux » et le corps (la phrase, puis « Nom : », « Téléphone : ») suivent les choix.
  - Sur la même ligne, en texte : « ou par WhatsApp » (`https://wa.me/41277611522?text=…`, numéro WhatsApp à confirmer, *exemple*) et « ou appelez le +41 27 761 15 22 » (`tel:+41277611522`).
  - À côté de l'action : « dès CHF 165.– par personne et par nuit, demi-pension bio comprise · *exemple* » et « Réponse dans la journée · *exemple* ». Rien n'est envoyé par la page.
- **Ordinateur** : l'action est dans le premier écran (« Dites-nous quand vous venez : **écrire au Balance →** », avec le prix d'exemple), puis dans la **barre « Votre lettre »**, puis dans la lettre.
  - La barre suit la recette **`ux-barre-reservation`** (validée), sans les compteurs de dates ni de personnes. Elle arrive une fois passé `#ecrire-haut` et se retire avant `#lettre`. Elle affiche « Votre lettre : *en janvier* · *à deux* · *la suite* — dès CHF 165.– (exemple) — **Écrire au Balance →** » (lien vers `#lettre`).
- **Mobile** : la barre est compacte (« Janvier · 2 pers. · **Écrire →** »), avec une hauteur de 56 px et la zone sûre du bas.
- **Actions de section, une par écran** :
  - les saisons : « Venir en juillet → », « en octobre », « en janvier », qui fixent le mois et mènent à `#lettre` ;
  - les chambres : chaque nom fixe « pour … » dans la barre, sans déplacer la page ;
  - la table : « Réserver une table : écrire au Balance → » ;
  - « Ici, on respire » : **deuxième action**, « Voir les prochaines retraites → » (https://hotel-balance.ch/fr/calendrier/).

## Les 5 points du goût
1. **Appels à l'action originaux** : une lettre que le site écrit pour vous, un mois qui suit la saison regardée, une barre qui résume la lettre, des actions du type « Venir en janvier → ».
2. **Fondu dans les photos** : 8 écrans sur 9 sont des photos plein écran (seul le manifeste est sur fond lin) avec le texte posé dessus, et le titre est posé sur la ligne d'eau de la photo. Un étalonnage commun (`saturate(.82)` et le voile eau-nuit), aucune vignette.
3. **Vivant** : un fil, l'année autour du bassin, avec 3 moments wahou séparés (écrans 1, 3 à 5 et 7, avec les chambres entre les deux derniers). Le mois roule dans la barre au fil des saisons.
4. **Peu d'interface** : un en-tête de trois mots, aucun cadre, bordure, ombre, rayon ni carte. Les choix de la lettre sont des mots soulignés, et la barre n'a pas de bordure.
5. **Facile** : une action par écran, un texte de 19 et 17 px, des titres au moins 3 fois plus grands, des voiles essayés sur les vraies photos, 2,7 écrans captifs. Tout se fait au clavier (des `select` natifs, donc le sélecteur du téléphone sur mobile). E-mail, WhatsApp et appel ouvrent l'application du visiteur.

## Les sections, dans l'ordre
0. **En-tête fixe**, sans fond sur photo : « Balance » (Fraunces, 26 px) à gauche ; « Écrire » (lien vers `#lettre`) et « Menu » à droite.
   - Interaction : **`menu-jeu`** (validée), sur fond eau-nuit, avec 5 entrées : Écrire au Balance (avec le prix d'exemple), L'année autour du bassin, Les chambres, Ici, on respire, La table.
   - L'aperçu de chaque entrée est la photo de la section visée : aucune photo en plus.
1. **Le reflet** (client-09) : « Balance » sur l'eau. En dessous, dans l'eau : « Hôtel bio et végétarien depuis 1984, aux Granges, au-dessus de Salvan. », puis l'action `#ecrire-haut`. Interaction : wahou 1.
2. **Ce qu'on vient chercher** (fond lin, un écran au plus) :
   - en `--t-h2`, « Bien plus qu'un hôtel : un lieu où l'on vient ralentir, respirer et retrouver l'essentiel. » ;
   - puis « Une maison de ***1891***. On y accueille depuis ***1984***. Une cuisine ***100 %*** bio et végétarienne. », les chiffres en Fraunces italique `--t-h2` dans la phrase ;
   - puis, en `--t-lead` : « Ici, on ne réserve pas en ligne : on s'écrit. La lettre vous attend en bas de page. »
   - Interaction : aucune (l'apparition seulement).
3. **L'année autour du bassin** (client-10, 13, 16) : wahou 2. Les phrases :
   - *Juillet* : « On nage dans la piscine naturelle, entre les iris et les nénuphars. »
   - *Octobre* : « Le soleil passe bas sur l'eau. C'est la saison des sentiers. »
   - *Janvier* : « L'eau dort sous la neige. Le sauna, lui, est chaud. »
4. **Les chambres** (client-04) : « Sept façons de dormir ».
   - Les noms forment une phrase de liens en `--t-lettre`, séparés par « · » : la suite, les chambres doubles, la chambre supérieure, la chambre honeymoon, les chambres individuelles, la chambre familiale, l'appartement.
   - Puis : « Bois, poutres, grandes fenêtres ; la demi-pension bio est comprise. »
   - Interaction : un clic fixe « pour … » (`aria-pressed`, soulignement iris), et le mot roule dans la barre.
5. **Ici, on respire** (client-03) : wahou 3.
   - Légende : « Piscine naturelle, sauna, soins et massages. Et, toute l'année, des retraites de yoga et de méditation menées par des intervenants. »
   - Action : retraites.
6. **La table** (client-05) : « Un buffet 100 % bio et végétarien ».
   - Texte : « Demeter autant que possible ; vegan, sans gluten ou cru sur demande. Le restaurant est ouvert aux non-résidents, sur réservation. »
   - Action : table.
7. **La lettre** (client-14, `#lettre`) : un titre en `--t-h2`, « Écrivez-nous. », puis la lettre à trous.
   - Interaction : les 3 `select`, et le mot qui roule.
8. **Pied de page** (fond eau-nuit) :
   - en texte : « Chemin du Dailley 3, 1922 Les Granges (Salvan) · +41 27 761 15 22 · info@hotel-balance.ch · WhatsApp » ;
   - en `--t-petit` : « Concept de refonte non officiel, exercice sans lien avec l'Hôtel Balance. »

## Budget de motion
- **Épinglages** : 2 sur 2 (la persienne, l'image qui s'ouvre). **Écrans captifs** : 1,5 + 1,2 = **2,7** sur 3. Aucun recalage du scroll, et un `scrub` de 1 au plus, réglé comme dans les recettes.
- **Famille d'apparition** : **`apparition-lignes-masquees`** (validée), en `--d-apparition` avec `--c-sortie`, et `--d-ligne` de décalage entre les lignes. Elle s'applique aux titres `h2` et aux lignes de `--t-lead` seulement : les lignes sortent de leur masque comme de l'eau. Le texte courant n'est pas animé.
- **Micro-interactions** :
  - `menu-jeu` (validée) ;
  - « mot qui roule » (**nouvelle recette**) : quand un mot change dans la barre ou dans la lettre, l'ancien monte de 100 % et s'efface, et le nouveau monte depuis 100 % en apparaissant, en `--d-micro` avec `--c-sortie`, `transform` et `opacity` seulement ;
  - les liens : le soulignement se tire de gauche à droite (`scaleX`, `--d-trait`) ;
  - le focus : un trait iris de 2 px, décalé de 4 px.
- **Mouvement réduit** : tout est posé. La persienne devient 3 écrans à la suite, l'image est ouverte, et les mots changent sans rouler.

## Tokens (liste fermée)
- **Couleurs** :
  - `--eau-nuit` #102421 (fonds sombres, voiles, barre) ;
  - `--lin` #F4EFE4 (texte sur photo et sur eau-nuit, fonds clairs) ;
  - `--encre` #1B1F1A (texte sur lin) ;
  - `--roseau` #4E5A3E (petits textes sur lin, contraste de 6,4:1) ;
  - `--iris` #E3B23C (soulignés de la lettre, focus, actions sur fond sombre, contraste de 8,2:1 sur eau-nuit). L'iris n'est jamais du texte sur lin.
  - Les voiles sont en eau-nuit, aux opacités suivantes seulement : 0,30, 0,35, 0,55, 0,85, et 0,92 pour la barre.
- **Polices** : `https://fonts.googleapis.com/css2?family=Fraunces:ital,opsz,wght@0,9..144,300;1,9..144,300&family=Figtree:wght@400;500;600&display=swap`.
  - Fraunces 300 et italique 300 pour les titres, les mots et la lettre.
  - Figtree pour le texte, la barre et les actions (500 pour les actions, 600 pour les capitales d'étiquette).
- **Échelle typographique** (ordinateur et mobile par `clamp`) :
  - `--t-mot` `clamp(80px, 13.2vw, 200px)`, interligne 0,9 ;
  - `--t-h2` `clamp(52px, 6.4vw, 96px)`, interligne 1,02 ;
  - `--t-lettre` `clamp(28px, 3.1vw, 46px)`, interligne 1,25 ;
  - `--t-lead` `clamp(20px, 1.7vw, 24px)`, interligne 1,45 ;
  - `--t-texte` `clamp(17px, 1.32vw, 19px)`, interligne 1,6, 60 caractères au plus par ligne ;
  - `--t-petit` 16px (étiquettes en capitales, espacées de 0,1em ; pied de page).
- **Rayons** : 0, partout.
- **Espacements** : 8, 16, 24, 40, 64, 104, 168 px.
  - Marges latérales : 64 px à partir de 1024 px de large, 20 px en dessous.
  - Sections : 168 px de haut en bas sur ordinateur, 104 px sur mobile.
  - Barre : 64 px de haut (56 px sur mobile).
- **Durées** : `--d-micro` 320ms, `--d-trait` 240ms, `--d-apparition` 800ms, `--d-ligne` 90ms, `--d-mot` 1100ms (une fois).
- **Courbes** : `--c-sortie` `cubic-bezier(.22,1,.36,1)`, `--c-douce` `cubic-bezier(.65,0,.35,1)`.
- **Étalonnage**, le même pour toutes les photos : `filter: saturate(.82)`.
- **Voiles**, essayés sur les vraies photos à 1440 et à 390 :
  - **V1**, client-09 : eau-nuit de 0,35 en haut à 0 aux 22 % de la hauteur ; de 0 aux 40 % à 0,30 aux 62 %, puis à 0,55 en bas.
  - **V2**, photos de section avec texte (10, 13, 16, 04, 03, 05) : de 0,35 en haut à 0 aux 22 % ; de 0 aux 50 % à 0,55 en bas. Le texte va dans la moitié basse.
  - **V3**, client-14 :
    - sur ordinateur, un voile horizontal de 0,85 jusqu'aux 15 % de la largeur, qui descend à 0,30 aux 70 %, et la lettre dans les 55 % de gauche ;
    - sur mobile, la photo en haut, qui se fond en eau-nuit plein entre 38 % et 62 % de la hauteur, et la lettre dessous sur eau-nuit.

## Photos (8, du client, une par usage, toutes vues sur la planche)

| Fichier | Place | `object-position` |
|---|---|---|
| client-09 | Premier écran, le reflet (printemps) | 50% 62% |
| client-10 | Persienne, *Juillet* (ponton, nénuphars) | 50% 50% |
| client-13 | Persienne, *Octobre* (soleil bas, feuilles rousses) | 50% 50% |
| client-16 | Persienne, *Janvier* (bassin sous la neige ; meilleure définition que 08) | 50% 50% |
| client-04 | Les chambres (la suite) | 50% 50% |
| client-03 | « Ici, on respire » (la verrière sous la neige) | 50% 50%, et 55% 50% sous 600 px |
| client-05 | La table (le buffet) | 50% 50% |
| client-14 | La lettre (nuit de janvier, arbres dorés, façade allumée) | 50% 40% |

## Vidéo
Aucune : le client n'en a pas, et la médiathèque n'est pas la sienne.

## Ce qu'on ne fera pas (et pourquoi)
- **Pas de moteur de réservation, de calendrier de dates ni de champs nom ou e-mail** : l'hôtel ne réserve pas en ligne. Trois mots à choisir suffisent, et l'application du visiteur fait le reste.
- **Le reflet du titre n'apparaît qu'au premier écran** : répété à chaque titre, il deviendrait un gimmick.
- **Pas d'écran-titre en menu de jeu, ni de saisons en onglets** : c'est la mise en page de la v5. On en garde les principes (typographie immense, une seule palette, l'action toujours à portée).
- **Pas de `typo-mots-geants`** (« Ralentir. Respirer. Retrouver. ») : ce serait un 4e moment wahou.
- **Photos écartées** :
  - client-21 (mer de nuages) : 1600 × 550, molle en plein écran ;
  - client-01 (vue aérienne) : 1200 px, molle en plein écran ;
  - client-32 et 33 (chambres au téléphone), 06 (chaises roses), 31 (buffet encombré), 24 à 26 (photos de stages sans lien avec le lieu), 08 (doublon de 16, en plus petit) ;
  - aucune photo de la médiathèque.
- **Pas de printemps dans la persienne** : le printemps est le premier écran, et une 4e vue coûterait un écran captif de plus.
- **Pas d'icônes de réseaux sociaux en couleurs, de cartes ni de boutons en série** : du texte seulement.
