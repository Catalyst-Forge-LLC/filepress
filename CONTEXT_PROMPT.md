# FilePress — Project Context Prompt

## HANDOFF (2026-12-22) — Bold sites: the stage theme

`theme: 'stage'` adds a full-width opening scene and quiet reading pages (`packages/core/src/lib/styles/presets/stage.css`). `header: false` in page frontmatter leaves out the engine heading when the body has its own `h1`. `ogCard: 'large'` asks for a wide share preview. `create-site --layout stage` writes a draft bold site with a two-state demo script. Method and tokens are in `docs/BOLD.md`, and getfilepress.com uses the theme and has a Showcase page. Seven tool sites carry a copy of the same sheet in their own `theme.css`, because published 0.1.60 does not have the preset; after a release they can set `theme: 'stage'` and drop the copy. Tests, a trial `--layout stage` site, and the product site build pass. See session-stage-theme-20261222. Local only; no version bump, publication, push, or phase transition.

## HANDOFF (2026-11-11) — Dev server for installed sites with an xFacts label

`filepress dev` served a page that never hydrated when getfilepress was an installed dependency and the home page showed an xFacts label (found on ClaimCheck, 0.1.58, Windows). The label's Sora and IBM Plex Mono files and the Popper/Tippy scripts live in sibling packages outside `server.fs.allow`, so Vite answered 403. Vite also tried to pre-bundle `getfilepress` and `@filepress/core` because their installed path contains `node_modules`, and the bundler cannot load the `?url` imports in `XFactsRail.svelte`. `packages/app/vite.config.ts` now adds those package directories to the allow list and excludes the two source packages from pre-bundling. Dev only; `filepress build` is unchanged. In the engine repo those packages resolve inside its own `node_modules` and core is plain source, so the defect is not expected there (not checked before the change). ClaimCheck carries the same diff as a pnpm patch until a release ships. See session-installed-dev-xfacts-20261111. No version bump, publication, push, or phase transition.

## HANDOFF (2026-10-29) — Product headline wrapping

The getfilepress.com hero now uses explicit phrase groups that can reflow on narrow screens. Copy and metadata are unchanged. This is product-site CSS and markup only; the generator and starter templates are unchanged. Site build and desktop/mobile checks passed. See session-hero-wrapping-20261029. Local only; no publication, push, or phase transition.

## HANDOFF (2026-10-29) — Nested sites require root ship

A deployment-configured site nested in a git app repository is configured only when the ancestor `package.json` delegates `pnpm ship` to the site. The external scaffold writes that delegation when `--pages-project` and `--production-branch` are set, and refuses to replace a different root command. `filepress check` fails while the site has `ship` and the ancestor does not run it. Standalone site repositories are unchanged. No publication, push, or phase transition.

## HANDOFF (2026-10-18) — README clarity after publication

The first-use choice now surfaces the landing starter beside the blog route.
Landing author guidance and generated starter instructions also require a compact
worked example in the public GitHub and package READMEs, with actual screenshot
captions where useful. Eight existing scaffold tests, the product site build, and
the packed README check pass. See session-readme-clarity-20261018. These are local
changes for owner release; no push, publication, deployment, or phase transition.

## HANDOFF (2026-10-18) — Worked examples in the landing starter

The optional landing starter now requires one concrete input → output → next-action
example, specific headings, and visible benefit. It distinguishes recommended
edits from applied edits and links to the example instead of repeating it below.
Author guidance includes the same acceptance check. Eight existing scaffold tests,
the guidance build, and a generated starter build pass; desktop and 390px layouts
were inspected. See the session-worked-examples-20261018 AppLedger record and the
Catalyst Forge worked-example follow-up. No publication or phase change.

## HANDOFF (2026-10-06) — Scaffold explicit Ship setup

External create-site supports paired `--pages-project` and `--production-branch`
options, generating a site build/upload Ship command and local Wrangler dependency.
Optional `--root-package` adds delegation for `site/` or `sites/<name>/`; it refuses
to replace a different root Ship command. Unconfigured sites document pending
deployment instead of exposing an unusable Ship. Seven scaffold regressions pass.
No cloud resources were created and no deployment, publication or push occurred.

## HANDOFF (2026-10-06) — Land updates exact engine pins

Sibling sync now runs `pnpm update getfilepress@<target>` so exact npm pins can move to the engine's selected version. An unqualified `pnpm update getfilepress` respected AdSmith's exact 0.1.48 pin and left it unchanged, causing the post-update check to incorrectly suggest that 0.1.50 needed publication. The failure guidance now points to the site's pin and pnpm output. AdSmith's exact pin, lockfile, and installed dependency were successfully updated to 0.1.50 using the corrected applyUpdate path. No push or deployment was performed.

## HANDOFF (2026-10-05) — xFacts help and full labels

The shared xFacts rail now has question-mark links to each family site with locally bundled Tippy.js tooltips. Labels without a portable viewer link open a prerendered `/xfacts/<repo-relative-label-path>` page with the complete Markdown body and expandable YAML data. Existing viewer links are preserved. The route only reads discovery-approved labels; repository-only Markdown links are shown as text.

LocalHelm's current FeatureFacts file contains nine selected capabilities; its card shows their names, shared implemented lifecycle, and current evidence. Availability/maturity remain unknown and documentation/tests are partly unknown, so those are omitted from the compact card and visible on the full page.

Validation: 77 core and 24 app tests pass; LocalHelm production build passes and its tooltip/full-label page were checked in the browser. The type check reports eight existing errors in SiteHeader, GeniePanel, and the home page. Demo build is blocked by its existing missing `/logo.png`. No publication, deployment, version bump, or phase transition was made. Sibling sites still need a published FilePress update and rebuild.

_Paste into a new chat to resume. Single most important document for session continuity — update at the end of every session. Decisions live in `.forgetrail/workflow_tracking.json`._

---

## HANDOFF (2026-09-03) — Optional footerCredit

`filepress.config.ts` may set `footerCredit: { label, href, preface? }`. Renders beside the copyright as “In partnership with {label}” (preface is overridable). First consumer: sibling `acmegeek` → https://www.catalystforge.com/. Do **not** publish unless asked.

---

## HANDOFF (2026-09-03) — LocalSlip only (LocalBerth name is gone)

Lease reader, sibling `ls`, and docs use **`localslip`**. FilePress reads; npm scripts `localslip claim`. `docs/LOCALSLIP.md`. `packages/app/localslip-port.ts` runs `localslip get`. Do not spawn `localberth`.

---

## HANDOFF (2026-09-03) — WordPress import overlay

`filepress import` now probes `/wp-json/wp/v2`. Categories become FilePress tags; nav items like Recommendations point at `/tags/<slug>`. Date permalinks classify as posts; `/category/` archives are tags, not posts. Inline Astra hex (body bg / selection) fills the theme when `:root` tokens are missing. First consumer: sibling `acmegeek`. Do **not** publish unless asked.

---

## HANDOFF (2026-09-02) — Genie still in Vite 8.2 production graph

`{#if import.meta.env.DEV}{await import(GenieHost)}` still emits `GeniePanel` CSS/JS under Vite 8.2 (smellcheck `pnpm ship`). `$genie-mount` now aliases to an empty stub on `vite build`. **0.1.27**. Do **not** publish unless asked.

---

## HANDOFF (2026-08-31) — 0.1.24 tarball missing assert-no-genie.mjs

`copy-path-mounts.mjs` imports `assert-no-genie.mjs`, but `package.json` `files` omitted it. `pnpm ship` on sibling sites dies after Kit build (no `_headers`, no `/docs` mount). Fixed in **0.1.25**. Do **not** publish unless asked.

---

## HANDOFF (2026-08-29) — Genie must not ship in production

TemperPass (`temperpass.dev`) shipped the Genie FAB because the static build hydrated (`csr: true`) and prerendered `GeniePanel`. The JSON error was `/__filepress/genie` returning HTML. Gate is now Vite `DEV` + `browser` (no `FILEPRESS_GENIE` force-on). `filepress build` fails if Genie leaks into `build/`. Sites on an older pin need a getfilepress bump + rebuild. Do **not** publish unless asked.

---

## HANDOFF (2026-08-28) — /writing listing + /docs mount

`/writing` is the posts listing (the “Moved to /posts” stub is gone). Exact `/writing` → `/posts` redirect dropped so the nav URL stays. `/writing/<slug>` still remaps. Product docs are `sites/getfilepress/docs` → `/docs` (`pnpm docs:www` before `dev:www` / `build:www`). Repo-root `docs/` stays operator specs. Do **not** publish unless asked.

---

## HANDOFF (2026-08-28) — sibling scan + in-repo sites

Sibling dashboard / LocalHelm FilePress plugin now list **in-repo** `sites/*` (getfilepress, demo) plus optional **Scan folder → Add**. Extras live in `.filepress-siblings/extras.json`. In-repo pin is `engine` — Sync must not rewrite the engine `package.json`. Do **not** publish unless asked.

---

## HANDOFF (2026-08-28) — README slim + site accuracy / Smell Check spray

Root `README.md` is short (start, import, docs table, not-a-CMS, nutrition). Config / frontmatter / theme / deploy live on getfilepress.com + `docs/*`. Public pins are npm `^0.1.19`. Do **not** invent `v0.1.19` git tags (only `v0.1.0` / `v0.1.1` exist). Git-connected Pages is Cloudflare settings, not a FilePress feature. Product pages speak as FilePress / it. Do **not** publish unless asked.

---

## HANDOFF (2026-08-28) — missing favicon.png must not fail prerender

Layout always links `/favicon.png` then `/favicon.svg`. adapter-static prerender 404s a missing PNG (`404 /favicon.png (linked from /)`). `handleHttpError` now ignores those two paths. Sites can still drop a PNG. Do **not** publish unless asked.

---

## HANDOFF (2026-08-28) — Vite allowedHosts for Tailscale names

`packages/app/vite.config.ts` sets `server`/`preview` `allowedHosts: true` so a phone on `*.ts.net` is not Vite-403’d. IPs were already allowed. Sites pick this up after they use this engine and restart `filepress dev`. Do **not** publish unless asked.

---

## HANDOFF (2026-08-27) — favicon.png then favicon.svg

`+layout.svelte` links `/favicon.png` first, `/favicon.svg` as fallback. Sites can drop a small PNG next to the SVG. Bump is **0.1.16**. User publishes.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-27) — Genie History: no Activate on the active row

The active version already has an Active badge. Hide Activate there. Delete still uses `confirm()` and stays disabled on the active / baseline rows. Bump is **0.1.15**. User publishes.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-27) — default masthead logo

Omitted `logo` now defaults to `/logo.png` (`static/logo.png`). Blank or `null` is a text-only masthead. A missing file is hidden, not a broken image. Bump is **0.1.14**. User publishes.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-27) — Genie versions show what they did

History rows were label + timestamp only. Health now sends `did` (from `design-brief.json`) and the original `prompt`. Click the prompt to copy. Bump is **0.1.13**; sites stay on npm (do not link). User publishes.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-27) — first paint is the site theme

Essay CSS was flashing before `theme.css`: Vite injects core `:root` after the inlined critical tokens (same specificity). Critical now inlines the whole site sheet (minus `@import`) in `@layer site`, and both sheets are layered (`filepress`, then `site`). Authors still write `:root`.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-26) — Genie refine visibility

Refine was aborting at 180s (`AbortSignal.timeout`) while `gemma4:12b` still loaded. Chat now streams, default wait is 10 minutes (`FILEPRESS_OLLAMA_TIMEOUT_MS`), terminal logs `still generating…` every 15s, panel shows elapsed time, timeout errors tell you to retry warm.

**Palette:** import prompt still says “keep dark inspiration.” Genie Refine uses a separate **steer** prompt. Icy/Antarctica/bright → light page; code floors a black `bg` if the model ignores that. Raw JSON is printed in the terminal and written to `.filepress-genie/last-ollama.json`.

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-25) — engine polish (visitor / authoring / chrome)

Solidify what already ships. **Deferred** (new product surfaces): client search, satori OG images, full-content RSS, git-connected Pages, core-repo split, Genie split-pane/vision/theme packs, Playwright vision import.

Shipped in this pass:

- Styled 404 (`packages/app/src/routes/+error.svelte`); demo image-convention post + SVG; mobile type/nav/logo tighten
- `_redirects` module + build merge; import writes `static/_redirects` + long-bio `pages/home.md` / `homePage`
- `filepress new "Title"` (`scripts/new-post.ts`)
- Named presets `theme: 'essay' | 'ink' | 'folio'`; `PostMeta.readingMinutes` (~228 wpm)
- getfilepress `static/_redirects` for `/writing` → `/posts`

Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-25) — sibling M2 + Genie M3

- Sibling dashboard M2: each row shows git **ahead/behind vs origin** from the same `git status --porcelain -b` used for dirty. No extra spawn. Live `HEAD` header probe after ship is still later.
- Genie M3: History rail can **star / rename / duplicate / delete** (baseline + active stay locked). Store + plugin routes: `POST /star`, `/label`, `/duplicate`. Tests cover those plus baseline rollback. Plugin stays `apply: 'serve'`.
- Dashboard: `pnpm siblings` → http://127.0.0.1:5198
- Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-12) — ollanet + Genie host picker

- **ollanet** (`^0.4.0`) is a FilePress dependency. Genie **Scan network** and `filepress import --scan` / `--lan` discover other Ollama servers (localhost, `~/.ollanet/config.json`, `OLLANET_HOSTS`, Tailscale). **LAN TCP scan is opt-in** — never on `/health`.
- Import `scanNetwork` from `ollanet` (library entry since 0.4.0). Wrapper: `packages/import/src/ollanet-scan.ts`. Vite: `ssr.external` + `optimizeDeps.exclude` for `ollanet`.
- Genie refine/inspire accept `host` + `model`. Default remains `OLLAMA_HOST` / `FILEPRESS_OLLAMA_MODEL`.
- Do **not** advance ForgeTrail phases without user OK. **Never push / npm-publish unless asked.**

---

## HANDOFF (2026-08-11) — read this first

Workspace path may have reset chat history (Cursor often keys history to folder path). **Pick up here.**

### Naming (locked — don’t “fix” these)

| Layer | Name |
| --- | --- |
| **Local folder / GitHub repo** | **`filepress`** (`Z:\workspace\filepress`, `Catalyst-Forge-LLC/filepress`) |
| **Product / README display** | **FilePress** |
| **npm package** | **`getfilepress`** (bare `filepress` blocked — too similar to vitepress) |
| **Domain (planned, not live yet)** | getfilepress.com — **do not push as ready** |
| **CLI bins** | `filepress` and `getfilepress` (same script) |
| **Config file / helper** | `filepress.config.ts`, `defineFilepressConfig` |
| **Workspace packages** | `@filepress/core`, `@filepress/app`, `@filepress/import` |
| **Env / Genie paths** | `FILEPRESS_*`, `/__filepress/genie/*`, `.filepress-genie/` |
| **Former name** | Downpress (rebranded 2026-08-11) |

Site configs: `import { defineFilepressConfig } from 'getfilepress'`.  
Sibling deps: `"getfilepress": "link:../filepress"`. CI pin: `github:Catalyst-Forge-LLC/filepress#…`.

### Rename status (done)

| What | Status |
| --- | --- |
| Local folder | `Z:\workspace\filepress` |
| GitHub | `Catalyst-Forge-LLC/filepress` (was `downpress` → briefly `getfilepress` → `filepress`) |
| `origin` | `https://github.com/Catalyst-Forge-LLC/filepress.git` |
| `backup` mirror | `D:/git-mirrors/filepress.git` |

### Latest commits (main, synced with origin)

- `631c0c2` — npm name `getfilepress` + FilePress branding
- `b56121e` — Downpress → filepress rebrand, MIT LICENSE, latin-only fonts, hljs allowlist, drop sass, publish `files` includes import+Genie

### npm publish

- npm latest: **`getfilepress@0.1.1`** (also `0.1.0` + stake `0.0.0`). Git tag **`v0.1.1`** → `fecbd27`.
- Publish shape: root hoists real deps (no `workspace:*`); CLI invokes vite/sirv/tsx; `prepack`/`postpack`; postinstall + CLI link `@filepress/*`; `pnpm pack:smoke`.
- Bare `filepress` is **not** available on npm.

### ForgeTrail

- **Phase:** `4-feature-iteration` (in_progress)
- Do **not** advance phases without user OK
- Source of truth: `.forgetrail/workflow_tracking.json` (backfilled 2026-08-11 from downpress+filepress chats + git: D14–D16, sessions through product site / deploy:www)

### What’s next (likely)

1. Sibling live `HEAD` check after ship (HSTS/CSP) — M2 leftover  
2. Genie smoke in `filepress dev` (History rail)  
3. Import leftovers / product-site git-connected Pages / Lighthouse

### Agent prefs (still true)

- pnpm, TypeScript ESM only  
- Commit after substantive work  
- **Never push unless asked**  
- Lessons gate (`getAntiPatterns` + `searchLessons`) before large multi-file work  

---

## What this is

**FilePress** is a file-based Markdown blog engine. Posts are plain `.md` + YAML frontmatter in git — **no admin UI, no database, no server at runtime**. SvelteKit `adapter-static` produces a fully prerendered site.

**pnpm workspace** = installable npm package **`getfilepress`**:

- `@filepress/core` — content pipeline, components, Essay theme  
- `@filepress/app` — sole SvelteKit app (routes + Genie in **dev only**)  
- `@filepress/import` — crawl/scaffold CLI; Genie reuses theme/stock helpers  
- `sites/demo` — engine fixture (drafts / scheduled / cheatsheet)  
- `sites/getfilepress` — product site (getfilepress.com); real pubs otherwise sibling repos

Docs: `docs/EXTERNAL_SITES.md`, `docs/THEME.md`, `docs/GENIE_MODE_SPEC.md`, `docs/SITE_IMPORT_SPEC.md`.

**Hero flow:** edit `posts/*.md` → push → CI builds/deploys → live.

## Tech stack

- SvelteKit 2 / Svelte 5 (runes) / Vite 8 / `adapter-static`
- TypeScript strict, ESM, **pnpm**
- Content: gray-matter + unified/remark/rehype (GFM, raw HTML, slug, autolink, **highlight.js language allowlist**, rehype-figure)
- Fonts: latin/latin-ext only via `packages/core/src/lib/styles/fonts.css` (not full fontsource index)
- Theme: Essay CSS in core; per-site `theme.css` only (no sass / theme.scss)
- Tests: Vitest on core + import + app genie store
- Deploy target: Cloudflare Pages per site (M3 not wired yet)
- **Comments:** permanent non-goal

## Project structure

```
filepress/                         # repo + folder name
  package.json                     # name: getfilepress; bins: filepress, getfilepress
  scripts/filepress.mjs            # CLI → FILEPRESS_SITE_ROOT → @filepress/app
  scripts/create-site.mjs
  packages/core|app|import/
  sites/demo/                      # engine fixture
  sites/getfilepress/              # product site (homePage + Writing)
  LICENSE                          # MIT
```

Genie (dev): `packages/app/vite-plugin-genie.ts` (`apply: 'serve'`), `src/lib/genie/*`. Not in production/preview builds.

## Data model (post frontmatter)

Required: `title`, `date` (`YYYY-MM-DD`). Optional: `slug`, `description`/`excerpt`, `tags`, `author`, `draft`, `updated`.  
Site identity: `filepress.config.ts` + `defineFilepressConfig` (`title` + `url` required).  
Also: `tagline`, `lede`, `logo`, `ogImage`, `topics`, `newsletter`, `homePage`, `nav`, …

## Key decisions (abbrev.)

D1 gray-matter+remark · D2 adapter-static · D3/D4 core/site + pinned deps · D5 CF Pages + custom domain · D6 top-level `posts/` · D7 drafts unlisted but built · D8 future dates hidden · D9 Essay + Zen Garden overrides · D10 scaffold script · **D13 Genie Mode** (Ollama + Finetuna hint) · no comments ever.

## Critical patterns

- Fail loud, name the file (`ContentError`)
- `entries()` for dynamic routes; drafts included so preview URLs work
- UTC-only date compare/format
- Client barrel `@filepress/core` vs server `@filepress/core/server`
- Core has no `$env`/`$lib`/`$app` — sites inject paths/config
- Genie/import Node code must stay out of client/production bundles

## Current feature state

### Done

- Full content engine + routes + RSS/sitemap/robots + Essay theme + D12 feature batch  
- Option C+D packaging (one app, content-only sites, CLI, external scaffold)  
- Site import CLI (`filepress import`) + inspire/theme/stock/Openverse  
- Genie Mode **M0–M2** (health, versions, steers, stock, upload, activate, inspire, Ollama refine, config patches, optional ollanet host scan)  
- Public-prep: MIT, latin fonts, hljs allowlist, publish `files` includes import  
- Rebrand to FilePress / `getfilepress`

### Not done / next

- Push/tag for `github:Catalyst-Forge-LLC/filepress#…` installs when asked  
- Live `HEAD` security-header probe after sibling dashboard ship  
- Lighthouse 95+ confirmation on a warm post page (don’t guess a score)  
- Deferred surfaces: search, OG image gen, full-content RSS, Playwright vision import

## Recent session notes (2026-08-11)

- Zip/symlink lesson: Windows zip follows `link:` into the engine `node_modules` — exclude `node_modules` when sharing sites  
- Bloat review: architecture is fine; fonts were the main deploy win; Genie kept for local dev  
- npm: use **`getfilepress`**, not unscoped `filepress`  
- Rename complete: folder + GitHub `filepress`; remotes + backup mirror updated; sibling sites rewired to `getfilepress` / `filepress.config.ts`  
- Product site scaffolded at `sites/getfilepress` (`homePage: 'home'`, docs pages, Writing posts, `pnpm dev:www` / `build:www`)  


## Verify commands

```bash
pnpm install
pnpm test
pnpm build          # demo → sites/demo/build/
pnpm check
pnpm filepress dev --site demo   # Genie FAB in corner
```
