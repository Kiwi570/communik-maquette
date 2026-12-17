/* Accueil · direction « Au-dessus du brouillard ».
   1. Le moment (data-moment) : la montée à travers la mer de brouillard, scène collante pilotée par le défilement.
   2. Constat · 3. Yann · 4. Coaching · 5. Formations · 6. Médiation · 7. Sécurité psychologique · 8. Appel (à l'aube). */
import { html, brut } from '../../outils/gabarit.mjs';

export const page = { cle: 'accueil', fichier: 'index', imagePartage: 'brouillard-coucher-1000.webp' };

/* Deux chaînes de montagnes : large (ordinateur, tablette) et étroite (téléphone). Les sommets nommés
   sont aux mêmes positions que les étiquettes (pourcentages du cadre .brume-monts). */
const MONTS_LARGE = `<svg class="monts monts--large" viewBox="0 0 1600 400" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs><linearGradient id="pres-degrade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F2D46"/><stop offset=".55" stop-color="#26364F"/><stop offset=".82" stop-color="#6F7F98"/><stop offset="1" stop-color="#DCE3EA"/></linearGradient></defs>
  <path class="monts-loin" d="M0 400V236L140 198L230 222L330 150L420 184L520 128L600 166L700 108L780 146L880 88L980 136L1060 98L1160 146L1280 102L1380 156L1480 118L1600 166V400Z"/>
  <path class="monts-pres" d="M0 400V292L90 256L170 276L260 212L330 236L400 95L455 150L500 136L560 206L640 172L720 122L800 40L860 106L905 96L960 160L1040 142L1110 176L1200 70L1255 130L1300 120L1370 190L1440 166L1520 222L1600 202V400Z"/>
  <path class="monts-neige" d="M400 95L424 120L414 118L404 128L394 117L382 124ZM800 40L830 76L816 72L806 84L795 71L781 79L770 74ZM1200 70L1226 99L1214 96L1204 106L1193 95L1180 101Z"/>
</svg>`;
const MONTS_ETROIT = `<svg class="monts monts--etroit" viewBox="0 0 400 360" preserveAspectRatio="none" aria-hidden="true" focusable="false">
  <defs><linearGradient id="pres-degrade-e" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#1F2D46"/><stop offset=".55" stop-color="#26364F"/><stop offset=".82" stop-color="#6F7F98"/><stop offset="1" stop-color="#DCE3EA"/></linearGradient></defs>
  <path class="monts-loin" d="M0 360V200L60 160L120 186L170 120L230 152L280 104L340 140L400 112V360Z"/>
  <path class="monts-pres" d="M0 360V252L40 228L70 206L100 120L125 150L150 140L175 176L200 55L228 110L250 100L275 150L300 85L322 120L345 114L370 170L400 160V360Z"/>
  <path class="monts-neige" d="M100 120L114 136L108 135L102 142L95 134L88 138ZM200 55L217 78L209 76L203 84L196 75L188 80ZM300 85L315 103L308 101L302 108L295 100L288 104Z"/>
</svg>`;

export default (c) => html`
<section class="brume" id="debut" data-moment data-scene aria-labelledby="titre-accueil">
  <div class="brume-cadre" data-collant>
    <div class="brume-ciel" aria-hidden="true"></div>
    <div class="brume-soleil" data-iris-centre="disque" aria-hidden="true"></div>
    <div class="brume-monts" aria-hidden="true" data-effet="montee-brouillard">${brut(MONTS_LARGE)}${brut(MONTS_ETROIT)}</div>
    <canvas class="brume-canvas" aria-hidden="true" data-audit-ignorer></canvas>
    <div class="brume-repli" aria-hidden="true"></div>

    <div class="brume-etapes">
      <div class="brume-etape brume-etape--0 actif" data-etape="0">
        <p class="surtitre brume-surtitre">${c.t('accueil.moment.surtitre')}</p>
        <h1 id="titre-accueil" class="brume-titre" data-anime="gsap"><span class="brume-ligne">${c.t('accueil.moment.titreA')}</span> <span class="brume-ligne"><em>${c.t('accueil.moment.titreB')}</em></span></h1>
        <p class="brume-texte">${c.t('accueil.moment.texte')}</p>
        <p class="brume-actions">
          ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.moment.action'), attrs: 'data-action-principale data-survol="magnetique"' })}
          <span class="brume-info" data-info-cle>${c.t('accueil.moment.info')}</span>
        </p>
      </div>

      <div class="brume-etape brume-etape--1" data-etape="1">
        <p class="surtitre">${c.t('accueil.moment.e1Label')}</p>
        <ul class="brume-fiches" role="list">
          <li class="brume-fiche" style="--i:0">${c.t('accueil.moment.s1')}</li>
          <li class="brume-fiche" style="--i:1">${c.t('accueil.moment.s2')}</li>
          <li class="brume-fiche" style="--i:2">${c.t('accueil.moment.s3')}</li>
        </ul>
        <p class="brume-note">${c.t('accueil.moment.e1Texte')}</p>
      </div>

      <div class="brume-etape brume-etape--2" data-etape="2">
        <p class="surtitre">${c.t('accueil.moment.e2Label')}</p>
        <ol class="brume-temps" aria-label="${c.s('accueil.moment.region')}">
          <li style="--i:0"><span class="brume-num" aria-hidden="true">1</span><strong>${c.t('accueil.moment.t1Titre')}</strong><span>${c.t('accueil.moment.t1')}</span></li>
          <li style="--i:1"><span class="brume-num" aria-hidden="true">2</span><strong>${c.t('accueil.moment.t2Titre')}</strong><span>${c.t('accueil.moment.t2')}</span></li>
          <li style="--i:2"><span class="brume-num" aria-hidden="true">3</span><strong>${c.t('accueil.moment.t3Titre')}</strong><span>${c.t('accueil.moment.t3')}</span></li>
        </ol>
      </div>

      <div class="brume-etape brume-etape--3" data-etape="3">
        <h2 class="brume-sommet-titre">${c.t('accueil.moment.e3Titre')}</h2>
      </div>
    </div>

    <ul class="brume-cimes" role="list">
      <li class="cime cime--1">${c.lien('interventions', { ancre: 'coaching', classe: 'cime-lien', texte: html`<strong>${c.t('accueil.moment.c1')}</strong><span>${c.t('accueil.moment.c1d')}</span>` })}</li>
      <li class="cime cime--2">${c.lien('interventions', { ancre: 'formations', classe: 'cime-lien', texte: html`<strong>${c.t('accueil.moment.c2')}</strong><span>${c.t('accueil.moment.c2d')}</span>` })}</li>
      <li class="cime cime--3">${c.lien('interventions', { ancre: 'mediation', classe: 'cime-lien', texte: html`<strong>${c.t('accueil.moment.c3')}</strong><span>${c.t('accueil.moment.c3d')}</span>` })}</li>
    </ul>
  </div>
</section>

<section class="constat fond-brume" id="constat">
  <div class="conteneur constat-grille">
    <p class="surtitre" data-anime>${c.t('accueil.manifeste.surtitre')}</p>
    <h2 class="constat-titre" data-anime>${c.t('accueil.manifeste.titreA')} <span class="bulle-mots" data-effet="bulle-qui-se-dit"><em>${c.t('accueil.manifeste.titreB')}</em></span>&nbsp;${c.t('accueil.manifeste.titreC')}</h2>
    <div class="constat-corps">
      <p data-anime="mots">${c.t('accueil.manifeste.texte')}</p>
      <ul class="constat-mots" role="list" data-effet="mots-qui-se-raturent">${c.a('accueil.manifeste.mots').map((m, i) => html`<li style="--i:${i}"><span>${m}</span></li>`)}</ul>
    </div>
  </div>
</section>

<section class="yann" id="yann">
  <div class="conteneur yann-grille">
    ${c.media({ nom: 'yann-chappuis', alt: c.s('accueil.yann.alt'), classe: 'yann-media', cadrage: '50% 40%', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe" data-fx-force="8"' })}
    <div class="yann-texte">
      <p class="surtitre" data-anime>${c.t('accueil.yann.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.yann.titre')}</h2>
      <p data-anime="mots">${c.t('accueil.yann.texte')}</p>
      <dl class="yann-chiffres" data-anime="cascade">
        <div><dt>${c.t('accueil.yann.c1')}</dt><dd>${c.t('accueil.yann.c1l')}</dd></div>
        <div><dt>${c.t('accueil.yann.c2')}</dt><dd>${c.t('accueil.yann.c2l')}</dd></div>
        <div><dt>${c.t('accueil.yann.c3')}</dt><dd>${c.t('accueil.yann.c3l')}</dd></div>
      </dl>
      <div class="parcours-ligne" aria-hidden="true"><span class="parcours-trait" data-effet="ligne-du-parcours"></span><span class="parcours-jalon parcours-jalon--a">${c.t('accueil.yann.jalon1')}</span><span class="parcours-jalon parcours-jalon--b">${c.t('accueil.yann.jalon2')}</span></div>
      <p data-anime>${c.lien('a-propos', { classe: 'lien-fleche', texte: c.t('accueil.yann.lien') })}</p>
    </div>
  </div>
</section>

<section class="coaching-accueil fond-brume" id="coaching">
  <div class="conteneur coaching-accueil-grille">
    <figure class="recul" data-effet="prendre-du-recul">
      ${c.media({ nom: 'grok/coaching', alt: c.s('accueil.coaching.alt'), classe: 'recul-media', sizes: '(max-width: 760px) 100vw, 45vw' })}
      <figcaption class="recul-legende" aria-hidden="true">${c.t('accueil.coaching.recul')}</figcaption>
    </figure>
    <div class="coaching-accueil-texte">
      <p class="surtitre" data-anime>${c.t('accueil.coaching.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.coaching.titre')}</h2>
      <div class="coaching-accueil-blocs" data-anime="cascade">
        <div><h3>${c.t('accueil.coaching.cadresTitre')}</h3><p>${c.t('accueil.coaching.cadres')}</p></div>
        <div><h3>${c.t('accueil.coaching.equipesTitre')}</h3><p>${c.t('accueil.coaching.equipes')}</p></div>
      </div>
      <p data-anime>${c.lien('interventions', { ancre: 'coaching', classe: 'lien-fleche', texte: c.t('accueil.coaching.lien') })}</p>
    </div>
  </div>
</section>

<section class="formations" id="formations">
  <div class="conteneur">
    <div class="formations-tete">
      <div>
        <p class="surtitre" data-anime>${c.t('accueil.formations.surtitre')}</p>
        <h2 data-anime="lignes">${c.t('accueil.formations.titre')}</h2>
        <p data-anime>${c.t('accueil.formations.texte')}</p>
      </div>
      ${c.media({ nom: 'grok/formation', alt: c.s('accueil.formations.alt'), classe: 'formations-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-anime="rideau"' })}
    </div>
    <div class="regle" data-effet="regle-modulable" aria-hidden="true">
      <span class="regle-borne">${c.t('accueil.formations.regleDebut')}</span>
      <span class="regle-piste"><span class="regle-trait"></span><span class="regle-curseur"></span></span>
      <span class="regle-borne">${c.t('accueil.formations.regleFin')} <em>${c.t('accueil.formations.regleSur')}</em></span>
    </div>
    <div class="formations-listes">
      <div>
        <h3 class="formations-sous" data-anime>${c.t('accueil.formations.principales')}</h3>
        <ul class="formations-cartes" role="list" data-anime="cascade">${c.a('formations').filter((f) => f.principale).map((f) => html`<li class="formation-carte"><span class="formation-pastille formation-pastille--${f.cle}" aria-hidden="true"></span><strong>${f.titre}</strong><span>${f.public}</span></li>`)}</ul>
      </div>
      <div>
        <h3 class="formations-sous" data-anime>${c.t('accueil.formations.autres')}</h3>
        <ul class="formations-autres" role="list" data-anime="cascade">${c.a('formations').filter((f) => !f.principale).map((f) => html`<li><strong>${f.titre}</strong><span>${f.public}</span></li>`)}</ul>
        <p data-anime>${c.lien('interventions', { ancre: 'formations', classe: 'lien-fleche', texte: c.t('accueil.formations.lien') })}</p>
      </div>
    </div>
  </div>
</section>

<section class="mediation fond-brume" id="mediation">
  <div class="conteneur mediation-grille">
    <div class="mediation-texte">
      <p class="surtitre" data-anime>${c.t('accueil.mediation.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.mediation.titre')}</h2>
      <p data-anime>${c.t('accueil.mediation.texte')}</p>
      <ol class="mediation-temps" role="list" data-anime="cascade">
        <li>${c.t('accueil.mediation.p1')}</li><li>${c.t('accueil.mediation.p2')}</li><li>${c.t('accueil.mediation.p3')}</li>
      </ol>
      <p class="mediation-engagement" data-anime>${c.t('accueil.mediation.engagement')}</p>
      <p data-anime>${c.lien('interventions', { ancre: 'mediation', classe: 'lien-fleche', texte: c.t('accueil.mediation.lien') })}</p>
    </div>
    <div class="mediation-visuel">
      ${c.media({ nom: 'grok/mediation', alt: c.s('accueil.mediation.alt'), classe: 'mediation-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-fx="zoom"' })}
      <div class="bulles" aria-hidden="true">
        <span class="bulle bulle--a" data-effet="bulles-qui-se-rejoignent"></span>
        <span class="bulle bulle--b" data-effet="bulles-qui-se-rejoignent"></span>
      </div>
    </div>
  </div>
</section>

<section class="facteur" id="securite">
  <div class="conteneur facteur-grille">
    <div class="facteur-texte">
      <p class="surtitre" data-anime>${c.t('accueil.securite.surtitre')}</p>
      <h2 data-anime="lignes">${c.t('accueil.securite.titre')}</h2>
      <p data-anime>${c.t('accueil.securite.texte')}</p>
      <p data-anime>${c.lien('securite', { classe: 'lien-fleche', texte: c.t('accueil.securite.lien') })}</p>
    </div>
    <div class="facteur-visuel">
      <p class="facteur-chiffre"><span class="facteur-nombre" data-compteur="180">180</span><span class="facteur-legende">${c.t('accueil.securite.chiffreLegende')}</span></p>
      <ol class="facteur-liste" data-effet="premier-facteur">${c.a('accueil.securite.facteurs').map((f, i) => html`<li style="--i:${i}"><span class="facteur-nom">${f}</span><span class="facteur-barre" aria-hidden="true"></span></li>`)}</ol>
    </div>
  </div>
</section>

<section class="appel fond-aube" id="appel">
  <span class="appel-soleil" data-effet="aube" aria-hidden="true"></span>
  <div class="conteneur appel-grille">
    <div class="appel-texte">
      <h2 class="appel-titre" data-anime="lignes">${c.t('accueil.appel.titreA')} <em>${c.t('accueil.appel.titreB')}</em></h2>
      <p data-anime>${c.t('accueil.appel.texte')}</p>
      <p class="appel-actions" data-anime>
        ${c.lien('contact', { classe: 'bouton', texte: c.t('accueil.appel.action'), attrs: 'data-survol="magnetique"' })}
      </p>
      <p class="appel-direct" data-anime>${c.t('accueil.appel.ou')} <a href="tel:${c.site.contact.telephoneLien}">${c.site.contact.telephone}</a></p>
    </div>
    ${c.media({ nom: 'brouillard-coucher', alt: c.s('accueil.appel.alt'), classe: 'appel-media', sizes: '(max-width: 760px) 100vw, 45vw', attrs: 'data-anime="rideau"' })}
  </div>
</section>
`;
