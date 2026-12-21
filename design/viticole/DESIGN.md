---
version: alpha
name: VALAIS Viticole
description: Fiche de style pour les templates de domaines viticoles valaisans (Sion, Martigny, coteaux du Rhône). Écrite pour une IA qui code ou maquette le site.
colors:
  ink: "#2A2622"          # schiste : textes et titres
  limestone: "#F4EEE4"    # pierre sèche : fond principal
  cornalin: "#6B1F2B"     # lie de Cornalin : action principale, accents
  vine: "#3E5A3A"         # feuille de vigne : liens, badges bio
  arvine-gold: "#8A6A2F"  # or de Petite Arvine : filets, médailles, grands titres seulement
  stone-grey: "#6E655B"   # légendes, métadonnées
  night: "#151311"        # sections sombres (cave, dégustation)
typography:
  display: { fontFamily: Cormorant Garamond, fontSize: 5.5rem, fontWeight: 300, lineHeight: 0.95, letterSpacing: -0.02em }
  h2: { fontFamily: Cormorant Garamond, fontSize: 2.75rem, fontWeight: 400, lineHeight: 1.05 }
  body-md: { fontFamily: Instrument Sans, fontSize: 1.0625rem, fontWeight: 400, lineHeight: 1.6 }
  label-caps: { fontFamily: Instrument Sans, fontSize: 0.75rem, fontWeight: 500, letterSpacing: 0.14em }
rounded:
  none: 0px
  sm: 2px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 128px
motion:
  reveal: { duration: 900ms, timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }
  hover: { duration: 250ms, timingFunction: ease-out }
  page: { duration: 700ms, timingFunction: "cubic-bezier(0.65, 0, 0.35, 1)" }
components:
  button-primary: { backgroundColor: "{colors.cornalin}", textColor: "{colors.limestone}", rounded: "{rounded.pill}" }
  button-secondary: { backgroundColor: transparent, textColor: "{colors.ink}", borderColor: "{colors.ink}", rounded: "{rounded.pill}" }
  wine-card: { backgroundColor: "{colors.limestone}", textColor: "{colors.ink}", rounded: "{rounded.none}" }
---

*Copie de « DESIGN.md – Viticole VALAIS » (Drive Agence, 14.12.2026), au format google-labs-code/design.md. Le bloc entre les deux lignes « --- » contient les jetons à lire tels quels.*

## Overview

Un domaine valaisan, pas un château bordelais. Le site doit sentir la pierre sèche des murs de terrasses, la pente au-dessus du Rhône, le soleil sec et les cépages autochtones (Petite Arvine, Cornalin, Humagne rouge, Amigne, Fendant/Chasselas, Syrah). Registre : éditorial, lumineux, calme. On montre le paysage et la bouteille ; le reste se tait.

Fluidité et légèreté d'abord. Un effet spectaculaire qui ralentit la page est un échec. Effets les mieux notés : lettres qui se rassemblent en titre, serif XXL sur fond sombre, bouteille qui pivote au scroll, carrousel de cuvées qui s'inclinent, photo ou vidéo plein cadre, carte du terroir. Ce sont des candidats à la signature : la fiche DA en choisit un.

## Colors

- **Limestone (#F4EEE4)** : fond par défaut, papier légèrement chaud. Jamais de blanc pur.
- **Ink (#2A2622)** : texte (contraste 13:1 sur limestone).
- **Cornalin (#6B1F2B)** : la seule couleur d'action (réserver une dégustation, ajouter au panier). Contraste 9,8:1.
- **Vine (#3E5A3A)** : liens, mentions bio ou biodynamie, carte des parcelles.
- **Arvine gold (#8A6A2F)** : filets, médailles, chiffres de millésime en très grand. Contraste 4,35:1 seulement : jamais pour du texte courant.
- **Night (#151311)** : sections cave et dégustation, en alternance avec limestone (une section sombre pour trois claires au plus).

## Typography

Serif fin à fort contraste pour les titres (Cormorant Garamond, ou Fraunces en variante), sans-serif sobre pour le texte (Instrument Sans ou Inter). Titres de hero en 5 à 8rem, italiques mêlées aux romains pour un mot clé. Les noms de cépages et de lieux-dits en petites capitales espacées (label-caps). Prix toujours en CHF, format « CHF 28.– ».

## Layout

Grille 12 colonnes, marges généreuses (xl en desktop). Pages longues en chapitres : Domaine → Vignes et terroir → Cuvées → Dégustation et visites → Boutique → Contact. Une idée par écran. Photos plein cadre ou en arche (une seule par page). Sur mobile, la bouteille passe au-dessus du texte, jamais à côté.

## Elevation & Depth

Pas d'ombres portées sur les cartes. La profondeur vient de la photo (parallaxe légère, 10 à 20 %), des superpositions bouteille/paysage et des sections sombres. Verre dépoli seulement pour une barre de réservation posée sur une photo.

## Shapes

Angles droits pour les images et les cartes. Arches (border-radius en haut seulement) pour une photo signature par page. Boutons en pilule. Filets fins (1 px, arvine-gold à 40 %).

## Motion & Micro-interaction

- Entrée de titre : lettres ou mots qui se rassemblent (SplitText, stagger 0,02 à 0,04 s, durée {motion.reveal}). Une seule fois par page.
- Révélations au scroll : fondu + translation de 24 px maximum. Texte qui passe du flou au net pour un manifeste.
- Bouteille : rotation ou changement de cuvée au scroll ; la bouteille peut accompagner le récit d'une section à l'autre (technique Flip « un seul élément »).
- Carte des parcelles : tracé SVG qui se dessine au scroll, parcelles qui se colorent au survol.
- Images : zoom lent au scroll (1 → 1,08), jamais de rebond.
- Respecter prefers-reduced-motion : tout s'affiche à l'état final, sans animation.
- Budget : LCP sous 2,5 s, pas de WebGL dans le premier écran, vidéo de hero sous 4 Mo avec image d'attente, scroll lissé (Lenis) optionnel et désactivé sur mobile.

Ces effets sont un menu, pas une liste à cumuler (voir `design/regles-motion.md`).

## Voice & Content Strategy

Français d'abord, puis allemand et anglais (sélecteur FR / DE / EN discret en haut à droite). Phrases courtes, concrètes : l'altitude, le sol (schiste, calcaire, gneiss), l'exposition, le nom de la famille. Pas de superlatifs vides. Mentions légales suisses, âge légal pour l'alcool (porte d'âge sobre, une fois par session).

## Components

- **Hero** : photo plein cadre des terrasses ou vidéo courte en boucle, titre serif XXL, un seul bouton.
- **Fiche cuvée** : bouteille détourée, millésime géant en filigrane, cépage, sol, altitude, garde, accords, prix CHF, ajout au panier avec la bouteille qui vole vers le panier.
- **Carte du terroir** : SVG des parcelles et lieux-dits, légende des cépages, lien vers chaque cuvée.
- **Réservation de dégustation** : choix de la formule (découverte, verticale, visite des vignes), date, nombre de personnes, langue, demande spéciale ; confirmation par e-mail.
- **Club / abonnement** : carte d'inscription courte (avantages cochés + e-mail) sur photo.
- **Points de vente** : carte + liste des cavistes et restaurants.
- **Événements** : vendanges, caves ouvertes, salons, avec date et inscription.

## Do's and Don'ts

- Faire : une couleur d'action, un effet marquant par page, des photos réelles du domaine, des prix en CHF.
- Faire : tester chaque animation sur un téléphone moyen.
- Ne pas faire : fond bordeaux + or partout (cliché « winery » des bases génériques, dont ui-ux-pro-max) ; le Valais est plus minéral et lumineux.
- Ne pas faire : préchargeur de plus de 2 s, carrousels automatiques, texte sur photo sans voile, pages surchargées.

## Références

Drive « Agence » > 02 – Inspirations > UI > Récolte par domaine. Notés 5/5 (Dribbble) : Weingut Lorenz (27876250), Ca'Marcanda (27176361), Wine Journey (24135962), VineWinner (26831415), Two Terroirs (27831460), Wine testing & pairing (27226785), Lazarev × Hedonism (27011251), Pošip Čara (23631511), Wine e-commerce interactions (6974205), Winery home tubik (22221464). Code : Codrops TextCharacterAnimations, OneElementScroll, ImageExpansionTypography, ScrollBlurTypography, StickySections, 3DCarousel, Grid To Full Preview ; CodePen « Scroll-Driven SVG Map » (Tom Miller).

À passer au curateur : ces notes ont été données sur des vignettes, pas sur l'animation complète.
