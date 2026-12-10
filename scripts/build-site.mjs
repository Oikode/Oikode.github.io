import { readFile, writeFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import MarkdownIt from 'markdown-it';

export const projectRoot = fileURLToPath(new URL('../', import.meta.url));
export const outputRoot = path.join(projectRoot, '_site');
const escape = value => String(value).replace(/[&<>"']/g, character => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[character]);
const slug = value => value.normalize('NFKD').replace(/\p{M}/gu, '').toLowerCase().replace(/[^\p{L}\p{N}]+/gu, '-').replace(/^-|-$/g, '');
const safeSlug = value => typeof value === 'string' && /^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(value);

export function collectPages(site) {
  const pages = site.general.map(page => ({ ...page }));
  for (const entry of site.legal || []) pages.push({ ...entry, legal: true });
  const slugs = new Set();
  for (const family of site.families) {
    if (!safeSlug(family.slug) || slugs.has(`family:${family.slug}`)) throw new Error('Invalid family definition');
    slugs.add(`family:${family.slug}`);
    pages.push({ ...family.hub, family, route: `/${family.slug}/` });
    for (const plugin of family.plugins) {
      if (!safeSlug(plugin.slug) || slugs.has(`plugin:${plugin.slug}`) || plugin.pages[0]?.slug !== '') throw new Error('Invalid plugin definition');
      slugs.add(`plugin:${plugin.slug}`);
      for (const page of plugin.pages) {
        if (page.slug !== '' && !safeSlug(page.slug)) throw new Error('Invalid page slug');
        if (page.preview !== undefined && !/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.html$/.test(page.preview)) throw new Error(`Invalid preview path: ${page.preview}`);
        pages.push({ ...page, plugin, family, route: `/${family.slug}/${plugin.slug}/${page.slug ? `${page.slug}/` : ''}` });
      }
    }
  }
  const routes = new Set();
  for (const page of pages) {
    if (!/^\/(?:[a-z0-9-]+\/)*$/.test(page.route) || routes.has(page.route)) throw new Error(`Invalid or duplicate route: ${page.route}`);
    if (!/^(?:[a-z0-9-]+\/)*[a-z0-9-]+\.md$/.test(page.source)) throw new Error(`Invalid content path: ${page.source}`);
    routes.add(page.route);
  }
  return pages;
}

export async function buildSite() {
  const site = JSON.parse(await readFile(path.join(projectRoot, 'site.json'), 'utf8'));
  const pages = collectPages(site);
  const template = await readFile(path.join(projectRoot, 'templates/page.html'), 'utf8');
  const markdown = new MarkdownIt({ html: false, linkify: false, typographer: false });
  const defaultLink = markdown.renderer.rules.link_open || ((tokens, index, options, env, self) => self.renderToken(tokens, index, options));
  markdown.renderer.rules.link_open = (tokens, index, options, env, self) => {
    const href = tokens[index].attrGet('href');
    if (href?.startsWith('/') && !href.startsWith('//')) tokens[index].attrSet('href', env.root + href.slice(1));
    return defaultLink(tokens, index, options, env, self);
  };
  markdown.renderer.rules.heading_open = (tokens, index, options, env, self) => {
    if (tokens[index].tag === 'h1') throw new Error('Page title belongs in site.json, not Markdown');
    const inline = tokens[index + 1];
    const title = (inline.children || []).filter(token => ['text', 'code_inline'].includes(token.type)).map(token => token.content).join('');
    const base = `abschnitt-${slug(title)}`;
    const count = (env.ids.get(base) || 0) + 1;
    env.ids.set(base, count);
    const id = count === 1 ? base : `${base}-${count}`;
    tokens[index].attrSet('id', id);
    if (tokens[index].tag === 'h2') env.headings.push({ title, id });
    return self.renderToken(tokens, index, options);
  };
  await mkdir(outputRoot, { recursive: true });
  await writeFile(path.join(outputRoot, 'styles.css'), await readFile(path.join(projectRoot, 'styles.css')));
  await writeFile(path.join(outputRoot, '.nojekyll'), '');
  for (const page of pages) {
    const depth = page.route.split('/').filter(Boolean).length;
    const root = depth ? '../'.repeat(depth) : './';
    const url = route => root + route.slice(1);
    const link = (route, label) => `<a href="${escape(url(route))}"${route === page.route ? ' aria-current="page"' : ''}>${escape(label)}</a>`;
    const familyRoute = family => `/${family.slug}/`;
    const pluginRoute = plugin => `/${page.family.slug}/${plugin.slug}/`;
    const env = { root, headings: [], ids: new Map() };
    const content = markdown.render(await readFile(path.join(projectRoot, 'content', page.source), 'utf8'), env);
    const navigation = site.general.filter(entry => entry.route !== '/').map(entry => link(entry.route, entry.label)).join('') + site.families.map(family => link(familyRoute(family), family.label)).join('');
    let sidebar;
    if (page.route === '/') {
      sidebar = '';
    } else if (page.family) {
      const family = page.family;
      const groups = new Map();
      for (const plugin of family.plugins) {
        const group = plugin.group || 'Erweiterungen';
        if (!groups.has(group)) groups.set(group, []);
        groups.get(group).push(plugin);
      }
      const sections = [...groups].map(([group, plugins]) =>
        `<p class="sidebar-title">${escape(group)}</p>` + plugins.map(plugin => {
          const entries = pages.filter(entry => entry.plugin === plugin).map(entry => `<li>${link(entry.route, entry.label)}</li>`).join('');
          return `<details${page.plugin === plugin ? ' open' : ''}><summary>${escape(plugin.label)}</summary><ul>${entries}</ul></details>`;
        }).join('')
      ).join('');
      sidebar = `<nav class="sidebar-nav" aria-label="${escape(family.label)}-Navigation"><p class="sidebar-title">${escape(family.label)}</p><ul><li>${link(familyRoute(family), family.hub.label)}</li></ul>${sections}<p class="sidebar-title">Oikode</p><ul>${site.general.map(entry => `<li>${link(entry.route, entry.label)}</li>`).join('')}</ul></nav>`;
    } else {
      sidebar = `<nav class="sidebar-nav" aria-label="Dokumentationsnavigation"><p class="sidebar-title">Oikode</p><ul>${site.general.map(entry => `<li>${link(entry.route, entry.label)}</li>`).join('')}</ul><p class="sidebar-title">Projekte</p><ul>${site.families.map(family => `<li>${link(familyRoute(family), family.label)}</li>`).join('')}</ul></nav>`;
    }
    const breadcrumbs = [link('/', 'Oikode')];
    if (page.family && page.route === familyRoute(page.family)) {
      breadcrumbs.push(`<span aria-current="page">${escape(page.family.label)}</span>`);
    } else if (page.plugin) {
      breadcrumbs.push(link(familyRoute(page.family), page.family.label));
      if (page.route !== pluginRoute(page.plugin)) {
        breadcrumbs.push(link(pluginRoute(page.plugin), page.plugin.label));
        breadcrumbs.push(`<span aria-current="page">${escape(page.label)}</span>`);
      } else {
        breadcrumbs.push(`<span aria-current="page">${escape(page.plugin.label)}</span>`);
      }
    } else if (page.route !== '/') {
      breadcrumbs.push(`<span aria-current="page">${escape(page.label)}</span>`);
    }
    const toc = env.headings.length > 1 ? `<nav class="page-toc" aria-label="Auf dieser Seite"><strong>Auf dieser Seite</strong><ul>${env.headings.map(heading => `<li><a href="#${escape(heading.id)}">${escape(heading.title)}</a></li>`).join('')}</ul></nav>` : '';
    const directory = page.directory ? `<section class="plugin-directory" aria-label="Projektbereiche">${site.families.map(family => `<article class="project-card"><span class="tag">Plugin-Familie</span><h2>${link(familyRoute(family), family.label)}</h2><p>${escape(family.summary)}</p><ul>${family.plugins.map(plugin => `<li>${link(`/${family.slug}/${plugin.slug}/`, plugin.label)}</li>`).join('')}</ul></article>`).join('')}</section>` : '';
    const sources = page.plugin ? `<aside class="doc-sources"><h2>Grundlage und Dokumentationsstand</h2><p>Inhaltlich aus der bisherigen öffentlichen Plugin-Website übernommen, mit den vorhandenen Projektunterlagen und dem Quellcode abgeglichen. Beschriebener Stand: ${escape(page.plugin.version)}. Die Release-Seite ist für verfügbare Downloads maßgeblich.</p><ul>${page.plugin.sources.map(source => `<li><a href="${escape(source.url)}">${escape(source.label)}</a></li>`).join('')}</ul></aside>` : '';
    const siblings = pages.filter(entry => page.plugin && entry.plugin === page.plugin);
    const position = siblings.indexOf(page);
    const previous = siblings[position - 1];
    const next = siblings[position + 1];
    const pagination = previous || next ? `<nav class="page-pagination" aria-label="Weitere Anleitung">${previous ? link(previous.route, `Zurück: ${previous.label}`) : '<span></span>'}${next ? link(next.route, `Weiter: ${next.label}`) : ''}</nav>` : '';
    const actions = page.hero?.actions?.length ? `<div class="actions">${page.hero.actions.map(action => `<a class="button ${action.style === 'primary' ? 'primary' : 'secondary'}" href="${escape(action.route ? url(action.route) : action.url)}">${escape(action.label)}</a>`).join('')}</div>` : '';
    const features = page.hero?.features?.length ? `<section class="feature-grid" aria-label="Funktionen im Überblick">${page.hero.features.map(feature => `<article class="feature-card"><h3>${escape(feature.title)}</h3><p>${escape(feature.text)}</p></article>`).join('')}</section>` : '';
    const preview = page.preview ? `<section class="page-preview" aria-label="${escape(page.title)} — simulierte Vorschau">${await readFile(path.join(projectRoot, 'content', page.preview), 'utf8')}</section>` : '';
    const values = { title: escape(page.title), description: escape(page.description), root, navigation, sidebar, breadcrumbs: breadcrumbs.join('<span aria-hidden="true"> / </span>'), eyebrow: escape(page.plugin ? `${page.family.label} · ${page.plugin.label}` : page.family?.label || 'Oikode · Gemeinschaft und Verbindungen'), version: page.plugin ? `<p class="version-note">Dokumentationsstand ${escape(page.plugin.version)}</p>` : '', toc, content, directory, sources, pagination, legal: (site.legal || []).map(entry => link(entry.route, entry.label)).join(''), actions, features, preview };
    const html = template.replace(/\{\{(\w+)\}\}/g, (_, key) => {
      if (!(key in values)) throw new Error(`Unknown template field ${key}`);
      return values[key];
    });
    const destination = path.join(outputRoot, page.route.slice(1), 'index.html');
    await mkdir(path.dirname(destination), { recursive: true });
    await writeFile(destination, html);
  }
  console.log(`Built ${pages.length} pages for ${site.families.length} plugin families in _site. No deployment performed.`);
  return { site, pages };
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await buildSite();
