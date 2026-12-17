# Communik · Yann Chappuis : maquette du site

Maquette de démonstration, direction « Au-dessus du brouillard ». Adresse : https://communik-maquette-gray.vercel.app (non référencée par Google).

## Pages
- Accueil : la montée au-dessus de la mer de brouillard (trois situations, trois temps, trois cimes : coaching, formation, médiation), le constat, la sécurité psychologique en bref, les six formations, Yann, la médiation, l'appel « 30 minutes offertes ».
- Interventions : la démarche, le coaching, les six formations, la médiation, la personne de confiance en entreprise.
- Sécurité psychologique : Project Aristotle, la définition d'Amy Edmondson, les cinq facteurs, les quatre conditions de Timothy Clark, l'impact, le diagnostic en quatre questions (sans score), les ressources.
- À propos : le parcours, les publics, les thèmes.
- Contact : formulaire simulé, téléphone, e-mail.
- Page 404.

## À fournir par le client (à compléter)
- **Mentions légales** : nom ou raison sociale, adresse, numéro IDE (ou équivalent), responsable de la publication.
- **Politique de confidentialité** conforme à la nLPD (le site actuel en a une : à reprendre et vérifier).
- **Hébergeur** : Vercel Inc., 440 N Barranca Ave #4133, Covina, CA 91723, États-Unis (à vérifier au moment de la mise en ligne).
- **Assurance responsabilité civile professionnelle**, si elle doit figurer.
- **Crédits des illustrations générées** (voir plus bas).

### Retiré ou remplacé faute d'information
- **Tarifs** : aucun prix n'est affiché (absents du site actuel). Le site parle seulement des 30 minutes offertes.
- **Horaires et adresse** : aucun horaire ni adresse de cabinet (absents du site actuel) ; seuls « Lausanne · Suisse romande », le téléphone et l'e-mail sont affichés.
- **Témoignages, références clients, logos** : aucun (absents du site actuel). À fournir si le client veut une section de preuves.
- **Personne de confiance en entreprise** : le site actuel la mentionne sans détail ; la maquette dit seulement « les modalités se précisent lors d'un premier échange ». Texte à compléter.
- **Article de fond (PDF)** de la page sécurité psychologique : il est hébergé sur le site actuel, il n'est donc pas relié. À reprendre dans le site final.
- **Photos** : le site actuel n'a presque que des photos de banques d'images (équipes souriantes), écartées. Utilisées : le portrait de Yann et sa photo du coucher de soleil sur la mer de brouillard (fournie en 1000 px : **l'original en pleine définition** permettrait de l'afficher en grand). Toute vraie photo de Yann en intervention (formation, atelier, de dos ou sans visages reconnaissables) serait bienvenue.
- **Logo** : le site actuel n'en a pas. La maquette propose un mot-symbole (une bulle de parole, un soleil au-dessus d'une ligne de brouillard), à valider.

## Illustrations générées
Les images marquées « Illustration générée » ont été créées avec Grok (xAI) : fauteuils face à face, chaise près de la fenêtre, table de réunion, salle de formation, table et deux tasses, tasse devant le brouillard, salle de réunion, poteau dans le brouillard. **Garder la mention « Illustration générée » sur le site final.** Aucune ne montre une personne ni un lieu réel.

## À la mise en ligne définitive
- Retirer : la consigne noindex (balise robots dans `source/gabarits/commun.mjs` et en-tête X-Robots-Tag dans `vercel.json`), le formulaire simulé (le brancher sur un vrai envoi), le diagnostic reste un outil sans envoi, les mentions « à compléter » du pied de page.
- Remplacer les phrases d'attente ci-dessus par les vraies informations.
- Garder : la mention « Illustration générée ».

## Technique
Site statique (HTML, CSS, JavaScript), pages générées par `node outils/generer.mjs` depuis `donnees/` et `source/`. Le brouillard de l'accueil est dessiné en WebGL (repli en CSS sans WebGL ; contenu lisible sans JavaScript). Audit automatique : `node _audit/audit.mjs`.
