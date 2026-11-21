#!/usr/bin/env node
/**
 * check-doc-refs.mjs — catch docs and pages that name things that don't exist.
 *
 * Flags:
 *   1. A CSS variable (`--x`) named in a doc's inline code that no CSS file defines.
 *   2. A class (`.x`) named in a doc's inline code that no CSS file defines.
 *   3. A markdown link to a local file or folder that isn't there.
 *   4. With --class-pattern: a class used in page code (class="…" / className="…")
 *      that matches the pattern but no CSS file defines. Catches made-up names
 *      like `btn-lit-orange` when the real class is `btn-lit-orange-v2`.
 *
 * `*` in a doc reference is a wildcard: `--line-light-*` passes if any
 * `--line-light-…` variable exists.
 *
 * Usage:
 *   node checks/check-doc-refs.mjs <docs-or-pages…> --css <css files…>
 *        [--class-pattern '<regex>'] [--ignore <name,name,…>]
 *
 * Example (Minds):
 *   node design-harness/checks/check-doc-refs.mjs CLAUDE.md DESIGN.md design-harness \
 *     --css design-harness/styles-and-components/tokens.css design-harness/styles-and-components/harness.css \
 *     --class-pattern '-v2$' --ignore .x-v2
 *
 * Exit code 0 = clean, 1 = problems found.
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, dirname, resolve, relative, basename } from 'node:path';

const args = process.argv.slice(2);
const targets = [], cssFiles = [], ignore = new Set();
let classPattern = null, mode = 'targets';
for (const a of args) {
  if (a === '--css') { mode = 'css'; continue; }
  if (a === '--class-pattern') { mode = 'pattern'; continue; }
  if (a === '--ignore') { mode = 'ignore'; continue; }
  if (mode === 'css') cssFiles.push(a);
  else if (mode === 'pattern') { classPattern = new RegExp(a); mode = 'targets'; }
  else if (mode === 'ignore') { a.split(',').forEach(x => ignore.add(x.trim())); mode = 'targets'; }
  else targets.push(a);
}
if (!targets.length || !cssFiles.length) {
  console.error('Usage: check-doc-refs.mjs <docs-or-pages…> --css <css files…> [--class-pattern <regex>] [--ignore a,b]');
  process.exit(2);
}

// ── What exists ────────────────────────────────────────────────────────────
const vars = new Set(), classes = new Set();
for (const f of cssFiles) {
  const css = readFileSync(f, 'utf8').replace(/\/\*[\s\S]*?\*\//g, '');
  for (const m of css.matchAll(/(--[\w-]+)\s*:/g)) vars.add(m[1]);
  // Class names in selectors: strip declaration blocks, then read `.name`.
  const selectors = css.replace(/\{[^{}]*\}/g, '{}');
  for (const m of selectors.matchAll(/\.(-?[a-zA-Z_][\w-]*)/g)) classes.add(m[1]);
  // @utility blocks (Tailwind v4) define classes too.
  for (const m of css.matchAll(/@utility\s+([\w-]+)/g)) classes.add(m[1]);
}
const exists = (name, set) => {
  if (!name.includes('*')) return set.has(name);
  const re = new RegExp('^' + name.split('*').map(s => s.replace(/[.+?^${}()|[\]\\]/g, '\\$&')).join('[\\w-]*') + '$');
  return [...set].some(n => re.test(n));
};

// ── What is referenced ─────────────────────────────────────────────────────
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', 'assets', 'sample-screens', 'brand-guideline']);
const PAGE_EXTS = new Set(['.html', '.jsx', '.tsx', '.vue', '.svelte', '.astro']);
const SKIP_FILES = new Set(['style-guide.html']); // a captured snapshot, not a source file
const walk = p => statSync(p).isDirectory()
  ? readdirSync(p).filter(n => !SKIP_DIRS.has(n) && !n.startsWith('.')).flatMap(n => walk(join(p, n)))
  : [p];
const files = targets.flatMap(walk).filter(f => !SKIP_FILES.has(basename(f)) && (extname(f) === '.md' || PAGE_EXTS.has(extname(f))));

const problems = [];
const report = (f, line, msg) => problems.push(`${relative(process.cwd(), f)}:${line}  ${msg}`);

for (const f of files) {
  const lines = readFileSync(f, 'utf8').split('\n');
  const isDoc = extname(f) === '.md';
  let fenced = false;
  lines.forEach((text, i) => {
    const n = i + 1;
    if (isDoc) {
      if (/^\s*```/.test(text)) { fenced = !fenced; return; }
      if (fenced) return;
      // 1 + 2: inline code spans
      for (const span of text.matchAll(/`([^`]+)`/g)) {
        const code = span[1];
        for (const m of code.matchAll(/(?<![\w-])(--[a-zA-Z][\w*-]*)/g)) {
          const v = m[1].replace(/-+$/, '');
          if (!ignore.has(v) && !exists(v, vars)) report(f, n, `unknown CSS variable ${v}`);
        }
        // `.name` at the start of a span or after a space — not file extensions like `.css`
        for (const m of code.matchAll(/(?:^|[\s(,])\.([a-zA-Z][\w*-]*)/g)) {
          const c = m[1];
          if (/^(css|jsx?|tsx?|md|html|mjs|png|webp|svg|pdf|json)$/.test(c)) continue;
          if (!ignore.has('.' + c) && !exists(c, classes)) report(f, n, `unknown class .${c}`);
        }
      }
      // 3: markdown links to local paths
      for (const m of text.matchAll(/\]\(([^)\s]+)\)/g)) {
        const href = m[1].split('#')[0];
        if (!href || /^[a-z]+:/i.test(href)) continue;
        if (!existsSync(resolve(dirname(f), href))) report(f, n, `broken link ${m[1]}`);
      }
    } else if (classPattern) {
      // 4: classes used in page code
      for (const m of text.matchAll(/class(?:Name)?=["'{`]([^"'`}]+)/g)) {
        for (const c of m[1].split(/\s+/)) {
          const name = c.replace(/^[\w-]+:/g, '').replace(/^!/, '');
          if (classPattern.test(name) && !ignore.has('.' + name) && !classes.has(name)) report(f, n, `unknown class ${name}`);
        }
      }
    }
  });
}

if (problems.length) {
  console.log(`✗ doc refs — ${problems.length} problem(s) in ${files.length} file(s)\n`);
  console.log(problems.join('\n'));
  console.log('\nFix the name, define it in a CSS file, or pass --ignore if it is a placeholder.');
  process.exit(1);
}
console.log(`✓ doc refs — ${files.length} file(s) checked, no unknown names`);
