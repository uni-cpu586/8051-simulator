import fs from 'node:fs/promises';
import path from 'node:path';
import { build } from 'esbuild';
import { minify } from 'html-minifier-terser';

const SRC = path.resolve('src');
const DIST = path.resolve('dist');
const ASSETS_SRC = path.join(SRC, 'assets');
const ASSETS_DIST = path.join(DIST, 'assets');

await fs.rm(DIST, { recursive: true, force: true });
await fs.mkdir(ASSETS_DIST, { recursive: true });

// 1. Minify all JS & CSS assets with esbuild (strips comments, shortens identifiers, compacts code)
const assetFiles = await fs.readdir(ASSETS_SRC);
const jsEntries = assetFiles.filter(f => f.endsWith('.js')).map(f => path.join(ASSETS_SRC, f));
const cssEntries = assetFiles.filter(f => f.endsWith('.css')).map(f => path.join(ASSETS_SRC, f));

await build({
  entryPoints: [...jsEntries, ...cssEntries],
  outdir: ASSETS_DIST,
  bundle: false,
  minify: true,
  legalComments: 'none',
  target: ['es2020', 'chrome90', 'firefox90', 'safari15']
});

// 2. Minify HTML pages & enforce upgrade-insecure-requests in production CSP
for (const page of ['index.html', 'dual.html']) {
  let html = await fs.readFile(path.join(SRC, page), 'utf8');
  html = html.replace(
    "form-action 'self' https://api.web3forms.com\">",
    "form-action 'self' https://api.web3forms.com; upgrade-insecure-requests\">"
  );
  const out = await minify(html, {
    collapseWhitespace: true,
    conservativeCollapse: false,
    removeComments: true,
    removeRedundantAttributes: true,
    minifyCSS: true,
    minifyJS: false
  });
  await fs.writeFile(path.join(DIST, page), out, 'utf8');
}

// 3. Copy optional _headers (Cloudflare Pages security headers) & .nojekyll (GitHub Pages)
try {
  await fs.copyFile(path.join(SRC, '_headers'), path.join(DIST, '_headers'));
} catch { /* optional */ }
await fs.writeFile(path.join(DIST, '.nojekyll'), '', 'utf8');

// 4. Report size savings
async function dirSize(dir) {
  let total = 0;
  for (const entry of await fs.readdir(dir, { withFileTypes: true })) {
    const p = path.join(dir, entry.name);
    total += entry.isDirectory() ? await dirSize(p) : (await fs.stat(p)).size;
  }
  return total;
}
const srcBytes = await dirSize(SRC);
const distBytes = await dirSize(DIST);
const pct = (((srcBytes - distBytes) / srcBytes) * 100).toFixed(1);
console.log(`Built dist/: ${(srcBytes / 1024).toFixed(1)} KB -> ${(distBytes / 1024).toFixed(1)} KB (-${pct}%)`);
