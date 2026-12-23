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

## Voir les rendus

GitHub Pages sert le dépôt : https://skankhunt42-juice.github.io/uxd/ (galerie : `/motion/`). Chaque push met le site à jour en une ou deux minutes, sans token.

## Valider une recette

1. Ouvrir la galerie https://skankhunt42-juice.github.io/uxd/motion/ (ou l'artifact « Bibliothèque motion UX.D »).
2. Dans une session, écrire par exemple : « Je valide menu-jeu et micro-panneau-lateral ; refuse apparition-lignes-masquees parce que… ».
3. La session passe leur statut à **validée** (ou **refusée**, avec la raison) dans `motion/README.md`, puis pousse. Seules les recettes validées servent aux sites générés.

## Chantiers ouverts

| # | Chantier | Premier message à coller dans une nouvelle session | État |
|---|---|---|---|
| 1 | Valider les 7 premières recettes | « Je valide … ; je refuse … parce que … » | fait : les 7 validées par le propriétaire le 21.12.2026 |
| 2 | Écran UX « choix de chambre » façon garage de jeu | « Crée la recette `motion/ux-choix-chambre` : choix de chambre façon garage de jeu vidéo (gros aperçu, caractéristiques à côté, rangée de chambres en bas, états disponible / complet), d'après la ligne "Choix de chambre ou de chalet" de `references/patterns-ux.csv`. Même plan que les autres recettes, teste avec verifier et interactions, ajoute-la au catalogue, commite et pousse. » | fait : recette `motion/ux-choix-chambre`, validée par le propriétaire le 21.12.2026 |
| 3 | Traduire les démos du Drive | « /traduire-motion » (toutes, les meilleures d'abord) ou « /traduire-motion Navigation » | à faire : 55 démos |
| 4 | Veille programmée | Tourne seule chaque **lundi** à 6 h 47 (heure suisse) dans une session neuve ; « /veille » pour la lancer à la main. Elle analyse d'abord les nouvelles épingles de `references/pinterest.md`, puis Codrops. | en place. Sources corrigées le 21.12.2026 après une première veille à 0 trouvaille (sites protégés contre les robots) |
| 5 | Autres écrans UX arcade | Comme le n° 2, avec : menu principal arcade, barre de réservation, calendrier de disponibilités | fait le 22.12.2026 (branche `claude/youthful-bohr-pfvusi`) : `motion/ux-calendrier-dispo`, `motion/ux-barre-reservation` et `motion/ux-ecran-titre` (le menu principal arcade, traité en écran-titre pour ne pas doubler `menu-jeu`), validées par le propriétaire le 23.12.2026. À noter pour le manager : la branche `claude/exciting-dijkstra-soefwh` contient une autre `motion/ux-choix-chambre`, non validée ; celle de cette branche est validée |
| 6 | Fiches de références Location | « Lance le curateur sur les 10 meilleurs exemples Location du classeur Drive "UI et motion – exemples vérifiés" » | à faire |
| 7 | Nouvel essai complet : hôtel ou location fictive, vidéo pilotée par le scroll | « /generer-site briefs/essai-scroll-01.md tours=2 » | prêt (21.12.2026). Le DA regarde maintenant les photos sur planche (`scripts/planche.mjs`), les doutes de l'intégrateur repassent par le DA, et les vidéos sont visibles dans `references/videos/` (5 sur 23 téléchargeables). Coût estimé : 400 à 500k tokens |
| 8 | Génération d'images et de vidéos par IA | Higgsfield, Muse ou autre | plus tard |
| 9 | Analyser les épingles Pinterest | « Analyse les épingles de `references/pinterest.md` : pour chacune, télécharge la vidéo ou l'image hors du dépôt, fais une planche d'images avec ffmpeg, regarde-la, puis remplis le tableau « Analysées » (nom de l'effet, ce qui bouge, réalisable dans nos règles, recette prévue). Aucune image d'épingle dans le dépôt. Commite et pousse. » | à faire (14 épingles) ; la veille du lundi en traite aussi |

## Démos traduites

Tenue par `/traduire-motion`. Une ligne par démo de `references/motion-code.csv` ou `references/veille.md` traitée.

| Démo d'origine | Recette | État |
|---|---|---|
| Grid To Full Preview (clip-path) | `micro-carte-plein-ecran` (réécrite sans clip-path) | validée |
