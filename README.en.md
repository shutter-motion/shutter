<div align="center">

# Shutter

**Pure-code CSS3D / SVG motion skill for Claude Code, Codex & AI coding agents**

[中文](./README.md) | **English**

[Interactive Gallery (`index.html`)](./index.html) · [Agent Skill Spec](./SKILL.md) · [Changelog](./CHANGELOG.md) · [MIT License](./LICENSE)

<br />

<img src="./assets/preview.gif" alt="Shutter animated 6-shot preview: Physics Law, Space & Camera, Transitions, Data & Charts, Semantics & Structure, Typography & Titles" width="100%" />

<sub>Left to right, top to bottom: Anticipation & Overshoot · 01 Space & Camera · 02 Transitions · 03 Data & Charts · 04 Semantics & Structure · 05 Typography & Titles</sub>

</div>

## What it does

Tell Claude Code, Codex, or any agent that supports Agent Skills: *"Use Shutter to build a 15-second launch video for my repo."*

The agent picks shots from **36 tuned pure-code CSS3D / SVG motion recipes**, applies your chosen palette, writes a standalone HTML scene wired to a deterministic virtual timeline, and renders it straight to a sharp 1080p60 or native 4K60 BT.709 MP4.

**It is not a video generator.** Every frame is drawn by code, so typography stays razor-sharp, numbers stay exact, and changing a headline or color theme never requires re-rolling a prompt, opening After Effects, or scaffolding a React bundler.

## Why I made this

When making technical explainers and product demos with AI, the bottleneck is rarely writing code—it is **not knowing how to name the exact motion you want**. Left to improvise, AI defaults to flat linear slides and generic fades.

What makes motion feel intentional is concrete choreography: anticipation and overshoot, 3D Z-axis depth peels, 6-blade shutter irises, and beat-synced spring bars. Shutter packages **36 pure-code recipes across 5 modules and 6 themes** into a live browser gallery and an Agent Skill so anyone can direct motion in plain language.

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

## Use

Just describe the film. No commands to memorize.

| Say | What happens |
| --- | --- |
| `Use shutter to make a 15s open-source launch intro with the cashmere-klein theme.` | The agent selects matching shots across the 5 modules, writes the scene, and renders the video |
| `Present these benchmark numbers with [3-02 Mechanical Odometer Roll] and [3-04 Harmonic Spring Bars].` | Reuses the exact motion recipes with your real numbers and timing |
| `Use [2-02 6-Blade Mechanical Shutter] between scene 1 and scene 2.` | Swaps only the transition while keeping the surrounding duration and palette intact |
| `Export the film in 4K60 MP4 and mux my voiceover master_mix.wav.` | The agent runs the built-in deterministic render pipeline for a `3840×2160` 60fps BT.709 MP4 |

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
| **Final MP4** | `1920×1080` or native `3840×2160`, 60fps, H.264 BT.709, optional audio muxing |
| **Standalone HTML** | Zero frontend runtime dependencies—open in any browser, edit any copy, color, or timing directly |
| **PNG Inspection Stills** | Keyframe visual QA before full render to catch clipping or layout drift early |
| **Interactive Gallery** | Root `index.html` with module filtering, 6 live themes, and one-click prompt copy |

## Why it never drops frames

Screen recording relies on `requestAnimationFrame`, dropping frames and drifting out of sync under load. Shutter's built-in deterministic pipeline (`cli/render.mjs`) is driven automatically by your agent:

1. Serves the scene over a temporary local HTTP server and launches Headless Chrome via CDP.
2. Injects a **Determinism Guard** blocking `Math.random()`, `Date.now()`, and `requestAnimationFrame()` during capture.
3. Steps `window.__SHUTTER_RENDER_FRAME__(frameIndex)` frame by frame and pipes directly into FFmpeg for BT.709 MP4 output.

## Requirements & Repository Structure

- **Node.js `>= 22`** (built-in `WebSocket` and `fetch`)
- **Google Chrome / Chromium** (Headless CDP capture)
- **FFmpeg** (H.264 BT.709 encoding and audio muxing)

```text
shutter/
├── SKILL.md                    # Agent Skill entry point & 36-recipe index
├── index.html                  # Interactive 36-template gallery (single file)
├── cli/
│   └── render.mjs              # Built-in deterministic render pipeline invoked by the agent
├── assets/
│   └── preview.gif             # README animated 6-shot preview
├── .github/workflows/
│   └── pages.yml               # GitHub Pages auto-deploy workflow
├── CHANGELOG.md                # Release notes
└── package.json                # npm package config (shutter-motion)
```

## License & Author

[MIT License](./LICENSE) © 2026 **Bruce玩AI (`@yort-feng`)**.
