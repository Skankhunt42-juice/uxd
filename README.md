# UX.D

Templates de sites web premium pour le Valais : domaines viticoles, chalets, hôtels et spas de montagne. Ce dépôt est la source unique du projet, pour Ferdinand, Thomas et leurs agents Claude.

## Ce qu'il y a dedans

```
CLAUDE.md                    règles lues par Claude à chaque session
design/
  grille.md                  notation /10 avec critères fixes et bloquants
  regles-motion.md           budget de motion, interdits, recettes autorisées
  location/DESIGN.md         tokens et règles du secteur Location
  viticole/DESIGN.md         tokens et règles du secteur Viticole
.claude/agents/              les 5 agents, un fichier chacun
references/<secteur>/        une fiche + des captures par référence
maquettes/<code>/            fiche DA, versions, journal, critiques
scripts/verifier.mjs         test dans un vrai navigateur
```

Le Drive « Agence » garde les photos, les vidéos et les tableurs de veille. Le dépôt garde les règles, les maquettes et leur historique.

## Travailler avec Claude Code en ligne

1. Ouvre une session Claude Code sur ce dépôt (claude.ai/code).
2. Au premier lancement, tape : `npm install` (installe GSAP et Lenis pour les tests).
3. Demande le travail en nommant l'agent, par exemple :
   - « Utilise l'agent curateur sur ces 5 liens. »
   - « Utilise l'agent directeur-artistique pour la fiche DA de L5, à partir de la v5. »
   - « Lance la boucle intégrateur, vérificateur, critique sur L5 jusqu'à 8/10, 3 tours au plus. »
4. Pousse le travail sur une branche à la fin de la session : un conteneur cloud est effacé après inactivité.

## La boucle de production

```
brief → directeur-artistique → fiche DA
                                   ↓
          intégrateur → vérificateur → critique
               ↑______ moins de 8/10, 3 tours au plus ______|
                                   ↓
                         Ferdinand et Thomas
```

## Tester une maquette à la main

```bash
npm run verifier -- maquettes/L5-hotel-des-sources/v5.html
```

Le rapport et les captures arrivent dans `verifications/`. Le script bloque une maquette qui a une erreur JavaScript, un débordement horizontal, plus de 2 sections épinglées, plus de 3 écrans de scroll captif, ou qui déplace le scroll de l'utilisateur.

## Prochaines étapes

- [ ] Thomas valide `design/grille.md` et `design/regles-motion.md`.
- [ ] Trancher les 4 écarts entre la v5 et `design/location/DESIGN.md` (tableau en tête de fichier).
- [x] Copier « DESIGN.md – Viticole VALAIS » dans `design/viticole/DESIGN.md`.
- [x] Mettre L5 v5 dans `maquettes/L5-hotel-des-sources/v5.html` et la vérifier (6 bloquants, voir `verification-v5.md`).
- [ ] Récupérer les photos de la v5 dans `maquettes/L5-hotel-des-sources/img/`.
- [ ] Écrire la fiche DA de L5 v6 avec l'agent directeur-artistique, puis lancer la boucle.
