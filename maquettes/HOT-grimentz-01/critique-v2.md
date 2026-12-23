# Critique de v2.html · HOT-grimentz-01

Date : 22.12.2026 · Grille : `design/grille.md` · Sources : fiche DA à jour, rapport du vérificateur v2, les 3 planches, 3 captures de détail (`ordinateur-06`, `qa/montage-mobile`, `qa/m390-cal`), le code de `v2.html`, et mes propres essais dans le navigateur à 1440 × 900, 390 × 844, 360 × 640 et 320 × 568.

## Note : 8/10 (v1 : 6,5) · aucun bloquant

La réservation fonctionne, le verre est entier sur mobile, et la page raconte et vend la même saison. **La maquette peut être montrée.** Elle ne monte pas plus haut pour trois raisons : une bande verdâtre au bas de la vidéo, une réservation bavarde sur téléphone, et des photos du jour en dessous de celles du soir.

## Bloquants : aucun

- **Erreur JS, débordement, scroll déplacé** : aucun (rapport du vérificateur ; ni erreur JS ni débordement dans mes essais).
- **Budget de motion** : 1 effet signature, 1 épinglage, 2,5 écrans captifs, 1 recette d'apparition, 3 micro-interactions. Rien n'a grossi depuis la v1. La barre d'état collante n'est ni animée ni captive.
- **Tokens** : les 3 ajouts (fondu, diviseur, axe du verre) sont dans la fiche.
- **Contenu inventé** : la saison d'ouverture est marquée « (exemple) », comme les prix et les disponibilités.
- **Réserver en plus de 3 écrans sur mobile** : bloquant réservé à la location, donc non appliqué à cet hôtel. Il serait frôlé sur petit écran (voir Parcours).

## Détail par critère

| Critère | v1 | v2 | Justification |
|---|---|---|---|
| **Idée** | 1,5 | **2/2** | La contradiction de saison a disparu : mélèzes, vendanges et calendrier disent tous l'automne (planche ordinateur 00, 01, 10), et la fermeture d'hiver renforce le propos. Réserve mineure : les chambres reviennent sur le fond du jour. |
| **Motion** | 1,5 | **1,5/2** | Le verre est entier sur mobile (`qa/montage-mobile`), un vrai gain. Mais le fondu ajouté laisse une bande vert olive au bas de l'image pendant les 2,5 écrans de la signature (`ordinateur-06`, vers y = 740). Un défaut en remplace un autre. |
| **Hiérarchie** | 1 | **1,5/1,5** | « La table » tient en un bloc : 915 px au lieu de 1 530, sans vide (planche ordinateur 07, mouvement réduit 05). Chaque section a une idée et un titre clair. |
| **Photo** | 1 | **1/1,5** | Inchangé. Le soir est tenu, le jour reste plus dur : jaune citron et bleu vif dans le hero, village très contrasté (planche ordinateur 00, 01). La DA a cherché 12 alternatives et garde ces photos : c'est un choix assumé, pas un oubli, mais l'écart se voit. |
| **Parcours** | 0,5 | **1/1,5** | Calendrier juste : 48 nuits libres sur 48 réservables, 151 périodes valides, message visible à 109 px du haut sur mobile. Le demi-point manquant est la longueur sur téléphone : 2,3 écrans à 390 × 844, mais 3,1 à 360 × 640, une hauteur proche de ce qui reste sous les barres du navigateur. |
| **Finition** | 1 | **1/1,5** | Bordures de champs, « (obligatoire) » et marges sont corrigés. Il reste le focus clavier caché sous la barre collante (9 jours sur 45 à 390 px) et la barre sur 3 lignes, contre 2 dans la fiche. |
| **Total** | **6,5** | **8/10** | |

## Mes 3 corrections de la v1

1. **Calendrier : réglé.** Départ possible le jour d'une nuit complète, plus de conversion silencieuse, 01.11.2027 accepté, nom fait d'espaces refusé. Vérifié jusqu'à l'envoi.
2. **Verre et sortie de la vidéo : réglé à moitié.** Le cadrage est réussi, et la règle « largeur / 455 » de la DA est meilleure que mon échelle fixe de 0,88. Le bord net a disparu, mais le fondu est trop long. **L'erreur vient de ma consigne** : j'avais demandé 160 px, sans vérifier que la vidéo s'assombrit déjà seule en bas.
3. **« La table » : réglé.**

## Poids des 5 défauts restants

1. **Début du fondu visible : le plus important.** Il touche l'image centrale du site, sur tous les écrans.
2. **Réservation plus longue sur petit écran : moyen.** Elle coûte le demi-point de Parcours.
3. **Focus clavier caché : moyen à léger.** Peu de visiteurs sont touchés, mais c'est un vrai défaut d'accès : 9 jours sur 45 à 390 px, et 27 à 320 px si l'on compte les jours coupés.
4. **Barre collante sur 3 lignes : léger.** Avec l'en-tête, elle occupe 168 px, soit 20 % d'un écran de 844 px et 26 % d'un écran de 640 px.
5. **Raccord du haut : négligeable.** L'écart est de 5 niveaux sur 255 au plus. Ne rien faire.

## Ce qu'il faut retirer (avant d'ajouter)

1. **96 px de fondu** au bas de la vidéo.
2. **Deux des trois consignes identiques** dans « Réserver » : « Choisissez l'arrivée, puis le départ » est dit dans l'introduction, dans la barre d'état et dans le récapitulatif.

## 3 corrections restantes, classées par gain

### 1. Raccourcir le fondu de sortie · Motion · gain estimé : +0,5

- `--fondu-sortie: min(var(--e-64), 8%)` au lieu de `min(var(--e-160), 20%)`.
- **Pourquoi** : l'image source s'assombrit seule sur ses 70 derniers pixels environ. Le fondu actuel commence plus haut, là où le halo est le plus clair, et mélange du jaune vif à du noir : d'où le vert.
- **Essayé** dans le navigateur à 1440 et à 390 px, sans modifier la maquette : la bande verte disparaît et le bord net ne revient pas. Le mouvement réduit reste à contrôler.
- Demande une ligne dans la fiche DA (token du fondu).

### 2. Alléger « Réserver » sur mobile · Parcours · gain estimé : +0,5

- Garder la consigne dans la barre d'état seulement, et n'afficher le récapitulatif qu'une fois les deux dates choisies, dans un espace déjà réservé ou sous le point touché, pour que la page ne saute pas.
- Ramener la barre à 2 lignes avec des messages courts, par exemple « Départ le 09.10 au plus tard (complet ensuite). ». À contrôler à 320 px.
- Réduire la légende à une phrase, et mettre « Chambre » et « Personnes » sur une même ligne si la largeur le permet.
- Objectif : moins de 3 écrans à 360 × 640.

### 3. Dégager le focus clavier · Finition · gain estimé : jusqu'à +0,5

- Sous 700 px : `scroll-margin-top` sur `.jour-btn`, égal à l'en-tête, plus la barre, plus 8 px (176 px aujourd'hui, à réduire si la barre passe à 2 lignes).
- **Essayé** : 0 jour caché ou coupé, à 390 comme à 320 px.

## Comparaison aux références

Toujours aucun site noté 5/5 ni aucune capture dans `references/`. Comme en v1, je compare avec 2 démos notées 5/5 de `references/motion-code.csv`, **sur leur description seulement** :

- **Scroll-Synced Video with Timed Cues** : ses textes sont calés sur des moments de la vidéo. Ici, ils se partagent la durée en parts égales, et les phrases 2 et 3 restent pleinement lisibles sur 0,3 écran chacune.
- **Consecutive Scroll Animations with One Element** : un même élément relie plusieurs sections. Ici, le verre reste enfermé dans la sienne, même si sa sortie est plus douce.

## La direction elle-même

- **Elle est bonne et a tenu deux tours sans changer.** Le geste de défiler est le sujet du site, et la signature imposée ne paraît pas plaquée.
- **Son plafond, ce sont les photos du jour** : 0,5 point, faute de meilleures images dans la médiathèque. Seules de nouvelles photos le lèveraient.
- Les autres points perdus relèvent de l'exécution et de réglages, dont le fondu que j'avais mal dosé.

## Recommandation

**À 8/10, la maquette peut être montrée, et la boucle s'arrête.** Les corrections 1 et 3 tiennent en quelques lignes de CSS déjà essayées : je conseille de les passer avant de la montrer, avec un simple passage du vérificateur.

## Pour `essais.md`

- **Ce qui a coincé** : le calendrier de la v1 affichait 8 nuits libres impossibles à réserver, sans que le vérificateur le voie, et deux consignes données sans mesure (le « cover » de la fiche, le fondu de 160 px du critique) ont abîmé la vidéo signature.
- **Leçon pour la suite** : essayer toute consigne chiffrée sur la vraie image, à 1440 et à 390 px, avant de l'écrire, et tester chaque date du calendrier plutôt qu'un seul parcours réussi.

## À ajouter à la grille (hors critères actuels)

- **Hauteur mobile réelle** : mesurer aussi le parcours à 360 × 640, pas seulement à 390 × 844.
