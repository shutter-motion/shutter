#!/usr/bin/env node
/**
 * Build 36 standalone, zero-dependency HTML templates in templates/{id}-{slug}.html
 * directly from index.html (single source of truth).
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');
const INDEX_PATH = path.join(ROOT, 'index.html');
const OUT_DIR = path.join(ROOT, 'templates');

function makeDomStub() {
  const noop = () => {};
  const makeEl = () => ({
    style: {},
    dataset: {},
    classList: { add: noop, remove: noop, toggle: noop, contains: () => false },
    addEventListener: noop,
    appendChild: noop,
    setAttribute: noop,
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    innerHTML: '',
    textContent: '',
    value: '0.25',
    offsetWidth: 0
  });
  return {
    documentElement: { setAttribute: noop },
    getElementById: () => makeEl(),
    querySelector: () => makeEl(),
    querySelectorAll: () => [],
    createElement: () => makeEl(),
    createElementNS: () => makeEl()
  };
}

export function loadGalleryContext() {
  const html = fs.readFileSync(INDEX_PATH, 'utf8');
  const styleMatch = html.match(/<style id="shutter-styles">([\s\S]*?)<\/style>/);
  const svgMatch = html.match(/<svg id="shutter-duotone-svg"[\s\S]*?<\/svg>/);
  const scriptMatches = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
  if (!styleMatch || !svgMatch || scriptMatches.length === 0) {
    throw new Error('Could not locate #shutter-styles, #shutter-duotone-svg, or main <script> in index.html');
  }
  const allCss = styleMatch[1];
  const duotoneSvg = svgMatch[0];
  const mainScript = scriptMatches[scriptMatches.length - 1][1];

  const document = makeDomStub();
  const sandbox = {
    document,
    window: { addEventListener: () => {}, location: { protocol: 'file:', href: 'file:///index.html' } },
    navigator: {},
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    IntersectionObserver: class { observe() {} },
    URL,
    console,
    Math,
    Set,
    Array,
    Object,
    Number,
    String,
    parseFloat,
    parseInt,
    setTimeout,
    clearTimeout
  };
  vm.createContext(sandbox);
  // Expose lexical declarations cleanly onto sandbox
  const wrapped = `${mainScript}
;globalThis.__SHUTTER_EXPORTS__ = {
  TEMPLATES,
  TEMPLATE_SLUGS,
  THEME_META,
  getTemplateFilePath,
  buildStandaloneHtml,
  generateCleanSnippet,
  generateSkillPrompt
};`;
  vm.runInContext(wrapped, sandbox, { filename: 'index.html' });
  return { ...sandbox.__SHUTTER_EXPORTS__, allCss, duotoneSvg };
}

function main() {
  const { TEMPLATES, getTemplateFilePath, buildStandaloneHtml, allCss, duotoneSvg } = loadGalleryContext();
  fs.mkdirSync(OUT_DIR, { recursive: true });

  // Remove stale files in templates/ if any
  for (const f of fs.readdirSync(OUT_DIR)) {
    if (f.endsWith('.html')) fs.unlinkSync(path.join(OUT_DIR, f));
  }

  let totalBytes = 0;
  for (const tpl of TEMPLATES) {
    const relPath = getTemplateFilePath(tpl);
    const outPath = path.join(ROOT, relPath);
    const html = buildStandaloneHtml(tpl, {
      themeId: 'ivory-bronze',
      overshoot: 0.25,
      staggerMs: 40,
      speed: 1.0,
      mediaBase: '../assets/editorial_media/',
      allCss,
      duotoneSvg
    });
    fs.writeFileSync(outPath, html, 'utf8');
    totalBytes += Buffer.byteLength(html, 'utf8');
  }

  console.log(`Built ${TEMPLATES.length} standalone templates in templates/ (${(totalBytes / 1024).toFixed(1)} KB total).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
