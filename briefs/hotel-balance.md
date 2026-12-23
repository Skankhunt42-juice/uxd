# Refonte · Hôtel Balance (Les Granges, Salvan)

*Rédigé le 23.12.2026 par le manager, à la demande du propriétaire. Exercice éducatif : la maquette ne sera jamais publiée. À lancer avec : `/generer-site briefs/hotel-balance.md tours=2`. Code de la maquette : `REEL-hotel-balance-01`.*

## Consignes pour la session qui lance la chaîne

- **Effort maximal** : le propriétaire demande un double effort pour innover. Lance chaque agent (directeur artistique, intégrateur, vérificateur, critique) avec l'effort `max`.
- **Le temps est court (environ une heure)** : commite et pousse après chaque étape (fiche DA, chaque version, chaque critique), pas seulement à la fin.
- **Photos** : avant le directeur artistique, télécharge les photos choisies par le manager (la liste et leur contenu sont plus bas) :

```bash
node scripts/photos-site.mjs maquettes/REEL-hotel-balance-01/img \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/100-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/150-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/201-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/301-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/350-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/400-hotel-balance_cr.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/500-balance_26.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/600-balance_30.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/750-hotel-balance.jpg \
  https://www.veggie-hotels.com/files/hotels/0/12/detailinfo/900-hotel-balance.jpg \
  https://hotel-balance.ch/wp-content/uploads/2020/04/20200410_162908-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2026/06/balance-h-6-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2024/05/Hotel-Sommer-8_2013-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2023/05/IMG_0446-scaled-e1782643749995.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2021/03/hotel-balance-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2023/11/IMG_1186-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2024/01/IMG_3649-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2020/12/20201202_094824-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2020/12/IMG_4036-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2020/12/20200306_075601-scaled.jpg \
  https://hotel-balance.ch/wp-content/uploads/2024/10/Kaltbadenschneelaax.jpg \
  https://hotel-balance.ch/wp-content/uploads/2023/05/IMG_4691-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2022/03/sortie-du-corps.png \
  https://hotel-balance.ch/wp-content/uploads/2018/12/maddy-gray-e1696342068908.jpg \
  https://hotel-balance.ch/wp-content/uploads/2022/03/Patrizia.jpg \
  https://hotel-balance.ch/wp-content/uploads/2019/03/tapashi.jpg \
  https://hotel-balance.ch/wp-content/uploads/2024/10/Dance_fomeretreats.jpg \
  https://hotel-balance.ch/wp-content/uploads/2025/11/Mel4-copia-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_1403-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_1442-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_3356-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_1579-scaled-e1696592112514.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_9291-2-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_1370-scaled.jpeg \
  https://hotel-balance.ch/wp-content/uploads/2023/10/IMG_1392-2-copie-scaled-e1782561643802.jpeg
```

  Le script écarte les photos de moins de 1000 px (deux de VeggieHotels) : les fichiers s'appellent `client-01.jpg` à `client-33.jpg`, dans l'ordre du tableau. Ce dossier n'est jamais commité. Le site de l'hôtel et Google ne donnent rien de mieux : le manager a trié les 532 images de la médiathèque du site et la fiche VeggieHotels de l'hôtel ; Google refuse les robots.
- **Livrer** : rien n'est publié, ni en artifact, ni dans le dépôt (il est public, et GitHub Pages le met en ligne ; `.gitignore` écarte les pages `REEL-`). La dernière version part au propriétaire en un seul fichier autonome, photos comprises : `node scripts/page-autonome.mjs maquettes/REEL-hotel-balance-01/v<n>.html maquettes/REEL-hotel-balance-01/apercu-v<n>.html`.

## 1. Le client (client réel)

- **Entreprise** : Hôtel Balance, Chemin du Dailley 3, 1922 Les Granges (Salvan), Valais. Tél. +41 27 761 15 22, info@hotel-balance.ch, WhatsApp.
- **Site actuel** : https://hotel-balance.ch/fr/ (pages : `/chambres/`, `/a-propos-de-nous/restaurant/`, `/massage/`, `/calendrier/`, `/contact/`).
- **Ce qu'il est** (ses mots) : « bien plus qu'un hôtel : un lieu où l'on vient ralentir, respirer et retrouver l'essentiel ». Bâtiment de 1891, accueil depuis 1984. Pionnier de l'hôtellerie bio et végétarienne en Suisse : cuisine 100 % bio et végétarienne en buffet (Demeter autant que possible ; vegan, sans gluten, cru sur demande), demi-pension incluse, ouverte aussi aux non-résidents sur réservation. Piscine naturelle (biotope), sauna, soins et massages, sentiers de randonnée, retraites de yoga et de méditation organisées par des intervenants tout au long de l'année. « Le luxe ne se mesure pas à l'excès, mais au silence d'une forêt. » « Là où l'équilibre est une manière de vivre. »
- **Chambres** : suite, doubles, chambre supérieure, honeymoon, individuelles, chambre familiale, appartement. Aucun prix publié : tout prix est un « exemple ».
- **Ce que le site doit faire faire au visiteur** : **écrire ou appeler l'hôtel** pour réserver. L'hôtel ne prend aucune réservation en ligne (« Il n'est pas possible de réserver via notre site internet ») : l'appel à l'action est un message (e-mail, WhatsApp) ou un appel, pas un moteur de réservation. C'est l'occasion d'un appel à l'action original.
- **Deuxième action** : voir les prochaines retraites (calendrier des stages).

## 2. Les photos

| Fichier | Ce qu'on y voit |
|---|---|
| client-01.jpg | Vue aérienne : le hameau des Granges, l'hôtel, la vallée du Rhône et les sommets (été) (VeggieHotels) |
| client-02.jpg | L'hôtel au bord de la piscine naturelle, iris jaunes, ponton (été) (VeggieHotels) |
| client-03.jpg | La verrière : baie vitrée sur les sommets enneigés, mur de pierre, parquet (VeggieHotels) |
| client-04.jpg | Une suite : poutres, tapis, grandes fenêtres (VeggieHotels) |
| client-05.jpg | Le buffet bio en gros plan (VeggieHotels) |
| client-06.jpg | La salle à manger dressée (VeggieHotels) |
| client-07.jpg | Roses rouges au premier plan, montagnes, ciel d'été (VeggieHotels) |
| client-08.jpg | La piscine naturelle sous la neige, soleil à travers les branches (VeggieHotels) |
| client-09.jpg | L'hôtel reflété dans la piscine naturelle, printemps, sommets enneigés |
| client-10.jpg | Le ponton de bois sur la piscine naturelle, été |
| client-11.jpg | Coquelicots au premier plan, l'hôtel et la vallée, été |
| client-12.jpg | Piscine naturelle et toits, la vallée du Rhône en contrebas |
| client-13.jpg | Piscine naturelle, reflet, feuillage d'automne |
| client-14.jpg | La nuit : arbre doré éclairé, façade illuminée, ciel bleu nuit |
| client-15.jpg | Jardin sous la neige, ciel bleu profond |
| client-16.jpg | Piscine naturelle enneigée, soleil à travers un arbre |
| client-17.jpg | La vallée enneigée encadrée par les branches |
| client-18.jpg | Le hameau sous la neige, lumière du matin |
| client-19.jpg | Forêt sous la neige, brume |
| client-20.jpg | Soleil rasant sur les toits de l'hôtel |
| client-21.jpg | Silhouette devant une baie vitrée, au-dessus d'une mer de nuages |
| client-22.jpg | Verrière ouverte sur les montagnes, coussins de méditation |
| client-23.jpg | Mains dans l'eau d'un torrent |
| client-24.jpg | Groupe en silhouette face au coucher de soleil |
| client-25.jpg | Mains levées dans la nuit |
| client-26.jpg | Racines dans la forêt |
| client-27.jpg | La salle de yoga : bois clair, grande baie sur la vallée |
| client-28.jpg | La salle à manger le soir, lampes allumées |
| client-29.jpg | Bouteilles devant la fenêtre, arrière-plan flou |
| client-30.jpg | Bouchées végétariennes sur ardoise |
| client-31.jpg | Le buffet bio |
| client-32.jpg | Chambre : la fenêtre ouverte sur la montagne |
| client-33.jpg | Chambre : lit et lavabo, bois et couverture verte |
| client-34.jpg | L'hôtel derrière la piscine naturelle, nepeta violette au premier plan, format portrait (fournie par le propriétaire, ajoutée à la main) |

- Les meilleures : 01, 02, 03, 07, 08 (VeggieHotels, photos professionnelles), 34 (fournie par le propriétaire), puis 09, 10, 11, 14, 15, 21, 27. Les photos de chambres prises au téléphone (32, 33) sont faibles : préférer la suite 04.
- Saisons mélangées (printemps, été, automne, nuit, neige) : soit le fil de la page les assume (les saisons, la journée), soit le directeur artistique en retient une seule famille de lumière.
- **Médiathèque en complément** : oui, seulement pour une photo de paysage qui manque, et seulement si elle partage la lumière des photos du client.

## 3. Ce qui ne va pas sur le site actuel

- Une page d'accueil en texte long, sans photo forte au premier écran ; des vignettes de 150 px.
- Pages chambres et soins presque vides (titres seuls, ou des affiches de soins en images).
- Aucune façon claire de réserver : l'information « réserver par e-mail ou téléphone » est cachée dans la page Contact.
- Des affiches de stages (flyers) à la place de photos.

## 4. Ce qu'on attend

Les 5 points de `design/gout.md` : appels à l'action originaux, site fondu dans ses photos, vivant, peu d'interface, facile à prendre en main. Lisible, scroll confortable, original si possible. La maquette doit être **nettement meilleure** que le site actuel.

## 5. Règles propres à cette refonte

- Un bandeau visible en haut de page, fin mais lisible (il peut défiler avec la page) : « Concept de refonte non officiel, réalisé sans lien avec l'Hôtel Balance. » La page ne se fait pas passer pour le site de l'hôtel. (Corrigé par le manager : la première version de ce brief disait « mention discrète en pied de page », contraire au modèle.)
- Aucun formulaire n'envoie quoi que ce soit (le bouton e-mail ou WhatsApp peut ouvrir le lien réel, puisque rien n'est publié).
- Textes et chiffres repris du site actuel ; tout le reste marqué « exemple ».

## 6. Liberté laissée à l'agent

- **Libre** : 3 directions contrastées, la meilleure retenue.
