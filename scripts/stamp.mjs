// Run after esbuild, as part of `npm run build`.
//
// 1. Every script and stylesheet link in index.html gets ?v=<fingerprint of that file>. A
//    browser holding an old bundle.js then cannot pair it with a new page: the new page asks
//    for a different address, so a plain reload always gets a matching set. Before this, the
//    first ten minutes after a release (GitHub Pages' cache time) could mix the two.
// 2. The page's alert-build meta and version.json get the same build id, worked out from the
//    whole published page. An open tab compares its own id with version.json's to learn that a
//    newer version is out - see src/js/status.js.
//
// Running it twice changes nothing; it only rewrites what has changed.

import { readFileSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const hash = (buf) => createHash('sha256').update(buf).digest('hex');

let html = readFileSync(join(root, 'index.html'), 'utf8');

html = html.replace(/(<(?:script|link)\b[^>]*?\b(?:src|href)=")((?:dist|plugins|src\/css)\/[^"?]+\.(?:js|css))(?:\?v=[0-9a-f]+)?(")/g,
    (_, pre, path, post) => `${pre}${path}?v=${hash(readFileSync(join(root, path))).slice(0, 10)}${post}`);

const version = (html.match(/<meta name="alert-version" content="([^"]*)">/) || [])[1] || 'unknown';
const withoutBuild = html.replace(/(<meta name="alert-build" content=")[^"]*(">)/, '$1$2');
const build = hash(withoutBuild).slice(0, 12);
html = html.replace(/(<meta name="alert-build" content=")[^"]*(">)/, `$1${build}$2`);

writeFileSync(join(root, 'index.html'), html);
writeFileSync(join(root, 'version.json'), JSON.stringify({ version, build }, null, 2) + '\n');
console.log(`stamped ${version} build ${build}`);
