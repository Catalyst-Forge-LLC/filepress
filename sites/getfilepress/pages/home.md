---
title: "Build a website from Markdown, without running a CMS."
description: "Turn a folder of pages and posts into a static website with navigation, tags, and feeds. FilePress keeps your content in files you can edit and version. Start with a blog or a product landing page, then deploy the generated files to your chosen host."
order: 0
header: false
---

<section class="stage" data-scene="page" id="from-file-to-page" aria-label="FilePress overview">
<h1>Build a website from Markdown, without running a CMS.</h1>
<img class="press" src="/art/press.webp" alt="" width="696" height="883">
<div class="work">
<p class="lede">Turn a folder of pages and posts into a static website with navigation, tags, and feeds. Your content stays in files you can edit and version, and you deploy the result to any static host.</p>
<a class="cta" href="/docs/getting-started">Build your first site</a>
<div class="switch" role="group" aria-label="View"><button type="button" data-set="file" aria-pressed="false">Markdown file</button><button type="button" data-set="page" aria-pressed="true">The page</button></div>
<div class="sheet" aria-live="polite">
<div data-when="page">
<p class="date">11 August 2026, in workflow and getting-started</p>
<h2>Why files?</h2>
<p class="set">A post is a file. Frontmatter is YAML. The source of truth is the same git repo used for code.</p>
<p class="set"><strong>Edit anywhere.</strong> Laptop editor, GitHub web, mobile app…</p>
<p class="set"><a href="/posts/why-files">Read the actual page</a></p>
</div>
<div data-when="file" hidden>
<pre><code>---&#10;title: Why files?&#10;date: 2026-08-11&#10;tags: [workflow, getting-started]&#10;---&#10;&#10;A post is a file. Frontmatter is YAML.&#10;The source of truth is the same git&#10;repo used for code.&#10;&#10;- **Edit anywhere.** Laptop editor,&#10;  GitHub web, mobile app…</code></pre>
</div>
</div>
<p>Requires a local build environment.</p>
</div>
</section>

That is a real post from this site, shortened. The build supplies the page, its place in Writing, its tag pages, and its feed entry. [Inspect its Markdown source](https://github.com/Catalyst-Forge-LLC/filepress/blob/main/sites/getfilepress/posts/why-files.md).

## It can look like anything

A folder of Markdown does not have to look like one. These sites use the same engine as this page, and each keeps its own look in one stylesheet. [See the showcase](/showcase), or [make a bold one yourself](/docs/bold).

For a product or service, [start with a landing page](/docs/landing-pages). It gives you a draft opening and responsive example layout.

## Shortest path

A content-only folder is enough:

```text
my-blog/
  filepress.config.ts
  package.json
  posts/2026-09-10-hello.md
```

Write posts as Markdown files. Build the site locally, then publish the generated files to your static host.

`package.json` depends on **`getfilepress`** `^0.1.37`, a compatible range, and maps the commands. Commit the lockfile if you want later installs to resolve the same set. "Pin" here means an exact version, not a caret range:

```json
{
  "type": "module",
  "scripts": {
    "dev": "filepress dev",
    "build": "filepress build",
    "preview": "filepress preview"
  },
  "devDependencies": { "getfilepress": "^0.1.37" }
}
```

`filepress.config.ts` needs `title` and `url`. Add `logo: null` for a text title, or put a `logo.png` in `static/`. The build fails if it links a logo that is not there.

```ts
import { defineFilepressConfig } from 'getfilepress';

export default defineFilepressConfig({ title: 'My Blog', url: 'https://my.blog', logo: null });
```

The post needs `title` and `date` (`YYYY-MM-DD`) in frontmatter. Then:

```bash
pnpm install
pnpm build      # writes ./build/
pnpm preview    # serves build/ at http://127.0.0.1:27777, no Genie
```

`pnpm dev` is the optional design loop. It is not required to produce a site. FilePress does not pick a host or upload `build/` for you. [Getting started](/docs/getting-started) has the scaffold command if you want a full starter tree.

Live result of this engine: [getfilepress.com](https://getfilepress.com) (this page). In-repo fixture: `sites/demo` (`pnpm filepress dev --site demo` from a FilePress clone).

## Why this engine

Markdown, RSS, tags, and static hosting are common. Two FilePress paths that are less generic:

**Import a public site.** `filepress import --source https://example.com` crawls sitemap or RSS when it can, writes Markdown into a sibling folder, and can draft a first `theme.css`. You review the files. Nothing is published until you build and deploy. `--no-llm` stays deterministic when Ollama is down. [Import](/import)

**Genie, locally.** In `filepress dev` only, a floating cockpit can steer `theme.css`, `static/`, and a few config fields (`lede`, `tagline`, `logo`). Experiments stay in gitignored `.filepress-genie/`. What you commit is ordinary CSS, files, and config. [Genie](/genie)

## Dev versus production

| Command | What runs |
| --- | --- |
| `filepress dev` | Vite preview plus the Genie FAB |
| `filepress build` | Static `build/`. A leak check fails the build if Genie markers appear |
| `filepress preview` | Serves `build/` with no Genie |

A static host never needs Genie, Ollama, or `filepress dev`.

## First-party examples

These are Catalyst Forge sites, not independent customer adoption. All of them use the default **Essay** chrome plus a site-root `theme.css`. Named presets `ink` and `folio` exist in the engine. These live pages do not switch those presets.

| Site | Customization |
| --- | --- |
| [getfilepress.com](https://getfilepress.com) | Essay plus `theme.css` (wider measure, product chrome) |
| [haulout.dev](https://haulout.dev) | Essay plus `theme.css` |
| [localslip.dev](https://localslip.dev) | Essay plus `theme.css` |
| In-repo `sites/demo` | Essay plus an accent override in `theme.css` |

## Start here

- **[Docs](/docs)** — install, import, Genie, theme, deploy
- **[Writing](/writing)** — walkthroughs
- **npm:** [`getfilepress`](https://www.npmjs.com/package/getfilepress) · **GitHub:** [Catalyst-Forge-LLC/filepress](https://github.com/Catalyst-Forge-LLC/filepress)

## What ships

A reverse-chronological index, or a custom home like this one (`homePage`). Tags, RSS, sitemap, robots.txt. Essay theme, plus `ink` / `folio` presets and a site-root `theme.css`. Optional `paths` mounts for a site-owned HTML tree. Optional Genie, locally. Experiments stay in `.filepress-genie/`. What gets committed is CSS, files, and config.

<script src="/scene.js" defer></script>
