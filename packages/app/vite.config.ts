import adapter from '@sveltejs/adapter-static';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';
import { createRequire } from 'node:module';
import { existsSync, mkdirSync, realpathSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import {
	criticalThemePlugin,
	writeCriticalThemeModule
} from './vite-plugin-critical-theme.ts';
import { geniePlugin, resolveGenieMount } from './vite-plugin-genie.ts';
import { pathMountsPlugin } from './vite-plugin-path-mounts.ts';
import { filepressLeaseName, localslipGet } from './localslip-port.ts';
import type { PathMount } from '../core/src/lib/paths-shared.ts';
import { unexpectedUnseenPrerenderRoutes } from './src/lib/prerender-empty-ok.ts';
import { buildRedirectRules, THEME_PRESETS, type ThemePreset } from '../core/src/lib/config.ts';
import { serializeRedirects, type RedirectRule } from '../core/src/lib/redirects.ts';

const appRoot = dirname(fileURLToPath(import.meta.url));
const defaultSiteRoot = resolve(appRoot, '../../sites/demo');

function resolveSiteRoot(): string {
	const raw = process.env.FILEPRESS_SITE_ROOT?.trim();
	return raw ? resolve(raw) : defaultSiteRoot;
}

const siteRoot = resolveSiteRoot();
const siteConfig = join(siteRoot, 'filepress.config.ts');
const siteStatic = join(siteRoot, 'static');
const siteBuild = join(siteRoot, 'build');
const fallbackStatic = join(appRoot, 'static');

const assetsDir = existsSync(siteStatic) ? siteStatic : fallbackStatic;
if (!existsSync(fallbackStatic)) mkdirSync(fallbackStatic, { recursive: true });

if (!existsSync(siteConfig)) {
	throw new Error(`No filepress.config.ts at site root: ${siteConfig}`);
}

function resolveSiteTheme(): string {
	const css = join(siteRoot, 'theme.css');
	if (existsSync(css)) return css;
	writeFileSync(css, '/* filepress site theme — edit freely or use Genie Mode in dev */\n');
	return css;
}

const siteTheme = resolveSiteTheme();
const filepressCache = join(siteRoot, '.filepress');
if (!existsSync(filepressCache)) mkdirSync(filepressCache, { recursive: true });
const criticalThemeOut = join(filepressCache, 'critical-theme.generated.ts');
writeCriticalThemeModule(siteTheme, criticalThemeOut);

const coreEntry = join(appRoot, '../core/src/lib/index.ts');
const coreConfig = join(appRoot, '../core/src/lib/config.ts');
const coreServer = join(appRoot, '../core/src/lib/server.ts');
const coreTheme = join(appRoot, '../core/src/lib/theme.ts');

/**
 * Packages whose files the browser fetches from disk in dev: font files from
 * core's CSS and the `?url` scripts in XFactsRail.svelte.
 */
const browserServedPackages = [
	'@fontsource-variable/inter',
	'@fontsource-variable/newsreader',
	'@fontsource/ibm-plex-mono',
	'@fontsource/sora',
	'@popperjs/core',
	'tippy.js'
];

/**
 * Real directories of those packages, as core resolves them. When getfilepress
 * is an installed dependency they sit beside it (pnpm) or above it (npm),
 * outside the allow list SvelteKit builds, and Vite answers 403.
 */
function browserServedPackageDirs(): string[] {
	const dirs: string[] = [];
	for (const name of browserServedPackages) {
		let dir = join(appRoot, '../core');
		for (;;) {
			const candidate = join(dir, 'node_modules', ...name.split('/'));
			if (existsSync(candidate)) {
				dirs.push(realpathSync(candidate));
				break;
			}
			const parent = dirname(dir);
			if (parent === dir) break;
			dir = parent;
		}
	}
	return dirs;
}

type SiteHints = {
	paths: PathMount[];
	theme: ThemePreset;
	redirects: RedirectRule[];
};

const require = createRequire(import.meta.url);

/**
 * Bundle the site config with esbuild. A nested Vite server's module runner
 * leaves `fetchModule` unanswered (`transport invoke timed out after 60000ms`)
 * while this file is itself being loaded by Vite.
 */
function siteConfigBundler(): { build: (options: Record<string, unknown>) => Promise<unknown> } {
	const viteEntry = require.resolve('vite');
	return require(require.resolve('esbuild', { paths: [dirname(viteEntry)] }));
}

/** Load config through esbuild so `getfilepress` stays the config-only entry. */
async function loadSiteHints(): Promise<SiteHints> {
	const fallback: SiteHints = { paths: [], theme: 'essay', redirects: [] };
	const outfile = join(filepressCache, 'site-config.bundle.mjs');
	try {
		await siteConfigBundler().build({
			absWorkingDir: siteRoot,
			entryPoints: [siteConfig],
			bundle: true,
			format: 'esm',
			platform: 'node',
			outfile,
			logLevel: 'silent',
			alias: {
				'getfilepress/server': coreServer,
				'getfilepress/theme': coreTheme,
				// Config-only — avoid pulling Essay Svelte components into this loader.
				getfilepress: coreConfig
			}
		});
		const mod = await import(`${pathToFileURL(outfile).href}?t=${Date.now()}`);
		const cfg = mod.default as {
			paths?: PathMount[];
			theme?: ThemePreset;
			homePage?: string | null;
			redirects?: RedirectRule[];
		} | null;
		const theme = cfg?.theme && THEME_PRESETS.includes(cfg.theme) ? cfg.theme : 'essay';
		return {
			paths: Array.isArray(cfg?.paths) ? cfg.paths : [],
			theme,
			redirects: buildRedirectRules({
				homePage: cfg?.homePage ?? null,
				redirects: Array.isArray(cfg?.redirects) ? cfg.redirects : []
			})
		};
	} catch (err) {
		const detail = err instanceof Error ? err.message : String(err);
		console.warn(`filepress: could not load site config (${detail}); continuing with defaults.`);
		return fallback;
	}
}

function resolveSitePreset(theme: ThemePreset): string {
	const file = join(appRoot, '../core/src/lib/styles/presets', `${theme}.css`);
	return existsSync(file) ? file : join(appRoot, '../core/src/lib/styles/presets/essay.css');
}

function resolvePort(): number | undefined {
	const raw = process.env.FILEPRESS_PORT?.trim();
	if (raw) {
		const n = Number(raw);
		return Number.isInteger(n) && n > 0 && n <= 65535 ? n : undefined;
	}
	return localslipGet(filepressLeaseName(siteRoot));
}

const fixedPort = resolvePort();

export default defineConfig(async ({ command, mode }) => {
	const hints = await loadSiteHints();
	const genieMount = resolveGenieMount(appRoot, { command, mode });
	const pathMounts = hints.paths;
	const sitePreset = resolveSitePreset(hints.theme);
	writeFileSync(
		join(filepressCache, 'path-mounts.json'),
		`${JSON.stringify(pathMounts, null, '\t')}\n`
	);
	writeFileSync(join(filepressCache, 'redirects.txt'), serializeRedirects(hints.redirects));

	const host = process.env.HOST?.trim() || '127.0.0.1';
	const listen = {
		host,
		// Tailscale MagicDNS (*.ts.net) and other LAN names. IPs are already allowed.
		allowedHosts: true as const,
		...(fixedPort ? { port: fixedPort, strictPort: true } : {}),
	};
	return {
		server: { ...listen, fs: { allow: browserServedPackageDirs() } },
		preview: listen,
		resolve: {
			alias: [
				{ find: /^@filepress\/core\/server$/, replacement: coreServer },
				{ find: /^@filepress\/core\/theme$/, replacement: coreTheme },
				{ find: /^@filepress\/core$/, replacement: coreEntry },
				{ find: /^\$genie-mount$/, replacement: genieMount }
			]
		},
		optimizeDeps: {
			// getfilepress and @filepress/core are source, not prebuilt packages. As an
			// installed dependency their path contains node_modules, so Vite would try
			// to pre-bundle them and fail on the `?url` imports in XFactsRail.svelte.
			exclude: ['ollanet', 'getfilepress', '@filepress/core']
		},
		ssr: {
			external: ['ollanet']
		},
		plugins: [
			criticalThemePlugin(siteTheme, criticalThemeOut),
			geniePlugin(siteRoot),
			pathMountsPlugin({ siteRoot, mounts: pathMounts }),
			sveltekit({
				alias: {
					getfilepress: coreEntry,
					'getfilepress/server': coreServer,
					'getfilepress/theme': coreTheme,
					'$site-config': siteConfig,
					'$site-theme': siteTheme,
					'$site-preset': sitePreset,
					'$critical-theme': criticalThemeOut,
					'$genie-mount': genieMount
				},
				paths: {
					relative: false
				},
				files: {
					assets: assetsDir
				},
				compilerOptions: {
					runes: ({ filename }) =>
						filename.split(/[/\\]/).includes('node_modules') ? undefined : true
				},
				adapter: adapter({
					pages: siteBuild,
					assets: siteBuild,
					fallback: '404.html',
					strict: true
				}),
				prerender: {
					entries: ['*'],
					handleHttpError: ({ path, message }) => {
						// Nav may link into `paths` mounts; those are copied after vite build.
						if (pathMounts.some((m) => path === m.url || path.startsWith(`${m.url}/`))) {
							return;
						}
						// Layout always links these; sites may ship only one.
						if (path === '/favicon.png' || path === '/favicon.svg') {
							return;
						}
						throw new Error(message);
					},
					handleUnseenRoutes: ({ routes }) => {
						const unexpected = unexpectedUnseenPrerenderRoutes(routes);
						if (unexpected.length > 0) {
							throw new Error(
								`Routes marked prerenderable but not prerendered: ${unexpected.join(', ')}`
							);
						}
					}
				}
			})
		]
	};
});
