# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 11:40:40 · 4 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison

## Résumé

- Statut : **8 échec(s)**
- Passe : `20261217-113615-rapide` · version ?v=1
- Échecs : **8**
- À regarder : **12**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens profonds (6), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (13), souris immobile (1), vitesse (1), captures (1)

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.conteneur.yann-grille > div.yann-texte > div.parcours-ligne > span.parcours-jalon.parcours-jalon--a:nth-of-type(2) « 2012 · coach et médiateur » — avec div.conteneur.yann-grille > div.yann-texte > div.parcours-ligne > span.parcours-jalon.parcours-jalon--b:nth-of-type(3) « 2025 · sécurité psychologique » _(390×844 normal, 390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### zone tactile sous 44 px (3)

- **zone tactile sous 44 px** — `/` — div.brume-cadre > ul.brume-cimes > li.cime.cime--1:nth-of-type(1) > a.cime-lien « Coaching » — 104 × 40 px _(390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.brume-cadre > ul.brume-cimes > li.cime.cime--2:nth-of-type(2) > a.cime-lien « Formation » — 104 × 40 px _(390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_
- **zone tactile sous 44 px** — `/` — div.brume-cadre > ul.brume-cimes > li.cime.cime--3:nth-of-type(3) > a.cime-lien « Médiation » — 104 × 40 px _(390×844 sansWebgl, 390×844 sansJs, 320×568 sansJs)_

### texte coupé (2)

- **texte coupé** — `/` — ul.brume-cimes > li.cime.cime--1:nth-of-type(1) > a.cime-lien > strong « Coaching » — coupé par section#debut > div.brume-cadre « Coaching · Formation · Médiation · Lausanne Quand  » _(390×844 sansJs, 320×568 sansJs)_
- **texte coupé** — `/` — ul.brume-cimes > li.cime.cime--3:nth-of-type(3) > a.cime-lien > strong « Médiation » — coupé par section#debut > div.brume-cadre « Coaching · Formation · Médiation · Lausanne Quand  » _(320×568 sansJs)_

### accessibilité (axe) : color-contrast (1)

- **accessibilité (axe) : color-contrast** — `/` — .brume-sommet-titre ; .cime-lien[href$="interventions#formations"][data-libelle="Interventions"] > strong — Elements must meet minimum color contrast ratio thresholds _(390×844 normal)_

### effet qui dérive sous la souris immobile (1)

- **effet qui dérive sous la souris immobile** — `/` — [data-souris] CANVAS — l’image change encore 0.7 % plus qu’au repos, 1,5 à 4,5 s après l’arrêt de la souris _(1366×768 souris)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 8 image(s) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 8 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404

### texte de contenu sous 13 px (ordinateur) (2)

- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur > div.formations-tete:nth-of-type(1) > figure.media.formations-media > figcaption.mention-ia « Illustration générée » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_
- **texte de contenu sous 13 px (ordinateur)** — `/` — div.conteneur.mediation-grille > div.mediation-visuel:nth-of-type(2) > figure.media.mediation-media > figcaption.mention-ia « Illustration générée » — 12.5 px : surtitres et légendes à 13 px au moins, textes de cartes à 15 px _(1366×768 normal)_

### section sans visuel (3)

- **section sans visuel** — `/` — section#constat « Le constat Vos équipes s’engagent sans compter. Ma » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#securite « Ce que la recherche a montré Le premier facteur de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#debut « Coaching · Formation · Médiation · Lausanne Quand  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/` — à 76 ms (différence 34 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/interventions` — à 74 ms (différence 37 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/interventions` — à 75 ms (différence 38 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### fluidité (1)

- **fluidité** — `/` — 9 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## Non lancé

- **Safari (WebKit)** : WebKit ne peut pas s’installer ici : vérification à faire dans Safari sur le Mac (liste dans le rapport)

### À vérifier dans Safari sur le Mac (WebKit indisponible ici)

- Ouverture de chaque page : rien qui clignote, intro complète au premier chargement et au rechargement.
- Changement de page : le voile couvre l’écran, pas de page blanche ; retour arrière sans intro ni voile resté.
- Défilement : fluide (natif), en-tête qui se cache et revient sans clignoter, sections épinglées entières.
- Menu sur iPhone (mode Responsive de Safari) : ouverture, fermeture, page bloquée derrière.
- Polices, images, mention « Illustration générée », formulaires et barre fixe du bas.

## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 31 min de travail pour 60 min de budget, 818 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture / (1366×768) : 2496 ms depuis le premier octet
- Ouverture / (390×844) : 2510 ms depuis le premier octet
- Bords de l’écran : 48 images d’intro, 4 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1430, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- Vitesse / : 0.61 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mesures,mouvement
```
