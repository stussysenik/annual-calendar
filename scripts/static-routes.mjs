import { cpSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = fileURLToPath(new URL('../public/', import.meta.url));

for (const name of readdirSync(root)) {
  if (!name.endsWith('.html') || name === 'index.html') continue;
  if (name.startsWith('+') || name.startsWith('_') || name.startsWith('(')) continue;
  const folder = join(root, name.slice(0, -'.html'.length));
  mkdirSync(folder, { recursive: true });
  cpSync(join(root, name), join(folder, 'index.html'));
}
