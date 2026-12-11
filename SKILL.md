---
name: shutter
description: Pure-code CSS3D/SVG 60fps motion template library (36 templates across 5 modules and 6 visual themes) with a deterministic Headless Chrome CDP to FFmpeg renderer.
---

# Shutter (`SHUTTER · 36`) — Pure-Code Motion Skill

Shutter turns standalone HTML/CSS3D/SVG scenes into deterministic, frame-accurate 60fps MP4 videos using zero external JS runtimes and a built-in Headless Chrome CDP to FFmpeg CLI (`shutter-motion`).

## 1. Template Catalog (5 Modules · 36 Templates)

Open `index.html` (or the hosted GitHub Pages gallery for `shutter-motion/shutter`) to preview all 36 templates live across 6 themes:

1. **Titles & Kinetic Typography (`01–07`)**: Editorial titles, split-flap reveals, masked kinetic headlines, callout badges, and brand bumpers.
2. **Data & Quantitative Motion (`08–15`)**: Animated KPI odometers, bar/line/area telemetry charts, radial gauges, comparison tables, and live counters.
3. **3D Devices & UI Showcase (`16–22`)**: CSS3D laptop/phone/browser rigs, floating UI cards, cursor/click demos, and interactive terminal replays.
4. **Systems, Architecture & Diagrams (`23–29`)**: Node-and-edge pipelines, animated SVG data pulses, layered stack diagrams, and workflow blueprints.
5. **Transitions, Overlays & Outros (`30–36`)**: Shutter wipes, camera micro-push reveals, lower thirds, chapter cards, and channel outros.

## 2. Built-In Visual Themes (6 Presets)

- `01` **Obsidian Champagne** (dark luxury editorial)
- `02` **Cashmere Klein** (warm cream & Klein blue)
- `03` **Neon Cyber** (high-contrast cyan/magenta)
- `04` **Signal Orange** (industrial precision dark)
- `05` **Glacier Silver** (clean minimalist light)
- `06` **Emerald Jade** (deep botanical tech)

## 3. Deterministic Virtual Timeline Contract

Every renderable Shutter HTML file MUST expose deterministic frame stepping so the CLI renderer captures identical frames at any machine speed:

```js
window.__SHUTTER_TOTAL_FRAMES__ = 600;
window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
window.__SHUTTER_RENDER_FRAME__ = (frameIndex) => {
  const t = frameIndex / 60;
  // Update all CSS transforms, SVG stroke-dashoffset, and DOM states strictly from `t`
};
```

**Determinism Rules**:
- Never rely on `requestAnimationFrame`, `Date.now()`, or `Math.random()` during rendering (the CLI renderer enforces a determinism guard by default).
- For pseudo-random motion, use a seeded PRNG (e.g., `mulberry32`).
- Design base layout on a `1920×1080` logical stage; for native 4K (`3840×2160`) export, scale the stage cleanly via CSS `transform: scale(2)` with `transform-origin: 0 0`.

## 4. Rendering to MP4 or PNG Stills

Prerequisites: Node.js `>= 22`, Google Chrome / Chromium, and `ffmpeg`.

```bash
# Render 1080p60 MP4
shutter render --html ./scene.html --out ./out_1080p60.mp4 --width 1920 --height 1080 --fps 60 --duration 10

# Render native 4K60 MP4 with audio
shutter render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --duration 10 --crf 15 --audio ./master_mix.wav

# Capture specific PNG inspection stills only
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```
