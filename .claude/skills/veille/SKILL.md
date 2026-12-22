---
name: veille
description: Lance la veille des nouveaux effets de motion et d'UX (agent veilleur), ajoute les trouvailles à references/veille.md, puis commite et pousse. À utiliser pour la veille régulière programmée, ou quand on demande « quoi de neuf en motion », par exemple « /veille » ou « /veille calendrier de réservation ».
argument-hint: [thème facultatif]
---

# Veille motion et UX

Thème demandé : `$ARGUMENTS` (vide = veille générale).

1. Lance l'agent `veilleur` avec le thème s'il y en a un.
2. Vérifie à son retour que `references/veille.md` a une nouvelle section datée, sans doublon avec les précédentes ni avec `references/motion-code.csv`.
3. Commite `references/veille.md` et `references/pinterest.md` (« Veille du <date> : N épingles analysées, N trouvailles ») et pousse sur la branche par défaut.
4. Réponds en 4 lignes au plus : nombre de trouvailles, les 2 meilleures avec leur lien, les sources qui n'ont pas répondu. Les meilleures trouvailles seront traduites par `/traduire-motion`.
