#!/usr/bin/env node
/**
 * screenshot.mjs — full-page screenshots of a built page, for the design review.
 *
 * Use this when your agent has no built-in browser. Claude and Codex should use
 * their built-in browser instead (see process.md, step 7).
 *
 * Takes one full-page PNG per width and reports any width where the page
 * scrolls sideways (a common mobile bug).
 *
 * Setup, once per machine:
 *   npm i -D playwright && npx playwright install chromium
 *
 * Usage:
 *   node checks/screenshot.mjs <url-or-html-file> [--out <dir>] [--widths 1440,390]
 *
 * Exit code 0 = shots taken, 1 = sideways scroll found, 2 = setup or usage problem.
 */

import { existsSync, mkdirSync } from 'node:fs';
import { resolve, basename, extname, join } from 'node:path';
import { pathToFileURL } from 'node:url';

const args = process.argv.slice(2);
const opt = (name, fallback) => { const i = args.indexOf(name); return i === -1 ? fallback : args[i + 1]; };
const target = args.find((a, i) => !a.startsWith('--') && !['--out', '--widths'].includes(args[i - 1]));
if (!target) {
  console.error('usage: node checks/screenshot.mjs <url-or-html-file> [--out <dir>] [--widths 1440,390]');
  process.exit(2);
}
const out = opt('--out', 'screenshots');
const widths = opt('--widths', '1440,390').split(',').map(Number);
const url = /^https?:\/\//.test(target) ? target : pathToFileURL(resolve(target)).href;
const name = /^https?:\/\//.test(target) ? new URL(target).pathname.replace(/\W+/g, '-').replace(/^-|-$/g, '') || 'page' : basename(target, extname(target));

let chromium;
try { ({ chromium } = await import('playwright')); }
catch {
  console.error('Playwright is not installed. Run once:\n  npm i -D playwright && npx playwright install chromium');
  process.exit(2);
}

if (!existsSync(out)) mkdirSync(out, { recursive: true });
const browser = await chromium.launch();
let overflow = false;
for (const w of widths) {
  const page = await browser.newPage({ viewport: { width: w, height: w < 768 ? 844 : 900 }, deviceScaleFactor: w < 768 ? 2 : 1 });
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  // Scroll through once so lazy images and scroll reveals load.
  await page.evaluate(async () => {
    for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 60)); }
    window.scrollTo(0, 0);
  });
  await page.waitForTimeout(400);
  const sx = await page.evaluate(() => document.documentElement.scrollWidth - window.innerWidth);
  const file = join(out, `${name}-${w}.png`);
  await page.screenshot({ path: file, fullPage: true });
  console.log(`${sx > 0 ? '✗' : '✓'} ${w}px → ${file}${sx > 0 ? `  (scrolls sideways by ${sx}px)` : ''}`);
  if (sx > 0) overflow = true;
  await page.close();
}
await browser.close();
process.exit(overflow ? 1 : 0);
