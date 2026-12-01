import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { renderPage } from '../site/page.mjs';

const root = new URL('../', import.meta.url);

async function build() {
  const [data, css, js, favicon] = await Promise.all([
    readFile(new URL('data/profile.json', root), 'utf8'),
    readFile(new URL('site/styles.css', root)),
    readFile(new URL('site/interactions.js', root)),
    readFile(new URL('site/favicon.svg', root)),
  ]);
  const html = renderPage(JSON.parse(data));

  const dist = new URL('dist/', root);
  await mkdir(dist, { recursive: true });
  await Promise.all([
    writeFile(new URL('index.html', dist), html),
    writeFile(new URL('styles.css', dist), css),
    writeFile(new URL('interactions.js', dist), js),
    writeFile(new URL('favicon.svg', dist), favicon),
  ]);
  console.log('Built dist/index.html');
}

try {
  await build();
} catch (error) {
  console.error(`Build failed: ${error.message}`);
  process.exitCode = 1;
}
