// Boost X entry (Node 22, standard library only).
// The entry itself is the four X posts listed in POSTS.json, each quoting a
// different @makefunai post with the play code makefun-tandem-crescent-mosaic.
// This program only copies POSTS.json to the output directory and exits 0.
import { copyFileSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
