---
name: traduire-motion
description: Traduit en recettes de la bibliothèque motion/ les démos de code repérées (references/motion-code.csv, puis references/veille.md), les meilleures d'abord, autant que la session le permet. À utiliser quand on demande de traduire, d'enrichir ou de remplir la bibliothèque motion, par exemple « /traduire-motion » ou « /traduire-motion navigation ».
argument-hint: [catégorie ou nom de démo] [max=N]
---

# Traduire des démos en recettes

Demande reçue : `$ARGUMENTS`.

Le but : remplir la bibliothèque `motion/` avec des recettes testées, lisibles par une IA. On utilise les tokens de la journée de travail : on continue tant qu'il reste des démos et qu'aucune limite n'est atteinte.

Tiens la personne au courant en une ligne simple à chaque recette : laquelle commence, laquelle est finie, laquelle est abandonnée et pourquoi.

## 1. Choisir les démos

1. Lis `chantiers.md`, section « Démos traduites » : ce qui est déjà fait ou abandonné n'est pas repris.
2. Prends les lignes de `references/motion-code.csv`, puis celles de `references/veille.md` et du tableau « Analysées » de `references/pinterest.md`, qui ne sont pas encore traduites. Une épingle n'a pas de code : la recette réécrit le principe décrit dans l'analyse. Si la demande nomme une catégorie (Navigation, Image / galerie…) ou une démo, filtre sur elle.
3. Ordre : la note /5 d'abord, puis les écrans UX (Navigation, Image / galerie, Page / transitions) avant le reste. Écarte celles qui demandent Three.js ou WebGL, sauf si la demande les cite.
4. Si `max=N` est donné, arrête-toi après N recettes. Sinon, continue jusqu'à la fin de la liste.

## 2. Traduire, une démo à la fois

Lance l'agent `traducteur-motion` avec une seule démo : sa ligne complète (nom, lien, licence, usage proposé). Une démo par agent, l'une après l'autre : deux agents qui écrivent le catalogue en même temps se marchent dessus.

**Toutes les 3 recettes** : commite et pousse (`git add motion chantiers.md && git commit && git push`). Si la session s'arrête, rien n'est perdu.

## 3. Finir

1. Mets à jour `chantiers.md` : nombre de recettes traduites, abandonnées, restantes.
2. Commite et pousse.
3. Si un outil de publication d'artifact est disponible, republie la galerie `motion/index.html` avec ses fichiers.
4. Réponds en 6 lignes au plus : recettes ajoutées, recettes abandonnées et pourquoi, ce qui reste, et les recettes à valider en priorité.
