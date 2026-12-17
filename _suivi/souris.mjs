import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
let pw; try { pw = require('playwright'); } catch { pw = require('/usr/local/lib/node_modules_global/playwright'); }
const sharp = require('/usr/local/lib/node_modules_global/sharp');
import { demarrerServeur } from '../_audit/serveur.mjs';
const srv = await demarrerServeur(process.cwd());
const b = await pw.chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const p = await (await b.newContext({ viewport: { width: 1366, height: 768 } })).newPage();
await p.goto(srv.adresse + '/'); await p.waitForTimeout(3500);
const diff = async (a, c) => { const A = await sharp(a).raw().toBuffer(), C = await sharp(c).raw().toBuffer(); let n = 0, t = 0; for (let i = 0; i < A.length; i += 12) { t++; if (Math.abs(A[i] - C[i]) + Math.abs(A[i+1] - C[i+1]) + Math.abs(A[i+2] - C[i+2]) > 30) n++; } return n / t; };
const mesure = async () => { const a = await p.screenshot(); await p.waitForTimeout(3000); const c = await p.screenshot(); return diff(a, c); };
await p.mouse.move(2, 760); await p.waitForTimeout(900);
for (let k = 0; k < 3; k++) console.log('repos', (await mesure()).toFixed(4));
for (let k = 0; k <= 8; k++) { await p.mouse.move(350 + k * 15, 210 + (k % 3) * 20); await p.waitForTimeout(35); }
await p.mouse.move(410, 230); await p.waitForTimeout(1500);
for (let k = 0; k < 3; k++) console.log('apres souris', (await mesure()).toFixed(4));
console.log(await p.evaluate(() => [...document.querySelectorAll('[data-souris]')].map(e => e.tagName + '.' + e.className)));
await b.close(); await srv.fermer(); process.exit(0);
