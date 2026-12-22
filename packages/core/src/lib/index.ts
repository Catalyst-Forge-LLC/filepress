// Client-safe public API for @filepress/core. No filesystem or env access here,
// so it is safe to import from universal/client code. Server-only helpers
// (content loader, feed builders) live in `@filepress/core/server`.

export { default as PostCard } from './components/PostCard.svelte';
export { default as PostIndex } from './components/PostIndex.svelte';
export { default as Newsletter } from './components/Newsletter.svelte';
export { default as SiteHeader } from './components/SiteHeader.svelte';
export { default as SiteFooter } from './components/SiteFooter.svelte';
export { default as XFactsRail } from './components/XFactsRail.svelte';

export {
	defineFilepressConfig,
	absoluteUrl,
	ogImageUrl,
	postsIndexPath,
	buildRedirectRules,
	OG_CARDS,
	THEME_PRESETS,
	NAV_ICON_NAMES
} from './config';
export type {
	SiteConfig,
	SiteConfigInput,
	NewsletterConfig,
	Topic,
	NavItem,
	NavIconName,
	FooterCredit,
	PathMount,
	OgCard,
	ThemePreset,
	RedirectRule
} from './config';

export { isPathMountHref } from './paths-shared';

export { formatDate, formatReadingTime, readingMinutes, tagDisplayLabel } from './format';

export type { PostMeta, PostSource, RenderedPost, RawFrontmatter } from './content/types';
