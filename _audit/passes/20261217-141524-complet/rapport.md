# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 14:35:48 · 20 min · 6 page(s) · audit complet

## Résumé

- Statut : **3 échec(s)**
- Passe : `20261217-141524-complet` · version ?v=1
- Échecs : **3**
- À regarder : **28**
- Non lancé : **1**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), objet d’ouverture (5), intro vers l’objet (1), moment de l’accueil (1), mesures (234), balayage (5), films d’ouverture (10), films de transition (10), bords de l’écran (6), intro accélérable et passable (7), menu (1), clavier (6), liens et boutons (6), liens profonds (6), liens vers la page en cours (5), changements de hauteur (5), fluidité (10), défilement selon l’appareil (5), mouvement (10), effets du plan (13), souris immobile (3), vitesse (5), captures (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-113615-rapide | rapide | toutes | toutes | 8 | 12 | 1 | échecs |
| 20261217-114206-rapide-cible-partiel | rapide | / | fichiers, mesures, mouvement | 2 | 6 | 0 | échecs |
| 20261217-114256-rapide-cible | rapide | /interventions | toutes | 1 | 10 | 1 | échecs |
| 20261217-114619-rapide-cible | rapide | /securite-psychologique | toutes | 2 | 15 | 1 | échecs |
| 20261217-114946-rapide-cible | rapide | /a-propos | toutes | 2 | 10 | 1 | échecs |
| 20261217-115250-rapide-cible | rapide | /contact | toutes | 0 | 6 | 1 | complet |
| 20261217-115642-rapide-cible-partiel | rapide | /,/interventions,/securite-psychologique,/a-propos | fichiers, mesures, mouvement | 1 | 22 | 0 | échecs |
| 20261217-120132-rapide-cible-partiel | rapide | / | mouvement | 1 | 0 | 0 | échecs |
| **20261217-141524-complet** (celle-ci) | complet | toutes | toutes | 3 | 28 | 1 | échecs |

## Échecs

### textes qui se chevauchent (1)

- **textes qui se chevauchent** — `/` — div.conteneur.yann-grille > div.yann-texte > div.parcours-ligne > span.parcours-jalon.parcours-jalon--a:nth-of-type(2) « 2012 · coach et médiateur » — avec div.conteneur.yann-grille > div.yann-texte > div.parcours-ligne > span.parcours-jalon.parcours-jalon--b:nth-of-type(3) « 2025 · sécurité psychologique » _(768×1024 normal, 768×1024 sansJs, 768×1024 sansWebgl)_

### premier écran : information clé hors de l’écran (1)

- **premier écran : information clé hors de l’écran** — `/securite-psychologique` — div.conteneur.sec-tete-grille > div.sec-tete-texte > p.sec-actions:nth-of-type(3) > span.sec-info « 30 minutes offertes, par téléphone ou en visio » _(1000×560 sansJs)_

### fluidité (1)

- **fluidité** — `/` — 11 % d'images de plus de 50 ms, tâche la plus longue 89 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### section sans visuel (21)

- **section sans visuel** — `/` — section#constat « Le constat Vos équipes s’engagent sans compter. Ma » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#securite « Ce que la recherche a montré Le premier facteur de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 normal, 375×667 normal, 320×568 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/` — section#debut « Coaching · Formation · Médiation · Lausanne Quand  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 390×844 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, +6)_
- **section sans visuel** — `/` — section#debut « Quand la parole change tout Faisons le point 30 mi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(844×390 sansJs)_
- **section sans visuel** — `/a-propos` — section#parcours « Un parcours Infirmier de formation Le soin comme p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/a-propos` — section#themes « Avec qui Des entreprises et des particuliers. Des  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/a-propos` — section#fin « On en parle ? Le plus simple : un appel de 30 minu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/contact` — section#message « Ou directement Téléphone +41 76 615 13 32 E-mail i » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/interventions` — section#demarche « La démarche, en trois temps 1 Faisons le point Un  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/interventions` — section#formations « Six formations Une ou deux journées ne suffisent p » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/interventions` — section#mediation « La médiation Certains conflits s’enlisent et coûte » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/interventions` — section#confiance « Personne de confiance en entreprise J’interviens a » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/interventions` — section#fin « Échangeons sur votre situation 30 minutes offertes » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(375×667 normal, 320×568 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#definition « La définition d’Amy Edmondson (Harvard) Pouvoir pr » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#facteurs « Les cinq facteurs du Project Aristotle Cinq facteu » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#conditions « Quatre conditions, qui se construisent ensemble Ti » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#impact « Quel impact sur les organisations ? Quand les quat » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#ressources « Pour aller plus loin Psychsafety : Organisational  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#fin « Formations, coaching, points d’étape Pour construi » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 normal, 375×667 normal, 390×844 normal, 844×390 normal, 768×1024 normal, 1024×768 normal, +33)_
- **section sans visuel** — `/securite-psychologique` — section#debut « 180 équipes étudiées. Un facteur en tête. Faisons  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(320×568 sansJs, 375×667 sansJs, 844×390 sansJs)_
- **section sans visuel** — `/securite-psychologique` — section#debut « La sécurité psychologique 180 équipes étudiées. Un » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 768×1024 sansJs, 1024×768 sansJs, 1000×560 sansJs, 1280×720 sansJs, 1366×768 sansJs, +4)_

### retour avant : changement brusque (2)

- **retour avant : changement brusque** — `/interventions` — à 81 ms (différence 43 %) (films/retour-avant-1366.png) _(1366×768 retour avant)_
- **retour avant : changement brusque** — `/interventions` — à 69 ms (différence 38 %) (films/retour-avant-390.png) _(390×844 retour avant)_

### rechargement au milieu de la page (2)

- **rechargement au milieu de la page** — `/a-propos` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-a-propos-*.png _(1366×768)_
- **rechargement au milieu de la page** — `/securite-psychologique` — écran différent à la même position après rechargement (6.6 %), voir comparaisons/rechargement-securite-psychologique-*.png _(1366×768)_

### fluidité (1)

- **fluidité** — `/securite-psychologique` — 6 % d'images de plus de 50 ms _(1366×768 défilement à la molette, processeur ralenti 4 fois)_

### effet qui dérive sous la souris immobile (1)

- **effet qui dérive sous la souris immobile** — `/` — [data-souris] magnetique — léger changement (0.5 %) 1,5 à 4,5 s après l’arrêt de la souris _(1366×768 souris)_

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
- Journal v1 : 7 étape(s) notée(s), 60 min de travail pour 80 min de budget, 947 min d’attente de l’utilisateur.
- Journal : « construction : pages d'onglet » 28 min pour 20 prévues.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Ouverture / (1366×768) : 2556 ms depuis le premier octet
- Ouverture /a-propos (1366×768) : 2608 ms depuis le premier octet
- Ouverture /contact (1366×768) : 2526 ms depuis le premier octet
- film de l'ouverture /contact 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /interventions (1366×768) : 2717 ms depuis le premier octet
- Ouverture /securite-psychologique (1366×768) : 2628 ms depuis le premier octet
- Ouverture / (390×844) : 2503 ms depuis le premier octet
- Ouverture /a-propos (390×844) : 2554 ms depuis le premier octet
- Ouverture /contact (390×844) : 2552 ms depuis le premier octet
- Ouverture /interventions (390×844) : 2694 ms depuis le premier octet
- film de l'ouverture /interventions 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Ouverture /securite-psychologique (390×844) : 2684 ms depuis le premier octet
- film de l'ouverture /securite-psychologique 390×844 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- bords de l’écran / 1366×768 : réussi à la tentative 2 (avant : cdpSession.send: Protocol error (Page.startScreencast): Not attached to an active page)
- Bords de l’écran : 339 images d’intro, 19 de voile et 140 de menu jugées (panneau immobile couvrant tout l’écran), barre de défilement classique de 15 px.
- Aucun parcours propre au projet (_audit/parcours.mjs) : filtres, calculateurs, panier, réservation, fenêtres testés seulement par les contrôles généraux.
- Tient dans l'écran / : aucune section épinglée ou plein écran.
- Tient dans l'écran /a-propos : aucune section épinglée ou plein écran.
- Tient dans l'écran /contact : aucune section épinglée ou plein écran.
- Tient dans l'écran /interventions : aucune section épinglée ou plein écran.
- Tient dans l'écran /securite-psychologique : aucune section épinglée ou plein écran.
- Fluidité /a-propos 1366×768 (molette) : 0 % d'images lentes sur 188, tâche la plus longue 0 ms
- Fluidité /contact 1366×768 (molette) : 0 % d'images lentes sur 136, tâche la plus longue 0 ms
- Fluidité /interventions 1366×768 (molette) : 0 % d'images lentes sur 303, tâche la plus longue 0 ms
- Fluidité / 390×844 (doigt) : 0 % d'images lentes sur 1459, tâche la plus longue 0 ms
- Fluidité /a-propos 390×844 (doigt) : 0 % d'images lentes sur 1341, tâche la plus longue 0 ms
- Fluidité /contact 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /interventions 390×844 (doigt) : 0 % d'images lentes sur 1347, tâche la plus longue 0 ms
- Fluidité /securite-psychologique 390×844 (doigt) : 0 % d'images lentes sur 1329, tâche la plus longue 0 ms
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /a-propos 1366×768 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 1366×768 : 2 section(s) sur 2 bougent au défilement
- mouvement /interventions 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement /securite-psychologique 1366×768 : 8 section(s) sur 8 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /a-propos 390×844 : 5 section(s) sur 5 bougent au défilement
- mouvement /contact 390×844 : 2 section(s) sur 2 bougent au défilement
- mouvement /interventions 390×844 : 7 section(s) sur 7 bougent au défilement
- mouvement /securite-psychologique 390×844 : 8 section(s) sur 8 bougent au défilement
- Vitesse / : 0.58 s de calcul au chargement (téléphone ralenti).
- Vitesse /a-propos : 0.30 s de calcul au chargement (téléphone ralenti).
- Vitesse /contact : 0.35 s de calcul au chargement (téléphone ralenti).
- Vitesse /interventions : 0.51 s de calcul au chargement (téléphone ralenti).
- Vitesse /securite-psychologique : 0.50 s de calcul au chargement (téléphone ralenti).

## Fichiers

- Captures : `captures/` (téléphone, tablette, ordinateur, écran par écran)
- Films : `films/` (planches contact de l’ouverture, des transitions, des retours, des ancres et des épinglages ; ⚠ = image signalée)
- Comparaisons : `comparaisons/`
- Détail complet : `rapport.json`


## Relancer seulement ce qui a échoué

Après correction, si elle ne touche que ces pages (sinon, relancer l’audit standard en entier) :

```
node _audit/audit.mjs --complet --pages=/,/securite-psychologique --seulement=fichiers,mesures,fluidite
```
