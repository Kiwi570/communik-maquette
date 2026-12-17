# Plans · Communik · direction A « Au-dessus du brouillard »

Palette : nuit #172235 (fond dominant), brume #E9ECF0 (sections pratiques), brouillard #B8C9D6 (traits, texte secondaire sur nuit), aube #F0A35E (boutons, texte nuit, 7,7:1).
Polices : Newsreader (titres ; romain et italique sur l'ouverture et deux titres au plus par page) + DM Sans (texte).
Voile : forme « vague » (bord ondulé, comme une nappe de brouillard), fond nuit.

## Plan du site (v1)
- Accueil `/`
- Interventions `/interventions` : démarche, coaching, formations, médiation, personne de confiance
- Sécurité psychologique `/securite-psychologique`
- À propos `/a-propos`
- Contact `/contact`
- 404
Menu : Interventions · Sécurité psychologique · À propos · Contact · bouton « 30 min offertes ».

### Accueil (≈ 11 écrans, dont 4 de scène collante)
1. Ouverture et moment « La montée au-dessus du brouillard » (data-moment, scène collante 400svh, 320svh sur téléphone) : remplace le bloc « Comment j'interviens ».
2. Manifeste « Osent-elles dire quand ça ne va pas ? » (brume) : absentéisme, conflits, désengagement → retrouver la confiance et mieux se parler.
3. La sécurité psychologique en bref (nuit) : Google, 180 équipes, cinq facteurs, le premier mis en avant → page.
4. Formations (brume) : 3 principales en grand, 3 autres en liste, modulables de quelques heures à plusieurs jours → interventions#formations.
5. Yann Chappuis (nuit) : portrait réel, depuis 2012, plus de 20 ans, plusieurs milliers de personnes formées, infirmier de formation, Psychsafety 2025 → à propos.
6. Médiation (brume) : quand le conflit s'enlise ; cadre confidentiel, neutre, bienveillant ; trois temps.
7. Grand appel (nuit) : 30 minutes offertes, téléphone ou visio ; photo du coucher de soleil sur le brouillard (vraie photo du client).

### Interventions (ouverture : grand titre puis bandeau photo)
Titre sur trois lignes, les trois situations ; bandeau photo des deux fauteuils face à face (Grok). Sous-navigation collante. 1. La démarche en trois temps. 2. Coaching (cadres / équipes). 3. Formations (six, modulables, citation « une ou deux journées… »). 4. Médiation (quand, cadre, trois temps, engagement). 5. Personne de confiance en entreprise. 6. Fin : bande courte « Échangeons sur votre situation ».

### Sécurité psychologique (ouverture : chiffre en très grand)
« 180 » géant et 180 points dessinés en code. 1. Définition (Amy Edmondson) en grande phrase. 2. Les cinq facteurs. 3. Les quatre conditions (Timothy Clark), qui se construisent ensemble. 4. L'impact. 5. Et dans votre équipe ? quatre questions, sans score (photo Grok). 6. Pour aller plus loin (Psychsafety, Google, Loyco). 7. Fin : carte « 30 minutes offertes ».

### À propos (ouverture : photo et titre côte à côte)
Portrait en grand. 1. Le parcours en frise (infirmier, formateur, coach et médiateur depuis 2012, sécurité psychologique 2025). 2. Les publics (soin, éducation, associatif, entreprises, particuliers). 3. Les thèmes. 4. Au-dessus du brouillard (sa photo). 5. Fin : rappel du téléphone.

### Contact (ouverture : titre et formulaire)
Photo Grok (tasse et carnet devant le brouillard) ; formulaire simulé (prénom, nom, e-mail, téléphone facultatif, sujet, téléphone ou visio, message), coordonnées, nLPD.

## Plan d'animation
**Intro (2,3 s, chaque arrivée et rechargement)** : 0,0 s panneau nuit ; 0,3 s le mot-symbole « communik » apparaît au centre, un disque pâle s'allume derrière ; 1,0 s le mot-symbole glisse jusqu'au soleil voilé de la page (`data-iris-centre="disque"`) ; 1,2 à 2,3 s le panneau s'ouvre en cercle depuis le soleil sur la mer de brouillard, les lignes du titre montent ; 3,0 s le brouillard dérive, la page est libre.
**Voile** : vague nuit, logo et nom de la page.

**Moment** « montee-brouillard » (WebGL, défilement + pointeur) : 0 % dans la brume, le titre et le bouton ; 15-40 % trois fiches dans la brume (une équipe qui s'évite, un conflit qui dure, un manager qui s'épuise) ; 40-70 % la brume s'éclaircit, trois temps (30 min offertes, évaluation, sur mesure) ; 70-100 % au-dessus de la mer de brouillard, ciel d'aube, soleil levé, trois cimes nommées Coaching, Formation, Médiation (liens). Le pointeur ou le doigt écarte la brume. Sans WebGL : dégradé et nappes en CSS. Sans JavaScript : contenu en flux.

**Petites animations** (data-effet) :
- Accueil : `bulle-qui-se-dit` (manifeste : « ça ne va pas » s'écrit et une bulle se trace autour) · `premier-facteur` (les cinq facteurs, le premier s'allume et grandit) · `regle-modulable` (une règle « quelques heures → plusieurs jours » se trace, curseur qui glisse) · `ligne-du-parcours` (2012 → 2025 se trace sous les chiffres) · `bulles-qui-se-rejoignent` (deux bulles venues des bords se rejoignent au centre) · `aube` (le ciel de l'appel final s'éclaire et le soleil monte au défilement).
- Interventions : `chemin-qui-se-trace` (le trait relie les trois temps) · `table-ronde` (une table rectangulaire s'arrondit : cadre neutre).
- Sécurité psychologique : `cent-quatre-vingts` (180 points qui s'allument en vague) · `quatre-ensemble` (quatre jauges qui montent ensemble).
- À propos : `frise-du-parcours` (frise tracée, jalons qui s'allument).
- Contact : `onde-du-telephone` (ondes qui partent du numéro).
- Partout : titres en lignes, cartes en cascade, photos en parallaxe ou rideau.

## Plan des images
Vraies : portrait de Yann (À propos, accueil), coucher de soleil sur le brouillard (appel final, À propos, 1000 px : en moyen seulement, original à demander).
Grok (10 fichiers, sans visage) : ouverture-interventions (+ téléphone), coaching, equipe, formation, mediation, contact (+ téléphone), diagnostic, 404.
Dessiné en code : le brouillard et les cimes de l'accueil, les 180 points, les jauges, les frises, le mot-symbole.
Écartées : les photos d'équipes de banques d'images.
