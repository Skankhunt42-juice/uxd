# Refonte · <nom de l'entreprise>

*Modèle pour refaire le site d'une entreprise qui existe déjà, à copier dans `briefs/<nom-court>.md`, puis : `/generer-site briefs/<nom-court>.md tours=2`.*
*Le code de la maquette commence par `REEL-` (par exemple `REEL-hotel-xyz-01`) : ses photos ne sont jamais commitées (le dépôt est public, et elles appartiennent au client).*

## 1. Le client (client réel)

- **Entreprise** (obligatoire) : *nom exact*
- **Site actuel** (obligatoire) : *https://…*
- **Secteur et lieu** : *hôtel, Champéry*
- **Ce que le site doit faire faire au visiteur** : *réserver une chambre*

## 2. Les photos

- **Pages du site actuel où prendre les photos** : *la page d'accueil, la galerie, les chambres…* (les adresses exactes aident)
- **Photos à ne pas prendre** : *photos de personnes reconnaissables, logos de partenaires…*
- **Médiathèque en complément** : non (par défaut) / oui

## 3. Ce qui ne va pas sur le site actuel

- *Trop de texte, réservation cachée, photos en vignettes…* (le directeur artistique le complète avec ses captures)

## 4. Ce qu'on attend

Les 5 points de `design/gout.md` : appels à l'action originaux, site fondu dans ses photos, vivant, peu d'interface, facile à prendre en main. La maquette doit être **nettement meilleure** que le site actuel, sinon elle est plafonnée à 5/10.

## 5. Règles propres à une refonte

- Bandeau visible en haut de page : « Concept de refonte non officiel, réalisé sans lien avec <entreprise>. » La page ne se fait pas passer pour le site du client.
- Aucun formulaire n'envoie quoi que ce soit ; aucun champ ne demande de paiement.
- Textes et chiffres repris du site actuel ; tout le reste marqué « exemple ».
- La maquette n'est jamais publiée : ni artifact, ni page dans le dépôt (il est public, et GitHub Pages le met en ligne ; `.gitignore` écarte les pages `REEL-`). Elle part au propriétaire en un seul fichier autonome, photos comprises : `node scripts/page-autonome.mjs maquettes/<code>/v<n>.html maquettes/<code>/apercu-v<n>.html`.

## 6. Liberté laissée à l'agent

- **Libre** : 3 directions, la meilleure retenue.
