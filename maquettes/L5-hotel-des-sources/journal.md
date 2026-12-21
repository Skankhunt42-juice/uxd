# L5 · Hôtel des Sources (Location, Ovronnaz)

Repris de « Maquettes VALAIS – Synthèse des versions » (Drive Agence, 21.12.2026). Les fichiers v1 à v5 sont sur le Drive, dossier « Maquettes VALAIS (Claude) ».

| Version | Date | Demande | Ce qui a changé | Note |
|---|---|---|---|---|
| v1 | 19.12 | Première maquette « hôtel de montagne » | Hero à 3 points cliquables, photo entre les mots qui s'ouvre en plein écran, 6 chambres, 4 saisons, réservation en 3 étapes | 4,5/10 |
| v2 | 20.12 | Peaufiner avec les skills | Aperçus en verre, total du séjour par chambre, avis | – |
| v3 | 20.12 | « Bien mais pas wahou » : plus de profondeur, menu de jeu vidéo, saisons lentes, bains animés | Accueil en menu de jeu, blocs qui reculent, chambres en plein écran, saisons épinglées, eau qui monte | – |
| v4 | 20.12 | Une photo par usage, plats au survol dans le grand cadre | Doublons remplacés, cadre de la table qui change | – |
| v5 | 20.12 | Passe de finition par les skills | Durées raccourcies, contrastes, boucles en pause hors écran | 6/10 |

## Constat du 21.12.2026

De la v3 à la v5, chaque retour a ajouté un effet sans en retirer : 6 effets signature, 5 sections épinglées, un recalage automatique du scroll. Les passes de skills ont corrigé le détail (durées, contrastes), pas la direction. Prochaine étape : une fiche DA qui garde une seule signature, puis la boucle intégrateur → vérificateur → critique.

## Vérification de la v5 (21.12.2026)

`npm run verifier` confirme le constat (rapport complet : `verification-v5.md`, photos absentes hors ligne) :

- 5 sections épinglées (#top, #chambres, #saisons, #table, #bstage) pour 8 écrans de scroll captif. Le budget est de 2 et de 3.
- La page déplace le scroll de l'utilisateur 4 fois, sur ordinateur et sur mobile : c'est le recalage automatique des saisons (`scrollEnd` → `toY`).
- Aucune erreur JavaScript, aucun débordement, et le mode mouvement réduit est correct.
