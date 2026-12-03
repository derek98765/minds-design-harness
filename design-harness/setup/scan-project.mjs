#!/usr/bin/env node
/**
 * scan-project.mjs — find a project's design system so the harness can point at it.
 *
 * Looks for: token files (CSS variables, Tailwind config or @theme, theme/token
 * files), the component library, Storybook or a style guide page, fonts, the
 * UI libraries in package.json, and existing design docs.
 *
 * Usage:
 *   node design-harness/setup/scan-project.mjs [project root] [--write]
 *
 * --write saves the result to design-harness/project-map.md. Without it, the
 * report prints to the terminal. It's a starting point: confirm it with the
 * project owner before relying on it.
 */

import { readFileSync, readdirSync, statSync, existsSync, writeFileSync, mkdirSync } from 'node:fs';
import { join, relative, extname, basename, dirname } from 'node:path';

const args = process.argv.slice(2);
const root = args.find(a => !a.startsWith('--')) || '.';
const write = args.includes('--write');

const SKIP = new Set(['node_modules', '.git', 'dist', 'build', 'out', '.next', '.nuxt', '.svelte-kit',
  'coverage', '.turbo', 'vendor', '.cache', 'public', 'design-harness', 'storybook-static']);
const files = [];
(function walk(d, depth = 0) {
  if (depth > 8) return;
  let entries; try { entries = readdirSync(d); } catch { return; }
  for (const e of entries) {
    if (SKIP.has(e) || (e.startsWith('.') && e !== '.storybook')) continue;
    const p = join(d, e);
    let st; try { st = statSync(p); } catch { continue; }
    if (st.isDirectory()) walk(p, depth + 1);
    else if (st.size < 2_000_000) files.push(p);
  }
})(root);
const rel = p => relative(root, p) || '.';
const read = p => { try { return readFileSync(p, 'utf8'); } catch { return ''; } };
const has = re => files.filter(f => re.test(f));

// ── Tokens ────────────────────────────────────────────────────────────────
const cssFiles = has(/\.(css|scss|sass|less)$/);
const tokenFiles = cssFiles.map(f => {
  const s = read(f);
  const vars = [...s.matchAll(/(--[\w-]+)\s*:/g)].map(m => m[1]);
  return {
    f, n: vars.length,
    colors: vars.filter(v => /color|bg|text|border|brand|gray|grey|primary/.test(v)).length,
    space: vars.filter(v => /^--spac(e|ing)-/.test(v)).length,
    type: vars.filter(v => /font|text-size|leading|line-height/.test(v)).length,
    theme: /@theme\b/.test(s),
  };
}).filter(t => t.n >= 10).sort((a, b) => b.n - a.n);
const twConfig = has(/(^|\/)tailwind\.config\.(js|cjs|mjs|ts)$/);
const themeFiles = has(/(^|\/)(theme|tokens?|design-tokens|variables)(\.[\w-]+)?\.(ts|js|json|mjs)$|\.tokens\.json$/);

// ── Components ────────────────────────────────────────────────────────────
const compExt = /\.(jsx|tsx|vue|svelte|astro)$/;
const dirCount = new Map();
for (const f of files) if (compExt.test(f) && !/\.(stories|test|spec)\./.test(f)) {
  const d = dirname(f);
  if (/components?|(^|\/)ui($|\/)|design-system|primitives|(^|\/)kit($|\/)/i.test(d)) dirCount.set(d, (dirCount.get(d) || 0) + 1);
}
const compDirs = [...dirCount].filter(([, n]) => n >= 3).sort((a, b) => b[1] - a[1]).slice(0, 10);
const stories = has(/\.stories\.(jsx?|tsx?|mdx)$/);
const storybook = existsSync(join(root, '.storybook'));
const styleGuides = has(/style-?guide|styleguide|design-system/i).filter(f => compExt.test(f) || /\.(html|md|mdx)$/.test(f)).slice(0, 8);
const shadcn = existsSync(join(root, 'components.json'));

// ── Libraries ─────────────────────────────────────────────────────────────
const pkgs = has(/(^|\/)package\.json$/).slice(0, 5);
const deps = {};
for (const p of pkgs) { try { const j = JSON.parse(read(p)); Object.assign(deps, j.dependencies, j.devDependencies); } catch {} }
const LIBS = [/^(react|next|vue|nuxt|svelte|@sveltejs\/kit|astro|solid-js)$/, /^tailwindcss$/, /^@radix-ui\//, /^@mui\//, /^@chakra-ui\//,
  /^antd$/, /^@mantine\//, /^styled-components$/, /^@emotion\//, /^class-variance-authority$/, /^(lucide-react|@heroicons\/react|react-icons|@phosphor-icons\/react)$/,
  /^(framer-motion|motion)$/, /^@headlessui\//, /^bootstrap$/];
const libs = Object.entries(deps).filter(([k]) => LIBS.some(r => r.test(k)));
const radixCount = libs.filter(([k]) => k.startsWith('@radix-ui/')).length;
const libList = libs.filter(([k]) => !k.startsWith('@radix-ui/')).map(([k, v]) => `${k} ${v}`);
if (radixCount) libList.push(`@radix-ui/* (${radixCount} packages)`);

// ── Fonts ─────────────────────────────────────────────────────────────────
const fonts = new Set();
for (const f of [...cssFiles, ...has(/\.(html|jsx|tsx|js|ts)$/)].slice(0, 3000)) {
  const s = read(f);
  for (const m of s.matchAll(/font-family\s*:\s*['"]?([A-Z][\w ]+)/g)) fonts.add(m[1].trim());
  for (const m of s.matchAll(/fonts\.googleapis\.com\/css2?\?family=([\w+]+)/g)) fonts.add(m[1].replace(/\+/g, ' '));
  for (const m of s.matchAll(/from\s+['"]next\/font\/google['"][\s\S]{0,0}|import\s*\{\s*([A-Z]\w+)[^}]*\}\s*from\s*['"]next\/font\/google['"]/g)) if (m[1]) fonts.add(m[1].replace(/_/g, ' '));
}

// ── Docs ──────────────────────────────────────────────────────────────────
const docs = has(/(^|\/)(DESIGN|design-system|STYLEGUIDE|brand[\w-]*)\.md$/i).concat(has(/(^|\/)(CLAUDE|AGENTS)\.md$/)).slice(0, 10);

// ── Report ────────────────────────────────────────────────────────────────
const L = [];
const list = (arr, fmt) => arr.length ? arr.map(x => `- ${fmt(x)}`) : ['- None found'];
L.push('# Project map', '', `Found by \`design-harness/setup/scan-project.mjs\` on ${new Date().toISOString().slice(0, 10)}.`,
  '**Unconfirmed until the owner checks it.** Agents use this to find the design system.', '');
L.push('## Tokens', '');
L.push('Files with 10 or more CSS variables, most first:', '');
L.push(...list(tokenFiles.slice(0, 8), t => `\`${rel(t.f)}\` — ${t.n} variables (${t.colors} colour, ${t.space} spacing, ${t.type} type)${t.theme ? ', has a Tailwind `@theme` block' : ''}`));
L.push('', 'Tailwind config:', '', ...list(twConfig, f => `\`${rel(f)}\``));
L.push('', 'Theme or token files:', '', ...list(themeFiles.slice(0, 8), f => `\`${rel(f)}\``));
L.push('', `**Likely source of truth:** ${tokenFiles[0] ? '`' + rel(tokenFiles[0].f) + '`' : twConfig[0] ? '`' + rel(twConfig[0]) + '`' : 'none found — the project has no tokens yet'}`);
L.push('', '## Components', '');
L.push(...list(compDirs, ([d, n]) => `\`${rel(d)}/\` — ${n} components`));
L.push('', `**Likely library:** ${compDirs[0] ? '`' + rel(compDirs[0][0]) + '/`' : 'none found'}${shadcn ? ' (shadcn: `components.json` found)' : ''}`);
L.push('', '## Style guide and Storybook', '');
L.push(`- Storybook: ${storybook ? `yes, ${stories.length} stories` : stories.length ? `${stories.length} story files, no .storybook folder` : 'no'}`);
L.push(...list(styleGuides, f => `\`${rel(f)}\``));
L.push('', '## Libraries', '', ...list(libList, x => x));
L.push('', '## Fonts', '', ...list([...fonts].slice(0, 8), x => x));
L.push('', '## Existing design docs', '', ...list(docs, f => `\`${rel(f)}\``));
L.push('', '## Confirm with the owner', '',
  '1. Is the likely token file the real source of truth? Are any others legacy?',
  '2. Is the likely component folder the one to use for new UI? Which components are deprecated?',
  '3. Is there a style guide or Storybook URL agents should compare against?',
  '4. Which 3–8 shipped pages show the design at its best?', '');

const out = L.join('\n');
if (write) {
  const dest = join(root, 'design-harness', 'project-map.md');
  mkdirSync(dirname(dest), { recursive: true });
  writeFileSync(dest, out);
  console.log(`Wrote ${rel(dest)}`);
} else console.log(out);
