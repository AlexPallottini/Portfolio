import assert from 'node:assert/strict';
import { readFile, readdir, stat } from 'node:fs/promises';
import path from 'node:path';

const root = path.resolve('dist');
const base = (process.env.PORTFOLIO_BASE || '/').replace(/\/$/, '');
async function filesIn(directory) {
  const entries = await readdir(directory, { withFileTypes: true });
  return (await Promise.all(entries.map(entry => entry.isDirectory() ? filesIn(path.join(directory, entry.name)) : path.join(directory, entry.name)))).flat();
}

const files = await filesIn(root);
const home = await readFile(path.join(root, 'index.html'), 'utf8');
const spanish = await readFile(path.join(root, 'es/index.html'), 'utf8');
assert.match(home, /<html[^>]*lang="en"/);
assert.match(spanish, /<html[^>]*lang="es"/);
assert.match(home, /Alex Pallottini/);
assert.match(spanish, /Alex Pallottini/);
assert(!files.some(file => file.includes('example-project')), 'Example routes must not be published');
for (const file of files.filter(file => file.endsWith('.html'))) {
  const html = await readFile(file, 'utf8');
  assert(!html.includes('Local preview · example content'), `Example content leaked: ${file}`);
  assert(!html.includes('Vista local · contenido de ejemplo'), `Example content leaked: ${file}`);
  const attributes = html.matchAll(/\b(?:href|src)="(\/[^"#?]*)(?:[?#][^"]*)?"/g);
  for (const [, url] of attributes) {
    if (url.startsWith('//')) continue;
    assert(!base || url === base || url.startsWith(`${base}/`), `URL outside base: ${url} in ${file}`);
    const target = path.resolve(root, `.${decodeURI(url.slice(base.length) || '/')}`);
    assert(target === root || target.startsWith(`${root}${path.sep}`), `Invalid asset path: ${url}`);
    const targetStat = await stat(target).catch(() => null);
    assert(targetStat, `Missing local path: ${url} in ${file}`);
    if (targetStat.isDirectory()) await stat(path.join(target, 'index.html'));
  }
}
console.log(`Verified ${files.filter(file => file.endsWith('.html')).length} HTML pages and their local links.`);
