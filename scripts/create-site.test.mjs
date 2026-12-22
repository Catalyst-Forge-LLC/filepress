import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const scaffold = fileURLToPath(new URL('./create-site.mjs', import.meta.url));
function fixture(t) {
	const dir = mkdtempSync(join(tmpdir(), 'filepress-scaffold-'));
	t.after(() => rmSync(dir, { recursive: true, force: true }));
	return dir;
}
function run(target, ...args) {
	return spawnSync(process.execPath, [scaffold, 'test-site', '--external', target, ...args], { encoding: 'utf8' });
}
function gitInit(dir) {
	execFileSync('git', ['init'], { cwd: dir, stdio: 'ignore' });
}
const deploy = ['--pages-project', 'test-pages', '--production-branch', 'production'];

test('standalone Pages site carries its own build/upload command and local CLI dependency', (t) => {
	const target = join(fixture(t), 'standalone');
	const result = run(target, ...deploy);
	assert.equal(result.status, 0, result.stderr);
	const pkg = JSON.parse(readFileSync(join(target, 'package.json'), 'utf8'));
	assert.equal(pkg.scripts.ship, 'pnpm build && wrangler pages deploy build --project-name test-pages --branch production');
	assert.ok(pkg.devDependencies.wrangler);
	assert.match(readFileSync(join(target, 'README.md'), 'utf8'), /does not provision a cloud project/);
});

for (const sitePath of ['site', 'sites/handbook']) {
	test(`nested ${sitePath} gets root delegation without losing other scripts`, (t) => {
		const root = fixture(t);
		const rootPkg = join(root, 'package.json');
		writeFileSync(rootPkg, JSON.stringify({ name: 'app', scripts: { test: 'node test.mjs' } }, null, 2));
		const result = run(join(root, sitePath), ...deploy, '--root-package', rootPkg);
		assert.equal(result.status, 0, result.stderr);
		const pkg = JSON.parse(readFileSync(rootPkg, 'utf8'));
		assert.equal(pkg.scripts.ship, `pnpm --dir "${sitePath}" run ship`);
		assert.equal(pkg.scripts.test, 'node test.mjs');
	});
}

for (const sitePath of ['site', 'sites/handbook']) {
	test(`nested ${sitePath} gets root delegation from the git ancestor without --root-package`, (t) => {
		const root = fixture(t);
		gitInit(root);
		const rootPkg = join(root, 'package.json');
		writeFileSync(rootPkg, JSON.stringify({ name: 'app', scripts: { test: 'node test.mjs' } }, null, 2));
		const result = run(join(root, sitePath), ...deploy);
		assert.equal(result.status, 0, result.stderr);
		const pkg = JSON.parse(readFileSync(rootPkg, 'utf8'));
		assert.equal(pkg.scripts.ship, `pnpm --dir "${sitePath}" run ship`);
		assert.equal(pkg.scripts.test, 'node test.mjs');
		assert.match(readFileSync(join(root, sitePath, 'README.md'), 'utf8'), /not configured without that root command/);
	});
}

test('an existing composed root ship that already runs the site is left unchanged', (t) => {
	const root = fixture(t);
	gitInit(root);
	const rootPkg = join(root, 'package.json');
	const ship = 'pnpm --dir "site" run ship && pnpm --dir "sites/other" run ship';
	const original = JSON.stringify({ scripts: { ship } }, null, 2);
	writeFileSync(rootPkg, original);
	const result = run(join(root, 'site'), ...deploy);
	assert.equal(result.status, 0, result.stderr);
	assert.equal(readFileSync(rootPkg, 'utf8'), original);
});

test('conflicting app ship is preserved and scaffold makes no partial site', (t) => {
	const root = fixture(t);
	const rootPkg = join(root, 'package.json');
	const original = '{"scripts":{"ship":"deploy-existing-app"}}';
	writeFileSync(rootPkg, original);
	const target = join(root, 'site');
	const result = run(target, ...deploy, '--root-package', rootPkg);
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /already has a different ship/);
	assert.equal(readFileSync(rootPkg, 'utf8'), original);
	assert.equal(existsSync(target), false);
});

test('local-only scaffold is explicit about unfinished deployment', (t) => {
	const target = join(fixture(t), 'local');
	assert.equal(run(target).status, 0);
	const pkg = JSON.parse(readFileSync(join(target, 'package.json'), 'utf8'));
	assert.equal(pkg.scripts.ship, undefined);
	assert.equal(pkg.devDependencies.wrangler, undefined);
	assert.match(readFileSync(join(target, 'README.md'), 'utf8'), /Deployment is not configured/);
});

test('missing and unsafe deployment arguments fail before writing files', (t) => {
	const root = fixture(t);
	for (const args of [
		['--pages-project', 'test-pages'],
		['--production-branch', 'main'],
		['--pages-project'],
		['--pages-project', 'test-pages', '--production-branch', 'main && echo bad'],
		['--pages-project', 'bad;project', '--production-branch', 'main'],
		['--unknown', 'value']
	]) {
		const target = join(root, 'invalid');
		assert.notEqual(run(target, ...args).status, 0);
		assert.equal(existsSync(target), false);
	}
});

test('conflicting ancestor ship is preserved even without --root-package', (t) => {
	const root = fixture(t);
	gitInit(root);
	const rootPkg = join(root, 'package.json');
	const original = '{"scripts":{"ship":"deploy-existing-app"}}';
	writeFileSync(rootPkg, original);
	const target = join(root, 'site');
	const result = run(target, ...deploy);
	assert.notEqual(result.status, 0);
	assert.match(result.stderr, /already has a different ship/);
	assert.equal(readFileSync(rootPkg, 'utf8'), original);
	assert.equal(existsSync(target), false);
});

test('root delegation cannot edit a package outside the site ancestors', (t) => {
	const root = fixture(t);
	const other = join(root, 'other');
	mkdirSync(other);
	const rootPkg = join(other, 'package.json');
	writeFileSync(rootPkg, '{}');
	const target = join(root, 'site');
	const result = run(target, ...deploy, '--root-package', rootPkg);
	assert.notEqual(result.status, 0);
	assert.equal(readFileSync(rootPkg, 'utf8'), '{}');
	assert.equal(existsSync(target), false);
});


test('stage starter is draft and ships the preset, theme, and demo script', (t) => {
	const root = mkdtempSync(join(tmpdir(), 'filepress-stage-'));
	t.after(() => rmSync(root, { recursive: true, force: true }));
	const site = join(root, 'stage');
	assert.equal(run(site, '--layout', 'stage').status, 0);
	const config = readFileSync(join(site, 'filepress.config.ts'), 'utf8');
	assert.match(config, /theme: 'stage'/);
	assert.match(config, /homePage: 'home'/);
	const page = readFileSync(join(site, 'pages', 'home.md'), 'utf8');
	assert.match(page, /draft: true/);
	assert.match(page, /header: false/);
	assert.match(page, /class="stage"/);
	assert.ok(existsSync(join(site, 'static', 'scene.js')));
	assert.notEqual(run(join(root, 'other'), '--layout', 'loud').status, 0);
});

test('landing starter is draft, self-contained, and preserves the blog default', (t) => {
	const root = fixture(t);
	const landing = join(root, 'landing');
	assert.equal(run(landing, '--layout', 'landing').status, 0);
	assert.match(readFileSync(join(landing, 'filepress.config.ts'), 'utf8'), /homePage: 'home'/);
	assert.ok(existsSync(join(landing, 'theme.css')));
	const page = readFileSync(join(landing, 'pages', 'home.md'), 'utf8');
	assert.match(page, /draft: true/);
	assert.match(page, /href="#first-use"/);
	assert.match(page, /## First use/);
	const blog = join(root, 'blog');
	assert.equal(run(blog).status, 0);
	assert.equal(existsSync(join(blog, 'pages', 'home.md')), false);
	const bad = join(root, 'invalid-layout');
	assert.notEqual(run(bad, '--layout', 'unknown').status, 0);
	assert.equal(existsSync(bad), false);
});
