// Boost X entry (Node 22, standard library only).
// The entry itself is the four X posts listed in POSTS.json, each quoting a
// different @makefunai post with the play code makefun-tandem-crescent-mosaic.
// This program validates POSTS.json (1-4 distinct x.com status URLs from one
// account), copies it to the output directory and exits 0.
import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const posts: unknown = JSON.parse(readFileSync(join(botDir, 'POSTS.json'), 'utf8')).posts;
if (!Array.isArray(posts) || posts.length < 1 || posts.length > 4) {
  throw new Error('POSTS.json must list 1 to 4 posts');
}
const handles = new Set<string>();
for (const post of posts) {
  const match = typeof post === 'string'
    ? post.match(/^https:\/\/x\.com\/([A-Za-z0-9_]+)\/status\/\d+$/)
    : null;
  if (!match) throw new Error(`not an x.com status URL: ${String(post)}`);
  handles.add(match[1].toLowerCase());
}
if (handles.size !== 1 || new Set(posts).size !== posts.length) {
  throw new Error('posts must be distinct and from one X account');
}

mkdirSync(outputDir, { recursive: true });
copyFileSync(join(botDir, 'POSTS.json'), join(outputDir, 'POSTS.json'));
console.log(`boost-x entry: ${posts.length} posts from @${[...handles][0]}`);
