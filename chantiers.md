# Chantiers

La liste des tâches en cours, et qui fait quoi. Chaque session commence par lire ce fichier, travaille sur **un seul chantier**, et le met à jour avant de pousser.

## Rôles

| Rôle | Qui | Ce qu'il fait |
|---|---|---|
| Propriétaire | Le propriétaire du projet (seul sur le dépôt pour l'instant) | Lance les sessions, **valide les recettes** et les maquettes. Rien n'est « validé » sans lui. |
| Manager | La session principale de Claude (elle reste ouverte) | Garde l'essence du projet, gère GitHub (relit ce qui est poussé, tient ce fichier à jour), contrôle le travail avant validation et rédige les chantiers suivants. Elle n'exécute pas les chantiers elle-même. |
| Traduction motion | Agent `traducteur-motion`, via `/traduire-motion` | Réécrit les démos repérées en recettes `motion/`, testées, statut « à valider ». |
| Veille | Agent `veilleur`, via `/veille` (programmable) | Repère les nouveaux effets et écrans, les note dans `references/veille.md`. |
| Références | Agent `curateur` | Transforme des liens (Dribbble, Pinterest…) en fiches lisibles par les agents. |
| Production de sites | `directeur-artistique`, `integrateur`, `verificateur`, `critique`, via `/generer-site` | Génère un site complet à partir d'un brief et le note. |

À terme, une seule équipe d'IA (l'équipe design) aura accès au dépôt.

## Règles entre sessions

- Ouvrir la session sur le dépôt `Skankhunt42-juice/uxd`, environnement **uxd**.
- Un chantier par session. Chaque recette dans son propre dossier `motion/<recette>/`.
- Les fichiers communs (`CLAUDE.md`, `design/`, agents) ne changent qu'à la demande du propriétaire.
- Finir par : mettre à jour ce fichier, commiter, pousser. Le manager relit ensuite ce qui a été poussé.

## Valider une recette

1. Ouvrir la galerie `motion/index.html` (artifact « Bibliothèque motion UX.D »).
2. Dans une session, écrire par exemple : « Je valide menu-jeu et micro-panneau-lateral ; refuse apparition-lignes-masquees parce que… ».
3. La session passe leur statut à **validée** (ou **refusée**, avec la raison) dans `motion/README.md`, puis pousse. Seules les recettes validées servent aux sites générés.

## Chantiers ouverts

| # | Chantier | Premier message à coller dans une nouvelle session | État |
|---|---|---|---|
| 1 | Valider les 7 premières recettes | « Je valide … ; je refuse … parce que … » | à faire (propriétaire) |
| 2 | Écran UX « choix de chambre » façon garage de jeu | « Crée la recette `motion/ux-choix-chambre` : choix de chambre façon garage de jeu vidéo (gros aperçu, caractéristiques à côté, rangée de chambres en bas, états disponible / complet), d'après la ligne "Choix de chambre ou de chalet" de `references/patterns-ux.csv`. Même plan que les autres recettes, teste avec verifier et interactions, ajoute-la au catalogue et à la galerie `motion/index.html`, commite et pousse, puis mets à jour l'artifact « Bibliothèque motion UX.D » pour que je voie le rendu. » | à faire |
| 3 | Traduire les démos du Drive | « /traduire-motion » (toutes, les meilleures d'abord) ou « /traduire-motion Navigation » | à faire : 55 démos |
| 4 | Veille programmée | Tourne seule chaque jour à 6 h 47 (heure suisse) dans une session neuve ; « /veille » pour la lancer à la main | en place |
| 5 | Autres écrans UX arcade | Comme le n° 2, avec : menu principal arcade, barre de réservation, calendrier de disponibilités | à faire |
| 6 | Fiches de références Location | « Lance le curateur sur les 10 meilleurs exemples Location du classeur Drive "UI et motion – exemples vérifiés" » | à faire |
| 7 | Nouvel essai complet | « /generer-site hôtel Ovronnaz tours=2 » (une fois les recettes validées) | plus tard |
| 8 | Génération d'images et de vidéos par IA | Higgsfield, Muse ou autre | plus tard |

## Démos traduites

Tenue par `/traduire-motion`. Une ligne par démo de `references/motion-code.csv` ou `references/veille.md` traitée.

| Démo d'origine | Recette | État |
|---|---|---|
| Grid To Full Preview (clip-path) | `micro-carte-plein-ecran` (réécrite sans clip-path) | à valider |
| Scroll-Driven SVG Map Animation (Tom Miller) | `signature-carte-trace` (principe réécrit, pen non lisible ; trait par opacity au lieu de stroke-dashoffset) | à valider |
| Paint Ink on Scroll (Meng To) | `signature-dessin-encre` (distincte de `signature-carte-trace` : peinture au pinceau en temps, à l'entrée, sans épinglage) | à valider |
| On-Scroll 3D Carousel (Codrops) | `signature-carrousel-3d` (anneau et rotation au scroll repris ; sans ScrollSmoother, SplitText, WebGL, filtre de luminosité ni ressorts de vitesse ; 0 épinglage) | à valider |
| On-Scroll Animation Ideas for Sticky Sections (Codrops) | `scroll-sections-empilees` (variante 2 sur 15 ; voile en opacity au lieu de filter, sans border-radius animé ni Lenis ; 1 épinglage pour la pile, 0 écran captif, à confirmer) | à valider |
| Consecutive Scroll Animations with One Element (Codrops) | `scroll-element-voyageur` (pas un doublon de `signature-image-qui-s-ouvre` : voyage sur 4 cases sans épinglage ; réécrite sans Flip ni GSAP, échelle et contre-échelle au lieu de width/height ; 1 effet signature, 0 épinglage, 0 écran captif) | à valider |
| ScrollTrigger Image Zoom (GreenSock, CodePen) | aucune : doublon de `signature-image-qui-s-ouvre` (même mouvement : photo épinglée qui grandit au scroll jusqu'au plein écran ; pen non lisible, 403) | abandonnée |
| Scroll-Synced Video with Timed Cues and Keyhole Effect (Luis Riancho, CodePen) | `signature-trou-de-serrure` (effet serrure seul ; vidéo et textes minutés écartés, déjà dans `signature-video-scroll` ; aplat percé mis à l'échelle au lieu d'un masque animé ; pen non lisible, 403, principe réécrit ; 1 épinglage, 1,5 écran captif) | à valider |
| Text Character Animations with GSAP (Codrops) | `typo-mot-qui-change` (le mot du premier écran qui change de fin ; 19 variantes de texte courant et WebGL écartées ; lettres découpées sans SplitText, sans GSAP ; 1 effet signature, 0 épinglage, 0 écran captif) | à valider |
| Blurry Text Reveal on Scroll (Codrops) | `typo-texte-mise-au-point` (variantes 1-2 ; flou fixe et deux couches croisées en opacity au lieu de filter animé ; découpe en mots sans SplitText ; compte comme la recette d'apparition de la page, 0 épinglage, 0 écran captif) | à valider |
| On-Scroll Expanding Image within Typography (Codrops) | `typo-phrase-illustree` (variantes 1-3 écartées : doublon de `signature-image-qui-s-ouvre` ; variantes 4-5 reprises : plusieurs vignettes qui s'ouvrent entre les mots d'une phrase, sans épinglage ; réécrite sans Flip, échelle et recul des mots au lieu de width ; 1 effet signature, 0 épinglage, 0 écran captif) | à valider |
| Infinite Scroll Gallery with Page Transitions (Surya Aditya, Codrops) | `micro-galerie-vers-fiche` (pas un doublon de `micro-carte-plein-ecran` : la photo se range en colonne d'une fiche au lieu de remplir l'écran ; défilement infini qui détourne la molette et parallaxe écartés ; réécrite sans Flip, SplitText ni GSAP, 0,45 s au lieu de 1,2 s ; licence à vérifier : MIT annoncée, pas de fichier LICENSE ; 1 micro-interaction) | à valider |
| Grid Layout Transitions with GSAP Flip (Iqbal Muthahhary, Codrops) | `micro-grille-qui-se-range` (pas un doublon de `micro-carte-plein-ecran` ni de `micro-galerie-vers-fiche` : toute la grille se réarrange, aucune photo ne sort ; filtre par catégorie ajouté ; réécrite sans GSAP ni Flip, une seule échelle par photo ; 0,45 s au lieu de 0,8 à 1,3 s ; variante flou et luminosité écartée ; MIT ; 1 micro-interaction) | à valider |
| Image Stack Entrance Animations (deadrabbbbit, Codrops) | `intro-pile-de-photos` (variante 3 sur 3 ; pas un doublon de `signature-carrousel-3d` : intro jouée une fois au chargement, à plat, sans scroll ; rotation infinie et retournements au hasard écartés (boucles), flou du titre remplacé par un fondu ; réécrite sans GSAP ; MIT ; 1 effet signature, 0 épinglage, 0 écran captif, à confirmer) | à valider |
| Grid Item Reveal on Hover (Manoela Ilic, Codrops) | `micro-sommaire-photos` (pas un doublon de `menu-jeu` : sommaire posé dans la page, 3 photos par entrée découvertes chacune par un bord au lieu d'un aperçu en fondu ; ni des recettes de galerie, qui partent d'un clic ; clip-path remplacé par un volet et une contre-translation, sans GSAP ; flash `brightness`, vidéo de fond et couleurs de fond écartés ; 0,45 s au lieu de 0,95 s ; focus clavier et rangée tactile ajoutés ; MIT ; 1 micro-interaction) | à valider |
| Scrubbed Bento Gallery (GreenSock, CodePen) | `signature-bento-qui-s-ouvre` (pas un doublon de `signature-image-qui-s-ouvre` : une mosaïque de 7 photos dont le cœur remplit l'écran et les bords s'écartent ; réécrite sans Flip, une échelle sur la grille posée à sa taille finale + glissement des cases ; pen non lisible, 403, principe réécrit ; MIT ; 1 effet signature, 1 épinglage, 1,5 écran captif) | à valider |
| Scroll-Driven Polaroid Animation (Tom Miller, CodePen) | `signature-polaroids-empiles` (pas un doublon de `intro-pile-de-photos` : pile formée au scroll, réversible, n'importe où dans la page, sans couronne ; pen non lisible, 403, principe réécrit ; MIT ; 1 effet signature, 0 épinglage, 0 écran captif) | à valider |
| GSAP EaseReverse Clip Menu (Manoela Ilic, Codrops) | `micro-menu-rideau` (pas un doublon de `menu-jeu` : rien n'est sélectionné, c'est le passage page → menu qui compte, rideau + photos de la page qui s'écartent, fermeture par le même chemin avec la courbe dans le sens du trajet, interruptible sans saut ; clip-path remplacé par un volet et une contre-translation ; elastic, vidéo de fond et rotations de 30° écartés ; 0,45 s au lieu d'1,1 s ; réécrite sans GSAP ; MIT ; 1 micro-interaction) | à valider |
| Interactive Tab System with GSAP (Osmo, CodePen) | `micro-onglets` (aucun onglet dans le catalogue ; pas un doublon de `micro-grille-qui-se-range` : un contenu entier remplace l'autre au lieu d'une grille qui se réarrange ; pen non lisible, 403, principe réécrit ; sans GSAP ; rôles tablist/tab/tabpanel, flèches, Début et Fin ; MIT ; 1 micro-interaction) | à valider |
| Height 0 to auto (GreenSock, CodePen) | `micro-accordeon` (aucun accordéon dans le catalogue ; pas un doublon de `micro-onglets` : réponses qui s'ouvrent sur place et poussent la suite ; hauteur non animée : FLIP, la mise en page change d'un coup au clic puis les questions du dessous glissent en transform, réponse en fondu ; grid-template-rows et interpolate-size écartés (mise en page) ; pen non lisible, 403, principe réécrit ; sans GSAP ; boutons aria-expanded/aria-controls ; MIT ; 1 micro-interaction) | à valider |
| Page Transitions in Astro with Barba.js & GSAP (Iqbal Muthahhary, Codrops) | `transition-page-rideau` (aucune transition entre pages dans le catalogue ; exemple 4 sur 6 repris : bande à la hauteur du titre puis plein écran avec le nom de la page, repli vers le haut à l'arrivée ; Astro et Barba remplacés par un vrai lien et un voile qui attend sur la page suivante (`sessionStorage`) ; clip-path remplacé par une échelle, elastic écarté, sans GSAP ni plugins ; 1 s par étape ramenée à 0,55 s par trajet ; licence à vérifier : aucun fichier LICENSE ; 1 micro-interaction, durée à confirmer) | à valider |
| Interlude: Custom Page Transitions in Astro (Manoela Ilic, Codrops) | `transition-page-pile` (pas un doublon de `transition-page-rideau` : la page elle-même recule à 0,9 et s'assombrit, une feuille monte par-dessus, fondu à l'arrivée, sans titre ; transition `stack` sur 21 ; `curtain`, `wipe`, `columns` écartées comme doublons du rideau, clip-path, copies figées et WebGL écartés ; Astro remplacé par un vrai lien + `sessionStorage` ; sans GSAP ; 1,4 s ramenées à 0,6 s ; MIT ; 1 micro-interaction, durée à confirmer ; ne pas cumuler avec le rideau) | à valider |
| Isle Thorne Collective, template Astro (Manoela Ilic, Codrops) | `micro-rangee-a-lancer` (rangées de photos de l'accueil ; pas un doublon de `signature-carrousel-3d` : à plat, sans fin, bouge sous la main et non au scroll ; transitions entre pages écartées, doublons de `transition-page-pile` et `transition-page-rideau` ; réécrite sans Astro, Embla ni GSAP, sans copie des photos ; boutons et focus ajoutés ; élan de 0,45 s ; MIT ; 1 micro-interaction, 0 épinglage, 0 écran captif) | à valider |
| Gallery to Overlay Transition (Osmo, CodePen) | aucune : doublon de `micro-galerie-vers-fiche` (même mouvement d'après la note du CSV : une vignette s'ouvre en fiche superposée, sans changer de page ; le panneau posé sur la page est déjà dans `micro-panneau-lateral` ; pen non lisible, 403, à rouvrir si le pen montre autre chose) | abandonnée |
| From Product to Cart: guiding animations (Andrea Biason, Codrops) | `micro-ajout-panier` (aucun ajout au panier dans le catalogue ; vol en courbe du produit vers le panier et effacement des autres repris ; traînée de 6 photos, rebond `elastic`, tiroir de 2,2 s et boutons + / − écartés ; réécrite sans GSAP, 0,45 s au lieu de 1,8 à 2,4 s ; annonce `aria-live`, clavier et mouvement réduit ajoutés ; bouteilles dessinées en SVG ; MIT ; 1 micro-interaction, 0 épinglage, 0 écran captif) | à valider |
| On-Scroll 3D Stack Motion (Manoela Ilic, Codrops) | `signature-cartes-en-profondeur` (pas un doublon de `signature-carrousel-3d`, `signature-polaroids-empiles` ni `scroll-sections-empilees` : le paquet avance en profondeur vers le lecteur et le dépasse ; variante 1 sur 3 ; tours complets, `filter: brightness`, intro en grille et Lenis écartés ; carte qui se redresse de face et épinglage ajoutés pour lire les noms ; MIT ; 1 effet signature, 1 épinglage, 1,5 écran captif) | à valider |
| Scroll-Scrubbed Object Handoff (Meng To) | `signature-grappe-au-verre` (pas un doublon de `scroll-element-voyageur` : l'objet se défait en 19 pièces qui composent l'objet suivant, au lieu d'une photo qui change de case ; Three.js, mains et bourse détourées, shaders et intro écartés ; dessins SVG et CSS ; MIT ; 1 effet signature, 1 épinglage, 1,5 écran captif) | à valider |
| On-Scroll SVG Mask Transitions (Hiroki Watanabe, Codrops) | `signature-persienne` (pas un doublon de `signature-trou-de-serrure`, `transition-page-rideau` ni `scroll-sections-empilees` : une photo en remplace une autre sur place, lame par lame, au scroll ; variante 1 sur 4 ; masque SVG remplacé par des volets et une contre-translation ; lames verticales, grilles de carrés, clip-path des textes, barre de progression et Lenis écartés ; 4 écrans captifs ramenés à 2 ; MIT ; 1 effet signature, 1 épinglage, 2 écrans captifs) | à valider |
| Pinned image mask reveal on scroll (gridmorphic, CodePen) | aucune : doublon de `signature-trou-de-serrure` (même mouvement d'après le titre et la note du CSV : photo épinglée découverte par un masque qui s'ouvre au scroll ; la forme du trou y est déjà libre ; pen non lisible, 403, à rouvrir si le pen montre autre chose) | abandonnée |
