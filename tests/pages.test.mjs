import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { cp, mkdtemp, readFile, rm, writeFile } from 'node:fs/promises';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';

const root = fileURLToPath(new URL('../', import.meta.url));
const build = (cwd) => spawnSync(process.execPath, ['scripts/build-pages.mjs'], { cwd, encoding: 'utf8' });

async function isolatedSite(t) {
  const dir = await mkdtemp(join(tmpdir(), 'neon-arcade-pages-'));
  t.after(() => rm(dir, { recursive: true, force: true }));
  for (const source of ['data', 'site', 'scripts']) {
    await cp(join(root, source), join(dir, source), { recursive: true });
  }
  return dir;
}

function assertBuilt(result) {
  assert.ifError(result.error);
  assert.equal(result.status, 0, result.stderr);
  assert.equal(result.stdout, 'Built dist/index.html\n');
  assert.equal(result.stderr, '');
}

test('builds a static, self-contained Neon Arcade page from the selected profile data', async (t) => {
  const dir = await isolatedSite(t);
  assertBuilt(build(dir));
  const html = await readFile(join(dir, 'dist/index.html'), 'utf8');
  const profile = JSON.parse(await readFile(join(dir, 'data/profile.json'), 'utf8'));

  assert.match(html, /^<!doctype html>/);
  assert.match(html, /<link rel="icon" type="image\/svg\+xml" href="\.\/favicon\.svg">/);
  assert.match(html, /<link rel="stylesheet" href="\.\/styles\.css">/);
  assert.match(html, /<script src="\.\/interactions\.js" defer><\/script>/);
  assert.doesNotMatch(html, /\bsrc="https?:/);
  for (const file of ['styles.css', 'interactions.js', 'favicon.svg']) {
    assert.equal(await readFile(join(dir, 'dist', file), 'utf8'), await readFile(join(dir, 'site', file), 'utf8'));
  }
  assert.equal((html.match(/class="skill-trigger"/g) ?? []).length, profile.skills.length);
  assert.equal((html.match(/class="skill-tech"/g) ?? []).length, profile.skills.flatMap(({ groups }) => groups).length);
  const href = (url) => `href="${url.replaceAll('&', '&amp;').replaceAll('"', '&quot;').replaceAll("'", '&#39;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')}"`;
  for (const { id, groups } of profile.skills) {
    assert.equal(html.split(`aria-controls="${id}-detail"`).length, 2);
    assert.equal(html.split(`id="${id}-detail"`).length, 2);
    for (const { tools } of groups) {
      for (const { url } of tools) assert.ok(html.includes(href(url)), url);
    }
  }
  const footer = html.slice(html.indexOf('<footer'), html.indexOf('</footer>'));
  const footerLink = (url) => `<a ${href(url)} target="_blank" rel="noopener noreferrer" aria-describedby="contact-link-note">`;
  assert.ok(footer.includes(`<p class="sr-only" id="contact-link-note">${profile.labels.newTab}</p>`));
  const trayEnd = footer.indexOf('</ul>', footer.indexOf('<ul class="contact-list"'));
  const tray = footer.slice(0, trayEnd);
  assert.equal((tray.match(/<li data-contact=/g) ?? []).length, profile.contacts.length);
  for (const { url } of profile.contacts) assert.ok(tray.includes(footerLink(url)), url);

  const footerTail = footer.slice(trayEnd);
  if (profile.footerCredit) {
    assert.ok(footerTail.includes('class="foot-credit"') && footerTail.includes(footerLink(profile.footerCredit.url)));
  } else {
    assert.ok(!footerTail.includes('class="foot-credit"'));
  }
});

test('editing only the JSON regenerates the copy, ordering, and links without injecting markup', async (t) => {
  const dir = await isolatedSite(t);
  const config = join(dir, 'data/profile.json');
  const profile = JSON.parse(await readFile(config, 'utf8'));
  assertBuilt(build(dir));
  const output = join(dir, 'dist/index.html');
  const before = await readFile(output, 'utf8');

  profile.profile.intro = 'A <new> "introduction" & text.';
  profile.profile.role = 'Backend engineer';
  profile.skills.reverse();
  profile.skills[0].description = 'Reviewing the new changes.';
  profile.skills[0].groups[0].tools.push({ name: 'Documentation', url: 'https://example.com/tool?first=1&second=2' });
  profile.contacts[0].url = 'https://example.com/';
  profile.footerCredit = {
    icon: '★', text: 'Built with <care>', linkText: 'Build tools', url: 'https://example.com/credit?x=1&y=2',
  };
  await writeFile(config, JSON.stringify(profile));
  assertBuilt(build(dir));
  const after = await readFile(output, 'utf8');
  assert.notEqual(after, before);
  assert.ok(after.includes('A &lt;new&gt; &quot;introduction&quot; &amp; text.'));
  assert.ok(after.includes('Backend engineer'));
  assert.ok(after.includes('Reviewing the new changes.'));
  assert.ok(after.includes('href="https://example.com/tool?first=1&amp;second=2"'));
  assert.ok(after.includes('href="https://example.com/"'));
  assert.ok(after.includes('<p class="foot-credit"><span aria-hidden="true">★</span> Built with &lt;care&gt; <a href="https://example.com/credit?x=1&amp;y=2" target="_blank" rel="noopener noreferrer" aria-describedby="contact-link-note">Build tools</a></p>'), 'Footer credit should be regenerated from the JSON');
  assert.deepEqual([...after.matchAll(/aria-controls="([^"\n]+)-detail"/g)].map(([, id]) => id), profile.skills.map(({ id }) => id));
  assertBuilt(build(dir));
  assert.equal(await readFile(output, 'utf8'), after);

  profile.contacts[0].url = 'javascript:alert(1)';
  await writeFile(config, JSON.stringify(profile));
  const rejected = build(dir);
  assert.ifError(rejected.error);
  assert.equal(rejected.status, 1);
  assert.equal(rejected.stdout, '');
  assert.equal(rejected.stderr, 'Build failed: contacts[0].url must be an absolute HTTPS URL\n');
  assert.equal(await readFile(output, 'utf8'), after);
});
