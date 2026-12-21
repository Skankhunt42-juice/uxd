# Bibliothèque motion

Des recettes de mouvement **déjà codées et testées**, qu'un agent copie au lieu de les réinventer. Chaque recette est une page autonome (`<recette>/demo.html`) que l'on ouvre dans un navigateur pour la voir tourner.

Le but : qu'une IA designer comprenne un mouvement en lisant 1 fichier, et que l'intégrateur le pose sans bug.

## Comment lire une démo

Chaque `demo.html` suit le même plan :

1. **`:root` en tête du `<style>`** : les tokens (couleurs, polices, durées). On les remplace par ceux de la fiche DA, rien d'autre.
2. **Entre `RECETTE : début` et `RECETTE : fin`** : le code à copier. Il y a 3 morceaux (CSS, HTML, JS). Tout ce qui est hors de ces marques n'est que la page de démonstration.
3. **Les paramètres** sont en attributs `data-*` sur l'élément (par exemple `data-ecrans="2.5"`) ou en constante en tête du script (`DUREE`).
4. **Mouvement réduit** : chaque recette a son état sans animation (`prefers-reduced-motion`), déjà écrit.

## Le catalogue

**Statut** : « à valider » tant que le propriétaire du projet ne l'a pas vue ; « validée » ensuite (seules celles-là servent aux sites générés) ; « refusée » avec sa raison. Les agents ne valident jamais.

| Recette | Statut | Famille | Coût dans le budget | Ce que ça fait | Dépend de |
|---|---|---|---|---|---|
| [`signature-video-scroll`](signature-video-scroll/demo.html) | à valider | Signature | 1 épinglage, 2,5 écrans captifs (réglable) | Une vidéo avance image par image au scroll, le texte change à chaque étape (le verre se remplit) | GSAP + ScrollTrigger |
| [`signature-image-qui-s-ouvre`](signature-image-qui-s-ouvre/demo.html) | à valider | Signature | 1 épinglage, 1,5 écran captif | Une petite image glissée dans le titre grandit jusqu'à remplir l'écran, les mots s'écartent | GSAP + ScrollTrigger |
| [`apparition-fondu-montant`](apparition-fondu-montant/demo.html) | à valider | Apparition | La recette d'apparition de la page | Chaque bloc monte de 24 px en apparaissant, une fois | Rien (CSS + IntersectionObserver) |
| [`apparition-lignes-masquees`](apparition-lignes-masquees/demo.html) | à valider | Apparition | La recette d'apparition de la page (au choix avec la précédente) | Les lignes d'un titre sortent d'un masque, l'une après l'autre | Rien |
| [`menu-jeu`](menu-jeu/demo.html) | à valider | UX · navigation | 1 micro-interaction | Menu plein écran façon jeu vidéo : entrée sélectionnée éclairée, barre qui la suit, aperçu photo qui change, flèches du clavier | Rien |
| [`micro-panneau-lateral`](micro-panneau-lateral/demo.html) | à valider | UX · réservation | 1 micro-interaction | Panneau qui glisse depuis la droite (0,45 s), page inactive derrière, Échap ferme | Rien |
| [`micro-carte-plein-ecran`](micro-carte-plein-ecran/demo.html) | à valider | UX · galerie | 1 micro-interaction | La photo d'une carte grandit jusqu'au plein écran sans se déformer (transform seul), et revient | Rien |
| [`signature-carte-trace`](signature-carte-trace/demo.html) | à valider | Signature | 1 épinglage, 2 écrans captifs (réglable) | Le chemin d'une carte SVG se dessine au scroll, un point avance à sa tête, chaque parcelle apparaît quand il l'atteint | GSAP + ScrollTrigger |
| [`signature-dessin-encre`](signature-dessin-encre/demo.html) | à valider | Signature | 1 effet signature, 0 épinglage, 0 écran captif (ne pas cumuler avec `signature-carte-trace`) | Un dessin (carte, plan, façade) se peint à l'encre en 2,6 s quand il entre à l'écran, une seule fois, sans épingler la page | Rien (canvas + IntersectionObserver) |
| [`signature-carrousel-3d`](signature-carrousel-3d/demo.html) | à valider | Signature | 1 effet signature, 0 épinglage, 0 écran captif | Un anneau de 8 cartes (bouteilles, cuvées) tourne d'un demi-tour en 3D pendant que la section traverse l'écran, en s'inclinant à peine ; la légende nomme la carte de face | GSAP + ScrollTrigger |
| [`scroll-sections-empilees`](scroll-sections-empilees/demo.html) | à valider | Scroll · sections | 1 épinglage (toute la pile, CSS sticky ; 4 sections au plus), 0 écran captif (rien n'est ajouté à la longueur de la page) | Chaque section se colle en haut ; la suivante monte par-dessus pendant que celle du dessous recule à 94 % et s'assombrit (Domaine → Vignes → Cave → Boutique) | GSAP + ScrollTrigger |
| [`scroll-element-voyageur`](scroll-element-voyageur/demo.html) | à valider | Scroll · sections | 1 effet signature, 0 épinglage, 0 écran captif (rien n'est ajouté à la longueur de la page) | Une même photo (la bouteille) passe d'une section à l'autre au scroll : elle se pose dans une case de chaque section (grande ouverture, entre deux mots, dans une rangée, à côté du texte), puis repart vers la suivante | Rien (JavaScript seul, sans GSAP) |
| [`signature-trou-de-serrure`](signature-trou-de-serrure/demo.html) | à valider | Signature | 1 effet signature, 1 épinglage, 1,5 écran captif (réglable) | L'écran est une porte fermée ; on voit la scène par une serrure, qui s'agrandit au scroll jusqu'à disparaître | GSAP + ScrollTrigger |
| [`typo-mot-qui-change`](typo-mot-qui-change/demo.html) | à valider | Typographie | 1 effet signature (le titre du premier écran), 0 épinglage, 0 écran captif ; ni la recette d'apparition, ni une micro-interaction | Un mot monte lettre par lettre depuis un masque, tient un instant, puis seule sa fin change (Sommet → Sommeil, Vigne → Vin), une fois | Rien (Web Animations API + IntersectionObserver) |
| [`typo-texte-mise-au-point`](typo-texte-mise-au-point/demo.html) | à valider | Typographie | La recette d'apparition de la page (au choix avec les deux `apparition-…`, jamais en plus), 0 épinglage, 0 écran captif ; sur 1 à 3 paragraphes-manifestes | Un paragraphe passe du flou au net mot après mot, au rythme du scroll, et redevient flou si l'on remonte | GSAP + ScrollTrigger |

Toutes passent `npm run verifier` sans bloquant (ordinateur, mobile, mouvement réduit). Les trois recettes UX passent aussi `node scripts/interactions.mjs` (clics, flèches, Échap, focus).

## Fiches

### signature-video-scroll : vidéo pilotée par le scroll

- **Le nom ailleurs** : *scroll-scrubbed video*, *image sequence* (pages produit d'Apple).
- **Comment** : la vidéo est découpée en images WebP (`ffmpeg -ss 1.2 -to 7.4 -i video.mp4 -vf "fps=12,scale=1280:-2" -c:v libwebp -quality 62 images/%03d.webp`), dessinées dans un `<canvas>` selon l'avancement du scroll.
- **Paramètres** : `data-images` (dossier), `data-nombre` (nombre d'images), `data-ecrans` (longueur captive).
- **Poids** : 74 images à 1280 px = 0,9 Mo sur fond blanc. Un fond chargé pèse 3 à 5 fois plus : viser 60 à 90 images.
- **Pièges** : en portrait, la vidéo horizontale est fortement recadrée. Prendre un sujet centré, ou une vidéo verticale (la médiathèque en a 5). Au-delà de 3 écrans captifs, il faut une décision sur le budget.

### signature-image-qui-s-ouvre : image qui s'ouvre entre les mots

- **Comment** : on ne grandit pas une vignette (elle deviendrait floue) : on part de l'image plein écran **réduite** à la taille d'une fente dans le titre, puis on la ramène à l'échelle 1. La fente a les proportions de l'écran, pour que l'image ne soit jamais déformée.
- **Pièges** : un rayon d'angle grossirait avec l'échelle : garder `--rayon: 0` sur l'image. Sur mobile, le titre passe sur 3 lignes (mot, image, mot).

### apparition-fondu-montant et apparition-lignes-masquees

- **Une seule des deux par page.**
- **Comment** : la classe `js` est posée dans le `<head>` : sans JavaScript, tout reste visible. Un `IntersectionObserver` ajoute `est-visible`, une seule fois.
- **Pièges** : marquer les blocs (titre, paragraphe, carte), jamais une section entière, sinon l'écran reste à moitié vide pendant le scroll. Pour les lignes masquées, écrire des lignes de 3 ou 4 mots : sur mobile, une ligne longue se replie.

### menu-jeu : menu façon jeu vidéo

- **Ce qui vient des jeux** : une seule entrée sélectionnée, éclairée (les autres à 40 %), une barre qui la suit, un aperçu qui change, les flèches du clavier.
- **Ce qui reste du web** : chaque entrée est un vrai lien, ouvert au premier clic ou toucher, et accessible par Tab. Pas de « premier toucher pour choisir, second pour ouvrir ».
- **Accessibilité** : le focus va sur la première entrée à l'ouverture, revient au bouton à la fermeture ; la page derrière est `inert`.
- **Pièges** : sur un écran tactile, il n'y a pas de survol, donc l'aperçu montre la première entrée. Ce n'est pas un défaut.

### micro-panneau-lateral : panneau de réservation

- **Comment** : `translateX(100%)` vers `0` en 0,45 s, voile en fondu, page `inert`. Échap, le voile ou « Fermer » (44 px de haut au moins) referment ; le focus revient au bouton d'origine.
- **Formulaire** : l'envoi est intercepté. La maquette affiche « aucune demande n'est envoyée », jamais un faux succès.

### micro-carte-plein-ecran : carte qui s'ouvre en plein écran

- **Comment** : technique *FLIP*. Le cadre est étiré de la taille de la carte jusqu'à l'écran, et l'image est contre-étirée pour ne jamais se déformer. Seul `transform` est animé, sans bibliothèque, en 450 ms.
- **Remplace** l'ancienne recette « clip-path, 0,6 s », qui contredisait les règles (transform et opacity seulement, micro-interactions sous 450 ms).
- **Pièges** : si le format de la carte (4:5) est très loin de celui de l'écran, on voit un léger saut de cadrage au premier instant.

### signature-carte-trace : carte dont le tracé se dessine au scroll

- **Le nom ailleurs** : *scroll-driven SVG path drawing*, *map route animation*.
- **Comment** : un chemin SVG invisible sert de guide ; le script le découpe en petits traits (`getPointAtLength`) qui s'allument l'un après l'autre par `opacity`, au lieu d'animer `stroke-dashoffset` (qui n'est ni transform ni opacity). Le point de tête suit par `transform`. Section épinglée, `scrub: true`.
- **Paramètres** : `data-ecrans` (longueur captive, 2 par défaut), `data-segments` (finesse du trait, 120), `data-a` sur chaque parcelle et chaque étape de la légende (moment d'apparition, de 0 à 1 du tracé).
- **Pièges** : les noms et altitudes restent dans la légende HTML, pas dans le SVG : sur mobile, un texte SVG tombe sous 11 px. Remplacer la carte de démo (inventée) par un tracé de parcelles réel ou marqué « exemple ». Au-delà de 120 segments, le gain visuel est nul et le DOM grossit.
- **Source et licence** : principe de « Scroll-Driven SVG Map Animation », Tom Miller (CodePen `creativeocean/pen/myOVZYO`), MIT. Le pen n'était pas lisible (CodePen bloque l'accès automatique) : principe réécrit sans copier le code.

### signature-dessin-encre : dessin qui se peint à l'encre à l'entrée

- **Le nom ailleurs** : *paint ink on scroll*, *ink reveal*, *brush reveal*.
- **En quoi elle diffère de `signature-carte-trace`** : rien n'est épinglé et le scroll ne pilote rien. Le dessin se peint seul, en temps (2,6 s), une seule fois, quand il entre à l'écran ; il reste ensuite sec. Elle peint **tout un dessin** (contours, hachures, rose des vents) au pinceau, pas un chemin. On choisit l'une ou l'autre, jamais les deux.
- **Comment** : le dessin (un `<svg>` en ligne ou une `<img>` du même domaine, fond transparent) est copié dans un `<canvas>` posé par-dessus. Chaque pixel encré reçoit un moment d'arrivée : un front qui avance dans le sens `data-angle`, ondulé, avec un grain de poils fixe. Les traits denses arrivent avant les pâles ; l'encre monte, déborde un peu, puis sèche à sa valeur d'origine. À la fin, le canvas est retiré et le dessin d'origine reprend sa place. Le canvas est peint image par image (`putImageData`) : aucune propriété CSS n'est animée, rien ne déclenche de mise en page.
- **Paramètres** : `data-angle` (sens du pinceau en degrés : 0 de gauche à droite, -90 de bas en haut, -60 pour monter un coteau), `data-duree` (ms, 2600), `MAX_LARGEUR` (1600 px de toile au plus).
- **Mouvement réduit, sans canvas, image d'un autre domaine** : rien n'est caché, le dessin est là tout de suite. Si l'on quitte l'écran en plein vol, le dessin s'affiche sec.
- **Pièges** : une `<img>` doit venir du même domaine, sinon le canvas est « sali » et la recette affiche le dessin sans le peindre (c'est aussi le cas d'une photo PNG ouverte en `file://` : tester sur un serveur). Dans un `<svg>` en ligne, pas de `var()` ni de classes CSS extérieures : la copie est isolée de la page ; utiliser `currentColor` (la couleur vient de `color` sur `.encre`). Garder les noms et altitudes dans le HTML, pas dans le dessin. Un dessin plein (aplats) se peint mal : il faut du trait. La lecture des pixels prend un instant : elle se fait 500 px avant que le dessin entre à l'écran.
- **Source et licence** : skill « Paint Ink on Scroll », Meng To (`MengTo/Skills`, `agent-skills/web-design/paint-ink-on-scroll`), MIT. Principe et réglages repris (champ d'arrivée, retard selon la densité, courbe d'encre humide, déclenchement à 18 % de l'écran) ; code réécrit et généralisé (sens du pinceau réglable au lieu de chemins propres à chaque dessin). Les dessins PNG de la démo d'origine ne sont pas repris ; la carte de la démo est dessinée pour la recette.

### signature-carrousel-3d : anneau de cartes qui tourne au scroll

- **Le nom ailleurs** : *on-scroll 3D carousel*, *3D ring carousel*.
- **Comment** : les cartes sont posées sur un anneau (`rotateY(i × 360/N) translateZ(rayon)`), le rayon est calculé depuis la largeur réelle d'une carte. Une timeline `scrub: true` court de l'entrée de la section en bas de l'écran à sa sortie en haut : l'anneau tourne de 0 à -180°, bascule de +3° à -3°, et chaque carte penche de +6° à -6°. Rien n'est épinglé : le scroll reste libre, l'anneau tourne en passant. Seul `transform` bouge. Chaque carte a un dos (la même photo) pour que l'anneau ne soit jamais vide vu de derrière.
- **Paramètres** : `data-tour` (degrés tournés pendant la traversée, 180), `data-ecart` (1 = cartes bord à bord, 1.3), `data-inclinaison` (degrés, 3), `--c3-carte` (largeur d'une carte, `clamp(120px, min(22vw, 28svh), 320px)`), `PROFONDEUR` (perspective = rayon × 2,2 ; la carte de face grossit environ 1,8 fois).
- **Mouvement réduit, sans GSAP** : la classe `c3--3d` n'est pas posée ; les cartes restent en grille, avec leurs légendes visibles.
- **Pièges** : 6 à 10 cartes ; en dessous, l'anneau devient une boîte, au-dessus, les cartes sont minces. Les noms restent en HTML (`figcaption`, lus par les lecteurs d'écran) et la légende sous l'anneau est recopiée depuis eux : jamais de texte sur les faces 3D, il serait à l'envers une fois sur deux. Une photo très sombre se perd sur un fond sombre. Ne pas cumuler avec un autre effet signature.
- **Source et licence** : « On-Scroll 3D Carousel », Codrops (`codrops/3DCarousel`), MIT. Repris : l'anneau, la rotation de 0 à -180° pendant la traversée, la légère bascule et la carte qui penche. Code réécrit. Écartés : ScrollSmoother, SplitText et l'aperçu en grille WebGL (plugins et WebGL non nécessaires), le `filter: brightness` (ni transform ni opacity), l'écart et l'inclinaison selon la vitesse du scroll (ressorts), le glisser pour tourner. Les photos de la démo d'origine ne sont pas reprises.

### scroll-sections-empilees : sections qui s'empilent au scroll

- **Le nom ailleurs** : *sticky stacking sections*, *stacked cards on scroll*.
- **Comment** : chaque section fait au moins un écran et reçoit `position: sticky` ; la suivante, plus bas dans le flux, monte donc par-dessus. Pendant qu'elle monte (un écran de scroll), une timeline `scrub: true` réduit la section recouverte (`scale` 1 → 0,94) et monte un voile noir posé en `::after` (`opacity` 0 → 0,55). La dernière section ne bouge pas. Les départs sont calculés depuis le conteneur, jamais depuis une section collée : justes même après un rechargement au milieu de la pile.
- **Paramètres** : `data-echelle` (taille finale de la section recouverte, 0.94 ; 1 = elle ne recule pas), `data-voile` (opacité du voile, 0.55), couleurs de fond par section (`--fond-1` à `--fond-4`).
- **Budget** : compté comme 1 épinglage pour toute la pile (les sections restent en place, mais le contenu avance à chaque écran). 0 écran captif : la page n'est pas plus longue que son contenu. Lecture à confirmer par le propriétaire : une lecture stricte compterait chaque section collée. Ne pas cumuler avec une autre recette qui épingle plus d'une section.
- **Mouvement réduit, sans GSAP** : la classe `pile--active` n'est pas posée ; sections ordinaires, rien ne colle.
- **Pièges** : une section plus haute que l'écran (mobile, texte long) se colle par le bas (`top` négatif calculé) pour qu'on lise tout avant qu'elle soit recouverte ; garder quand même 1 photo et 2 lignes de texte par section. Pas de `overflow: hidden` sur un parent de la pile (le sticky ne collerait plus) ; `overflow: clip` sur `body` reste sans effet sur le sticky. 3 à 4 sections : au-delà, l'effet lasse. Une section claire après des sombres marque bien la fin (la boutique).
- **Source et licence** : « On-Scroll Animation Ideas for Sticky Sections », Codrops (`codrops/StickySections`), MIT. Variante 2 retenue (la section recule et s'assombrit sous la suivante) : la plus sobre des 15, lisible comme un enchaînement de chapitres, sans rotation ni déformation. Code réécrit. Écartés : `filter: brightness` (remplacé par un voile en `opacity`), `border-radius` animé, Lenis, imagesLoaded, et les 14 autres variantes (rotations, écrasement à 0, flou, 3D en `rotationX`, sorties en biais) jugées trop démonstratives pour un domaine ou un hôtel. Les images de la démo d'origine ne sont pas reprises.

### scroll-element-voyageur : une photo qui traverse les sections

- **Le nom ailleurs** : *one element scroll*, *consecutive scroll animations with one element*, *shared element on scroll*.
- **En quoi elle diffère de `signature-image-qui-s-ouvre`** : rien n'est épinglé, et la photo ne fait pas que grandir une fois : elle voyage de case en case sur plusieurs sections, en changeant de place, de taille et de format.
- **Comment** : chaque section contient une case vide marquée `data-etape` (sa place et sa taille à cette étape). Le script sort la photo de la première case et la pose dans un cadre au-dessus des sections. Chaque case a un moment d'arrêt : le scroll où elle est au centre de l'écran. Entre deux arrêts, le cadre passe de l'une à l'autre (`translate` + `scale` en x et y), et la photo à l'intérieur est contre-étirée pour toujours couvrir le cadre sans se déformer (même principe que `micro-carte-plein-ecran`, mais calculé à chaque image). Seul `transform` bouge ; scroll libre, aucun recalage.
- **Paramètres** : `data-pause` sur `.voyage` (part de chaque trajet où la photo reste posée, 0.3), la taille et le format de chaque case en CSS (`aspect-ratio`, `width`). La courbe est un *sine.inOut* écrit en une ligne (`doux`).
- **Mouvement réduit, sans JavaScript** : la photo reste dans la première case ; en mouvement réduit, chaque case en reçoit une copie immobile (texte alternatif vide). Sans JavaScript, les autres cases montrent la couleur `--case`.
- **Pièges** : 3 à 5 étapes ; au-delà, l'effet lasse. Les cases doivent rester dans l'ordre du scroll (de haut en bas). Une case très petite (mobile, rangée de 5) rend la photo presque illisible : sur mobile, passer la rangée à 3 cases si le contenu le permet. `--rayon: 0` sur les cases : un rayon grossirait avec l'échelle. La photo passe par-dessus le texte pendant le trajet : écarter le texte du chemin entre deux cases. Pas de `overflow: hidden` sur `.voyage`. La plus grande case donne la netteté : choisir une photo d'au moins 1600 px.
- **Budget** : compte comme l'effet signature de la page (0 épinglage, 0 écran captif). Ne pas cumuler avec un autre effet signature.
- **Source et licence** : « Consecutive Scroll Animations with One Element », Codrops (`codrops/OneElementScroll`), MIT. Repris : une seule photo qui passe de case en case, arrêt quand la case est au centre de l'écran, haltes entre les trajets, courbe *sine.inOut*. Code réécrit **sans GSAP Flip** (hors de la liste autorisée) ni GSAP : Flip.fit animait `width` et `height`, remplacés par une échelle et une contre-échelle. Écartés : Lenis, imagesLoaded, les filtres `brightness` et `saturate` (ni transform ni opacity), les mots qui glissent sur les côtés, les photos voisines qui grandissent depuis 0, les parallaxes de texte et de colonnes (d'autres effets, hors budget), le recalcul complet de Flip au redimensionnement. Les images de la démo d'origine (Midjourney) ne sont pas reprises.

### signature-trou-de-serrure : la scène vue par une serrure qui s'ouvre

- **Le nom ailleurs** : *keyhole reveal*, *scroll mask reveal*.
- **En quoi elle diffère** : de `signature-image-qui-s-ouvre`, par ce qui bouge. Là, l'image elle-même grandit depuis une fente rectangulaire du titre ; ici, la photo reste en place (elle recule à peine, 1,25 → 1) et c'est un **aplat percé** posé devant qui grandit. La forme du trou est libre (serrure, arche de cave, silhouette de bouteille, sommet), sans jamais déformer ni flouter la photo. De `signature-video-scroll` : aucune vidéo, aucune étape de texte ; une seule ouverture.
- **Comment** : un SVG (viewBox 0 0 100 100) trace un aplat de -1000 à 1100 avec un trou en forme de serrure (`fill-rule: evenodd`), `overflow: visible` pour couvrir l'écran. Il est centré sur le cercle de la serrure (`transform-origin: 50% 35%`) et passe de l'échelle 1 à l'échelle où le cercle couvre la demi-diagonale de l'écran (+10 %), calculée à chaque rafraîchissement. Courbe `power2.in` : lente au début, franche à la fin. Puis l'aplat s'efface (`autoAlpha`) et la légende apparaît. Section épinglée, `scrub: true`. Seuls `transform` et `opacity` bougent : aucun clip-path ni masque CSS animé.
- **Paramètres** : `data-ecrans` (longueur captive, 1.5), `data-recul` (échelle de départ de la photo, 1.25 ; 1 = immobile), `--serrure` (taille de la serrure fermée, `clamp(120px, min(26vh, 42vw), 260px)`), `RAYON` (rayon du cercle en part de la boîte, à changer avec la forme), `--porte` (couleur de l'aplat).
- **Mouvement réduit, sans GSAP** : classe `ts--statique` ; ni porte ni épinglage : le titre, puis la photo en entier avec sa légende.
- **Pièges** : changer de forme, c'est changer le chemin SVG **et** `RAYON` et `transform-origin` (le point qui reste au centre de l'écran) ; le trou doit contenir un cercle autour de ce point, sinon le calcul d'ouverture ne couvre pas les coins. Garder l'aplat d'un seul tenant (pas de dégradé ni de texture photo : à l'échelle 20, il serait flou). Prendre une photo dont le sujet est au centre (allée, porte, sommet) : c'est la seule partie vue au départ. Le titre est posé sur l'aplat : vérifier son contraste avec `--porte`.
- **Budget** : l'effet signature de la page, 1 épinglage, 1,5 écran captif. Ne pas cumuler avec un autre effet signature.
- **Source et licence** : principe de « Scroll-Synced Video with Timed Cues and Keyhole Effect », Luis Riancho (CodePen `luis-lessrain/pen/zxGjErP`), MIT (pens publics). Le pen n'était pas lisible (403) : principe réécrit sans copier le code, à partir du titre et de la note du relevé. Repris : l'ouverture en serrure au scroll. Écartés : la vidéo pilotée par le scroll et les textes minutés (déjà couverts par `signature-video-scroll`), et l'éventuel clip-path ou masque CSS animé (remplacé par un aplat percé mis à l'échelle). Aucune vidéo ni image de la démo d'origine.

### typo-mot-qui-change : le mot qui change de fin

- **Le nom ailleurs** : *character reveal*, *word morph*, *letter swap*.
- **En quoi elle diffère de `apparition-lignes-masquees`** : la montée des lettres seule serait un doublon (même masque, découpé en lettres au lieu de lignes). Ce qui est neuf, c'est le second temps : les deux mots partagent leur début, seules les lettres qui diffèrent sortent par le haut et les nouvelles montent à leur place. Le titre dit deux choses en un mot (Sommet, puis Sommeil ; Vigne, puis Vin).
- **Budget** : l'effet signature de la page, sur **un seul titre**, au premier écran, joué une fois. Ce n'est pas la recette d'apparition (elle ne s'applique pas à ce titre, et la page garde la sienne pour le reste) ni une micro-interaction (aucun survol). Ne pas cumuler avec un autre effet signature. Lecture à confirmer par le propriétaire : s'il la juge mineure, elle pourrait compter comme une micro-interaction.
- **Comment** : le HTML porte le mot **final** (`<h1 class="mot" data-avant="Sommet">Sommeil</h1>`). Le script compte les lettres communes au début, découpe les deux mots en `span` (sans SplitText), empile les deux fins dans une seule case de grille (le mot garde la largeur de la plus longue, rien ne saute), et pose le tout dans un masque `overflow: hidden`. Le titre reçoit `aria-label` (le mot final), les lettres sont en `aria-hidden`. Lancement quand le titre entre à l'écran (`IntersectionObserver`), une fois. Animation par l'API Web Animations, `transform` seul.
- **Paramètres** : `data-avant` (le premier mot), tokens `--lettre-duree` (1,1 s), `--lettre-decalage` (70 ms), `--sortie-duree` (0,6 s), `--pause` (0,5 s, le premier mot tenu avant le changement), `COURSE` (150 %, où les lettres attendent et partent).
- **Mouvement réduit, sans JavaScript** : rien n'est découpé ; le mot final est là, tel qu'écrit.
- **Pièges** : choisir deux mots qui partagent au moins 2 lettres de début, sinon tout le mot change et l'idée se perd. Un mot court, deux au plus : « Sommet » → « Sommeil » dure déjà près de 3 s en tout, chaque lettre ajoute 70 ms. Le découpage en `span` coupe le crénage de la police : vérifier les paires délicates (Va, To) sur la police de la fiche DA. Le texte doit tenir sur une ligne en mobile : la taille est en `clamp(64px, 17vw, 220px)`, la réduire pour un mot de plus de 8 lettres.
- **Source et licence** : « Text Character Animations with GSAP », Codrops (`codrops/TextCharacterAnimations`), MIT. Repris : le mot du premier écran (« tide » → « time ») qui monte lettre par lettre d'un masque, puis change de fin ; réglages (1,1 s, 70 ms, pause 0,5 s, sortie 0,6 s, course 150 %, courbe *expo.out*). Code réécrit sans GSAP ni SplitText. Écartés : les 19 variantes de texte courant (curseurs, frappe, T9, sous-titres, lecteur d'écran…), trop « outil numérique » pour un domaine ou un hôtel, et les 4 variantes WebGL (Filament, Photocopy, Photon, Caustics) ; ScrollSmoother, Flip ; l'ajustement du mot à la largeur de l'écran (remplacé par un `clamp`). Les polices de la démo d'origine ne sont pas reprises.

### typo-texte-mise-au-point : le texte qui fait sa mise au point

- **Le nom ailleurs** : *blurry text reveal on scroll*, *scroll blur typography*, *focus pull*.
- **En quoi elle diffère des deux apparitions** : elle ne joue pas une fois, elle **suit le scroll** (`scrub: true`) et revient en arrière si l'on remonte ; rien ne bouge en place, c'est la netteté qui avance, mot après mot, comme une mise au point d'objectif. Elle reste pourtant une manière de faire apparaître du texte : elle **prend la place** de la recette d'apparition de la page, elle ne s'y ajoute pas.
- **Budget** : la recette d'apparition de la page (au choix avec `apparition-fondu-montant` et `apparition-lignes-masquees`), 0 épinglage, 0 écran captif. À réserver à 1 à 3 paragraphes longs (manifeste, histoire du domaine) ; les autres blocs restent sans apparition. Lecture à confirmer par le propriétaire : posée sur un seul manifeste, elle pourrait compter comme l'effet signature.
- **Comment** : le filtre n'est jamais animé. Le script découpe le texte en mots (sans SplitText) ; chaque mot devient deux couches empilées dans une seule case de grille : une floue (`filter: blur(10px)` fixe, opacité 0,45) et une nette (opacité 0). Une timeline GSAP croise les deux par `opacity` seule, avec un décalage par mot. Le texte d'origine est gardé d'un seul tenant dans un `span` caché à l'œil (lu par les lecteurs d'écran) ; la copie découpée est `aria-hidden`.
- **Paramètres** : `data-fenetre` (part du trajet que dure la mise au point d'un mot : 0.18 = une vague étroite, 0.3 = plus douce), tokens `--flou` (10px) et `--flou-depart` (opacité de la couche floue au départ, 0.45 ; plus bas = le texte sort de l'ombre, comme le `brightness` de l'original). Le trajet va du haut du texte à 85 % de l'écran à son bas à 65 %.
- **Mouvement réduit, sans GSAP, sans JavaScript** : rien n'est découpé ; le texte est net tel qu'il est écrit.
- **Pièges** : texte brut seulement (un `<em>` ou un lien dans le paragraphe serait aplati au découpage). Le découpage double le nombre de mots dans le DOM et chaque couche floue est peinte une fois : rester sous 80 mots par paragraphe, 3 paragraphes par page. Il faut un grand corps de texte (26 px au moins) : en petit, le flou ressemble à une erreur d'affichage. Au premier rendu, le texte est net un instant avant d'être découpé, comme pour les autres recettes.
- **Source et licence** : « Blurry Text Reveal on Scroll », Codrops (`codrops/ScrollBlurTypography`), MIT. Repris : le texte qui passe du flou au net au scroll, mot après mot, `scrub: true`, `ease: none`, le trajet de 85 % à 65 % de l'écran (`top bottom-=15%` → `bottom center+=15%`). Code réécrit. Écartés : `filter: blur() brightness()` animé (remplacé par deux couches croisées en opacité), le découpage en lettres (en mots : moins de DOM et le crénage de la police est gardé), la variante 3 (lettres écrasées en `scaleX`/`scaleY`) et la variante 4 (mots penchés en `skewX`), trop démonstratives, SplitType, Lenis, la texture de bruit. Les polices de la démo d'origine ne sont pas reprises.

## Ajouter une recette

1. Créer `motion/<famille>-<nom>/demo.html` sur le plan ci-dessus, avec ses médias dans le même dossier (photos via `scripts/photos.mjs`).
2. Passer `npm run verifier -- motion/<recette>/demo.html`, et `node scripts/interactions.mjs` si la recette réagit à des clics.
3. Ajouter une ligne au catalogue et une fiche courte : comment, paramètres, pièges.

## À traduire ensuite

`references/motion-code.csv` (55 démos de code relevées par l'équipe, onglet « Motion – code » du classeur Drive) et `references/patterns-ux.csv` (19 modèles d'écran) sont la liste de départ. Une démo n'entre ici qu'une fois réécrite sur le plan ci-dessus et testée.
