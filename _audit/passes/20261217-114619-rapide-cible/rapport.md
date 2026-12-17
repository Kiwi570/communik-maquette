# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 11:49:45 · 3 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur /securite-psychologique

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261217-114619-rapide-cible` · version ?v=1
- Échecs : **2**
- À regarder : **15**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (6), films d’ouverture (2), films de transition (2), bords de l’écran (1), intro accélérable et passable (7), menu (1), clavier (1), liens et boutons (1), liens vers la page en cours (1), changements de hauteur (1), fluidité (2), défilement selon l’appareil (5), mouvement (2), effets du plan (13), souris immobile (1), vitesse (1), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-113615-rapide | rapide | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261217-114206-rapide-cible-partiel | rapide | / | fichiers, mesures, mouvement | 2 | 6 | 0 | échecs |
| 20261217-114256-rapide-cible | rapide | /interventions | toutes | 1 | 10 | 1 | échecs |
| **20261217-114619-rapide-cible** (celle-ci) | rapide | /securite-psychologique | toutes | 2 | 15 | 1 | échecs |

## Échecs

### premier écran : bouton principal hors de l’écran (1)

- **premier écran : bouton principal hors de l’écran** — `/securite-psychologique` — div.conteneur.sec-tete-grille > div.sec-tete-texte > p.sec-actions:nth-of-type(3) > a.bouton « Faisons le point » _(320×568 sansJs)_

### section sans effet au défilement (1)

- **section sans effet au défilement** — `/securite-psychologique` — section#fin.fin-carte.fond-brume — aucun élément data-effet (bibliothèque : data-anime="lignes|mots|lettres|cascade|rideau", data-fx ; ou petite animation du projet marquée data-effet) _(1366×768 normal, 390×844 normal)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 8 image(s) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 8 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404

### section sans visuel (7)

- **section sans visuel** — `/securite-psychologique` — section#definition « La définition d’Amy Edmondson (Harvard) Pouvoir pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#facteurs « Les cinq facteurs du Project Aristotle Cinq facteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#conditions « Quatre conditions, qui se construisent ensemble Ti » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#impact « Quel impact sur les organisations ? Quand les quat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#ressources « Pour aller plus loin Psychsafety : Organisational  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#fin « Formations, coaching, points d’étape Pour construi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansWebgl, 1366×768 normal, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#debut « La sécurité psychologique 180 équipes étudiées. Un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

### typographie française (1)

- **typographie française** — `/securite-psychologique` — div.conteneur.diagnostic-grille > form.diagnostic-form > div.diag-pile.fx-fini > p.diag-resultat:nth-of-type(1) « Répondez aux quatre questions : il n’y a ni bonne  » — espace insécable manquante avant ou après « : » _(1366×768 normal)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/securite-psychologique` — div.conteneur.sec-tete-grille > div.sec-tete-texte > p.sec-actions:nth-of-type(3) > span.sec-info « 30 minutes offertes, par téléphone ou en visio » _(320×568 sansJs)_

### retour arrière : changement brusque (1)

- **retour arrière : changement brusque** — `/securite-psychologique` — à 74 ms (différence 22 %) (films/retour-arrière-1366.png) _(1366×768 retour arrière)_

### rechargement au milieu de la page (1)

- **rechargement au milieu de la page** — `/securite-psychologique` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-securite-psychologique-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/securite-psychologique` — 6 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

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
- Audit rapide : étapes lourdes sur /securite-psychologique.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- Ouverture /securite-psychologique (1366×768) : 2641 ms depuis le premier octet
- Ouverture /securite-psychologique (390×844) : 2642 ms depuis le premier octet
- Bords de l’écran : 69 images d’intro, 3 de voile et 22 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun lien profond vers une section d’une autre page.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran /securite-psychologique : aucune section épinglée ou plein écran.
- Fluidité /securite-psychologique 390×844 (doigt) : 0 % d'images lentes sur 1352, tâche la plus longue 0 ms
- mouvement /securite-psychologique 1366×768 : 7 section(s) sur 8 bougent au défilement
- mouvement /securite-psychologique 390×844 : 7 section(s) sur 8 bougent au défilement
- Vitesse /securite-psychologique : 0.43 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --rapide --pages=/,/securite-psychologique --seulement=fichiers,mesures,mouvement
```
