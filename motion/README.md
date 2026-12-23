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
| [`signature-video-scroll`](signature-video-scroll/demo.html) | validée (21.12.2026) | Signature | 1 épinglage, 2,5 écrans captifs (réglable) | Une vidéo avance image par image au scroll, le texte change à chaque étape (le verre se remplit) | GSAP + ScrollTrigger |
| [`signature-image-qui-s-ouvre`](signature-image-qui-s-ouvre/demo.html) | validée (21.12.2026) | Signature | 1 épinglage, 1,5 écran captif | Une petite image glissée dans le titre grandit jusqu'à remplir l'écran, les mots s'écartent | GSAP + ScrollTrigger |
| [`apparition-fondu-montant`](apparition-fondu-montant/demo.html) | validée (21.12.2026) | Apparition | La recette d'apparition de la page | Chaque bloc monte de 24 px en apparaissant, une fois | Rien (CSS + IntersectionObserver) |
| [`apparition-lignes-masquees`](apparition-lignes-masquees/demo.html) | validée (21.12.2026) | Apparition | La recette d'apparition de la page (au choix avec la précédente) | Les lignes d'un titre sortent d'un masque, l'une après l'autre | Rien |
| [`menu-jeu`](menu-jeu/demo.html) | validée (21.12.2026) | UX · navigation | 1 micro-interaction | Menu plein écran façon jeu vidéo : entrée sélectionnée éclairée, barre qui la suit, aperçu photo qui change, flèches du clavier | Rien |
| [`micro-panneau-lateral`](micro-panneau-lateral/demo.html) | validée (21.12.2026) | UX · réservation | 1 micro-interaction | Panneau qui glisse depuis la droite (0,45 s), page inactive derrière, Échap ferme | Rien |
| [`micro-carte-plein-ecran`](micro-carte-plein-ecran/demo.html) | validée (21.12.2026) | UX · galerie | 1 micro-interaction | La photo d'une carte grandit jusqu'au plein écran sans se déformer (transform seul), et revient | Rien |
| [`ux-choix-chambre`](ux-choix-chambre/demo.html) | validée (21.12.2026) | UX · réservation | 1 micro-interaction | Choix de chambre façon garage de jeu : gros aperçu, caractéristiques en jauges, rangée de chambres en bas, états disponible / complet, flèches du clavier | Rien |
| [`ux-calendrier-dispo`](ux-calendrier-dispo/demo.html) | validée (23.12.2026) | UX · réservation | 1 micro-interaction | Calendrier de disponibilités façon carte de jeu : l'arrivée choisie, seules les cases de départ possibles restent allumées ; cadre à coins qui suit la case ; nuits qui s'allument une à une ; total en CHF | Rien |
| [`ux-barre-reservation`](ux-barre-reservation/demo.html) | validée (23.12.2026) | UX · réservation | 1 micro-interaction | Barre de réservation façon HUD de jeu : arrive en bas quand le premier bouton « Réserver » est passé, se retire avant le formulaire de la page ; dates, personnes, nuits et prix dès, compteurs qui défilent ; résumé compact sur mobile | Rien |
| [`ux-ecran-titre`](ux-ecran-titre/demo.html) | validée (23.12.2026) | UX · navigation | 1 micro-interaction | Premier écran façon écran-titre de jeu : grand titre, 4 choix numérotés qui sont de vrais liens, le fond et la phrase suivent le choix éclairé, flèches du clavier | Rien |

Toutes passent `npm run verifier` sans bloquant (ordinateur, mobile, mouvement réduit). Les sept recettes UX passent aussi `node scripts/interactions.mjs` (clics, flèches, Échap, focus).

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

### ux-choix-chambre : choix de chambre façon garage de jeu

- **Ce qui vient des jeux** : le garage d'un jeu de course. Un gros aperçu, les caractéristiques à côté (surface et couchages en jauges), une rangée de plaques en bas avec une barre qui suit la plaque choisie, les flèches ← → et Début / Fin.
- **Ce qui reste du web** : c'est un vrai jeu d'onglets (`tablist`, `tab`, `tabpanel`, un seul arrêt de Tab sur la rangée). Un clic ou un toucher choisit tout de suite. Les fiches inactives sont `inert`.
- **Complet** : la chambre reste visible et consultable. Son prix est grisé, et le bouton « Voir la chambre libre suivante » remplace « Choisir ». « Choisir » affiche « aucune réservation n'est faite », jamais un faux succès ; dans un site, il ouvre `micro-panneau-lateral`.
- **Mouvement** : fondu de la fiche, lignes qui montent de 10 px l'une après l'autre (25 ms d'écart), jauges en `scaleX`. Tout tient sous 450 ms, avec `--duree: .35s`.
- **Paramètres** : `--v` (0 à 1) sur chaque jauge, rapporté à la plus grande chambre de la liste ; `data-etat="libre"` ou `"complet"` sur la plaque et sur la fiche.
- **Pièges** : les plaques n'ont pas de photo, car une photo ne sert qu'une fois par page. Sur mobile, la rangée passe sous le titre et défile seule à l'horizontale : la page ne bouge jamais. Les jauges ne montrent que des faits (m², personnes), jamais une note inventée (« calme », « vue »).

### ux-calendrier-dispo : calendrier de disponibilités façon carte de jeu

- **Ce qui vient des jeux** : la portée de déplacement d'un jeu de tactique. Une fois l'arrivée choisie, seules les cases de départ possibles restent allumées, les autres s'éteignent (durée minimale, nuit complète sur le chemin). Un cadre à coins glisse de case en case comme une sélection de niveau, et les nuits du séjour s'allument l'une après l'autre (15 ms d'écart, 14 au plus).
- **Ce qui reste du web** : chaque case est un bouton, un seul arrêt de Tab sur le calendrier, flèches, Début / Fin (semaine), Page préc. / Page suiv. (mois). Un clic ou un toucher suffit : rien à viser ni à attendre. Le cadre sert d'indicateur de focus.
- **Une case = une nuit** : un jour complet peut quand même être le jour du départ, si la nuit d'avant est libre. Le prix affiché est celui de la nuit (week-end = nuits du vendredi et du samedi).
- **Messages** : toute date refusée dit pourquoi, dans une zone `aria-live` (« La nuit du 15.01.2027 est complète : partez le 15.01.2027 au plus tard »). « Réserver ces dates » affiche « aucune demande n'est envoyée » ; dans un site, il ouvre `micro-panneau-lateral` avec les dates remplies.
- **Paramètres** (attributs de la section) : `data-debut="2027-01"`, `data-mois="3"`, `data-minimum="2"`, `data-prix`, `data-prix-weekend`, `data-complet` (plages `aaaa-mm-jj..aaaa-mm-jj` séparées par des virgules), `data-aujourdhui` (facultatif, pour figer la démo). 2 mois visibles sur ordinateur, 1 sur mobile (`--n` sur `.cal__piste`).
- **Mouvement** : glissement de mois en `transform` (0,4 s), calques de couleur en `opacity`. Rien d'autre ne bouge.
- **Pièges** : sur mobile, le résumé est sous le calendrier ; dans un site, une barre de réservation collante peut porter le total. Les jours sont générés par le script : sans JavaScript, un message invite à écrire. Prix et disponibilités toujours marqués « exemple ».

### ux-barre-reservation : barre de réservation façon HUD de jeu

- **Ce qui vient des jeux** : le HUD, l'affichage permanent en bas de l'écran. Les nombres (personnes, nuits) défilent vers le haut quand ils montent, vers le bas quand ils baissent, comme un compteur de jeu (250 ms, Web Animations, transform et opacity).
- **Quand elle est là** : seulement entre le premier bouton « Réserver » (`data-apres`) et la section qui a son propre formulaire (`data-avant`). Hors de cette plage, elle est cachée et `inert`. Elle reste visible tant que le focus est dedans. Elle ne touche jamais au scroll.
- **Champs** : dates natives (`input type="date"`, leur format suit la langue du navigateur : 14.12.2026 en français), personnes de 1 à 8 avec − et +. Le départ suit l'arrivée : jamais avant, et au moins `data-minimum` nuits. Le prix « dès » se calcule avec `data-prix`.
- **Mobile** : un résumé (« 14.12 → 17.12 · 3 nuits ») et « Réserver ». Le résumé ouvre les champs en panneau au-dessus de la barre ; Échap le referme. Si l'on envoie sans dates, le panneau s'ouvre sur l'arrivée.
- **Envoi** : intercepté. La maquette affiche « aucune demande n'est envoyée ». Dans un site, le bouton ouvre `micro-panneau-lateral` (dates remplies) ou mène au calendrier `ux-calendrier-dispo`.
- **Pièges** : prévoir assez de marge en bas du pied de page pour que la barre ne cache rien. Ne pas l'afficher dès le premier écran : elle ferait doublon avec le bouton du haut.

### ux-ecran-titre : premier écran façon écran-titre de jeu

- **Différence avec `menu-jeu`** : `menu-jeu` est un menu plein écran qui s'ouvre par-dessus la page. Ici, le premier écran **est** le menu : pas de bouton à ouvrir, les 4 choix principaux sont là dès l'arrivée. Une page prend l'un ou l'autre, pas les deux.
- **Ce qui vient des jeux** : l'écran-titre. Un grand nom, des choix numérotés 01 à 04, le choix éclairé qui avance de 10 px, l'indication « Entrée ↵ » (souris et clavier seulement), le fond qui change avec le choix.
- **Ce qui reste du web** : chaque choix est un vrai lien, ouvert au premier clic ou toucher, accessible par Tab. Les flèches ↑ ↓, Début et Fin sont un raccourci en plus. Le premier choix (« Réserver ») porte l'accent.
- **Mouvement** : fondu du fond et léger recul d'échelle (0,45 s), phrase en fondu. Rien au scroll.
- **Pièges** : un voile dégradé sous le texte est indispensable, sinon les choix non éclairés deviennent illisibles sur une photo claire (neige, ciel). Au toucher, il n'y a pas de survol : le fond reste celui du premier choix, ce n'est pas un défaut. 4 choix au plus, sinon le titre et les choix ne tiennent plus dans le premier écran sur mobile.

## Ajouter une recette

1. Créer `motion/<famille>-<nom>/demo.html` sur le plan ci-dessus, avec ses médias dans le même dossier (photos via `scripts/photos.mjs`).
2. Passer `npm run verifier -- motion/<recette>/demo.html`, et `node scripts/interactions.mjs` si la recette réagit à des clics.
3. Ajouter une ligne au catalogue et une fiche courte : comment, paramètres, pièges.

## À traduire ensuite

`references/motion-code.csv` (55 démos de code relevées par l'équipe, onglet « Motion – code » du classeur Drive) et `references/patterns-ux.csv` (19 modèles d'écran) sont la liste de départ. Une démo n'entre ici qu'une fois réécrite sur le plan ci-dessus et testée.
