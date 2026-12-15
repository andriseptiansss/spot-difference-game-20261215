// Harbor Twins entrypoint (Node 22, standard library only). The game is
// the game/ folder beside this file: plain static files a desktop browser
// loads offline. This program hands it in: it copies game/ and
// screenshots/ to /output and writes /output/dossier.json with the
// vendored make.fun library, the summary the judge reads.
//
// Play it locally with `node serve.ts`, then open the address it prints.
// Outside the grader, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, readdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier, DossierError, type DossierCaps } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// Fail early with a plain message if the game folder is missing its
// entry page, instead of handing in an empty dossier.
if (!existsSync(join(here, 'game', 'index.html'))) {
  console.error('main.ts: game/index.html not found next to main.ts, nothing handed in');
  process.exit(1);
}

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The caps the scorer applies, so a local run refuses exactly what it would refuse.
const caps: DossierCaps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};

try {
  const dossier = buildDossier(out, caps);
  writeFileSync(join(out, 'dossier.json'), dossier);
  const shots = readdirSync(join(out, 'screenshots')).length;
  console.log('dossier.json (' + dossier.length + ' bytes) written to ' + out +
    ' with ' + shots + ' screenshot(s)');
} catch (err) {
  if (!(err instanceof DossierError)) throw err;
  console.error('main.ts: no dossier.json written: ' + err.message);
  process.exitCode = 1;
}
