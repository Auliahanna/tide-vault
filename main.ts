// Hands The Tide Vault in: copies game/ and screenshots/ to the output
// directory and writes dossier.json with the kit's own buildDossier, so
// the dossier the judge reads is byte for byte the one the gate rebuilds.
import { cpSync, mkdirSync, writeFileSync, rmSync, existsSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { buildDossier } from "./vendor/makefun-game.ts";

const here = dirname(fileURLToPath(import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";

if (existsSync(out)) rmSync(out, { recursive: true, force: true });
mkdirSync(out, { recursive: true });
cpSync(join(here, "game"), join(out, "game"), { recursive: true });
cpSync(join(here, "screenshots"), join(out, "screenshots"), { recursive: true });

const dossier = buildDossier(here, {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
});
writeFileSync(join(out, "dossier.json"), dossier);
console.log(`tide-vault: game, screenshots and dossier.json (${dossier.length} bytes) written to ${out}`);
