# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 11:42:56 · 1 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur / (étapes : fichiers, mesures, mouvement)

## Résumé

- Statut : **2 échec(s)**
- Passe : `20261217-114206-rapide-cible-partiel` · version ?v=1
- Échecs : **2**
- À regarder : **6**
- Non lancé : **0**
- Contrôles passés : vercel.json (1), .vercelignore (1), robots.txt (1), numéro de version (1), langues (1), mesures (6), mouvement (2), effets du plan (13), souris immobile (1)

## Passes de cette version (?v=1)

Chaque passe garde son rapport dans `_audit/passes/` : une relance ciblée ne fait pas disparaître la preuve d’une passe plus large.

| Passe | Niveau | Pages | Étapes | Échecs | À regarder | Non lancé | Statut |
|---|---|---|---|---:|---:|---:|---|
| 20261217-113615-rapide | rapide | toutes | toutes | 8 | 12 | 1 | échecs |
| **20261217-114206-rapide-cible-partiel** (celle-ci) | rapide | / | fichiers, mesures, mouvement | 2 | 6 | 0 | échecs |

## Échecs

### texte coupé (1)

- **texte coupé** — `/` — div.brume-cadre > div.brume-etapes:nth-of-type(5) > div.brume-etape.brume-etape--3:nth-of-type(4) > h2.brume-sommet-titre « Au-dessus du brouillard, trois chemins » — coupé par section#debut > div.brume-cadre « Quand la parole change tout Faisons le point 30 mi » _(844×390 normal)_

### effet qui dérive sous la souris immobile (1)

- **effet qui dérive sous la souris immobile** — `/` — [data-souris] CANVAS — l’image change encore 0.8 % plus qu’au repos, 1,5 à 4,5 s après l’arrêt de la souris _(1366×768 souris)_

## À regarder

### « à compléter » visible (1)

- **« à compléter » visible** — `contact.html` — 1 fois hors du pied de page : remplacer par une phrase vraie qui oriente le visiteur (« Tarifs selon la saison, donnés à la réservation ») ou retirer l'élément, et le noter dans la fiche du README (sauf sens propre : « dossier à compléter »)

### visuel provisoire encore en place (1)

- **visuel provisoire encore en place** — 8 image(s) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404 (poser les vraies images puis relancer produire.mjs)

### beauté des images (1)

- **beauté des images** — 8 image(s) sans note de beauté dans plan-images.json (« beaute » de 1 à 5, puis produire.mjs) : grok/ouverture-interventions, grok/coaching, grok/equipe, grok/formation, grok/mediation, grok/contact, grok/diagnostic, grok/404

### section sans visuel (3)

- **section sans visuel** — `/` — section#constat « Le constat Vos équipes s’engagent sans compter. Ma » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#securite « Ce que la recherche a montré Le premier facteur de » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(1366×768 normal, 390×844 sansWebgl, 390×844 normal, 844×390 normal, 390×844 sansJs, 320×568 sansJs)_
- **section sans visuel** — `/` — section#debut « Coaching · Formation · Médiation · Lausanne Quand  » — une belle photo ou un visuel animé quand le contenu s’y prête ; une section de texte peut rester typographique (v11) _(390×844 sansJs, 320×568 sansJs)_

## Non lancé

Tout a été lancé.


## Repères

- Numéro de version des fichiers : ?v=1
- Journal v1 : 5 étape(s) notée(s), 31 min de travail pour 60 min de budget, 818 min d’attente de l’utilisateur.
- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
- Balayage des largeurs : non fait en audit rapide.
- mouvement / 1366×768 : 7 section(s) sur 7 bougent au défilement
- mouvement / 390×844 : 7 section(s) sur 7 bougent au défilement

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
