# Fiche DA · L'Adret, hôtel · Ovronnaz (client fictif)

## L'idée (une phrase)
Quand la plaine du Rhône est sous le brouillard, l'adret d'Ovronnaz est au soleil : on monte pour en sortir.

## L'effet signature (un seul)
« La percée », dans le hero. On arrive dans le brouillard de la plaine, avec le titre « En bas, le brouillard. » et le texte fixe « Plaine du Rhône, env. 500 m ». Pendant le scroll, la photo de brouillard descend (translateY 0 → 12 %) et s'efface (opacité 1 → 0). Au même moment, l'hôtel au soleil apparaît (opacité 0 → 1, scale 1,08 → 1). Le titre devient « En haut, L'Adret. » avec « Ovronnaz, 1'350 m » (altitude à vérifier). La barre de réservation apparaît à la fin.
- Section épinglée, défilement lié au scroll (`scrub: true`, sans retard, sans recalage), **1,5 écran captif** sur ordinateur et **1 écran** sur mobile.
- Mouvement réduit : aucun épinglage. Une bande de brouillard (40 vh) est posée au-dessus du hero au soleil, sans animation.

## Les sections, dans l'ordre
1. **En-tête fixe** : logo, liens (Chambres, Bains, Table, Accès), FR/DE/EN, bouton « Réserver ». Fond Adret plein, toujours le même. Interaction : aucune (bouton : micro 1).
2. **Hero, « La percée »** : de la plaine grise au soleil de l'adret. Interaction : la signature. Barre de réservation (dates, personnes, « Voir les disponibilités », « dès CHF 240.– / nuit, exemple »).
3. **Au soleil, au-dessus** : 3 phrases (chambres au sud, bains d'Ovronnaz voisins, plaine à 25 min, exemple) et la vue d'en haut. Interaction : aucune.
4. **Chambres** : trois chambres au sud (« Sud », « Sud balcon », « Sous le toit »), avec surface, couchages et prix dès (exemple). Interaction : micro 2 (carte), le clic ouvre la réservation sur cette chambre.
5. **Les bains** : l'eau chaude, la tête au soleil. Interaction : aucune.
6. **La table** : une carte courte avec les vins de Leytron et Chamoson, 3 plats avec prix (exemple). Interaction : aucune.
7. **L'été aussi** : au frais au-dessus de la plaine, avec les sentiers et les alpages. Interaction : aucune.
8. **Accès** : « 25 min depuis la plaine, et on change de ciel ». 4 repères chiffrés (à vérifier). Interaction : aucune.
9. **Pied de page** : adresse fictive, contact, langues, crédits photos (obligatoires pour les WM, CC BY-SA), « Maquette, client fictif ».
- **Panneau de réservation**, ouvert par tout bouton « Réserver » : dates, personnes, chambre, total. Sur mobile, un bouton fixe en bas « Réserver · dès CHF 240.– ». Interaction : micro 3.

## Budget de motion
- **Épinglages** : 1 (hero). **Écrans captifs** : 1,5 sur 3.
- **Recette d'apparition (unique)** : montée de 24 px et fondu, 800 ms, `--ease-out`, une seule fois, à 85 % de la hauteur de l'écran, décalage de 80 ms entre éléments (3 au plus).
- **Micro-interactions (3)** :
  1. Bouton : survol et focus, voile Mélèze en opacité, 240 ms.
  2. Carte chambre : l'image passe en scale 1,03, 400 ms. Le toucher ouvre la réservation directement.
  3. Panneau de réservation : translateX 100 % → 0 (translateY sur mobile), 450 ms, `--ease-panel`.

## Tokens (liste fermée)
- **Couleurs** :
  - Adret `#F4EEE3` : fond.
  - Neige `#FBF9F4` : cartes, panneau.
  - Brume `#DADDDC` : fond secondaire, jours complets. Texte en Ardoise seulement.
  - Ardoise `#1E2A30` : texte, action, sections sombres, sélection.
  - Pierre `#5C6468` : légendes, sur Adret et Neige seulement.
  - Mélèze `#8A5420` : prix, accents, survol.
  - Voile photo : Ardoise à 45 %.
- **Polices** : Instrument Serif 400 et italique (titres) ; Manrope 400, 500, 600 (texte, chiffres en `tabular-nums`).
- **Échelle typo** :
  - display `clamp(3rem, 7vw, 6.5rem)`, interligne 0,95, -0,02 em
  - h2 `clamp(2rem, 4vw, 3.25rem)`, 1,05
  - h3 1,5rem serif, 1,15
  - corps 1,0625rem, 1,6
  - petit 0,875rem, 1,5
  - label 0,75rem Manrope 600, capitales, +0,14 em
  - prix 1,125rem Manrope 600
- **Rayons** : 0 (photos), 4 px (cartes, champs, panneau), 999 px (boutons).
- **Espacements** : 8, 16, 24, 40, 64, 104, 160 px. Sections à 104 px (64 px sur mobile). Grille de 12 colonnes, gouttière 24 px, marges de 40 px (16 px sur mobile), largeur max 1'320 px.
- **Durées** : 240 ms (bouton), 400 ms (carte), 450 ms (panneau), 800 ms (apparition). La signature n'a pas de durée : elle suit le scroll.
- **Courbes** : `--ease-out: cubic-bezier(0.22, 1, 0.36, 1)` ; `--ease-panel: cubic-bezier(0.32, 0.72, 0, 1)` ; `linear` pour la signature.

## Photos (10, une seule fois chacune)
| Place | Fichier |
|---|---|
| Hero, couche « en bas » | `TER-04_sion_plaine-brouillard-hiver_WM-52812804.jpg` |
| Hero, couche « en haut » | `LOC-04_ambiance_hotel-montagne-panorama_PX-30151209.jpg` (si elle n'est pas au soleil : `LOC-05_ambiance_skieur-sommet-nuages_PX-20585288.jpg`) |
| Au soleil, au-dessus | `TER-05_valais-central_hiver-vallee-rhone-aube-rose_WM-96745430.jpg` |
| Chambre « Sud » | `LOC-03_ambiance_chambre-baie-vitree_PX-30835932.jpg` |
| Chambre « Sud balcon » | `LOC-03_ambiance_ombres-fenetre-lit_PX-33312314.jpg` |
| Chambre « Sous le toit » | `LOC-03_ambiance_chambre-bois-fenetre_PX-30070551.jpg` |
| Les bains | `LOC-04_ambiance_piscine-exterieure-vue-hiver_PX-41691113.jpg` |
| La table | `VIT-05_valais_raclette-feu-de-bois_WM-106505865.jpg` |
| L'été aussi | `LOC-05_ambiance_sentier-prairie-sommets_PX-37220632.jpg` |
| Accès | `TER-03_ovronnaz_station-village_WM-6402704.jpg` |

Aucun filtre CSS. Les légendes disent ce que montre la photo, pas « vue de l'hôtel ».

## Ce qu'on ne fera pas (et pourquoi)
- **Compteur d'altitude animé (500 → 1'350 m)** : il doublerait la percée et rappelle les compteurs de L5. Les altitudes restent du texte fixe.
- **Image entre les mots** : c'était la signature de L5, et ce serait une deuxième signature.
- **Brume ou neige en WebGL, particules** : deuxième effet, trop lourd sur mobile.
- **Fiche Location** : on s'en écarte volontairement. Pas de vert forêt (Ardoise et Mélèze, pour que le contraste vienne de la lumière). Instrument Serif et Manrope à la place de Cormorant et Inter. Pas de verre dépoli.
- **Avis clients** : aucun n'est réel, on n'en invente pas, même marqués « exemple ».
- **Onglets de saisons, carrousel, galerie plein écran** : l'été tient en une section, et il n'y a pas de place pour une 4e micro-interaction.
- **En-tête qui change au scroll, seconde section épinglée, vidéo** : hors budget, ou inutiles à l'idée.
