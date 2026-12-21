---
version: alpha
name: VALAIS Location (chalets, hôtels, appartements)
description: Fiche de style pour les templates de location saisonnière, chalets, hôtels et hôtels boutique de montagne en Valais (Sion, Martigny, Verbier, Val de Bagnes, Zermatt). Écrite pour une IA qui code ou maquette le site.
colors:
  forest: "#1F3A2E"   # vert sapin : action principale, sections sombres
  linen: "#F5F1EA"    # lin : fond principal
  ink: "#1B1D1B"      # texte
  larch: "#7A4E2D"    # bois de mélèze : accents, prix
  glacier: "#2E4A5A"  # bleu glacier profond : liens, hiver
  slate: "#5E6B66"    # légendes, métadonnées
  snow: "#FBFAF7"     # cartes sur fond lin
  available: "#3E6B4A" # calendrier : libre
  booked: "#C9C2B6"   # calendrier : complet
typography:
  display: { fontFamily: Cormorant, fontSize: 5rem, fontWeight: 400, lineHeight: 1.0, letterSpacing: -0.015em }
  h2: { fontFamily: Cormorant, fontSize: 2.5rem, fontWeight: 500, lineHeight: 1.1 }
  body-md: { fontFamily: Inter, fontSize: 1rem, fontWeight: 400, lineHeight: 1.6 }
  label-caps: { fontFamily: Inter, fontSize: 0.75rem, fontWeight: 500, letterSpacing: 0.12em }
  price: { fontFamily: Inter, fontSize: 1.125rem, fontWeight: 600, fontFeature: "'tnum' 1" }
rounded:
  sm: 4px
  md: 12px
  pill: 999px
spacing:
  xs: 8px
  sm: 16px
  md: 32px
  lg: 64px
  xl: 120px
motion:
  reveal: { duration: 800ms, timingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }
  hover: { duration: 200ms, timingFunction: ease-out }
  panel: { duration: 450ms, timingFunction: "cubic-bezier(0.32, 0.72, 0, 1)" }
components:
  button-primary: { backgroundColor: "{colors.forest}", textColor: "{colors.linen}", rounded: "{rounded.pill}" }
  booking-bar: { backgroundColor: "rgba(245, 241, 234, 0.82)", textColor: "{colors.ink}", rounded: "{rounded.md}" }
  room-card: { backgroundColor: "{colors.snow}", textColor: "{colors.ink}", rounded: "{rounded.sm}" }
---

*Copie de « DESIGN.md – Location VALAIS » (Drive Agence, 14.12.2026), au format google-labs-code/design.md. Le bloc entre les deux lignes « --- » contient les jetons à lire tels quels.*

## Statut

Point de départ facultatif : le directeur artistique peut la suivre, la détourner ou l'ignorer, en le disant dans la fiche DA. Pour mémoire, la maquette L5 v5 s'en était écartée ainsi :

| Point | Fiche | L5 v5 |
|---|---|---|
| Polices | Cormorant + Inter | Newsreader + DM Sans |
| Rayons | 4, 12 et 999 px | 4, 6, 12, 14, 24 et 999 px |
| Hero | « L'interface reste immobile », barre de réservation sur la photo | Menu de jeu vidéo avec raccourcis clavier et points cliquables, sans barre de réservation |
| Couleur | 9 couleurs | 1 couleur en plus (thermal #8FB3B0) |

## Overview

Le calme d'un chalet au-dessus de la vallée : bois, pierre, lin, sapins, neige ou prairie selon la saison. Le site vend une sensation (se poser, respirer) puis rend la réservation évidente. Registre recherché : vert forêt et beige, serif fin, photos de montagne, prix en CHF, français d'abord.

Fluidité et légèreté avant tout. Le visiteur doit voir les disponibilités et le prix en deux clics, sur téléphone.

## Colors

- **Linen (#F5F1EA)** : fond par défaut. **Snow (#FBFAF7)** pour les cartes posées dessus.
- **Forest (#1F3A2E)** : seule couleur d'action (Réserver, Voir les disponibilités) et sections sombres (contraste 11:1).
- **Larch (#7A4E2D)** : prix, détails bois, petits accents.
- **Glacier (#2E4A5A)** : liens et variante hiver.
- Calendrier : **available** vert, **booked** gris lin barré, sélection en forest.

## Typography

Serif fin (Cormorant, ou Canela / Ogg en version payante) pour les titres, Inter pour le reste. Titres de hero courts, en deux lignes au plus. Chiffres tabulaires pour les prix et les dates. Prix « dès CHF 340.– / nuit », taxe de séjour indiquée.

## Layout

Accueil type : hero plein cadre avec barre de réservation → 3 arguments (vue, espaces, services) → chambres ou chalets en cartes → galerie → expériences autour (ski, randonnée, bisses, vignes) → avis → carte et accès → FAQ → pied de page. Pour plusieurs biens : liste à gauche et carte à droite (vue partagée), filtres en haut. Sur mobile, la barre de réservation devient un bouton fixe en bas d'écran.

## Elevation & Depth

Barre de réservation et panneaux en verre dépoli sur photo (flou 16 à 24 px, fond lin à 80 %). Ailleurs, pas d'ombre ou une ombre très douce. Profondeur par la photo (premier plan de sapins, brume) et la parallaxe légère.

## Shapes

Coins légèrement arrondis (4 px images, 12 px panneaux), boutons en pilule. Une photo en arche ou en fenêtre par page au plus.

## Motion & Micro-interaction

- Hero : vidéo ou photo qui vit doucement (nuages, neige légère, fenêtres du chalet qui s'allument au crépuscule). L'interface reste immobile.
- Phrase avec image glissée entre les mots (« Respirez [photo] et vivez »), puis l'image s'ouvre en plein écran au scroll.
- Galerie : vignette qui s'ouvre en panneau (Flip), photos qui se rangent en mosaïque au scroll.
- Calendrier : sélection de la plage de dates avec remplissage animé, prix total qui se met à jour en douceur.
- Choix de chambre : cartes verticales qui se déploient en fiche (modèle Valora Heights).
- Neige ou brume en WebGL seulement en option, jamais au premier affichage sur mobile.
- prefers-reduced-motion respecté ; LCP sous 2,5 s ; vidéo de hero sous 4 Mo avec image d'attente.

Ces effets sont un menu, pas une liste à cumuler : la fiche DA en choisit un comme signature (voir `design/regles-motion.md`).

## Voice & Content Strategy

Français, allemand, anglais (souvent aussi italien pour Zermatt / Saas). Ton chaleureux et précis : distances (« 5 min à pied de la télécabine »), altitudes, équipements (sauna, cheminée, ski-room, borne de recharge), conditions d'annulation claires. Avis clients avec prénom et pays, marqués « exemple » tant qu'ils sont fictifs.

## Components

- **Barre de réservation** : dates d'arrivée et de départ, adultes / enfants, code promo, bouton. Reliée au moteur de l'hôtel ou au calendrier (iCal Airbnb / Booking) pour les chalets.
- **Calendrier** : deux mois côte à côte (desktop), un mois (mobile), prix par nuit visibles, séjour minimum indiqué.
- **Carte de chambre / de chalet** : photo, nom, surface, couchages, 3 équipements, prix dès, bouton.
- **Fiche** : galerie, description, plan (option 3D), équipements en icônes, carte, disponibilités, avis.
- **Galerie** : par pièce (séjour, chambres, spa, extérieur), plein écran au clic, glisser au doigt.
- **Carte et accès** : carte de la station avec pistes, gare, télécabines.
- **Expériences** : cartes saisonnières (hiver / été).

## Do's and Don'ts

- Faire : disponibilités et prix visibles tôt, réservation possible sur mobile en moins de 3 écrans.
- Faire : photos réelles, lumière naturelle, présence humaine discrète.
- Ne pas faire : couleurs vives de plateforme (rouge Airbnb, bleu Booking), pop-ups d'inscription, préchargeur long, carrousel automatique en hero.
- Ne pas faire : WebGL lourd sur la page de réservation.

## Références

Drive « Agence » > 02 – Inspirations > UI > Récolte par domaine. Notés 5/5 (Dribbble) : VELIN (27703043), Alpine Hotel Felsblick (27382597), Valora Heights (25931965, 25835263), Tamarack Resort (27668221), « Open your eyes » (25459315), W-40 Alpine Living (27659062), Chalet Matterhornblick (25727363), Serac (27936299), ÉLAN (27833882), Nature's perfect hideaways (27389159), Under the Lights (27966387). Code : Codrops ImageExpansionTypography, StickySections, Grid Layout Transitions, Gallery to Overlay (Osmo), ScrollTrigger Image Zoom (GSAP), skill Render Depth Snow (Meng To).

À passer au curateur : ces notes ont été données sur des vignettes, pas sur l'animation complète.
