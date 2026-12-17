# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 11:52:50 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /a-propos

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261217-114946-rapide-cible` · version ?v=1
- Échecs : **2**
- À regarder : **10**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (13), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-113615-rapide | rapide | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261217-114206-rapide-cible-partiel | rapide | / | fichiers, mesures, mouvement | 2 | 6 | 0 | échecs |
| 20261217-114256-rapide-cible | rapide | /interventions | toutes | 1 | 10 | 1 | échecs |
| 20261217-114619-rapide-cible | rapide | /securite-psychologique | toutes | 2 | 15 | 1 | échecs |
| **20261217-114946-rapide-cible** (celle-ci) | rapide | /a-propos | toutes | 2 | 10 | 1 | échecs |

## Échecs

### photo faible affichée en grand (1)

- **photo faible affichée en grand** — `/a-propos` — div.conteneur.ap-brouillard-grille > figure.media.ap-brouillard-media > picture > img « Coucher de soleil au-dessus d’une mer de brouillar » — brouillard-coucher (4/5, faible, 27 % de l'écran) : en vignette, ou une meilleure image _(1366×768 normal)_

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/a-propos` — div.conteneur.ap-tete-grille > div.ap-tete-texte > p.ap-actions:nth-of-type(3) > a.bouton « Faisons le point » _(320×568 sansJs)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 8 image(s) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 8 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404

### section sans visuel (3)

- **section sans visuel** — `/a-propos` — section#parcours « Un parcours Infirmier de formation Le soin comme p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/a-propos` — section#themes « Avec qui Des entreprises et des particuliers. Des  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/a-propos` — section#fin « On en parle ? Le plus simple : un appel de 30 minu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 normal, 390×844 sansWebgl, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/a-propos` — div.conteneur.ap-tete-grille > div.ap-tete-texte > p.ap-actions:nth-of-type(3) > span.ap-info « 30 minutes offertes, par téléphone ou en visio » _(320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/a-propos` — à 84 ms (différence 25 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### retour avant : changement brusque (1)

- **retour avant : changement brusque** — `/interventions` — à 73 ms (différence 25 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/a-propos` — écran différent à la même position après rechargement (6.7 %), voir comparaisons/rechargement-a-propos-*.png _(1366×768)_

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
- Audit rapide : étapes lourdes sur /a-propos.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /a-propos (1366×768) : 2579 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2573 ms depuis le premier octet
- Bords de l’écran : 83 images d’intro, 3 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 182, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1345, tâche la plus longue 0 ms
- mouvement /a-propos 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /a-propos 390×844 : 5 section(s) sur 5 bougent au défilement
- Vitesse /a-propos : 0.32 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/a-propos --seulement=fichiers,mesures
```
