#!/usr/bin/env node
/**
 * check-brand.mjs — catch breaks of the brand's rules that a token check can't see.
 *
 * check-hardcoded.mjs catches raw values. This one catches the rules in DESIGN.md
 * that a script can count: the accent on a headline, all-caps headlines, mid-weight
 * headlines, more than one primary action in a file, a lit button without its
 * shadow, manual letter-spacing, deprecated tokens, and the common AI-default
 * tells (default indigo, gradient text, emoji in headings and buttons).
 *
 * Errors fail the check (exit 1). Warnings are printed but pass, unless --strict.
 * A warning means "look at this": two primary actions in one file can be fine
 * when they sit in different views.
 *
 * Usage:
 *   node design-harness/checks/check-brand.mjs <file-or-dir> [...more] [--strict]
 *
 * Opt-outs: put `design-harness-ignore` on a line, or
 * `design-harness-ignore-file: brand` anywhere in a file.
 *
 * The AI-default rules are adapted from Open Design's lint-artifact.ts
 * (nexu-io/open-design, Apache-2.0).
 */

import { readFileSync, readdirSync, statSync, existsSync } from 'node:fs';
import { join, extname, relative, basename, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

// ── Project settings: Minds (DESIGN.md §3 Type, §4 Buttons, §8 Don't) ───────────
// Leave a setting null to switch its rule off.

/** Classes that make text a heading. */
const HEADING_CLASS = /^(text-display|text-h[1-6])$/;
/** A class that colours text with the accent, which DESIGN.md keeps off headlines. Example: /orange/ */
const ACCENT_ON_HEADING = /orange/;
/** The page's one primary action, as it appears in code. Example: /btn-primary\b|look="primary"(?!-)/g */
const PRIMARY_ACTION = /btn-lit-orange-v2|btn-grad-orange-v2|look="primary"(?!-)/g;
const MAX_PRIMARY_PER_FILE = 1;
/** Classes that mark a button, for the sentence-case rule. */
const BUTTON_CLASS = /^btn-/;
/**
 * CSS pairs: a rule that uses the first must also set the second (on the same
 * selector, ignoring :hover and other states). Example: a lit button's gradient
 * needs its shadow: [/var\(--btn-primary-bg\)/, /var\(--btn-primary-shadow\)/, /box-shadow\s*:/]
 * The optional third pattern turns the error into a warning when it matches
 * (here: a hand-written shadow instead of the token).
 */
const CSS_PAIRS = [
  [/var\(--btn-primary-orange-bg\)/, /var\(--btn-primary-orange-shadow\)/, /box-shadow\s*:/],
  [/var\(--btn-primary-blue-bg\)/, /var\(--btn-primary-blue-shadow\)/, /box-shadow\s*:/],
];
/** Deprecated tokens: names listed here, plus every token defined after this marker in the tokens file
 *  (except tokens DESIGN.md or tokens.md still name). */
const DEPRECATED = [];
const DEPRECATED_AFTER = { file: 'styles-and-components/tokens.css', marker: 'Appendix — tokens still defined' };
/** Rules to switch off for this project, by id. */
const OFF = new Set([]);

// ── Fixed lists ────────────────────────────────────────────────────────────────

// The default LLM accent: Tailwind's indigo/violet.
const AI_INDIGO = ['#6366f1', '#4f46e5', '#4338ca', '#3730a3', '#8b5cf6', '#7c3aed', '#a855f7'];
const EMOJI = /\p{Extended_Pictographic}/u;

const EXTS = new Set(['.html', '.jsx', '.tsx', '.js', '.ts', '.css', '.vue', '.svelte', '.astro']);
const SKIP_DIRS = new Set(['node_modules', '.git', 'dist', 'build', '.next', 'coverage', 'brand', 'assets']);
// tokens.css defines the values, starter.html wires them into Tailwind, style-guide.html documents them.
const EXEMPT = new Set(['tokens.css', 'harness.css', 'style-guide.html', 'starter.html']);
// Synced copies of the main repo's components: fix those upstream, not here.
const SKIP_PATHS = /styles-and-components\/react\//;

// ── Rules ──────────────────────────────────────────────────────────────────────

/** Run on every class list found in a file (a className / class value, or a quoted string that holds classes). */
const CLASS_RULES = [
  {
    id: 'accent-heading', level: 'error',
    test: c => ACCENT_ON_HEADING && c.some(x => HEADING_CLASS.test(x)) && c.some(x => ACCENT_ON_HEADING.test(x)),
    msg: 'accent colour on a headline',
    fix: 'headlines keep the title colour; highlight a phrase only the way DESIGN.md allows',
  },
  {
    id: 'caps-headline', level: 'error',
    test: c => c.some(x => HEADING_CLASS.test(x)) && c.includes('uppercase'),
    msg: 'all-caps headline',
    fix: 'headlines are sentence case; only eyebrows and labels are uppercase',
  },
  {
    id: 'mid-weight-heading', level: 'warn',
    test: c => c.some(x => HEADING_CLASS.test(x)) && c.some(x => /^font-(thin|extralight|light|normal|medium|semibold|\[[1-6]00\])$/.test(x)),
    msg: 'headline at a weight DESIGN.md does not use for headlines',
    fix: 'use the headline weight from DESIGN.md §Type',
  },
  {
    id: 'button-caps', level: 'warn',
    test: c => BUTTON_CLASS && c.some(x => BUTTON_CLASS.test(x)) && (c.includes('uppercase') || c.includes('text-label')),
    msg: 'uppercase button label',
    fix: 'buttons are sentence case',
  },
];

/** Run on every line. */
const LINE_RULES = [
  {
    id: 'manual-tracking', level: 'warn',
    re: /tracking-\[(?!var\()[^\]]+\]|letter-spacing\s*:\s*(?!var\(|0\b|normal\b|inherit\b)[^;"]+/g,
    msg: 'manual letter-spacing',
    fix: 'letter-spacing comes with the type classes; use a token if you must change it',
  },
  {
    id: 'ai-indigo', level: 'error',
    re: new RegExp(AI_INDIGO.join('|'), 'gi'),
    msg: 'default AI indigo/violet',
    fix: "use the brand's accent token; indigo is the most common AI-default tell",
  },
  {
    id: 'gradient-text', level: 'warn',
    re: /\bbg-clip-text\b|background-clip\s*:\s*text/g,
    msg: 'gradient text',
    fix: 'use a flat token colour, unless DESIGN.md defines this effect',
  },
];

// ── Helpers ────────────────────────────────────────────────────────────────────

const here = dirname(fileURLToPath(import.meta.url));

function deprecatedTokens() {
  const names = new Set(DEPRECATED);
  // Rows of tokens.md's "Deprecated tokens" table.
  const tokensDoc = join(here, '..', 'tokens.md');
  if (existsSync(tokensDoc)) {
    const doc = readFileSync(tokensDoc, 'utf8');
    const at = doc.search(/^## Deprecated tokens/m);
    if (at >= 0) for (const m of doc.slice(at).matchAll(/^\|\s*`?(--[\w-]+)`?\s*\|/gm)) names.add(m[1]);
  }
  if (DEPRECATED_AFTER) {
    const fromAppendix = new Set();
    const p = join(here, '..', DEPRECATED_AFTER.file);
    if (existsSync(p)) {
      const css = readFileSync(p, 'utf8');
      const at = css.indexOf(DEPRECATED_AFTER.marker);
      if (at >= 0) for (const m of css.slice(at).matchAll(/(--[\w-]+)\s*:/g)) fromAppendix.add(m[1]);
    }
    // A token the docs still recommend (say, the font token) is current, whatever block it
    // sits in. Lines that call a token legacy or deprecated don't count as recommending it.
    for (const doc of ['../DESIGN.md', 'tokens.md']) {
      const d = join(here, '..', doc);
      if (!existsSync(d)) continue;
      const text = readFileSync(d, 'utf8').split(/^## Deprecated tokens/m)[0];
      for (const line of text.split('\n')) {
        if (/legacy|deprecated|nothing new|don'?t|never/i.test(line)) continue;
        for (const m of line.matchAll(/--[\w-]+/g)) fromAppendix.delete(m[0]);
      }
    }
    for (const n of fromAppendix) names.add(n);
  }
  return names;
}

function walk(target, out = []) {
  let st;
  try { st = statSync(target); } catch { return out; }
  if (st.isDirectory()) {
    for (const entry of readdirSync(target)) {
      if (SKIP_DIRS.has(entry) || entry.startsWith('.')) continue;
      walk(join(target, entry), out);
    }
  } else if (EXTS.has(extname(target)) && !EXEMPT.has(basename(target)) && !SKIP_PATHS.test(target)) {
    out.push(target);
  }
  return out;
}

/** The lines with comments blanked out (keeps line numbers). */
function codeOnly(lines) {
  let inBlock = false;
  return lines.map(line => {
    let out = '';
    for (let i = 0; i < line.length; i++) {
      if (inBlock) { if (line.startsWith('*/', i)) { inBlock = false; i++; } continue; }
      if (line.startsWith('/*', i)) { inBlock = true; i++; continue; }
      if (line.startsWith('<!--', i)) { const end = line.indexOf('-->', i); if (end < 0) break; i = end + 2; continue; }
      if (line.startsWith('//', i) && !/:\s*$/.test(line.slice(0, i))) break;
      out += line[i];
    }
    return out;
  });
}

/** Quoted strings on a line that look like class lists. */
function classLists(line) {
  const lists = [];
  for (const m of line.matchAll(/(["'`])([^"'`]*?)\1/g)) {
    const words = m[2].trim().split(/\s+/).filter(Boolean);
    if (words.length && words.every(w => /^[!\w:\-[\]()#.%/,>=+*@]+$/.test(w)) && words.some(w => w.includes('-'))) lists.push(words);
  }
  return lists;
}

/** CSS rule blocks: { selector, body, line }. Nested at-rules are flattened. */
function cssBlocks(css) {
  const blocks = [];
  const re = /([^{}]+)\{([^{}]*)\}/g;
  for (const m of css.matchAll(re)) {
    const selector = m[1].trim().split('\n').pop().trim();
    blocks.push({ selector, body: m[2], line: css.slice(0, m.index).split('\n').length + m[1].split('\n').length - 1 });
  }
  return blocks;
}
const baseSelector = s => s.replace(/:(?:not\([^)]*\)|hover|focus(?:-visible|-within)?|active|disabled|checked|visited)/g, '').replace(/\s+/g, ' ').trim();

function checkFile(file, deprecated) {
  const found = [];
  const raw = readFileSync(file, 'utf8');
  if (/design-harness-ignore-file:\s*brand/.test(raw)) return found;
  const lines = codeOnly(raw.split('\n'));
  const add = (rule, line, match) => { if (!OFF.has(rule.id)) found.push({ file, line, match, ...rule }); };

  const rawLines = raw.split('\n');
  lines.forEach((line, i) => {
    if (/design-harness-ignore\b/.test(rawLines[i])) return;
    for (const list of classLists(line)) for (const rule of CLASS_RULES) if (rule.test(list)) add(rule, i + 1, list.join(' '));
    for (const rule of LINE_RULES) for (const m of line.matchAll(rule.re)) add(rule, i + 1, m[0]);
    if (EMOJI.test(line) && (/<h[1-6]\b|<button\b/i.test(line) || classLists(line).some(c => c.some(x => HEADING_CLASS.test(x) || (BUTTON_CLASS && BUTTON_CLASS.test(x)))))) {
      add({ id: 'emoji-icon', level: 'warn', msg: 'emoji in a heading or button', fix: "use the brand's icon set" }, i + 1, line.trim().slice(0, 80));
    }
    if (deprecated.size) for (const m of line.matchAll(/var\((--[\w-]+)/g)) {
      if (deprecated.has(m[1])) add({ id: 'deprecated-token', level: 'warn', msg: 'deprecated token', fix: 'use the current alias from tokens.md' }, i + 1, m[1]);
    }
  });

  if (PRIMARY_ACTION) {
    const n = (raw.match(PRIMARY_ACTION) ?? []).length;
    if (n > MAX_PRIMARY_PER_FILE) add({ id: 'primary-count', level: 'warn', msg: `${n} primary actions in one file`, fix: `one primary action per view; check these are in different views` }, 1, `${n}×`);
  }

  if (extname(file) === '.css' && CSS_PAIRS.length) {
    const blocks = cssBlocks(lines.join('\n'));
    for (const [uses, needs, soft] of CSS_PAIRS) {
      const covered = new Set(blocks.filter(b => needs.test(b.body)).map(b => baseSelector(b.selector)));
      for (const b of blocks) {
        if (uses.test(b.body) && !needs.test(b.body) && !covered.has(baseSelector(b.selector)) && !/design-harness-ignore/.test(b.body)) {
          const name = r => r.source.replace(/\\/g, '');
          if (soft && soft.test(b.body)) {
            add({ id: 'css-pair', level: 'warn', msg: `${name(uses)} with a hand-written value instead of ${name(needs)}`, fix: 'use the token, so every lit button matches' }, b.line, b.selector);
          } else {
            add({ id: 'css-pair', level: 'error', msg: `${name(uses)} without ${name(needs)}`, fix: 'set both together (DESIGN.md: they are one look)' }, b.line, b.selector);
          }
        }
      }
    }
  }
  return found;
}

// ── Run ────────────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const strict = args.includes('--strict');
const targets = args.filter(a => a !== '--strict');
if (targets.length === 0) {
  console.error('usage: node design-harness/checks/check-brand.mjs <file-or-dir> [...] [--strict]');
  process.exit(2);
}

const deprecated = deprecatedTokens();
const files = targets.flatMap(t => walk(t));
const all = files.flatMap(f => checkFile(f, deprecated));
const errors = all.filter(v => v.level === 'error');
const warns = all.filter(v => v.level === 'warn');

if (all.length === 0) {
  console.log(`✓ brand — ${files.length} file(s) checked, nothing found`);
  process.exit(0);
}

const deprecatedUses = warns.filter(v => v.id === 'deprecated-token');
for (const [label, list] of [['error', errors], ['warning', warns.filter(v => v.id !== 'deprecated-token')]]) {
  if (!list.length) continue;
  console.error(`\n${label === 'error' ? '✗' : '!'} brand — ${list.length} ${label}(s)\n`);
  for (const v of list) {
    console.error(`  ${relative(process.cwd(), v.file)}:${v.line}  [${v.id}]`);
    console.error(`    ${v.msg}: ${v.match}`);
    console.error(`    ${v.fix}\n`);
  }
}
if (deprecatedUses.length) {
  // Grouped: a page mid-migration can use hundreds of these.
  const byFile = new Map();
  for (const v of deprecatedUses) byFile.set(v.file, (byFile.get(v.file) ?? new Set()).add(v.match));
  console.error(`\n! brand — ${deprecatedUses.length} use(s) of deprecated tokens in ${byFile.size} file(s); use the current aliases from tokens.md\n`);
  for (const [file, names] of byFile) console.error(`  ${relative(process.cwd(), file)}: ${[...names].slice(0, 6).join(' ')}${names.size > 6 ? ` +${names.size - 6} more` : ''}`);
  console.error('');
}
process.exit(errors.length || (strict && warns.length) ? 1 : 0);
