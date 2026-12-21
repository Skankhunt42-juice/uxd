# Vérification de v1.html

Date : 21.12.2026 10:50:31
**Verdict : aucun bloquant technique. La maquette peut passer à la critique.**


## ordinateur (1440×900)

**Aucun bloquant.**

- Longueur de la page : 8.8 écrans
- GSAP chargé : oui · Lenis : oui
- Sections épinglées : #percee (1.5 écrans) · total captif : 1.5 écrans
- Planche : planche-ordinateur.png (10 captures en une image ; captures isolées : ordinateur-00.png à ordinateur-09.png)

## mobile (390×844)

**Aucun bloquant.**

- Longueur de la page : 10.3 écrans
- GSAP chargé : oui · Lenis : oui
- Sections épinglées : #percee (1 écran) · total captif : 1.0 écrans
- Planche : planche-mobile.png (12 captures en une image ; captures isolées : mobile-00.png à mobile-11.png)

## mouvement-reduit (1440×900)

**Aucun bloquant.**

- Longueur de la page : 7.7 écrans
- GSAP chargé : oui · Lenis : oui
- Sections épinglées : aucune · total captif : 0.0 écrans
- Planche : planche-mouvement-reduit.png (3 captures en une image ; captures isolées : mouvement-reduit-00.png à mouvement-reduit-02.png)

## Constats du vérificateur (lecture des planches)

### Bloquants

- Script : aucun.
- Lecture des planches : aucun.

### Pied de page et crédits photo

- Crédits visibles en entier : ordinateur 09, mobile 10 et 11. Les 10 photos de `img/` sont créditées (8 lignes, les 3 chambres sur une seule ligne) et chacune ne sert qu'une fois.
- Bouton « Réserver · dès CHF 240.– exemple » présent en bas d'écran sur toutes les cases mobiles (00 à 11). En mobile 11, il ne cache pas la dernière ligne des crédits.

### Défauts non bloquants (du plus visible au moins visible)

1. **Chevauchement pendant la signature** (ordinateur 01) : « brouillard », en fondu, reste lisible sous « En haut, L'Adret. ». Deux titres se superposent à cette position de scroll.
2. **Pas de navigation sur mobile** (mobile 00 à 11) : sous 900 px, les liens Chambres, Bains, Table et Accès sont masqués (`.nav a { display: none; }`), sans menu pour les remplacer. Seuls la réservation et FR DE EN restent.
3. **Langues inertes** (toutes les cases) : FR DE EN sont des `<span>`, pas des liens. DE et EN ne réagissent ni au clic ni au toucher.
4. **Cible trop petite** (hors planches, mesurée à 390 px) : le bouton « Fermer » du panneau de réservation mesure 47×22 px, sous le minimum de 24 px en hauteur et loin des 44 px conseillés au toucher.
5. **Écrans à moitié vides à certaines positions** (ordinateur 02, 07) : en 02, la colonne de texte de « Au soleil » est encore vide et seule une bande de la photo apparaît. En 07, le surtitre « L'été aussi » et le paragraphe sont là, mais pas le titre « Au frais, au-dessus de la plaine. » : l'apparition se déclenche à 85 % de l'écran et le titre est juste en dessous. Je n'ai pas pu vérifier ce titre sur ordinateur, car aucune case ne le montre. Sur mobile 08, il s'affiche.

### Limite de la vérification

- Mouvement réduit : le script ne prend que 3 captures (mouvement réduit 00 à 02, environ 2,7 écrans sur 7,7). Tout ce qu'on y voit est lisible. Le code réserve l'état masqué des apparitions à la classe `.motion`, qui n'est pas posée en mouvement réduit. La suite de la page devrait donc être visible, mais aucune capture ne le montre.
- Remarque, sans défaut : en mouvement réduit 00, les deux panneaux de la signature s'empilent. Le panneau « En bas, le brouillard » occupe environ un tiers de l'écran, et le formulaire de réservation n'apparaît qu'en mouvement réduit 01.

**Verdict du vérificateur : prête pour la critique.**
