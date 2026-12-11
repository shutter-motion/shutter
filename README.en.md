<div align="center">

# Shutter

**Pure-code CSS3D / SVG motion skill for Claude Code, Codex & AI coding agents**

[中文](./README.md) | **English**

[▶ Live Gallery](https://shutter-motion.github.io/shutter/) · [Agent Skill Spec](./SKILL.md) · [Changelog](./CHANGELOG.md) · [MIT License](./LICENSE)

</div>

<br />

## Live Preview: 5 Modules · 36 Recipes · 6 Themes

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-01-space.gif" alt="01 Space & Camera" width="100%" /></a><br />
      <b>01 Space & Camera · 6 recipes</b> (<code>1-01</code>–<code>1-06</code>)<br />
      <sub>Z-Axis 3-Layer Depth Peel · CSS3D Carousel Turntable · Parallax Depth Window · Orb Rail Cruise · 3D Flip Card · Optical Focus Zoom</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-02-transitions.gif" alt="02 Transitions & Cuts" width="100%" /></a><br />
      <b>02 Transitions & Cuts · 6 recipes</b> (<code>2-01</code>–<code>2-06</code>)<br />
      <sub>18° Optical Blade Wipe · 6-Blade Mechanical Shutter · Light Shuttle Relay · Dynamic Pill Expand · Split-Mask Wipe · Pulse Ripple Cut</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-03-data.gif" alt="03 Data & Charts" width="100%" /></a><br />
      <b>03 Data & Charts · 8 recipes</b> (<code>3-01</code>–<code>3-08</code>)<br />
      <sub>96% Dual-Wave Liquid Fill · Mechanical Odometer Roll · Pulse Ring Gauge · Harmonic Spring Bars · Bezier Growth Curve · Radar Sweep · Needle Gauge · Comparison Bars</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-04-structure.gif" alt="04 Semantics & Structure" width="100%" /></a><br />
      <b>04 Semantics & Structure · 8 recipes</b> (<code>4-01</code>–<code>4-08</code>)<br />
      <sub>4-Node Causal Topology · 3×3 Beat Matrix · Bento Split Focus · Before/After Slider · 3-Step Chain · Hierarchy Pulse Tree · Orbit Ring · Spotlight Sweep</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-05-typography.gif" alt="05 Typography & Titles" width="100%" /></a><br />
      <b>05 Typography & Titles · 8 recipes</b> (<code>5-01</code>–<code>5-08</code>)<br />
      <sub>Z-Slam Hammer Title · Champagne 110° Gloss · Hollow Outline Scan · Frosted Caption Pill · Baseline Word Rise · Terminal Typewriter · Fluorescent Underline · 3D Badge Bounce</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-06-themes.gif" alt="6 Built-In Themes Live Switch" width="100%" /></a><br />
      <b>6 Built-In Themes · Decoupled from Motion</b><br />
      <sub><code>obsidian-champagne</code> · <code>cashmere-klein</code> · <code>neon-cyber</code> · <code>signal-orange</code> · <code>glacier-silver</code> · <code>emerald-jade</code></sub>
    </td>
  </tr>
</table>

<p align="center">
  <b><a href="https://shutter-motion.github.io/shutter/">▶ Open the Live Gallery to switch all 6 themes interactively and copy prompts for all 36 recipes</a></b>
</p>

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

Using an AI without skills? Open the [Live Gallery](https://shutter-motion.github.io/shutter/), pick any template, and click **Copy Prompt** to paste straight into chat.

## What you get

| Output | Details |
| --- | --- |
| **Final MP4** | `1920×1080` or native `3840×2160`, 60fps, H.264 BT.709, optional audio muxing |
| **Standalone HTML** | Zero frontend runtime dependencies—open in any browser, edit any copy, color, or timing directly |
| **PNG Inspection Stills** | Keyframe visual QA before full render to catch clipping or layout drift early |
| **Interactive Live Gallery** | Module filtering, live switching across all 6 themes, and one-click prompt copy |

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
│   ├── v2-01-space.gif           # 01 Space & Camera preview
│   ├── v2-02-transitions.gif     # 02 Transitions & Cuts preview
│   ├── v2-03-data.gif            # 03 Data & Charts preview
│   ├── v2-04-structure.gif       # 04 Semantics & Structure preview
│   ├── v2-05-typography.gif      # 05 Typography & Titles preview
│   └── v2-06-themes.gif          # 6 Built-In Themes live switch preview
├── .github/workflows/
│   └── pages.yml               # GitHub Pages auto-deploy workflow
├── CHANGELOG.md                # Release notes
└── package.json                # npm package config (shutter-motion)
```

## License & Author

[MIT License](./LICENSE) © 2026 **Bruce玩AI (`@yort-feng`)**.
