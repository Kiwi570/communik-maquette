/* Sécurité psychologique · ouverture : le chiffre en très grand et 180 points dessinés en code. */
import { html } from '../../outils/gabarit.mjs';

export const page = { cle: 'securite', fichier: 'securite-psychologique', imagePartage: 'grok/diagnostic-1280.webp' };

export default (c) => html`
<section class="sec-tete" id="debut">
  <div class="conteneur sec-tete-grille">
    <div class="sec-tete-texte">
      <p class="surtitre">${c.t('securite.surtitre')}</p>
      <h1 class="sec-titre" data-anime="gsap"><span class="titre-ligne sec-chiffre">${c.t('securite.chiffre')}</span> <span class="titre-ligne">${c.t('securite.titreA')}</span> <span class="titre-ligne"><em>${c.t('securite.titreB')}</em></span></h1>
      <p class="sec-intro">${c.t('securite.texte')}</p>
      <p class="sec-actions">${c.lien('contact', { classe: 'bouton', texte: c.t('securite.action'), attrs: 'data-action-principale data-survol="magnetique"' })}<span class="sec-info" data-info-cle>${c.t('securite.info')}</span></p>
    </div>
    <figure class="points-cadre" data-visuel data-iris-centre>
      <div class="points" data-effet="cent-quatre-vingts" aria-hidden="true"></div>
      <figcaption>${c.t('securite.pointsLegende')}</figcaption>
    </figure>
  </div>
</section>

<section class="definition fond-brume" id="definition">
  <div class="conteneur">
    <p class="surtitre" data-anime>${c.t('securite.definition.surtitre')}</p>
    <p class="definition-phrase" data-anime="lignes">${c.t('securite.definition.phraseA')} <em>${c.t('securite.definition.phraseB')}</em></p>
    <p class="definition-texte" data-anime>${c.t('securite.definition.texte')}</p>
  </div>
</section>

<section class="facteurs" id="facteurs">
  <div class="conteneur facteurs-grille">
    <div>
      <h2 data-anime="lignes">${c.t('securite.facteurs.titre')}</h2>
      <p data-anime>${c.t('securite.facteurs.texte')}</p>
    </div>
    <ol class="facteurs-liste" role="list" data-anime="cascade">${c.a('securite.facteurs.liste').map((f, i) => html`<li class="${i === 0 ? 'facteurs-premier' : ''}"><span class="facteurs-rang" aria-hidden="true">${i + 1}</span>${f}</li>`)}</ol>
  </div>
</section>

<section class="conditions fond-brume" id="conditions">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('securite.conditions.titre')}</h2>
    <p class="conditions-intro" data-anime>${c.t('securite.conditions.texte')}</p>
    <ul class="conditions-liste" role="list" data-effet="quatre-ensemble">${c.a('securite.conditions.liste').map((x) => html`<li class="condition"><span class="condition-jauge" aria-hidden="true"><span></span></span><h3>${x.nom}</h3><p>${x.texte}</p><p class="condition-sans"><span>${c.t('securite.conditions.sans')}</span> ${x.sans}</p></li>`)}</ul>
  </div>
</section>

<section class="impact" id="impact">
  <div class="conteneur impact-grille">
    <div>
      <h2 data-anime="lignes">${c.t('securite.impact.titre')}</h2>
      <p data-anime>${c.t('securite.impact.texte')}</p>
      <p class="impact-accompagnement" data-anime>${c.t('securite.impact.accompagnement')}</p>
    </div>
    <div class="impact-colonnes" data-anime="cascade">
      <div class="impact-col impact-col--haut"><p class="impact-titre">${c.t('securite.impact.hausseTitre')}</p><ul role="list">${c.a('securite.impact.hausse').map((m) => html`<li>${m}</li>`)}</ul></div>
      <div class="impact-col impact-col--bas"><p class="impact-titre">${c.t('securite.impact.baisseTitre')}</p><ul role="list">${c.a('securite.impact.baisse').map((m) => html`<li>${m}</li>`)}</ul></div>
    </div>
  </div>
</section>

<section class="diagnostic fond-brume" id="diagnostic">
  <div class="conteneur diagnostic-grille">
    <div>
      <h2 data-anime="lignes">${c.t('securite.diagnostic.titre')}</h2>
      <p data-anime>${c.t('securite.diagnostic.texte')}</p>
      ${c.media({ nom: 'grok/diagnostic', alt: c.s('securite.diagnostic.alt'), classe: 'diagnostic-media', sizes: '(max-width: 760px) 100vw, 40vw', attrs: 'data-fx="parallaxe"' })}
    </div>
    <form class="diagnostic-form" data-diagnostic onsubmit="return false"><div class="diag-pile" data-anime="cascade">
      ${c.a('securite.diagnostic.q').map((q, i) => html`<fieldset class="diag-q"><legend><span class="diag-n">${c.t('securite.diagnostic.groupe')} ${i + 1}</span>${q}</legend>
        <div class="diag-choix">${['oui', 'parfois', 'non'].map((v) => html`<label><input type="radio" name="q${i + 1}" value="${v}"><span>${c.t(`securite.diagnostic.${v}`)}</span></label>`)}</div></fieldset>`)}
      <p class="diag-progression" aria-hidden="true">${c.t('securite.diagnostic.progression')} <i></i><i></i><i></i><i></i></p>
      <p class="diag-resultat" data-diagnostic-resultat aria-live="polite" data-vide="${c.t('securite.diagnostic.resultatVide')}" data-tout="${c.t('securite.diagnostic.resultatTout')}" data-doute="${c.t('securite.diagnostic.resultatDoute')}">${c.t('securite.diagnostic.resultatVide')}</p>
      <p>${c.lien('contact', { classe: 'bouton', texte: c.t('securite.diagnostic.action') })}</p>
    </div></form>
  </div>
</section>

<section class="ressources" id="ressources">
  <div class="conteneur">
    <h2 data-anime="lignes">${c.t('securite.ressources.titre')}</h2>
    <ul class="ressources-liste" role="list" data-anime="cascade">${c.a('securite.ressources.liste').map((r) => html`<li><a href="${r.url}" target="_blank" rel="noopener"><strong>${r.titre}</strong><span>${r.note} · <span class="visuellement-cache">${c.t('securite.ressources.nouvelOnglet')}</span>↗</span></a></li>`)}</ul>
  </div>
</section>

<section class="fin-carte fond-brume" id="fin">
  <div class="conteneur">
    <div class="fin-carte-boite" data-anime="cascade">
      <h2>${c.t('securite.fin.titre')}</h2>
      <p>${c.t('securite.fin.texte')}</p>
      <p>${c.lien('contact', { classe: 'bouton', texte: c.t('securite.fin.action') })}</p>
    </div>
  </div>
</section>
`;
