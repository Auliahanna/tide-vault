// The Tide Vault — entry program (Node 22, standard library only).
//
// Hands the game in: copies game/ and screenshots/ from beside this file into
// the output folder and writes dossier.json there with the vendored make.fun
// library, which is the summary the judge reads.
//
// In the grader the output folder is a mount point owned by root: this
// program may write inside it but must never remove, rename, or chmod the
// folder itself, so it clears only the entries inside. It starts empty there;
// clearing the contents only matters for a local rerun.

import { chmodSync, cpSync, existsSync, mkdirSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
for (const name of readdirSync(out)) {
  rmSync(join(out, name), { recursive: true, force: true });
}

cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

const caps = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  game_max_files: 993,
  game_max_bytes: 50331648,
  game_path_max_bytes: 1000,
};
// The grader reads the output as a different user than this program runs as,
// and copies out of the read-only repository keep their read-only modes, so
// leave every directory enterable (0755) and every file readable (0644).
function makeReadable(dir: string): void {
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      chmodSync(path, 0o755);
      makeReadable(path);
    } else if (entry.isFile()) {
      chmodSync(path, 0o644);
    }
  }
}
makeReadable(out);

const dossier = buildDossier(out, caps);
writeFileSync(join(out, 'dossier.json'), dossier, { mode: 0o644 });
chmodSync(join(out, 'dossier.json'), 0o644);
console.log(`tide-vault: game, screenshots and dossier.json (${Buffer.byteLength(dossier)} bytes) written to ${out}`);
