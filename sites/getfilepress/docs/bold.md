---
title: Bold sites
---

A FilePress site can open with a full-width scene and still be a folder of Markdown. The `stage` theme supplies the layout. You supply the look.

```bash
pnpm create-site my-product --external ../my-product-site --layout stage --title "My product" --url https://my-product.example
```

For an existing site, set `theme: 'stage'` in `filepress.config.ts` and put `class="stage"` on the first section of the home page.

## Start from an object

Pick one physical thing that belongs to the product. Take every choice from it.

| Choice | Take it from | Example |
| --- | --- | --- |
| Stage color | The object or the place it lives | LocalSlip keeps ports in slips, so the page is harbor water |
| Texture | Its material | DictaWhisper is a pocket recorder, so the page is speaker grille |
| Typeface | Its era or trade | Cold-eye sets its headline as an eye chart |
| Demo | What the product does | IngotVault lets you delete a branch and get it back |

One loud thing is enough. Leave the reading pages plain.

## Tokens

Set these on `:root` in `theme.css`.

| Token | Role |
| --- | --- |
| `--stage`, `--stage-ink` | Scene background and text; also the header, footer, and page titles |
| `--stage-bar` | Header and footer background, when it differs from the scene |
| `--stage-mark` | Highlight rule on a worked example |
| `--cta`, `--cta-hover`, `--cta-ink`, `--cta-radius` | The main button |
| `--font-display`, `--display-weight`, `--font-body`, `--font-mono` | Type |
| `--bg`, `--ink`, `--ink-soft`, `--rule`, `--rule-strong`, `--link`, `--wash` | Reading pages |
| `--code`, `--code-ink` | Code blocks |
| `--gutter`, `--column`, `--wordmark` | Side margin, reading width, site name size |

Check text against its background at 4.5:1 or better, on the stage as well as the page.

## The scene

The scene is HTML inside a Markdown page. Keep it free of blank lines, or Markdown will end the block early.

```html
<section class="stage" data-scene="before" aria-label="Product overview">
<h1>Say the job in one line.</h1>
<a class="cta" href="/install">Install it</a>
<div class="switch" role="group" aria-label="Version"><button type="button" data-set="before" aria-pressed="true">Before</button><button type="button" data-set="after" aria-pressed="false">After</button></div>
<p data-when="before">What goes in.</p>
<p data-when="after" hidden>What comes out.</p>
</section>
```

Set `header: false` in that page's frontmatter. The scene has its own `h1`, and this keeps FilePress from adding a second one.

## The demo

`static/scene.js` comes with the starter. `data-scene` holds the state, `data-set` changes it, and `data-when` shows an element in one state only. Your CSS can follow along with `.stage[data-scene='after']`. Load it at the end of the page:

```html
<script src="/scene.js" defer></script>
```

Write the finished state into the HTML, so the page makes sense before the script loads. For anything more than two states, write a small script of your own and put it in `static/`.

Use `class="switch"` for a demo control. It joins the choices in one track and shows which is on, so nobody mistakes it for the install button. Set its colors with `--switch`, `--switch-on` and `--switch-on-ink`. Put it directly above the thing it changes, so a phone shows both at once.

If the tool isn't only for developers, show an example from outside software too. Wrap a menu in `<label class="picker">` and let people choose one.

## Fonts and pictures

- Put `.woff2` files in `static/fonts/` with their license, and add an `@font-face` rule at the top of `theme.css`.
- Put artwork in `static/art/` as WebP, sized to about twice how wide it appears. Set `width` and `height` on each image.
- Make a 1200×630 share picture, set `ogImage: '/og.png'`, and add `ogCard: 'large'`.

## Before you ship

- Try 1440, 768 and 390 pixels wide. Nothing should scroll sideways.
- At 390, look at the page as well as measuring it. Pictures should fit, and tapping a control should change something you can see.
- Use the demo with a keyboard. Focus should stay visible and never vanish with a hidden button.
- Turn on Reduce Motion. The theme stops transitions, but scripts are yours to check.
