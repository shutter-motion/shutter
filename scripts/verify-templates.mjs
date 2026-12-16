#!/usr/bin/env node
/**
 * Smoke-test all 36 standalone templates in templates/ and index.html's
 * generateCleanSnippet() output across all 6 themes:
 *  - valid HTML structure & JS syntax
 *  - mount(stage) produces non-empty DOM
 *  - window.renderAt(t) runs cleanly across multiple timestamps and mutates state
 */
import fs from 'node:fs';
import path from 'node:path';
import vm from 'node:vm';
import { fileURLToPath } from 'node:url';
import { loadGalleryContext } from './build-templates.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, '..');

class MockElement {
  constructor(tag = 'div', attrs = {}) {
    this.tagName = tag.toUpperCase();
    this.attrs = { ...attrs };
    this.children = [];
    this.style = {};
    this._innerHTML = '';
    this._textContent = '';
    this.mutations = 0;
    const self = this;
    this.style = new Proxy({}, {
      set(target, prop, val) {
        if (target[prop] !== val) self.mutations++;
        target[prop] = val;
        return true;
      }
    });
  }
  get className() { return this.attrs.class || ''; }
  set className(v) { this.attrs.class = v; }
  get textContent() { return this._textContent; }
  set textContent(v) {
    if (this._textContent !== String(v)) this.mutations++;
    this._textContent = String(v);
  }
  get innerHTML() { return this._innerHTML; }
  set innerHTML(html) {
    this._innerHTML = String(html);
    this.children = [];
    const voidTags = new Set(['img', 'br', 'hr', 'input', 'meta', 'link', 'circle', 'line', 'path', 'rect']);
    const stack = [this];
    const tokenRe = /<(\/)?([a-zA-Z0-9-]+)([^>]*?)(\/)?>/g;
    let m;
    while ((m = tokenRe.exec(this._innerHTML)) !== null) {
      const isClose = Boolean(m[1]);
      const tag = m[2];
      const attrStr = m[3];
      const selfClose = Boolean(m[4]) || voidTags.has(tag.toLowerCase());
      if (isClose) {
        if (stack.length > 1) stack.pop();
        continue;
      }
      const attrs = {};
      const clsMatch = attrStr.match(/class="([^"]+)"/);
      if (clsMatch) attrs.class = clsMatch[1];
      const idMatch = attrStr.match(/id="([^"]+)"/);
      if (idMatch) attrs.id = idMatch[1];
      const el = new MockElement(tag, attrs);
      stack[stack.length - 1].children.push(el);
      if (!selfClose) stack.push(el);
    }
  }
  appendChild(el) {
    this.children.push(el);
    return el;
  }
  setAttribute(k, v) {
    if (this.attrs[k] !== String(v)) this.mutations++;
    this.attrs[k] = String(v);
  }
  getAttribute(k) { return this.attrs[k] ?? null; }
  addEventListener() {}
  _walk(out = []) {
    for (const c of this.children) {
      out.push(c);
      c._walk(out);
    }
    return out;
  }
  _matches(sel) {
    const parts = sel.trim().split(/\s+/);
    const last = parts[parts.length - 1];
    if (last.startsWith('.')) {
      const cls = last.slice(1);
      return (this.attrs.class || '').split(/\s+/).includes(cls);
    }
    return this.tagName.toLowerCase() === last.toLowerCase();
  }
  querySelectorAll(sel) {
    const all = this._walk();
    const parts = sel.trim().split(/\s+/);
    if (parts.length === 2 && parts[0].startsWith('.')) {
      // Handle `.n0 rect` style selectors in SVG templates: find node after parent class
      const parentCls = parts[0].slice(1);
      const childTag = parts[1].toLowerCase();
      const idx = all.findIndex((el) => (el.attrs.class || '').split(/\s+/).includes(parentCls));
      if (idx >= 0) {
        const found = all.slice(idx + 1).find((el) => el.tagName.toLowerCase() === childTag);
        return found ? [found] : [];
      }
    }
    return all.filter((el) => el._matches(sel));
  }
  querySelector(sel) {
    return this.querySelectorAll(sel)[0] || null;
  }
  totalMutations() {
    return this.mutations + this._walk().reduce((acc, el) => acc + el.mutations, 0);
  }
}

function verifyStandaloneHtml(html, label) {
  if (!html.startsWith('<!DOCTYPE html>')) throw new Error(`${label}: missing DOCTYPE`);
  if (!html.includes('window.renderAt')) throw new Error(`${label}: missing window.renderAt`);
  if (!html.includes('requestAnimationFrame')) throw new Error(`${label}: missing requestAnimationFrame`);

  const scriptMatch = html.match(/<script>([\s\S]*?)<\/script>/);
  if (!scriptMatch) throw new Error(`${label}: missing <script> block`);
  const scriptSrc = scriptMatch[1];

  // 1. Validate JS syntax
  new vm.Script(scriptSrc, { filename: label });

  // 2. Execute in DOM mock & verify mount + renderAt mutations
  const stage = new MockElement('div', { id: 'shutter-stage' });
  const stageWrap = new MockElement('div', { id: 'shutter-stage-wrap' });
  const replayBtn = new MockElement('button', { id: 'shutter-replay' });
  const win = {};
  const ctx = {
    window: win,
    document: {
      getElementById: (id) => (id === 'shutter-stage' ? stage : id === 'shutter-stage-wrap' ? stageWrap : replayBtn),
      createElement: (tag) => new MockElement(tag),
      createElementNS: (_ns, tag) => new MockElement(tag)
    },
    performance: { now: () => 0 },
    requestAnimationFrame: () => 0,
    Math,
    Array,
    String,
    Number,
    Object,
    console
  };
  vm.createContext(ctx);
  vm.runInContext(scriptSrc, ctx, { filename: label });

  if (stage.innerHTML.length === 0 && stage.children.length === 0) {
    throw new Error(`${label}: mount(stage) produced empty DOM`);
  }
  if (typeof win.renderAt !== 'function') {
    throw new Error(`${label}: window.renderAt is not a function`);
  }

  for (const t of [0.0, 0.35, 0.8, 1.5, 2.4]) {
    win.renderAt(t);
  }
  const muts = stage.totalMutations();
  if (muts === 0) {
    throw new Error(`${label}: renderAt(t) produced 0 DOM/style mutations`);
  }
  return muts;
}

function main() {
  const { TEMPLATES, THEME_META, getTemplateFilePath, buildStandaloneHtml, allCss, duotoneSvg } = loadGalleryContext();
  let passed = 0;

  // 1. Verify all 36 exported files in templates/
  for (const tpl of TEMPLATES) {
    const relPath = getTemplateFilePath(tpl);
    const fullPath = path.join(ROOT, relPath);
    if (!fs.existsSync(fullPath)) throw new Error(`Missing exported template: ${relPath}`);
    const html = fs.readFileSync(fullPath, 'utf8');
    verifyStandaloneHtml(html, relPath);
    passed++;
  }

  // 2. Verify gallery live copy output across all 6 themes (sample 1 per theme + all 36 on default)
  const themeIds = Object.keys(THEME_META);
  themeIds.forEach((themeId, i) => {
    const tpl = TEMPLATES[i * 6];
    const html = buildStandaloneHtml(tpl, { themeId, overshoot: 0.32, staggerMs: 60, speed: 1.25, allCss, duotoneSvg });
    if (!html.includes(`data-theme="${themeId}"`)) throw new Error(`Theme ${themeId} missing in snippet`);
    if (!html.includes('overshoot: 0.32')) throw new Error(`Custom overshoot missing in snippet`);
    verifyStandaloneHtml(html, `copy:${tpl.id}:${themeId}`);
  });

  console.log(`PASS: All ${passed}/36 standalone templates + all ${themeIds.length} theme copy outputs verified (non-empty DOM, valid JS, active renderAt mutations).`);
}

main();
