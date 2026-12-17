/* Part du premier écran qui change seule en 2 s (comme l'aperçu), sur l'accueil. */
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/usr/local/lib/node_modules_global/playwright'); }
const sharp = require('/usr/local/lib/node_modules_global/sharp');
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const p = await (await b.newContext({ viewport: { width: w, height: h }, hasTouch: w < 760, isMobile: w < 760 })).newPage();
  await p.goto(srv.adresse + '/'); await p.waitForTimeout(3500);
  const a = await sharp(await p.screenshot()).raw().toBuffer({ resolveWithObject: true });
  await p.waitForTimeout(2000);
  const c = await sharp(await p.screenshot()).raw().toBuffer({ resolveWithObject: true });
  let n = 0, tot = 0; for (let i = 0; i < a.data.length; i += a.info.channels * 4) { tot++; const d = Math.abs(a.data[i] - c.data[i]) + Math.abs(a.data[i + 1] - c.data[i + 1]) + Math.abs(a.data[i + 2] - c.data[i + 2]); if (d > 24) n++; }
  console.log(w, 'x', h, ':', Math.round(n / tot * 100), '% change en 2 s');
}
await b.close(); await srv.fermer(); process.exit(0);
