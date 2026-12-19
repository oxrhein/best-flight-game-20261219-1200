// Sinta and the Last Twin Otter over the Banda Sea — a best-flight-game
// entry (Node 22, standard library only).
//
// The game is this directory's game/ folder: one static index.html a
// desktop browser loads offline (canvas art, WebAudio, no library, no
// network request). This program hands it in: it copies game/ and
// screenshots/ from beside this file to the output directory and writes
// dossier.json, the summary the judge reads, with the vendored make.fun
// library.
//
// The game: pilot Sinta Rahmadani flies the battered Twin Otter
// "Kancil" through one night ahead of Cyclone Laras — 12 sorties,
// 24 stages, 4 monsoon fronts, 18 hangar refits, 24 feats. Thread the
// approach rings, dodge storm cells and frigate birds, mind fuel and
// hull, and land slow and gentle on coral strips from Run Island to
// Banda Neira before dawn. Chase and cockpit cameras, lit instruments,
// altitude / speed / heading HUD, minimap, keyboard and mouse.
//
// Screenshots: cover board, ring-threading flight, Front IV final
// approach in rain, and the 18-refit hangar — all real captures of the
// game running (see shots.json for the ?shot= presets).
//
// Serve it locally with `node serve.ts`, then open http://localhost:8080.
// Outside the grader's container, MAKEFUN_OUTPUT_DIR stands in for /output:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-game.ts';

const here = fileURLToPath(new URL('.', import.meta.url));
const out = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(out, { recursive: true });
cpSync(join(here, 'game'), join(out, 'game'), { recursive: true });
mkdirSync(join(out, 'screenshots'), { recursive: true });
if (existsSync(join(here, 'screenshots'))) {
  cpSync(join(here, 'screenshots'), join(out, 'screenshots'), { recursive: true });
}

// The scorer's own caps: only text_max_bytes shapes the bytes; the others
// refuse an entry the scorer would refuse (more than 4 screenshots or one
// over 256 KiB; more than 993 files in game/ or 48 MiB of game files).
writeFileSync(
  join(out, 'dossier.json'),
  buildDossier(out, {
    text_max_bytes: 163840,
    screenshots: { max: 4, max_bytes: 262144 },
    game_max_files: 993,
    game_max_bytes: 50331648,
    game_path_max_bytes: 1000,
  }),
);
