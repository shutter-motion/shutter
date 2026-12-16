<div align="center">

<img src="./assets/brand/shutter-icon.svg" alt="Shutter · 36" width="76" height="76" />

# Shutter · 36

**No more slide-deck AI motion — pure-code physical motion template library & Agent Skill for Claude Code, Antigravity, WorkBuddy, Codex, and any AI coding tool**

[中文](./README.md) | **English**

[▶ Live Gallery](https://shutter-motion.github.io/shutter/) · [Agent Skill Spec](./SKILL.md) · [Media Credits](./assets/CREDITS.md) · [Changelog](./CHANGELOG.md) · [MIT License](./LICENSE)

<br />

<sub>Install as an Agent Skill in one command (Claude Code / Codex / Antigravity / WorkBuddy):</sub>

```bash
npx skills add shutter-motion/shutter
```

</div>

<br />

## Live Preview: 5 Modules · 36 Templates · 6 Decoupled Themes

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-01-space.gif" alt="01 Space & Camera" width="100%" /></a><br />
      <b>01 Space &amp; Camera · 6 templates</b> (<code>1-01</code>–<code>1-06</code>)<br />
      <sub>Z-Axis 3-Layer Depth Peel · CSS3D Carousel Turntable · Parallax Depth Window · Orb Rail Cruise · 3D Flip Card · Optical Focus Zoom</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-02-transitions.gif" alt="02 Transitions & Cuts" width="100%" /></a><br />
      <b>02 Transitions &amp; Cuts · 6 templates</b> (<code>2-01</code>–<code>2-06</code>)<br />
      <sub>18° Optical Blade Wipe · 6-Blade Mechanical Shutter · Light Shuttle Relay · Dynamic Pill Expand · Split-Mask Wipe · Pulse Ripple Cut</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-03-data.gif" alt="03 Data & Charts" width="100%" /></a><br />
      <b>03 Data &amp; Charts · 8 templates</b> (<code>3-01</code>–<code>3-08</code>)<br />
      <sub>96% Dual-Wave Liquid Fill · Mechanical Odometer Roll · Pulse Ring Gauge · Harmonic Spring Bars · Bezier Growth Curve · Radar Sweep · Needle Gauge · Comparison Bars</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-04-structure.gif" alt="04 Semantics & Structure" width="100%" /></a><br />
      <b>04 Semantics &amp; Structure · 8 templates</b> (<code>4-01</code>–<code>4-08</code>)<br />
      <sub>4-Node Causal Topology · 3×3 Beat Matrix · Bento Split Focus · Before/After Slider · 3-Step Chain · Hierarchy Pulse Tree · Orbit Ring · Spotlight Sweep</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-05-typography.gif" alt="05 Typography & Titles" width="100%" /></a><br />
      <b>05 Typography &amp; Titles · 8 templates</b> (<code>5-01</code>–<code>5-08</code>)<br />
      <sub>Z-Slam Hammer Title · Bronze Gloss Sweep · Hollow Outline Scan · Frosted Caption Pill · Baseline Word Rise · Terminal Typewriter · Fluorescent Underline · 3D Badge Bounce</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-06-themes.gif" alt="6 Built-In Themes Live Switch" width="100%" /></a><br />
      <b>6 Built-In Themes · Motion &amp; Palette Decoupled</b><br />
      <sub>Default flagship <code>ivory-bronze</code> · <code>obsidian-champagne</code> · <code>cashmere-klein</code> · <code>neon-cyber</code> · <code>signal-orange</code> · <code>glacier-silver</code></sub>
    </td>
  </tr>
</table>

<p align="center">
  <b><a href="https://shutter-motion.github.io/shutter/">▶ Open the Live Gallery: preview all 36 templates · switch 6 themes live · tune physics &amp; copy code or AI prompts</a></b>
</p>

## Quick Start

### Option 1: Open the Live Gallery (no install required)

Visit the [Live Gallery](https://shutter-motion.github.io/shutter/) (or open `index.html` locally), pick a module, theme, and spring parameters, then click **Copy Clean Code** or **Copy Skill Prompt** and paste straight into any AI tool.

### Option 2: Install as an Agent Skill

```bash
npx skills add shutter-motion/shutter
```

Or clone over HTTPS and symlink manually (Claude Code / Codex / Antigravity / Cursor):

```bash
git clone https://github.com/shutter-motion/shutter.git
cd shutter
mkdir -p ~/.agents/skills ~/.claude/skills ~/.codex/skills
ln -s "$(pwd)" ~/.agents/skills/shutter   # Antigravity / Cursor / Universal Agent Skills
ln -s "$(pwd)" ~/.claude/skills/shutter   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/shutter    # Codex
```

### Option 3: Zero-Install Standalone HTML Files ([`./templates/`](./templates/))

No CLI required — browse [`templates/`](./templates/) directly for all **36 standalone zero-dependency HTML files** (`1-01` through `5-08`). Open any `.html` file straight in a browser at 60fps, or drop a single template file into **WorkBuddy, Claude, ChatGPT, or Gemini** as a reference recipe for your own copy and metrics.

### Natural-Language Prompt Examples

| What You Say | What You Get |
| --- | --- |
| `Use Shutter's ivory-bronze theme to build a 15-second product launch opener.` | The agent sequences templates across the 5 modules into a single-file 60fps HTML scene |
| `Present these benchmark numbers with [3-02 Mechanical Odometer Roll] and [3-04 Harmonic Spring Bars].` | Preserves the exact overshoot and stagger rhythm with your real data |
| `Use [2-02 6-Blade Mechanical Shutter] between two photos with the ivory-bronze duotone filter.` | Reuses the full-frame 6-blade mechanical shutter and SVG duotone + grain recipe |

## 6 Built-In Themes

Switch themes in one line via `html[data-theme="..."]` with zero changes to motion logic:

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/ivory-bronze.svg" alt="01 Ivory Bronze ivory-bronze" width="100%" /></a><br />
      <b>01 Ivory Bronze (Default)</b><br />
      <code>ivory-bronze</code> · <sub>Ivory paper × ink × antique bronze, editorial monograph</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/obsidian-champagne.svg" alt="02 Obsidian Champagne obsidian-champagne" width="100%" /></a><br />
      <b>02 Obsidian Champagne</b><br />
      <code>obsidian-champagne</code> · <sub>Deep ink × champagne titanium, flagship keynote</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/cashmere-klein.svg" alt="03 Cashmere Klein cashmere-klein" width="100%" /></a><br />
      <b>03 Cashmere Klein</b><br />
      <code>cashmere-klein</code> · <sub>Warm cream × Klein blue, rational design clarity</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/neon-cyber.svg" alt="04 Neon Cyber neon-cyber" width="100%" /></a><br />
      <b>04 Neon Cyber</b><br />
      <code>neon-cyber</code> · <sub>Deep violet × cyan &amp; magenta neon, cyber-tech feel</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/signal-orange.svg" alt="05 Signal Orange signal-orange" width="100%" /></a><br />
      <b>05 Signal Orange</b><br />
      <code>signal-orange</code> · <sub>Dark titanium × signal orange, industrial telemetry</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/glacier-silver.svg" alt="06 Glacier Silver glacier-silver" width="100%" /></a><br />
      <b>06 Glacier Silver</b><br />
      <code>glacier-silver</code> · <sub>Cold slate × glacier blue &amp; warm platinum, precision HUD</sub>
    </td>
  </tr>
</table>

## Why Shutter

When building product demos or technical explainers with AI, the bottleneck is rarely whether the model can write code — it's **describing cinematic motion feel accurately**. Ask for "nice smooth animation" and nine times out of ten you get linear glides and whole-block fade-ins that feel like a slide deck.

Shutter turns film-grade pure-code motion into **standardized recipes any AI agent can read, tune, and reuse**:

- **Not an `import`-based frontend library**: zero external dependencies, no bundler, no build step — drop a single HTML file into any browser and it runs at 60fps.
- **Not a gacha AI video generator**: every frame is rendered deterministically by `renderAt(t)` in pure code — typography stays razor-sharp, numbers stay exact, and changing a headline or palette never requires re-rolling a video.

## Underlying Motion Laws

All 36 templates share one physical and visual discipline:

| Law | Core Mechanism | What It Fixes |
| --- | --- | --- |
| **01 · Weight** | Reverse anticipation → burst → `1.25×` overshoot → damped micro-settle | Eliminates weightless `linear` drift |
| **02 · Breath** | Elements cascade at `40ms` stagger intervals | Breaks rigid all-at-once block pop-ins |
| **03 · Continuity** | Orb rails, 18° optical blades, 6-blade mechanical shutters & shared-element morphs | Prevents jarring hard cuts that break viewer focus |
| **Visual Decoupling** | Motion logic separated from CSS variable tokens; photo/video transitions unified via SVG duotone + 3% grain filters | Swap `data-theme` in one line to reskin everything cohesively |

## What's in the Repo

Three ready-to-use deliverables, nothing bloated:

1. **36 Standalone Pure-Code Templates ([`templates/`](./templates/)) & AI Instructions**: covering 5 directorial motion modules, each exported as a zero-dependency single-file HTML recipe with tuned physical spring curves and deterministic `renderAt(t)`.
2. **Single-File Interactive Gallery ([`index.html`](./index.html))**: zero-dependency browser gallery with module filters, live 6-theme switching, hover replay, and a **Physics Inspector Drawer** (live sliders for overshoot / stagger / playback speed) with one-click standalone code or Agent Skill prompt copy.
3. **Agent Skill ([`SKILL.md`](./SKILL.md))**: complete 36-template index, 6-theme CSS token specs, SVG duotone + grain filter recipe, and deterministic timeline guidelines for AI coding assistants.

## Repository Structure

```text
shutter/
├── SKILL.md                    # Agent Skill spec, 36-template index & theme/grading rules
├── index.html                  # Interactive 36-template single-file gallery & physics drawer
├── templates/                  # 36 zero-dependency standalone HTML templates (1-01 ~ 5-08)
├── scripts/                    # Standalone template generator & automated verification suite
├── assets/
│   ├── brand/                  # Org avatar, project icon/favicon & social preview (SVG + PNG)
│   ├── themes/                 # 6 built-in theme pure-vector preview cards (SVG)
│   ├── editorial_media/        # Curated still-life/texture/architecture WebP assets (duotone graded)
│   ├── CREDITS.md              # Verified source URLs & licenses for editorial image assets
│   └── v2-01-space.gif ~ v2-06-themes.gif
├── .github/workflows/
│   └── pages.yml               # GitHub Pages auto-verify & deploy workflow
├── CHANGELOG.md                # Release notes
├── package.json                # Package metadata
└── LICENSE                     # MIT License
```

## License & Author

Open-sourced under the [MIT License](./LICENSE) · Created & maintained by **Bruce玩AI (`@yort-feng`)**.
