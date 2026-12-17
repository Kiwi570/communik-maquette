/* Le moment de l'accueil : la montée au-dessus de la mer de brouillard.
   Scène collante (CSS sticky) pilotée par le défilement : la brume (WebGL, un seul shader plein cadre à basse résolution)
   s'éclaircit, la mer de brouillard descend, l'aube se lève, trois cimes nommées apparaissent.
   Le pointeur ou le doigt écarte la brume ; elle se referme d'elle-même en une seconde.
   Les étapes de texte changent par paliers (classe .actif, transition en temps), jamais au milieu d'un fondu lié au défilement.
   Sans WebGL : html.sans-webgl (nappes en CSS). Sans JavaScript ou en secours : contenu en flux (site.css). */
import { boucle } from './socle/index.js?v=2';

const VS = 'attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}';
const FS = `precision mediump float;
varying vec2 v;
uniform vec2 uRes;uniform float uT,uP,uAube,uBord;uniform vec3 uM;uniform vec2 uSun;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1.,0.)),f.x),mix(h(i+vec2(0.,1.)),h(i+vec2(1.,1.)),f.x),f.y);}
float fbm(vec2 p){float s=0.,a=.5;mat2 r=mat2(1.6,1.2,-1.2,1.6);for(int i=0;i<4;i++){s+=a*n(p);p=r*p;a*=.5;}return s;}
float fbm2(vec2 p){return .62*n(p)+.38*n(mat2(1.6,1.2,-1.2,1.6)*p);}
void main(){
  vec2 uv=vec2(v.x,1.-v.y);
  float asp=uRes.x/uRes.y;
  vec2 q=vec2(uv.x*asp,uv.y);
  float t=uT;
  vec2 w=vec2(fbm2(q*1.5+vec2(t*.11,0.)),fbm2(q*1.5+vec2(5.2,1.3)-vec2(0.,t*.08)));
  float d=fbm(q*2.1+w*2.2+vec2(t*.22,t*.04));
  float surf=uBord+(fbm2(vec2(q.x*2.2+t*.04,t*.06))-.5)*.13+(d-.5)*.06;
  float mer=smoothstep(surf-.02,surf+.08,uv.y)*smoothstep(.22,.4,uP);
  float prof=smoothstep(surf,surf+.22,uv.y);
  float tout=1.-smoothstep(.28,.6,uP);
  float respire=1.;
  float voile=smoothstep(.42,.86,d)*(1.-uAube*.85);
  float a=max(mer*mix(.84+.16*d,.985,prof),max(tout*(.66+.34*d),voile*.7));
  vec2 dm=vec2((uv.x-uM.x)*asp,uv.y-uM.y);
  float r=.17+.06*(d-.5);
  a*=1.-.9*uM.z*exp(-dot(dm,dm)/(r*r));
  vec2 ds=vec2((uv.x-uSun.x)*asp,uv.y-uSun.y);
  float sg=exp(-dot(ds,ds)*6.)*respire;
  vec3 pale=vec3(.93,.945,.96),ombre=vec3(.64,.70,.79),chaud=vec3(.99,.85,.73);
  vec3 col=mix(ombre,pale,smoothstep(.22,.78,d));
  col=mix(col,vec3(1.,.985,.955),sg*(.5-.3*uAube));
  float haut=1.-smoothstep(surf,surf+.2,uv.y);
  col=mix(col,chaud,uAube*(.38*haut+.3*sg*mer));
  a*=1.-sg*.3*(1.-uAube);
  gl_FragColor=vec4(col*a,a);
}`;

const lisse = (a, b, x) => { const k = Math.min(1, Math.max(0, (x - a) / (b - a))); return k * k * (3 - 2 * k); };
const PALIERS = [0.12, 0.40, 0.66];

export function initBrume() {
  const section = document.querySelector('.brume[data-moment]');
  if (!section) return null;
  const cadre = section.querySelector('.brume-cadre');
  const canvas = section.querySelector('.brume-canvas');
  const etapes = [...section.querySelectorAll('[data-etape]')];
  const telephone = window.matchMedia('(max-width: 760px)');
  const gsap = window.gsap, ST = window.ScrollTrigger;

  /* WebGL : contexte, shader, un triangle plein écran. */
  let gl = null, prog = null, u = {};
  try {
    gl = canvas.getContext('webgl', { premultipliedAlpha: true, alpha: true, antialias: false, powerPreference: 'low-power' });
    if (gl) {
      const sh = (type, src) => { const s = gl.createShader(type); gl.shaderSource(s, src); gl.compileShader(s); if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s)); return s; };
      prog = gl.createProgram();
      gl.attachShader(prog, sh(gl.VERTEX_SHADER, VS)); gl.attachShader(prog, sh(gl.FRAGMENT_SHADER, FS));
      gl.linkProgram(prog);
      if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) throw new Error('lien du shader');
      gl.useProgram(prog);
      const buf = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, buf);
      gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
      const loc = gl.getAttribLocation(prog, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
      ['uRes', 'uT', 'uP', 'uAube', 'uBord', 'uM', 'uSun'].forEach((k) => { u[k] = gl.getUniformLocation(prog, k); });
    }
  } catch (err) { console.warn('[brume] WebGL indisponible', err); gl = null; }
  if (!gl) document.documentElement.classList.add('sans-webgl');

  /* Taille du canvas : la brume est floue, une basse résolution suffit (moitié de l'écran, moins sur téléphone). */
  let echelle = telephone.matches ? 0.38 : 0.38;
  const taille = () => {
    if (!gl) return;
    const w = Math.max(2, Math.round(cadre.clientWidth * echelle)), hh = Math.max(2, Math.round(cadre.clientHeight * echelle));
    if (canvas.width !== w || canvas.height !== hh) { canvas.width = w; canvas.height = hh; gl.viewport(0, 0, w, hh); }
  };

  /* État : progression brute (défilement), lissée (dessin), pointeur. */
  const s = { p: 0, pl: 0, t: 0, mx: 0.5, my: 0.5, cx: 0.5, cy: 0.5, force: 0, dernierGeste: -10, palier: -1 };
  const geometrie = (p) => ({
    bord: -0.18 + lisse(0.3, 0.84, p) * 0.82,
    aube: lisse(0.44, 0.86, p),
    sx: 50 + lisse(0.3, 0.92, p) * (telephone.matches ? 14 : 11),
    sy: (telephone.matches ? 30 : 36) + lisse(0.3, 0.92, p) * (telephone.matches ? 12 : 5),
    monts: 6 - lisse(0.3, 0.9, p) * 6,
    montsO: 0.5 + lisse(0.2, 0.6, p) * 0.5,
  });

  /* Variables CSS posées seulement quand elles changent : le brouillard qui dérive seul ne recalcule pas les styles du cadre. */
  const derniers = {};
  const poser = (k, v) => { if (derniers[k] !== v) { derniers[k] = v; cadre.style.setProperty(k, v); } };
  const poserCss = (g) => {
    poser('--lever', g.aube.toFixed(3));
    poser('--monts-o', g.montsO.toFixed(3));
    poser('--sx', g.sx.toFixed(2) + '%');
    poser('--sy', g.sy.toFixed(2) + '%');
    poser('--monts-y', g.monts.toFixed(2) + '%');
  };

  const dessiner = () => {
    if (!gl) return;
    const g = geometrie(s.pl);
    gl.uniform2f(u.uRes, canvas.width, canvas.height);
    gl.uniform1f(u.uT, s.t);
    gl.uniform1f(u.uP, s.pl);
    gl.uniform1f(u.uAube, g.aube);
    gl.uniform1f(u.uBord, g.bord);
    gl.uniform3f(u.uM, s.cx, s.cy, s.force);
    gl.uniform2f(u.uSun, g.sx / 100, g.sy / 100);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  };

  const palier = (p) => (p < PALIERS[0] ? 0 : p < PALIERS[1] ? 1 : p < PALIERS[2] ? 2 : 3);
  const changerPalier = (n) => {
    if (n === s.palier) return;
    s.palier = n;
    etapes.forEach((e) => e.classList.toggle('actif', +e.dataset.etape === n));
    cadre.classList.toggle('au-dessus', n === 3);
    section.dataset.palier = String(n);
  };

  /* Défilement : progression de la section, mesurée par ScrollTrigger (positions gardées, aucune lecture de mise en page). */
  if (gsap && ST) {
    ST.create({
      trigger: section, start: 'top top', end: 'bottom bottom', invalidateOnRefresh: true,
      onUpdate: (st) => { s.p = st.progress; changerPalier(palier(st.progress)); if (!gl) poserCss(geometrie(s.p)); },
      onRefresh: (st) => { s.p = st.progress; changerPalier(palier(st.progress)); },
    });
  }

  /* Pointeur et doigt : la brume s'écarte, puis se referme. */
  /* Le cadre est collé en haut de l'écran pendant la scène : sa taille gardée suffit (aucune mesure pendant le défilement). */
  let lw = window.innerWidth, lh = window.innerHeight;
  const geste = (x, y) => {
    s.mx = x / lw; s.my = y / lh; s.dernierGeste = s.t;
    if (s.force < 0.02) { s.cx = s.mx; s.cy = s.my; }
  };
  cadre.addEventListener('pointermove', (e) => { if (e.pointerType === 'mouse') geste(e.clientX, e.clientY); }, { passive: true });
  cadre.addEventListener('pointerdown', (e) => geste(e.clientX, e.clientY), { passive: true });
  cadre.addEventListener('touchmove', (e) => { const t0 = e.touches[0]; if (t0) geste(t0.clientX, t0.clientY); }, { passive: true });

  /* Boucle : temps, lissage de la progression et du pointeur (calculés selon le temps écoulé). */
  let lent = 0, images = 0;
  const pas = (dt) => {
    s.t += dt;
    s.pl += (s.p - s.pl) * (1 - Math.exp(-dt * 7));
    if (Math.abs(s.p - s.pl) < 0.0005) s.pl = s.p;
    const actif = s.t - s.dernierGeste < 0.3;
    s.force += ((actif ? 1 : 0) - s.force) * (1 - Math.exp(-dt * (actif ? 7 : 8)));
    if (!actif && s.force < 0.004) s.force = 0;
    s.cx += (s.mx - s.cx) * (1 - Math.exp(-dt * 9));
    s.cy += (s.my - s.cy) * (1 - Math.exp(-dt * 9));
    poserCss(geometrie(s.pl));
    dessiner();
    /* Qualité qui baisse d'elle-même si les images prennent trop de temps. */
    images++; if (dt > 0.024) lent++;
    if (images === 90) { if (lent > 30 && echelle > 0.3) { echelle = Math.max(0.3, echelle - 0.12); taille(); } images = 0; lent = 0; }
  };

  taille();
  window.addEventListener('resize', () => { lw = cadre.clientWidth || window.innerWidth; lh = cadre.clientHeight || window.innerHeight; echelle = telephone.matches ? Math.min(echelle, 0.42) : echelle; taille(); }, { passive: true });
  changerPalier(0);
  poserCss(geometrie(0));
  dessiner();
  /* Boucle lourde : une image sur deux pendant le défilement (le brouillard est flou, l'œil ne le voit pas). */
  boucle(cadre, (dt) => pas(dt), { lourde: true });

  return {
    /* Première image dessinée avant l'ouverture : le cercle de l'intro s'ouvre sur la brume, jamais sur un fond vide. */
    pret: Promise.resolve(),
    etatFinal() { changerPalier(palier(s.p)); s.pl = s.p; poserCss(geometrie(s.p)); dessiner(); },
  };
}
