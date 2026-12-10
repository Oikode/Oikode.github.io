import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile, readdir } from 'node:fs/promises';
import path from 'node:path';
import { buildSite, collectPages, outputRoot } from './build-site.mjs';
import { createPreviewServer } from './preview.mjs';

const { site, pages } = await buildSite();
const documents = new Map();
for (const page of pages) documents.set(page.route, await readFile(path.join(outputRoot, page.route.slice(1), 'index.html'), 'utf8'));

function attributes(html, name) {
  return [...html.matchAll(new RegExp(`\\b${name}="([^"]*)"`, 'g'))].map(match => match[1].replace(/&amp;/g, '&'));
}

async function filesIn(directory, prefix = '') {
  const files = [];
  for (const entry of await readdir(directory, { withFileTypes: true })) {
    const name = prefix + entry.name;
    if (entry.isDirectory()) files.push(...await filesIn(path.join(directory, entry.name), name + '/'));
    else files.push(name);
  }
  return files;
}

test('Every page has a German, accessible static document structure', () => {
  for (const [route, html] of documents) {
    assert.match(html, /<html lang="de">/, route);
    assert.equal((html.match(/<h1\b/g) || []).length, 1, route);
    assert.equal((html.match(/<main\b/g) || []).length, 1, route);
    const ids = attributes(html, 'id');
    assert.equal(new Set(ids).size, ids.length, `Duplicate IDs on ${route}`);
    assert.match(html, /href="#inhalt"/, route);
    assert.doesNotMatch(html, /<script\b|<iframe\b|<form\b|<img\b/i, route);
    assert.doesNotMatch(html, /\{\{\w+\}\}/, route);
    assert.match(html, /name="robots" content="index, follow"/, route);
    assert.doesNotMatch(html, /software/i, route);
  }
});

test('All internal links, stylesheets and section anchors exist', async () => {
  for (const [route, html] of documents) {
    for (const href of attributes(html, 'href')) {
      const target = new URL(href, `https://preview.invalid${route}`);
      if (target.origin !== 'https://preview.invalid') {
        assert.equal(target.protocol, 'https:', `${route}: non-HTTPS external link ${href}`);
        continue;
      }
      if (target.pathname === '/styles.css') {
        assert.ok((await readFile(path.join(outputRoot, 'styles.css'), 'utf8')).length > 0);
        continue;
      }
      assert.ok(documents.has(target.pathname), `${route}: missing page ${href}`);
      if (target.hash) {
        const ids = attributes(documents.get(target.pathname), 'id');
        assert.ok(ids.includes(decodeURIComponent(target.hash.slice(1))), `${route}: missing anchor ${href}`);
      }
    }
  }
});

test('Every plugin family is discoverable from every page and each family contains its plugins', () => {
  for (const [route, html] of documents) {
    const targets = attributes(html, 'href').map(href => new URL(href, `https://preview.invalid${route}`).pathname);
    for (const family of site.families) {
      assert.ok(targets.includes(`/${family.slug}/`), `${route}: ${family.label} is missing from the menu`);
    }
  }
  for (const family of site.families) {
    const familyPages = pages.filter(page => page.family === family);
    for (const plugin of family.plugins) {
      const pluginRoute = `/${family.slug}/${plugin.slug}/`;
      for (const page of familyPages) {
        const targets = attributes(documents.get(page.route), 'href').map(href => new URL(href, `https://preview.invalid${page.route}`).pathname);
        assert.ok(targets.includes(pluginRoute), `${page.route}: ${plugin.label} is missing from the ${family.label} navigation`);
      }
    }
  }
  for (const page of pages.filter(page => page.plugin)) {
    assert.match(documents.get(page.route), /Grundlage und Dokumentationsstand/);
    assert.ok(documents.get(page.route).includes(`Dokumentationsstand ${page.plugin.version}`));
  }
});

test('New plugins and families can be added through the registry without editing the layout', () => {
  const extended = structuredClone(site);
  extended.families[0].plugins.push({ slug: 'weiteres-plugin', label: 'Weiteres Plugin', pages: [
    { slug: '', source: 'weiteres-plugin/start.md' },
    { slug: 'installation', source: 'weiteres-plugin/installation.md' }
  ] });
  const extendedPages = collectPages(extended);
  assert.equal(extendedPages.length, pages.length + 2);
  assert.ok(extendedPages.some(page => page.route === '/churchtoolsintegration/weiteres-plugin/installation/'));
  extended.families.push({ slug: 'neue-familie', label: 'Neue Familie', hub: { label: 'Überblick', source: 'neue-familie/ueberblick.md' }, plugins: [
    { slug: 'erstes-plugin', label: 'Erstes Plugin', pages: [{ slug: '', source: 'neue-familie/erstes-plugin.md' }] }
  ] });
  const familyPages = collectPages(extended);
  assert.ok(familyPages.some(page => page.route === '/neue-familie/'));
  assert.ok(familyPages.some(page => page.route === '/neue-familie/erstes-plugin/'));
});

test('Duplicate routes and paths outside the curated public content are rejected', () => {
  const duplicate = structuredClone(site);
  duplicate.general.push(duplicate.general[0]);
  assert.throws(() => collectPages(duplicate), /duplicate route/i);
  const outside = structuredClone(site);
  outside.general[0].source = '../../internal.md';
  assert.throws(() => collectPages(outside), /Invalid content path/);
  const invalidPlugin = structuredClone(site);
  invalidPlugin.families[0].plugins[0].slug = '../internal';
  assert.throws(() => collectPages(invalidPlugin), /Invalid plugin definition/);
  const invalidFamily = structuredClone(site);
  invalidFamily.families[0].slug = '../internal';
  assert.throws(() => collectPages(invalidFamily), /Invalid family definition/);
});

test('Only registered public pages and the stylesheet are exported', async () => {
  const expected = ['.nojekyll', 'styles.css', ...pages.map(page => `${page.route.slice(1)}index.html`)];
  assert.deepEqual((await filesIn(outputRoot)).sort(), expected.sort());
  for (const html of documents.values()) {
    assert.doesNotMatch(html, /GITHUB-UND-ZUGAENGE|GESAMTKONZEPT-2027|[A-Z]:\\|BEGIN (?:RSA |OPENSSH )?PRIVATE KEY/);
  }
});

test('Reference examples use registered shortcodes rather than rendered demo output', () => {
  const html = documents.get('/churchtoolsintegration/suite/shortcodes/');
  assert.match(html, /<pre><code class="language-text">\[churchtools_events /);
  assert.match(html, /calendar=&quot;1,2&quot;/);
  assert.match(documents.get('/churchtoolsintegration/posts-sync/'), /\[cts_posts/);
  assert.match(documents.get('/churchtoolsintegration/ct-suite/shortcodes/'), /\[okcts_grid/);
  assert.match(documents.get('/churchtoolsintegration/'), /https:\/\/plugin\.feg-aschaffenburg\.de\//);
});

test('Loopback preview serves generated pages and rejects source files and traversal', async context => {
  const server = createPreviewServer();
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve));
  context.after(() => new Promise(resolve => server.close(resolve)));
  const base = `http://127.0.0.1:${server.address().port}`;
  for (const page of pages) {
    const response = await fetch(base + page.route);
    assert.equal(response.status, 200, page.route);
    assert.match(response.headers.get('content-type'), /text\/html; charset=utf-8/);
    assert.equal(response.headers.get('cache-control'), 'no-store');
    assert.match(await response.text(), /Gewährleistung/);
  }
  assert.equal((await fetch(base + '/styles.css')).status, 200);
  const redirect = await fetch(base + '/churchtoolsintegration/suite', { redirect: 'manual' });
  assert.equal(redirect.status, 308);
  assert.equal(redirect.headers.get('location'), '/churchtoolsintegration/suite/');
  for (const route of ['/package.json', '/site.json', '/AGENTS.md', '/%2e%2e%5cpackage.json', '/%2e%2e%2fpackage.json']) {
    assert.equal((await fetch(base + route)).status, 404, route);
  }
  const head = await fetch(base + '/', { method: 'HEAD' });
  assert.equal(head.status, 200);
  assert.equal(await head.text(), '');
  assert.equal((await fetch(base + '/', { method: 'POST' })).status, 405);
});
