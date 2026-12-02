import { readdir, readFile, writeFile } from 'node:fs/promises';
import { join } from 'node:path';

const root = 'dist';
const prefix = '/mtxgc-website-concept';

async function rewriteHtml(directory) {
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) {
      await rewriteHtml(path);
      continue;
    }
    if (!entry.isFile() || !entry.name.endsWith('.html')) continue;
    const source = await readFile(path, 'utf8');
    const output = source.replace(
      /(href|src|action)=(["'])\/(?!\/|mtxgc-website-concept(?:\/|["']))/g,
      `$1=$2${prefix}/`
    );
    if (output !== source) await writeFile(path, output);
  }
}

await rewriteHtml(root);
console.log('Prefixed root-relative links in generated HTML for GitHub Pages.');
