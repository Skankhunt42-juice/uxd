---
name: generer-site
description: Génère un site complet à partir d'un brief minimal (secteur + lieu, éventuellement une contrainte) ou d'un document de direction (briefs/<nom>.md), en enchaînant seuls les agents directeur-artistique, integrateur, verificateur et critique, jusqu'à 8/10, en 1 tour par défaut (tours=2 ou tours=3 pour plus). À utiliser quand on demande de générer, créer ou tester un site, par exemple « /generer-site hôtel Ovronnaz ».
argument-hint: <secteur> <lieu> [contrainte] [tours=N] | briefs/<nom>.md [tours=N]
---

# Générer un site sans direction donnée

Brief reçu : `$ARGUMENTS`.

**Nombre de tours** : 1 par défaut, pour maîtriser la consommation de tokens. Si le brief contient `tours=2` ou `tours=3`, utilise ce nombre (3 au plus) et retire-le du brief.

- Si c'est le chemin d'un fichier `briefs/<nom>.md` : c'est un document de direction. Lis-le, et transmets-le tel quel au directeur artistique avec sa section « Liberté laissée à l'agent ».
- Sinon, c'est un brief libre. S'il manque le secteur ou le lieu, choisis-les toi-même dans le Valais et dis-le. Ne pose aucune question : l'expérience consiste à voir ce que la chaîne produit seule.

Tiens la personne au courant en une ligne simple à chaque étape : ce qui commence, ce qui est fini, la note obtenue.

## 0. Préparer

1. Si `node_modules` manque : `npm install`.
2. Choisis un code court : secteur en 3 lettres + lieu + numéro d'essai, par exemple `HOT-ovronnaz-01`. Crée `maquettes/<code>/` et écris `brief.md` avec le brief tel que reçu (ou le chemin du document de direction), et la date.
3. **Client réel** (document de direction tiré de `briefs/_modele-refonte.md`) : le code commence par `REEL-`, par exemple `REEL-hotel-xyz-01`. Avant le directeur artistique, télécharge les photos du site actuel : `node scripts/photos-site.mjs maquettes/<code>/img <page> <page> …` (les pages du brief). Ce dossier n'est jamais commité. Si le réseau refuse le site (« Host not in allowlist »), arrête-toi et dis-le : il faut autoriser son adresse dans l'environnement uxd.

## 1. Direction (agent `directeur-artistique`)

Lance l'agent avec : le code, le brief, et la consigne d'écrire `directions.md` puis `fiche-da.md`. Vérifie à son retour que la fiche DA contient une idée en une phrase, un seul effet signature et une liste fermée de tokens. Sinon, relance-le une fois avec ce qui manque.

**Si la fiche DA prévoit une vidéo** : c'est toi qui la télécharges (les agents n'ont pas accès au Drive). Prends son identifiant dans la fiche DA ou dans `references/videos/README.md`, télécharge-la avec l'outil Google Drive (`download_file_content`), puis copie le fichier reçu dans `maquettes/<code>/video/<nom>.mp4` (dossier non commité). Le connecteur refuse les fichiers de plus de 10 Mo : si la vidéo choisie est trop lourde, relance le directeur artistique une fois en lui demandant une vidéo marquée « téléchargeable ». Dis à l'intégrateur où est la vidéo.

## 2. Boucle de production (1 tour par défaut, 3 au plus)

Pour n = 1 jusqu'au nombre de tours :

1. **`integrateur`** : écrire `v<n>.html` à partir de la fiche DA. À partir du tour 2, lui donner aussi `critique-v<n-1>.md`.
   Lis la fin de son rapport et `journal.md` : s'il signale un doute de direction (photo qui ne marche pas, contraste, idée qui ne passe pas en page), envoie ce doute au **`directeur-artistique`**, qui tranche et met à jour `fiche-da.md`. L'intégrateur reprend alors sa page avec la fiche corrigée (une fois au plus par tour). Un doute de code (bug, réglage) reste chez l'intégrateur.
2. **`verificateur`** : vérifier `v<n>.html`. Tant qu'il reste des bloquants, renvoyer à l'intégrateur (2 allers-retours au plus dans un même tour).
3. **`critique`** : écrire `critique-v<n>.md` avec une note sur 10.
4. Si la note atteint 8/10, ou si c'était le dernier tour prévu, sortir de la boucle. Si le critique dit que le problème vient de la direction, sortir aussi : on ne corrige pas une mauvaise idée par du code.

Les agents ne se parlent pas entre eux : c'est toi qui passes les fichiers de l'un à l'autre. Ne fais jamais toi-même le travail d'un agent, et ne lis pas toi-même les captures ni le code complet : les rapports et la critique te suffisent.

**Compteur** : à chaque retour d'agent, note le nombre de tokens qu'il a consommés si l'outil l'indique (par exemple « 45.3k tokens »). Tiens le total par agent.

## 3. Consigner l'essai

Ajoute une ligne à `essais.md`, à la racine :

| Date | Code | Brief | Direction retenue (idée en une phrase) | Notes par tour | Coût (tokens) | Ce qui a coincé | Leçon pour la suite |

Dans « Coût », mets le total et le détail par agent (par exemple « 410k : DA 40k, intégrateur 180k, vérificateur 90k, critique 100k »), ou « non mesuré » si l'outil n'a rien indiqué.

« Ce qui a coincé » et « Leçon » sont les colonnes les plus importantes : une phrase concrète chacune, tirée des critiques et des rapports.

## 4. Livrer

1. Commite `maquettes/<code>/` et `essais.md`, puis pousse sur la branche de travail.
2. Si un outil de publication d'artifact est disponible, publie la dernière version avec ses photos et donne le lien. **Client réel** (`REEL-…`) : ne publie rien, ni artifact ni page dans le dépôt (`.gitignore` l'écarte). Fabrique un fichier autonome, photos comprises, avec `node scripts/page-autonome.mjs maquettes/<code>/v<n>.html maquettes/<code>/apercu-v<n>.html`, et envoie-le au propriétaire.
3. Réponds en 7 lignes au plus : l'idée retenue et pourquoi, la note finale, l'évolution des notes, le coût en tokens, ce qui a coincé, le lien ou le chemin du fichier, et une suggestion pour le prochain essai.
