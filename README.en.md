<div align="center">

# Shutter

**Pure-code CSS3D / SVG motion skill & deterministic 60fps / 4K renderer for Claude Code, Codex & AI coding agents**

[中文](./README.md) | **English**

[Interactive Gallery (`index.html`)](./index.html) · [Agent Skill Spec](./SKILL.md) · [Changelog](./CHANGELOG.md) · [MIT License](./LICENSE)

<br />

<img src="./assets/preview.gif" alt="Shutter animated 6-shot preview: Physics Law, Space & Camera, Transitions, Data & Charts, Semantics & Structure, Typography & Titles" width="100%" />

<sub>Left to right, top to bottom: Anticipation & Overshoot · 01 Space & Camera · 02 Transitions · 03 Data & Charts · 04 Semantics & Structure · 05 Typography & Titles</sub>

</div>

## What it does

Tell Claude Code, Codex, or any agent that supports Agent Skills: *"Use Shutter to build a 15-second launch video for my repo."*

The agent picks shots from **36 tuned pure-code CSS3D / SVG motion recipes**, applies your chosen palette, writes a standalone HTML scene wired to a deterministic virtual timeline, and renders every frame via Headless Chrome CDP directly into FFmpeg—handing you a sharp 1080p60 or native 4K60 BT.709 MP4.

**It is not a video generator.** Every frame is drawn by code, so typography stays razor-sharp, numbers stay exact, and changing a headline or color theme never requires re-rolling a prompt, opening After Effects, or scaffolding a React bundler.

## Why I made this

When making technical explainers and product demos with AI, the bottleneck is rarely writing code—it is **not knowing how to name the exact motion you want**. Left to improvise, AI defaults to flat linear slides and generic fades.

What makes motion feel intentional is concrete choreography: anticipation and overshoot, 3D Z-axis depth peels, 6-blade shutter irises, and beat-synced spring bars. Shutter packages **36 pure-code recipes across 5 modules and 6 themes** into a live browser gallery, a single `SKILL.md`, and a zero-dependency 60fps/4K renderer.

## Install

Built and tuned for Claude Code, Codex, and Agent-Skill-compatible coding assistants.

**Hand the repo to your agent:**

```text
Install this skill for me: shutter-motion/shutter
```

**Or install with the `skills` CLI:**

```bash
npx skills add shutter-motion/shutter
```

**Or symlink by hand:**

```bash
git clone git@github.com:shutter-motion/shutter.git
cd shutter
ln -s "$(pwd)" ~/.claude/skills/shutter   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/shutter    # Codex
```

**CLI renderer (optional — exports rendered MP4 or PNG stills from any Shutter HTML):**

```bash
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10
```

## Use

Just describe the film. No commands to memorize.

| Say | What happens |
| --- | --- |
| `Use shutter to make a 15s open-source launch intro with the cashmere-klein theme.` | The agent selects matching shots across the 5 modules and writes a renderable `scene.html` |
| `Present these benchmark numbers with [3-02 Mechanical Odometer Roll] and [3-04 Harmonic Spring Bars].` | Reuses the exact motion recipes with your real numbers and timing |
| `Use [2-02 6-Blade Mechanical Shutter] between scene 1 and scene 2.` | Swaps only the transition while keeping the surrounding duration and palette intact |
| `Render scene.html to 4K60 MP4 and mux master_mix.wav.` | Runs `shutter-motion` to output a deterministic `3840×2160` 60fps BT.709 MP4 |

Using an AI without skills? Open [`index.html`](./index.html) (or the hosted GitHub Pages gallery), pick any template, and click **Copy Prompt** to paste straight into chat.

## Shot Library (5 Modules · 36 Recipes · 6 Themes)

| Module | Count | Recipes Included |
| --- | --- | --- |
| **01 Space & Camera** (`1-01`–`1-06`) | 6 | Z-Axis 3-Layer Depth Peel, CSS3D Carousel Turntable, Parallax Depth Window, Orb Rail Circuit Cruise, 3D Perspective Flip Card, Optical Focus Breath Zoom |
| **02 Transitions & Cuts** (`2-01`–`2-06`) | 6 | 18° Optical Blade Wipe, 6-Blade Mechanical Shutter, Light Shuttle Relay, Dynamic Pill Expand, Split-Mask Wipe Reveal, Pulse Ripple Cut |
| **03 Data & Charts** (`3-01`–`3-08`) | 8 | 96% Dual-Wave Liquid Fill, Mechanical Odometer Roll, Pulse Ring Gauge, Harmonic Spring Bars, Bezier Growth Curve, Radar Sweep Disc, Analog Needle Gauge, Elastic Comparison Bars |
| **04 Semantics & Structure** (`4-01`–`4-08`) | 8 | 4-Node Causal Topology Pulse, 3×3 Beat Matrix, Bento Split Focus, Before/After Slider, 3-Step Progress Chain, Hierarchy Pulse Tree, Closed-Loop Orbit Ring, Stage Spotlight Sweep |
| **05 Typography & Titles** (`5-01`–`5-08`) | 8 | Z-Slam Hammer Title & Sweep, Champagne 110° Gloss Title, Hollow Outline Light Scan, Frosted Broadcast Caption Pill, Baseline Masked Word Rise, Terminal Typewriter & Cursor, Key Quote Fluorescent Underline, Elastic 3D Badge Bounce |

**6 Built-In Themes (`data-theme`)**: `obsidian-champagne`, `cashmere-klein`, `neon-cyber`, `signal-orange`, `glacier-silver`, `emerald-jade`.

## What you get

| Output | Details |
| --- | --- |
| **Final MP4** | `1920×1080` or native `3840×2160`, 60fps, H.264 BT.709, optional AAC audio mux via `--audio` |
| **Standalone HTML** | Zero frontend runtime dependencies—open in any browser, edit any copy, color, or timing directly |
| **PNG Inspection Stills** | Fast lossless frame grabs via `--stills` or `--stills-named` for visual QA before full render |
| **Interactive Gallery** | Root `index.html` with module filtering, 6 live themes, and one-click prompt copy |

## How the renderer works

Screen recording relies on `requestAnimationFrame`, dropping frames and drifting out of sync under load. Shutter's CLI (`cli/render.mjs`) steps time deterministically instead:

1. Serves your HTML over a temporary local HTTP server and launches Headless Chrome via CDP.
2. Injects a **Determinism Guard** blocking `Math.random()`, `Date.now()`, and `requestAnimationFrame()` during capture.
3. Steps `window.__SHUTTER_RENDER_FRAME__(frameIndex)` frame by frame and streams directly into FFmpeg via `image2pipe`.

Expose three hooks on `window` and any HTML scene renders identically on every machine:

```js
window.__SHUTTER_TOTAL_FRAMES__ = 600; // 10s @ 60fps
window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
window.__SHUTTER_RENDER_FRAME__ = (frameIndex) => {
  const t = frameIndex / 60;
  // Drive all CSS3D, SVG, and DOM states strictly from `t`
};
```

<details>
<summary><b>Expand full CLI usage & options</b></summary>

```bash
# Install globally for the short `shutter` command
npm install -g shutter-motion

# 1080p60 render
shutter render --html ./scene.html --out ./out_1080p60.mp4 --fps 60 --duration 10

# Native 4K60 render with audio muxing
shutter render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --crf 15 --audio ./master_mix.wav

# Export PNG inspection stills only
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

| Option | Description | Default |
| --- | --- | --- |
| `--html <file>` | Local HTML entry file (served via temporary HTTP server) | — |
| `--url <url>` | Target HTTP(S) URL (alternative to `--html`) | — |
| `--out <file.mp4>` | Output MP4 path (omit for stills-only capture) | — |
| `--width` / `--height` | Viewport dimensions | `1920` / `1080` |
| `--fps <n>` | Frames per second | `60` |
| `--frames <n>` / `--duration <sec>` | Exact frame count or duration in seconds | Auto-probed via `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | Optional audio track to mux (padded, AAC 192k) | — |
| `--crf <n>` / `--preset <name>` | H.264 CRF quality and x264 preset | `16` / `medium` |
| `--stills <f1,f2>` / `--stills-named <k:f>` | Export numbered or named PNG stills | — |
| `--chrome <path>` | Explicit Chrome/Chromium path (or `CHROME_PATH` env) | Auto-detected |

</details>

## Requirements & Repository Structure

- **Node.js `>= 22`** (built-in `WebSocket` and `fetch`)
- **Google Chrome / Chromium** (Headless CDP capture)
- **FFmpeg** (H.264 BT.709 encoding and audio muxing)

```text
shutter/
├── SKILL.md                    # Agent Skill entry point & 36-recipe index
├── index.html                  # Interactive 36-template gallery (single file)
├── cli/
│   └── render.mjs              # Headless Chrome CDP -> FFmpeg deterministic renderer
├── assets/
│   └── preview.jpg             # README 6-shot preview grid
├── .github/workflows/
│   └── pages.yml               # GitHub Pages auto-deploy workflow
├── CHANGELOG.md                # Release notes
└── package.json                # npm package config (shutter-motion)
```

## License & Author

[MIT License](./LICENSE) © 2026 **Bruce玩AI (`@yort-feng`)**.
