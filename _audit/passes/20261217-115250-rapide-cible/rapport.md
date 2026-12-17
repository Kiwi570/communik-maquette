# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 11:55:41 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /contact

## Résumé

- Statut : **tout a tourné, aucun échec**
- Passe : `20261217-115250-rapide-cible` · version ?v=1
- Échecs : **0**
- À regarder : **6**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (13), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-113615-rapide | rapide | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261217-114206-rapide-cible-partiel | rapide | / | fichiers, mesures, mouvement | 2 | 6 | 0 | échecs |
| 20261217-114256-rapide-cible | rapide | /interventions | toutes | 1 | 10 | 1 | échecs |
| 20261217-114619-rapide-cible | rapide | /securite-psychologique | toutes | 2 | 15 | 1 | échecs |
| 20261217-114946-rapide-cible | rapide | /a-propos | toutes | 2 | 10 | 1 | échecs |
| **20261217-115250-rapide-cible** (celle-ci) | rapide | /contact | toutes | 0 | 6 | 1 | complet |

## Échecs

Aucun.

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 8 image(s) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 8 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404

### section sans visuel (1)

- **section sans visuel** — `/contact` — section#message « Ou directement Téléphone +41 76 615 13 32 E-mail i » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/contact` — section#debut > div.conteneur.ct-tete-grille > div > p.ct-info:nth-of-type(4) « 30 minutes offertes, par téléphone ou en visio » _(320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/contact` — à 85 ms (différence 25 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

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
- Audit rapide : étapes lourdes sur /contact.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /contact (1366×768) : 2586 ms depuis le premier octet
- Ouverture /contact (390×844) : 2544 ms depuis le premier octet
- Bords de l’écran : 73 images d’intro, 3 de voile et 21 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 135, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`
