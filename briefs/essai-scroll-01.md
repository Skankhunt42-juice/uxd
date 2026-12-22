# Direction artistique · Essai scroll 01

*Rédigé le 21.12.2026 par le manager, à la demande du propriétaire. À lancer avec : `/generer-site briefs/essai-scroll-01.md tours=2`.*

## 1. Le client

- **Secteur** (obligatoire) : hôtel **ou** location saisonnière (chalet, appartements). Au choix du directeur artistique.
- **Lieu** (obligatoire) : un village de montagne du Valais, au choix du directeur artistique.
- **Nom du client fictif** : à inventer. Le client est entièrement fictif : aucun nom, logo ou façade d'un établissement réel, aucune photo où l'on en reconnaît un.
- **Ce qu'il vend, en une phrase** : libre.
- **Pour qui** : libre.
- **Ce que le site doit faire faire au visiteur** : réserver un séjour.

## 2. L'idée

- **L'idée en une phrase** (obligatoire) : libre, mais elle doit justifier l'effet signature ci-dessous (ce que le visiteur découvre en faisant défiler).
- **Trois mots pour l'ambiance** : libre.
- **Ce que le site ne doit surtout pas évoquer** : un site de réservation générique, une station de ski bondée.

## 3. L'effet signature (imposé)

- **Effet** : une vidéo pilotée par le scroll (*scroll-scrubbed video*), avec la recette validée `motion/signature-video-scroll` : la vidéo avance image par image quand on fait défiler, et le texte change à chaque étape.
- **Longueur** : 2,5 écrans captifs (réglage par défaut de la recette), dans le budget de 3 écrans.
- **Vidéo** : à choisir parmi les vidéos marquées « téléchargeable » de `references/videos/README.md` (regarder les planches). Si aucune ne porte l'idée, le dire dans la fiche DA plutôt que de forcer.
- **Où dans la page** : libre (tout en haut, ou juste après l'accueil).

Le reste du budget (deuxième épinglage éventuel, apparition, micro-interactions) est libre, en citant les recettes de `motion/`.

## 4. Références

- `motion/signature-video-scroll/demo.html` : la recette, à voir aussi sur https://skankhunt42-juice.github.io/uxd/motion/ ; on prend le principe et le réglage ; on ne prend pas le fond blanc ni les textes, propres à la démo.

## 5. Style

- **Couleurs**, **typo**, **formes** : libres.

## 6. Photos

- Regarder les photos candidates sur une planche avant de choisir (voir l'agent directeur artistique).
- **À éviter** : personnes face caméra, enseignes lisibles.

## 7. Contenu de la page

- **Sections attendues** : libres, avec au moins l'hébergement (chambres ou logements), le lieu, et la réservation.
- **Fonctions** : libres. Si la page a un menu ou un panneau, `npm run interactions` en plus du vérificateur.
- **Textes ou chiffres déjà connus** : aucun. Tout prix, avis ou label est un « exemple ».

## 8. Interdits

- Aucun recalage automatique du scroll.
- Pas plus de 3 écrans captifs au total.

## 9. Liberté laissée à l'agent

- **Libre** : l'agent propose 3 directions, retient la meilleure. Les 3 gardent la signature imposée (section 3) ; elles diffèrent par l'idée, le secteur, le lieu ou la vidéo.
