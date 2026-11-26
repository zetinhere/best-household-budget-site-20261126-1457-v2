// Pocket Jars — the hand-in program. Node 22, standard library only.
//
// The site itself is the app/ folder next to this file: plain static files
// (one HTML shell, one stylesheet, six small scripts, no build step, no
// network requests — a browser opens app/index.html and the jars just work).
// This program hands the site in: it copies app/ and the screenshots/ folder
// into the output directory and writes dossier.json there, the summary the
// judge reads (the screenshots, the first load's files and bytes, and the
// source). The summary is built by the vendored make.fun library, which must
// stay exactly as the kit handed it out: the scorer requires dossier.json to
// be byte for byte what its own copy of that library writes.
//
// Run it outside the grader like this:
//   mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
// Inside the grader, MAKEFUN_OUTPUT_DIR is unset and /output is used.

import { cpSync, existsSync, mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { buildDossier } from './vendor/makefun-frontend.ts';

// Where the site lives, and where the hand-in goes.
const repoRoot = fileURLToPath(new URL('.', import.meta.url));
const handInDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// The scorer's own caps: the text budget shapes the dossier's bytes, and the
// rest refuse an entry the scorer would refuse outright — more than four
// screenshots, or one over 256 KiB; more than 993 files and directories in
// app/, or 16 MiB of app files (app/ shares /output's own 1000-entry cap
// with screenshots/ and dossier.json).
const DOSSIER_LIMITS = {
  text_max_bytes: 163840,
  screenshots: { max: 4, max_bytes: 262144 },
  app_max_files: 993,
  app_max_bytes: 16777216,
};

function handIn(folder, target) {
  if (existsSync(join(repoRoot, folder))) {
    cpSync(join(repoRoot, folder), join(handInDir, target), { recursive: true });
  }
}

mkdirSync(handInDir, { recursive: true });
handIn('app', 'app');
mkdirSync(join(handInDir, 'screenshots'), { recursive: true });
handIn('screenshots', 'screenshots');
writeFileSync(join(handInDir, 'dossier.json'), buildDossier(handInDir, DOSSIER_LIMITS));
