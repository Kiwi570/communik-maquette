# Rapport d’audit

Projet : `communik-maquette` · 17/12/2026 12:02:11 · 1 min · 1 page(s) · audit RAPIDE : ne vaut pas pour une livraison ciblé sur / (étapes : mouvement)

## Résumé

- Statut : **1 échec(s)**
- Passe : `20261217-120132-rapide-cible-partiel` · version ?v=1
- Échecs : **1**
- À regarder : **0**
- Non lancé : **0**
- Contrôles passés : mouvement (2), effets du plan (13), souris immobile (1)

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
| **20261217-120132-rapide-cible-partiel** (celle-ci) | rapide | / | mouvement | 1 | 0 | 0 | échecs |

## Échecs

### effet qui dérive sous la souris immobile (1)

- **effet qui dérive sous la souris immobile** — `/` — [data-souris] CANVAS — l’image change encore 0.8 % plus qu’au repos, 1,5 à 4,5 s après l’arrêt de la souris _(1366×768 souris)_

## À regarder

Rien.

## Non lancé

Tout a été lancé.


## Repères

- Audit rapide : étapes lourdes sur /.
- Accessibilité : axe-core 4.12.1 en plus des contrôles intégrés.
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
node _audit/audit.mjs --rapide --pages=/ --seulement=fichiers,mouvement
```
