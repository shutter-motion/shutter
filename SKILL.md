---
name: shutter
description: Pure-code CSS3D/SVG 60fps motion template library (36 templates across 5 modules and 6 visual themes) with a deterministic Headless Chrome CDP to FFmpeg renderer.
---

# Shutter (`SHUTTER · 36`) — Pure-Code Motion Skill

Shutter turns standalone HTML/CSS3D/SVG scenes into deterministic, frame-accurate 60fps MP4 videos using zero external JS runtimes and a built-in Headless Chrome CDP to FFmpeg CLI (`shutter-motion`).

## 1. Template Catalog (5 Modules · 36 Templates)

Open `index.html` to preview all 36 templates live across 6 themes:

1. **01 Space & Camera (`1-01` – `1-06`)**: Z-Axis 3-Layer Depth Peel (`1-01`), CSS3D Carousel Turntable (`1-02`), Parallax Depth Window (`1-03`), Orb Rail Circuit Cruise (`1-04`), 3D Perspective Flip Card (`1-05`), Optical Focus Breath Zoom (`1-06`).
2. **02 Transitions & Cuts (`2-01` – `2-06`)**: 18° Optical Blade Wipe (`2-01`), 6-Blade Mechanical Shutter (`2-02`), Light Shuttle Relay (`2-03`), Dynamic Pill Expand (`2-04`), Split-Mask Wipe Reveal (`2-05`), Pulse Ripple Cut (`2-06`).
3. **03 Data & Charts (`3-01` – `3-08`)**: 96% Dual-Wave Liquid Fill (`3-01`), Mechanical Odometer Roll (`3-02`), Pulse Ring Gauge (`3-03`), Harmonic Spring Bars (`3-04`), Bezier Growth Curve (`3-05`), Radar Sweep Disc (`3-06`), Analog Needle Gauge (`3-07`), Elastic Comparison Bars (`3-08`).
4. **04 Semantics & Structure (`4-01` – `4-08`)**: 4-Node Causal Topology Pulse (`4-01`), 3×3 Beat Matrix (`4-02`), Bento Split Focus (`4-03`), Before/After Slider (`4-04`), 3-Step Progress Chain (`4-05`), Hierarchy Pulse Tree (`4-06`), Closed-Loop Orbit Ring (`4-07`), Stage Spotlight Sweep (`4-08`).
5. **05 Typography & Titles (`5-01` – `5-08`)**: Z-Slam Hammer Title & Sweep (`5-01`), Champagne 110° Gloss Title (`5-02`), Hollow Outline Light Scan (`5-03`), Frosted Broadcast Caption Pill (`5-04`), Baseline Masked Word Rise (`5-05`), Terminal Typewriter & Cursor (`5-06`), Key Quote Fluorescent Underline (`5-07`), Elastic 3D Badge Bounce (`5-08`).

## 2. Built-In Visual Themes (6 Presets)

- `01` `obsidian-champagne` — Obsidian Champagne (`#E69D6C` on `#0b0d13`)
- `02` `cashmere-klein` — Cashmere × Klein Blue (`#1D4ED8` on `#F5F2EB`)
- `03` `neon-cyber` — Neon Cyber (`#22D3EE` on `#0b0817`)
- `04` `signal-orange` — Signal Orange × Titanium (`#FF5A1F` on `#0b0d11`)
- `05` `glacier-silver` — Glacier Blue × Platinum (`#38BDF8` on `#0b0d11`)
- `06` `emerald-jade` — Emerald × Champagne (`#10B981` on `#0b0d11`)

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
npx shutter-motion render --html ./scene.html --out ./out_1080p60.mp4 --width 1920 --height 1080 --fps 60 --duration 10

# Render native 4K60 MP4 with audio
npx shutter-motion render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --duration 10 --crf 15 --audio ./master_mix.wav

# Capture specific PNG inspection stills only
npx shutter-motion render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```
