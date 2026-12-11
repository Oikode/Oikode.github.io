# Oikode public website

## Scope and safety

This repository contains the public static Oikode website and plugin documentation. Keep general pages independent of individual plugins. Use “digitale Bausteine”, “Erweiterungen” or “Projekte”, not “Software”, in public copy. Oikode is the umbrella brand for all own plugins (ChurchTools, Forms, Newsletter, Events — including former Vereinsring/VR code); see `C:\laragon\www\dev-shared\oikode\KONZEPT.md` for the binding concept. Public pages are still curated per family; do not publish private project docs.

The public documentation is curated in `content/`. Never copy or recursively import private project documentation, access inventories, SSH configuration, credentials or production/demo data. Do not publish the entire repository as a webroot.

Build output is `_site/` only. It carries a permanent liability notice and is indexable; Impressum and Datenschutz contain the filled provider details. The existing root `index.html` is an earlier landing-page draft, not the generated documentation site. oikode.de is live as a WordPress multisite on the FEG webroot since 12/2026 (see dev-shared/oikode/KONZEPT.md section 8) - do NOT upload `_site/` there, it would damage the WordPress installation. This repository now serves as the documentation source archive; the live ChurchTools documentation is maintained in the WordPress multisite. GitHub Pages publishing uses the repository root. Never push to GitHub or change DNS without explicit approval.

## Development and verification

- Node.js >=22 is required only for local builds, not for hosting the generated files.
- `npm ci --ignore-scripts`
- `npm run check` builds the site and runs structural, link, anchor, export-boundary and navigation tests.
- `npm run build` builds without deployment.
- `git diff --check`
- `npm run preview` builds and serves only `_site/` at `http://127.0.0.1:8093/` on loopback, without caching. It does not require Python or PHP.
- Automated checks are not a browser, accessibility or legal review.

## Content and extension points

`site.json` is the central public page/plugin registry. General entries define routes. `families` groups plugins into separated areas like `/churchtools/`: each family has a hub page and ordered plugins, each plugin has a stable slug, group label (e.g. "Hauptplugin" or "Addons"), documented version, public sources and ordered pages. New plugins or families require only a registry entry and Markdown files below `content/`; layout code and general pages do not need plugin-specific edits. Add a plugin landing page with an empty page slug first, followed by any subpages.

Page titles and summaries live in the registry; Markdown begins with content or level-two headings. The template generates the single h1 and the navigation. Headings receive automatic section anchors. Site-internal Markdown links use routes beginning with `/`; the build rewrites them as relative links so the output is not bound to one domain.

`templates/page.html` and `styles.css` are shared. `scripts/build-site.mjs` uses pinned markdown-it with raw HTML disabled. Do not copy generated HTML back into source Markdown or manually edit `_site/`. Generated output is ignored by Git. Removing or renaming a route can leave a previously generated file in `_site/`; tests reject unregistered output, so inspect and remove only obsolete generated files before publication, never run a blind server cleanup.

The ChurchTools content was based on public pages at plugin.feg-aschaffenburg.de and checked against the local plugin code and existing guides. Public claims must match code, not stale demo output. In particular, `churchtools_events` is the registered generic shortcode; `calendar_ids` is not accepted identically by every specialized shortcode. Each plugin's version is a documentation baseline, not a live latest-release claim.

Interactive demos stay on a separate WordPress installation. The current documentation links to the existing public FEG examples without embedding them or publishing backend credentials. Existing GitHub release/fallback addresses remain unchanged; no repository transfer is implied.
