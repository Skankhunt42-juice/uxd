# Fiche DA · La Vesprée, hôtel de neuf chambres · Grimentz (client fictif)

Code : `HOT-grimentz-01`. Les chemins ci-dessous sont relatifs au dossier de la maquette. Direction A de `directions.md`. Mise à jour du 22.12.2026 après la v1 : les 7 doutes de l'intégrateur sont tranchés (section « Décisions après v1 », en fin de fiche).

## L'idée (une phrase)

À Grimentz, le jour appartient à la montagne et le soir à l'hôtel : on monte pour le soir, et c'est le visiteur qui le verse, au rythme où il fait défiler.

Trois mots : lent, doré, intime. À ne pas évoquer : la station bondée, la page de réservation générique, la pub de cave.

## L'effet signature (un seul)

**« Le soir se verse »**, avec la recette `motion/signature-video-scroll` (validée), copiée telle quelle, tokens remplacés.

- **Ce qu'il montre** : un verre vide sur fond noir à halo chaud se remplit de vin rouge à mesure qu'on fait défiler. C'est le seul passage du jour au soir dans la page.
- **Où** : section 4, après le jour (hero, lieu, seuil). On entre dans le soir.
- **Combien d'écrans** : `data-ecrans="2.5"`, 1 épinglage.
- **Images** : `data-images="img/verre/"`, `data-nombre="84"`. `aria-label="Un verre de vin rouge se remplit"`.
- **Quatre étapes**, une phrase chacune, en `h2.vs__etape` :
  1. « 17 h 30. On rentre des mélèzes. »
  2. « Le vin vient du coteau, mille mètres plus bas. »
  3. « Personne ne débarrasse avant vous. »
  4. « Le soir dure ce que vous voulez. »
- **Fond** de `.vs` : Cave. C'est le noir de la vidéo, donc aucun bord ne doit se voir.
- **Texte** : en Lin, toujours dans la bande noire du haut de l'image, jamais sur le halo jaune.
  - Ordinateur : `top: calc(64px + 64px)`, `transform: none`, aligné à gauche sur la marge de la grille de la page.
  - Mobile : `top: calc(64px + 24px)`.
  - **Écart à la recette validée, à signaler au propriétaire** (voir « Décisions après v1 », point 2).
- **Aucun voile, aucun filtre** sur le canvas : le contraste vient de la vidéo elle-même. **Une seule exception** : le fondu de sortie, un masque statique sur le bas du canvas, vers Cave (voir « Décisions avant v2 », point 2).
- **Cadrage** : échelle = la plus petite de deux valeurs, l'échelle « cover » ou la largeur du canvas divisée par 455. L'image est centrée en largeur et calée en bas (voir « Décisions avant v2 », point 1).
- **Mouvement réduit** : l'état statique de la recette (dernière image, les 4 phrases à la suite).

## Les sections, dans l'ordre

0. **En-tête fixe**, 64 px, fond Lin.
   - Ordinateur : mot « La Vesprée » en Fraunces, liens Le jour · Le soir · Chambres, et un seul bouton « Réserver » (pas de lien en double).
   - Mobile : le mot, « Réserver » et « Menu ».
   - Interaction : micro 1 (boutons) et micro 3 (menu mobile).
1. **Hero « On monte pour le soir »** (fond Lin). En deux colonnes : le texte sur 5/12, la photo sur 7/12, à fond perdu à droite. Sur mobile, dans cet ordre : label, titre, sous-titre, photo en 4:3 (recadrée sur les mélèzes du centre), puis la barre. La photo doit commencer dans le premier écran (390 × 844).
   - Label « Grimentz · val d'Anniviers · 1'570 m ».
   - Une ligne en « petit » sous la barre : « Ouvert de juin à octobre (exemple). »
   - Sous-titre : « Neuf chambres sous le toit. Le jour, les mélèzes. Le soir, la table, le feu et le vin du coteau. »
   - Barre de réservation, réduite à « dès CHF 290.– la nuit (exemple) » et au bouton « Voir les disponibilités » (lien vers `#reserver`). Pas de champs de dates ni de personnes : les dates se choisissent à un seul endroit, le calendrier, qui montre les nuits complètes.
   - Interaction : aucune.
2. **Le jour** (fond Lin) : la journée se passe dehors, et l'hôtel n'a rien à y ajouter. Trois phrases en prose, sans puces : le village et ses raccards, les sentiers des mélèzes, le coteau de Sierre en contrebas, avec les vendanges en octobre. Deux photos : le village et le coteau. Interaction : aucune.
3. **Le seuil** (fond Lin) : la photo des feuilles de vigne à contre-jour, en 21:9 (4:5 sur mobile), et une seule ligne dessous, « Vers 17 h, la lumière baisse. ». Interaction : aucune.
4. **Le soir se verse** (fond Cave) : la signature.
5. **La table** (fond Cave) : un seul service, une carte courte.
   - Trois plats avec leur prix (exemple), en Halo.
   - Les vins du Valais central nommés par cépage (Cornalin, Humagne rouge, Petite Arvine), avec la mention « carte d'exemple ».
   - Deux photos : la raclette, puis le feu (« après la table, le salon »).
   - Ordinateur : texte et carte en colonnes 1 à 6. Les deux photos sont côte à côte sur la même rangée, au format 9:16 d'origine : raclette en colonnes 7 à 9, feu en colonnes 10 à 12, décalé de 104 px vers le bas. Légende sous chaque photo. Mobile inchangé.
   - Interaction : aucune.
6. **Les chambres** (fond Lin) : dormir sous le toit. Trois cartes, photo en 4:5 :
   - « Sous le toit », 24 m², 2 pers., dès CHF 340.–
   - « Côté vallée », 28 m², 2 pers., dès CHF 380.–
   - « Lambris », 20 m², 2 pers., dès CHF 290.–
   - Tous ces chiffres sont des exemples.
   - Chaque carte a un lien « Réserver cette chambre » (`href="#reserver"`, avec `data-chambre="…"`). Le clic présélectionne la chambre dans le formulaire, et le saut reste celui, natif, de l'ancre : aucun scroll piloté par JS.
   - Interaction : micro 2.
7. **Réserver** (fond Neige, `id="reserver"`) : voir les nuits libres et demander, en deux clics depuis l'en-tête.
   - Calendrier de septembre et octobre 2027 (la saison que la page raconte). Le 01.11.2027 est accepté comme jour de départ. Phrase sous le titre : « La maison ouvre de juin à octobre, et ferme l'hiver (exemple). » Les jours complets (exemple) sont en Schiste, barrés, désactivés, sans fond. Les jours libres restent en Encre. Premier clic = arrivée, second = départ.
   - Choix de la chambre, du nombre de personnes, puis récapitulatif : nuits × prix = total (exemple).
   - Deux champs obligatoires sous le récapitulatif : « Nom » et « E-mail ». Sans contact, la demande ne sert à rien. Pas de téléphone ni de message.
   - « Envoyer la demande » affiche « Maquette : aucune demande n'est envoyée. »
   - La photo du livre sur le plaid est à côté, sur ordinateur seulement.
   - Interaction : micro 1 (les jours sont des boutons).
8. **Accès et pied de page** (fond Cave).
   - « Depuis Sierre, environ 35 min par la route du val d'Anniviers (à vérifier). »
   - Adresse fictive.
   - Crédits photo (obligatoires pour les WM, CC BY-SA) et crédit vidéo : « Rūdolfs Klintsons / Pexels ».
   - « Maquette, client fictif ».

Les altitudes (Grimentz 1'570 m, Sierre environ 530 m) sont à vérifier, mais ne sont pas inventées.

## Budget de motion

- **Épinglages** : 1 sur 2 (la signature). **Écrans captifs** : 2,5 sur 3. Aucun autre épinglage.
- **Recette d'apparition (unique)** : `motion/apparition-fondu-montant` (statut « à valider »), montée de 24 px et fondu, 800 ms, `--ease-out`, une seule fois.
  - Un seul déclencheur par groupe (label, titre et texte d'un même bloc partent ensemble), pour qu'aucun écran ne reste à moitié vide (défaut d'HOT-ovronnaz-01).
  - Rien dans la signature.
- **Micro-interactions (3)** :
  1. **Boutons, liens d'action et jours du calendrier**, au survol et au focus : un calque en `opacity` (0 → 1), 200 ms. On n'anime pas la couleur de fond. Contour de focus visible en Mélèze (Halo sur Cave). Nouvelle recette, triviale, en CSS.
  2. **Carte chambre** : l'image passe en `scale(1.03)` en 400 ms, sur un cadre `overflow: hidden`. Le toucher suit le lien directement. Nouvelle recette, en CSS.
  3. **Menu mobile** (700 px et moins) : `motion/micro-panneau-lateral` (statut « à valider »), 450 ms, `--ease-panel`, avec Échap, page `inert` et focus rendu. C'est ce qui manquait à HOT-ovronnaz-01. Demande `npm run interactions`.
- **Signature** : `scrub: true`, linéaire, sans recalage.

Note : deux des recettes citées sont « à valider ». Si le propriétaire refuse qu'on s'en serve, on retire l'apparition (la page tient sans), et le menu mobile se réduit à des liens visibles sous l'en-tête.

## Tokens (liste fermée)

**Couleurs**

| Nom | Hex | Usage |
|---|---|---|
| Lin | `#F3ECDF` | fond du jour ; texte et mentions « (exemple) » sur Cave |
| Neige | `#FBF8F2` | réservation, cartes, champs, texte des boutons Mélèze |
| Encre | `#1F1A16` | texte sur Lin et Neige |
| Schiste | `#5E554B` | légendes, mentions « (exemple) », jours complets du calendrier, bordures de champs (1 px), sur Lin et Neige seulement |
| Mélèze | `#8C4A12` | bouton principal (texte Neige), prix et liens sur fond clair, focus |
| Cave | `#060302` | fond du soir et de la signature (le noir de la vidéo), pied de page |
| Halo | `#F0C27A` | prix, labels et bouton (texte Cave) sur Cave seulement |
| Grisé | `#CFC6B8` | filets de 1 px entre blocs (jamais pour du texte ni pour les bordures de champs) |

**Polices**

- Titres : Fraunces 300 et 400, avec l'italique 300 pour un mot au plus par titre.
- Texte : Hanken Grotesk 400, 500 et 600, chiffres en `tabular-nums`.
- Les deux viennent de Google Fonts.

**Échelle typo**

| Niveau | Police | Taille | Interligne | Approche |
|---|---|---|---|---|
| display | Fraunces 300 | `clamp(3rem, 7.5vw, 7rem)` | 0,95 | -0,02 em |
| étape (signature) | Fraunces 300 | `clamp(2.25rem, 5.5vw, 4.5rem)` | 1,05 | |
| h2 | Fraunces 400 | `clamp(2rem, 4vw, 3.5rem)` | 1,05 | |
| h3 | Fraunces 400 | 1,5rem | 1,15 | |
| corps | Hanken Grotesk | 1,0625rem | 1,65 | |
| petit | Hanken Grotesk | 0,875rem | 1,5 | |
| label | Hanken Grotesk 600, capitales | 0,75rem | | +0,14 em |
| prix | Hanken Grotesk 600 | 1,125rem | | |

La mention « (exemple) » suit le chiffre en « petit », en bas de casse, jamais en label : en Schiste sur Lin et Neige, en Lin sur Cave.

**Rayons** : 0 (photos, canvas), 2 px (cartes, champs, jours, barre), 999 px (boutons).

**Espacements** : 8, 16, 24, 40, 64, 104, 160 px. L'en-tête fait 64 px.

**Traits et cibles** : filet 1 px, contour de focus 2 px (décalé de 2 px), cible tactile de 44 px au moins.

**Voile du menu mobile** : Cave à 40 % d'opacité, derrière le panneau seulement, jamais sur une photo.

**Fondu de sortie de la vidéo** : masque statique en dégradé, du plein au transparent, sur les `min(160px, 20 %)` du bas du canvas, laissant voir le fond Cave. Seulement en bas, jamais animé, et le même en mouvement réduit.

**Cadrage de la vidéo** : `455` est le diviseur de largeur, soit un verre d'environ 410 px source ramené à 90 % de la largeur au plus.

- Sections à 104 px (64 px sur mobile).
- Grille de 12 colonnes, gouttière 24 px.
- Marges de 40 px (20 px sur mobile), largeur max 1'320 px.

**Durées** : 200 ms (bouton), 400 ms (carte), 450 ms (panneau), 800 ms (apparition). La signature n'a pas de durée : elle suit le scroll. Pas de décalage entre éléments (le 80 ms de la recette d'apparition n'est pas dans la liste).

**Courbes** : `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` ; `--ease-panel: cubic-bezier(0.32, 0.72, 0, 1)` ; `none` (linéaire) pour la signature.

## Photos (10, une seule fois chacune, toutes vues sur planche)

| Place | Fichier |
|---|---|
| 1 · Hero | `TER-05_valais_automne-melezes-dores_WM-120965882.jpg` (panoramique : sur mobile, recadrer sur les mélèzes du centre) |
| 2 · Le jour, le village | `LOC-01_grimentz_raccard-village_WM-6994585.jpg` |
| 2 · Le jour, le coteau | `TER-05_valais-central_automne-vignes-et-neige_WM-112350030.jpg` |
| 3 · Le seuil | `VIT-01_ambiance_feuilles-vigne-contre-jour_PX-5873803.jpg` |
| 5 · La table | `VIT-05_ambiance_raclette-fromage-racle_PX-32635150.jpg` |
| 5 · Le salon | `LOC-02_ambiance_feu-de-cheminee-gros-plan_PX-11070230.jpg` |
| 6 · « Sous le toit » | `LOC-03_ambiance_ombres-fenetre-lit_PX-33312314.jpg` |
| 6 · « Côté vallée » | `LOC-03_ambiance_chambre-a-frame-vue_PX-19737838.jpg` |
| 6 · « Lambris » | `LOC-03_ambiance_chambre-bois-fenetre_PX-30070551.jpg` |
| 7 · Réserver (ordinateur) | `LOC-03_ambiance_livre-lit-plaid_PX-26797365.jpg` |

Règles d'usage :

- Aucun voile, aucun filtre CSS, aucun texte posé sur une photo.
- L'étalonnage commun vient du choix des photos : or d'automne le jour, ambre sombre le soir.
- Les légendes disent ce que l'on voit (« Mélèzes en octobre, Valais »), jamais « vue de l'hôtel ». La photo du hero n'est pas prise à Grimentz.
- On ne montre aucune façade de l'hôtel.

À lancer depuis la racine du dépôt, une fois le dossier renommé :

```bash
node scripts/photos.mjs maquettes/HOT-grimentz-01/img TER-05_valais_automne-melezes-dores_WM-120965882.jpg LOC-01_grimentz_raccard-village_WM-6994585.jpg TER-05_valais-central_automne-vignes-et-neige_WM-112350030.jpg VIT-01_ambiance_feuilles-vigne-contre-jour_PX-5873803.jpg VIT-05_ambiance_raclette-fromage-racle_PX-32635150.jpg LOC-02_ambiance_feu-de-cheminee-gros-plan_PX-11070230.jpg LOC-03_ambiance_ombres-fenetre-lit_PX-33312314.jpg LOC-03_ambiance_chambre-a-frame-vue_PX-19737838.jpg LOC-03_ambiance_chambre-bois-fenetre_PX-30070551.jpg LOC-03_ambiance_livre-lit-plaid_PX-26797365.jpg
```

## Vidéo

- **Fichier** : `VIT-06_ambiance_service-vin-rouge-1080p_PX-7102288.mp4`, 16,2 s, 1920×1080, licence Pexels, auteur Rūdolfs Klintsons.
- **Id Drive** : `1YGcUQ07kP7CI2nzbMoNuF8Zi4tz2vTK_` (téléchargeable, moins de 10 Mo). Elle ne va pas dans le dépôt, seulement ses images.
- **Passage** : de 0,5 à 12,5 s, depuis le verre vide jusqu'au verre plein. Le filet ne se coupe jamais dans la vidéo. L'image de fin est donc la 84e (12,5 s) : le verre est plein, le filet est devenu un fil à peine visible. Aller jusqu'à 16,2 s n'apporterait que du poids. Le filet qui coule encore sert la dernière phrase, « Le soir dure ce que vous voulez ».
- **Découpe** : `ffmpeg -ss 0.5 -to 12.5 -i VIT-06_ambiance_service-vin-rouge-1080p_PX-7102288.mp4 -vf "fps=7,scale=1280:-2" -c:v libwebp -quality 60 img/verre/%03d.webp`. Cela donne 84 images. Si le passage est raccourci, `data-nombre` suit le compte réel.
- **Poids** : 3 Mo au plus pour l'ensemble. Au-delà, passer à `scale=1080:-2`.
- **Cadrage** (corrigé avant v2 : l'ancien « cover » coupait le verre en portrait) : échelle = la plus petite de deux valeurs, l'échelle « cover » ou la largeur du canvas divisée par 455. L'image est centrée en largeur et calée en bas, et le fond Cave reste au-dessus. Sur ordinateur, c'est toujours le « cover ». Le texte reste dans la bande noire du haut.

## Ce qu'on ne fera pas (et pourquoi)

- **Un fondu du fond de page (Lin vers Cave) lié au scroll** : ce serait un deuxième effet piloté par le scroll. Le passage au soir, c'est la vidéo, et le changement de fond se fait d'un coup, entre deux sections.
- **Un second épinglage** (par exemple les chambres en défilement horizontal) : le budget le permettrait, l'idée non. Le seul moment lent, c'est le soir.
- **Un voile sur les photos, du texte posé sur le hero** : c'est la faute d'HOT-ovronnaz-01. Le noir vient de la vidéo seule.
- **Le village en drone (Niesen), la cabane en travelling, le vignoble gris** : voir `directions.md`. Elles mentent sur le lieu ou ne portent pas l'idée.
- **Une photo de façade d'hôtel** : le client est fictif, et la médiathèque n'a de façades que réelles ou situées ailleurs.
- **Un en-tête qui change au scroll, une barre de réservation fixe sur mobile** : ils passeraient par-dessus la vidéo. « Réserver » reste dans l'en-tête, à 1 clic.
- **Des avis clients, des labels, le « vin des glaciers »** : rien de réel à citer, et le vin du verre est rouge. Les vins sont nommés par cépage, sur une carte d'exemple.
- **Le sélecteur DE / EN** : la maquette est en français seulement. Pas de faux liens inertes.
- **La fiche `design/location/DESIGN.md`** : on s'en écarte. Pas de vert sapin : le contraste se fait entre l'or du jour et le noir du soir. Pas de Cormorant ni d'Inter, mais Fraunces (chaud, souple) et Hanken Grotesk.

## Décisions après v1 (22.12.2026)

Tranchées sur les captures `verifications/HOT-grimentz-01-v1/` et sur le journal. L'idée et la signature ne changent pas, et aucun effet n'est ajouté.

1. **Image de fin de la vidéo** : la 84e (12,5 s), comme en v1. Elle montre un verre plein avec un fil de vin presque invisible (vu sur les images 60 à 84). Accepté, rien à changer.
2. **Texte de la signature sur ordinateur** : **accepté**. Il est dans la bande noire du haut (`top: calc(64px + 64px)`, `transform: none`), aligné sur la grille. La capture `ordinateur-05.png` le montre lisible, à gauche du verre, sans toucher le halo.
   - **Écart à signaler au propriétaire**, puisque la recette `signature-video-scroll` est validée.
   - Avec le réglage de la recette (`top: 50%`, `translateY(-50%)`), le texte tombe sur le halo de cette vidéo.
   - De plus, l'animation `y` de GSAP remplace le `translateY(-50%)` de la recette. Le haut du texte se cale donc au milieu de l'écran, et ce défaut vient de la recette elle-même, pas seulement de cette vidéo.
   - Je propose au propriétaire de corriger la recette : texte en haut (`top` fixe, sans `transform` de centrage) ou centrage par une marge plutôt que par `transform`.
3. **En-tête ordinateur** : un seul bouton « Réserver », pas de lien en double. Accepté, la fiche est corrigée.
4. **« (exemple) » sur Cave** : en Lin. Accepté, c'est ajouté aux tokens (Schiste reste réservé à Lin et Neige).
5. **Formulaire** : on ajoute « Nom » et « E-mail », obligatoires. **À changer.**
6. **Hero mobile** : la photo doit être vue dans le premier écran. Ordre : label, titre, sous-titre, photo en 4:3, barre. La barre perd ses champs de dates et de personnes, sur ordinateur comme sur mobile : il reste le prix et « Voir les disponibilités ». Les dates se choisissent dans le calendrier seul, où l'on voit les nuits complètes. Cela retire aussi les champs de date affichés en mm/dd/yyyy. **À changer.**
7. **Jours complets** : Schiste barré, sans fond, au lieu de Grisé barré (environ 6,9:1 sur Neige, au lieu d'environ 1,6:1). Grisé ne sert plus qu'aux filets et aux bordures. **À changer.**

**Tokens ajoutés par l'intégrateur** : filet 1 px, focus 2 px, cible 44 px et voile du menu à 40 % sont **acceptés** et entrent dans la liste fermée. Le décalage de 80 ms de l'apparition est **refusé** : le code inutilisé est à retirer.

## Décisions avant v2 (22.12.2026)

Prises après `critique-v1.md` (6,5/10) et les captures `verifications/HOT-grimentz-01-v1/qa/`. L'idée et la signature ne changent pas, et aucun effet n'est ajouté.

### 1. Verre entier sur mobile : une règle, pas une valeur fixe

**Mesure.** J'ai mesuré le ballon sur les 84 images de `img/verre/`. La partie pleine fait 343 px de large à l'image 30, puis 396 px à l'image 84, et l'axe du verre est à x ≈ 630 sur 1'280. Avec le bord en verre, on compte environ 410 px source.

**Ce que donne 0,88.** Le verre fait environ 361 px.
- Sur 390 px de large, il entre, avec à peine 15 px de chaque côté.
- Sur 375 px, il reste 7 px.
- Sous 361 px, il est coupé.
- 0,88 suffit donc sur l'écran testé, pas comme règle.

**La règle.**
- Échelle = la plus petite de deux valeurs : l'échelle « cover » de la recette, ou la largeur du canvas divisée par 455. Le verre occupe ainsi 90 % de la largeur au plus.
- L'image est centrée en largeur et calée en bas du canvas.
- Le canvas est d'abord rempli de Cave. Le haut de l'image est noir (`#010100`) et se fond dans Cave sans ligne visible.
- Sur 390 × 844 : échelle 0,857, image d'environ 1'097 × 617 px, verre d'environ 351 px, haut de l'image à environ 227 px. Le texte, qui finit vers 210 px, reste sur du noir.
- Sur ordinateur, la règle donne toujours le « cover » : rien ne change.

### 2. Bord net sous la vidéo : masque autorisé

Le masque statique est **autorisé**. C'est la seule exception à « aucun voile sur le canvas ». Ce n'est pas un assombrissement de l'image, c'est sa sortie vers le fond Cave.
- **Forme** : un dégradé, du plein au transparent, sur les `min(160px, 20 %)` du bas du canvas.
- **Où** : en bas seulement, sur ordinateur, sur mobile et en mouvement réduit (canvas en 16:9 : le fondu y fait environ 44 px sur 390 px de large).
- **Jamais** animé, jamais en haut ni sur les côtés.
- Il compte comme un token (voir la liste fermée), pas comme un effet.

### 3. Saison : le calendrier bouge, pas le récit

- **Ce qui change** : le calendrier montre **septembre et octobre 2027**. Le 01.11.2027 est accepté comme départ. Les jours complets (exemple) sont redistribués sur ces deux mois.
- **Ce qui s'ajoute** : la maison est ouverte de juin à octobre et fermée l'hiver (exemple). C'est dit sous le titre de « Réserver » et en une ligne dans le hero.
- **Ce qui ne bouge pas** : les prix et les photos.
- **Pourquoi** : le récit (mélèzes dorés, vendanges, premières neiges sur les vignes) et les 10 photos sont d'automne. Passer à l'hiver demanderait de remplacer toutes les photos du jour, et l'hiver de Grimentz, c'est la station. Fermer l'hiver tient l'idée : on monte pour le soir, pas pour les pistes.

### 4. « La table » sur ordinateur : la composition du critique est validée

- Texte et carte en colonnes 1 à 6.
- Raclette en colonnes 7 à 9 et feu en colonnes 10 à 12, sur la même rangée, au format 9:16 d'origine.
- Le feu est décalé de 104 px vers le bas (un espacement de la liste).
- Légende sous chaque photo. Mobile inchangé.

### 5. Photos du jour : on les garde

- **Ce que j'ai regardé** : 12 alternatives sur planche (`candidats/planche-v2.png`), placées à côté des 3 photos en place. Lac de Champex, Haut-de-Cry, coteaux de Savièse et d'Erde, vignobles « suisse », mélèzes d'hiver à l'Arpille…
- **Ce que j'en tire** : aucune n'est plus douce sans être hors sujet ou hors lieu. Elles sont aussi saturées et bleues, ou bien ce sont d'autres villages, des personnes, la neige.
- **Pourquoi on garde** : le hero aux mélèzes reste la seule photo de mélèzes dorés. La photo du village est la seule de Grimentz.
- **Le contraste est voulu** : la lumière dure du jour, puis l'ambre du soir, c'est l'idée même.
- **Conséquence** : aucune photo n'est remplacée, aucune commande `scripts/photos.mjs` n'est à lancer.

### 6. Hors liste, relevé par le critique : bordures des champs

En Grisé sur Neige, les bordures des champs sont à 1,6:1, sous les 3:1 demandés pour un contour de champ. Elles passent en **Schiste** (1 px). Grisé ne sert plus qu'aux filets entre blocs.

## Consignes pour l'intégrateur (v2)

1. **Cadrage du verre** : échelle = la plus petite de deux valeurs, l'échelle « cover » ou la largeur du canvas divisée par 455. Centrée en largeur, calée en bas, Cave dessous.
2. **Fondu de sortie** : masque statique en dégradé sur les `min(160px, 20 %)` du bas du canvas, partout, mouvement réduit compris.
3. **Calendrier** : septembre et octobre 2027, départ possible le 01.11.2027, jours complets (exemple) redistribués. Ajouter « ouvert de juin à octobre, fermé l'hiver (exemple) » sous le titre de « Réserver » et dans le hero.
4. **« La table »** sur ordinateur : la composition en 6 + 3 + 3 colonnes ci-dessus.
5. **Photos** : aucun changement. Les bordures des champs passent en Schiste.
6. **Calendrier, corrections du critique** (exécution, pas de direction) :
   - la première nuit complète qui suit l'arrivée est cliquable comme départ ;
   - aucune conversion silencieuse du départ en arrivée ;
   - le message est au-dessus des mois ;
   - « (obligatoire) » sur Nom et E-mail ;
   - marge des phrases en mouvement réduit.

## Doutes de la v2, tranchés (22.12.2026)

1. **Axe du verre** : quand la règle de largeur s'applique (échelle inférieure au « cover », donc sur mobile), on centre sur l'axe du verre, x = 630 sur 1'280, et non sur le centre de l'image. Décalage horizontal = (640 − 630) × échelle, vers la droite : environ 8,6 px à 0,857, pour des marges égales d'environ 19 px de chaque côté. En « cover » (ordinateur), l'image reste centrée : un décalage pourrait y découvrir une bande de Cave sur un côté.
2. **Barre d'état du calendrier collante sous l'en-tête (mobile)** : acceptée. Elle ne capture pas le scroll, n'est pas animée et ne compte pas comme un épinglage au budget. Conditions : elle reste collante dans le bloc du calendrier seulement et se libère à sa fin, 2 lignes au plus, fond Neige et filet Grisé.
3. **Second toucher sur l'arrivée = l'effacer** : accepté, c'est expliqué dans la légende et le message. Ce n'est pas un « toucher deux fois pour ouvrir » : chaque toucher agit tout de suite. Le message doit annoncer l'effacement (« Arrivée effacée »), et `aria-pressed` repasse à `false`.
