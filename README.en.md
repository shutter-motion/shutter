<div align="center">

# SHUTTER · 36

**Pure-Code CSS3D / SVG Motion Library · Deterministic 60fps / 4K CLI Renderer · AI Agent Skill**

*Zero frontend runtime dependencies · Frame-accurate BT.709 output · Built for AI coding agents*

[中文文档](./README.md) · [Interactive Gallery (`index.html`)](./index.html) · [Agent Skill Spec](./SKILL.md) · [MIT License](./LICENSE)

</div>

---

## Why Shutter?

Producing broadcast-grade motion graphics for technical videos, product launches, and AI demos usually forces an awkward trade-off:

- **After Effects is heavy and opaque**: tweaking one metric or theme means reopening a binary project; AI agents cannot author or batch-edit scenes directly.
- **Screen recording is flaky**: `requestAnimationFrame` drops frames under load, drifts out of sync with voiceover, and caps resolution at your display.
- **React-based video frameworks carry bundler overhead**: spinning up a full component build pipeline just to animate a 15-second kinetic card is overkill.

**Shutter strips motion graphics down to standalone HTML + CSS3D + SVG**, paired with a deterministic **Headless Chrome CDP → FFmpeg** renderer and a native **Agent Skill** (`SKILL.md`).

| Dimension | Shutter (`shutter-motion`) | Screen Recording | React Video Frameworks | After Effects |
| --- | --- | --- | --- | --- |
| Runtime Dependencies | Zero (single-file HTML) | Browser + recorder | React + bundler stack | Proprietary app + plugins |
| Frame Accuracy | Deterministic 60fps, zero drops | Machine-dependent | Deterministic | Keyframe render |
| 4K Export | Native `3840×2160` crisp vectors | Capped by monitor | Supported | Supported |
| AI Authoring | Native `SKILL.md` + 36 templates | Hard to time accurately | Requires project scaffolding | Not code-native |
| Color Space | Enforced BT.709 broadcast standard | Prone to gamma shift | Configurable | Pro-grade |

---

## Architecture & Pipeline

```text
  AI Agent (SKILL.md) / Handcrafted HTML
               │
               ▼
   Standalone HTML (CSS3D / SVG + window.__SHUTTER_RENDER_FRAME__)
               │
               ▼
   shutter-motion CLI (Local ESM HTTP server + Determinism Guard)
               │  └─ Blocks Math.random / Date.now / requestAnimationFrame
               ▼
   Headless Chrome CDP (Frame-by-frame stepping & capture)
               │  └─ image2pipe zero-disk streaming
               ▼
   FFmpeg (libx264 · BT.709 · CRF 15–16 · AAC audio mux)
               │
               ▼
   1080p60 / 4K60 Broadcast MP4  +  PNG Inspection Stills
```

---

## 30-Second Quick Start

### 1. Preview All 36 Templates & 6 Themes

- **Hosted Gallery**: Enable GitHub Pages (Workflow source); every push to `main` automatically deploys `index.html` via `.github/workflows/pages.yml`.
- **Local Preview**: Clone the repo and open `index.html` directly in your browser. Switch all 6 themes live, filter across 5 modules, and copy ready-to-use AI prompts in one click.

### 2. Install as an AI Agent Skill

```bash
npx skills add shutter-motion/shutter
```

Then prompt your coding agent directly:

> Using the `shutter` skill, generate a 10-second 1080p60 standalone HTML scene based on template `[3-02 Mechanical Odometer Roll]` with the `cashmere-klein` theme.

### 3. Render 1080p60 / 4K60 Video via CLI

Prerequisites: Node.js `>= 22`, Google Chrome / Chromium, and `ffmpeg`.

```bash
# Option A: Run directly with npx
npx shutter-motion render \
  --html ./scene.html \
  --out ./out_1080p60.mp4 \
  --width 1920 --height 1080 --fps 60 --duration 10

# Option B: Install globally for the short `shutter` binary
npm install -g shutter-motion

# Render native 4K60 MP4 with muxed audio
shutter render \
  --html ./scene.html \
  --out ./out_4k60.mp4 \
  --width 3840 --height 2160 --fps 60 --duration 10 \
  --crf 15 --audio ./master_mix.wav

# Capture PNG inspection stills only (fast visual QA without encoding video)
shutter render \
  --html ./scene.html \
  --stills 0,120,300 --stills-dir ./stills
```

---

## 6 Curated Visual Themes

Every template is driven by CSS custom properties and `data-theme` for instant global restyling:

| # | Theme ID | Name | Accent | Background | Best For |
| --- | --- | --- | --- | --- | --- |
| `01` | `obsidian-champagne` | Obsidian Champagne | `#E69D6C` | `#0b0d13` | Flagship keynotes, luxury dark tech |
| `02` | `cashmere-klein` | Cashmere × Klein Blue | `#1D4ED8` | `#F5F2EB` | Editorial essays, crisp light mode |
| `03` | `neon-cyber` | Neon Cyber | `#22D3EE` | `#0b0817` | High-contrast AI & cyber aesthetics |
| `04` | `signal-orange` | Signal Orange × Titanium | `#FF5A1F` | `#0b0d11` | Hardware reviews, industrial telemetry |
| `05` | `glacier-silver` | Glacier Blue × Platinum | `#38BDF8` | `#0b0d11` | Cloud-native, systems & architecture |
| `06` | `emerald-jade` | Emerald × Champagne | `#10B981` | `#0b0d11` | Financial data, growth & benchmarks |

---

## 36 Pure-Code Motion Templates (5 Modules)

### 01 Space & Camera (`1-01` – `1-06`)
| ID | Template | Motion Mechanic |
| --- | --- | --- |
| `1-01` | Z-Axis 3-Layer Depth Peel | Single UI card peels elastically along `Z=0 / +42 / +84px` out of flat 2D |
| `1-02` | CSS3D Carousel Turntable | Three glass cards step-rotate at `rotateY(0° / ±52°)` with spring focus |
| `1-03` | Parallax Depth Window | Foreground and background layers counter-pan at a `1:2.2` cinema parallax ratio |
| `1-04` | Orb Rail Circuit Cruise | 45° chamfered port-to-port circuit rail with breathing orb and curved comet tail |
| `1-05` | 3D Perspective Flip Card | Double-sided card flips 180° with spring overshoot between metrics and code |
| `1-06` | Optical Focus Breath Zoom | Viewfinder corner reticles lock onto the hero subject with prime-lens breathing |

### 02 Transitions & Cuts (`2-01` – `2-06`)
| ID | Template | Motion Mechanic |
| --- | --- | --- |
| `2-01` | 18° Optical Blade Wipe | Glowing 18° blade sweeps across frame via `clip-path` to unveil the next theme |
| `2-02` | 6-Blade Mechanical Shutter | Six SVG aperture blades snap shut at center and rebound with spring overshoot |
| `2-03` | Light Shuttle Relay | High-speed shuttle bursts out of card A and impacts card B with elastic recoil |
| `2-04` | Dynamic Pill Expand | True `border-radius: 999px` pill anticipates then expands with live audio bars |
| `2-05` | Split-Mask Wipe Reveal | Seamless highlight divider wipes across before/after views with zero white flash |
| `2-06` | Pulse Ripple Cut | Concentric dual light rings expand from focus to transition card states cleanly |

<details>
<summary><b>Expand Modules 03 Data & Charts (8), 04 Semantics & Structure (8), and 05 Typography & Titles (8)</b></summary>

### 03 Data & Charts (`3-01` – `3-08`)
- `3-01` **96% Dual-Wave Liquid Fill** — Giant hollow numeral filled by dual-phase sine waves.
- `3-02` **Mechanical Odometer Roll** — Staggered 5-digit mechanical strips with tight overshoot braking.
- `3-03` **Pulse Ring Gauge** — High-contrast SVG ring with spring overshoot and beat-synced pulse.
- `3-04` **Harmonic Spring Bars** — 8 columns cascading like piano keys with peak glow highlight.
- `3-05` **Bezier Growth Curve** — Smooth trend path growing via `stroke-dashoffset` with leading beacon.
- `3-06` **Radar Sweep Disc** — Concentric grid with 360° beam and target echo blips.
- `3-07` **Analog Needle Gauge** — 180° dial with inertial needle rebound for compute/FPS peaks.
- `3-08` **Elastic Comparison Bars** — Staggered dual-bar rise emphasizing `3.2×` performance gains.

### 04 Semantics & Structure (`4-01` – `4-08`)
- `4-01` **4-Node Causal Topology Pulse** — Cubic Bezier edges drawing sequentially with traveling light pulses.
- `4-02` **3×3 Beat Matrix** — Spiral beat illumination locking onto the central `CORE` node.
- `4-03` **Bento Split Focus** — Asymmetric Bento grid entering with staggered spring focus highlights.
- `4-04` **Before / After Slider** — Interactive split-view comparison driven by a glowing center handle.
- `4-05` **3-Step Progress Chain** — Sequential workflow nodes lighting up with bounce confirmation.
- `4-06` **Hierarchy Pulse Tree** — Root-to-branch energy pulses visualizing parent-child architecture.
- `4-07` **Closed-Loop Orbit Ring** — Three dashed orbital arcs with orbiting satellites for iterative loops.
- `4-08` **Stage Spotlight Sweep** — Soft radial spotlight gliding across 3 choices, boosting active contrast.

### 05 Typography & Titles (`5-01` – `5-08`)
- `5-01` **Z-Slam Hammer Title & Sweep** — Hero verb slams from `translateZ(220px)` with ripple and gloss sweep.
- `5-02` **Champagne 110° Gloss Title** — Metallic 110° light beam sweeping across a keynote headline.
- `5-03` **Hollow Outline Light Scan** — Ultra-thin stroked glyphs illuminated by a 110° gradient scan.
- `5-04` **Frosted Broadcast Caption Pill** — Breath-timed masked words rising into a frosted glass subtitle pill.
- `5-05` **Baseline Masked Word Rise** — Staggered per-word emergence from a clipped baseline slot.
- `5-06` **Terminal Typewriter & Cursor** — Monospace CLI typing with high-contrast breathing cursor.
- `5-07` **Key Quote Fluorescent Underline** — Glowing gradient underline drawing smoothly beneath key phrases.
- `5-08` **Elastic 3D Badge Bounce** — Squash-and-stretch 3D pill badge for release tags and status callouts.

</details>

---

## Minimal Renderable Scene

Any standalone HTML file exposing `window.__SHUTTER_RENDER_FRAME__(frameIndex)` renders out of the box:

```html
<!doctype html>
<html lang="en">
<body style="margin:0;width:1920px;height:1080px;background:#0b0d13;display:grid;place-items:center;overflow:hidden;">
  <h1 id="title" style="font:700 96px/1 system-ui;color:#E69D6C;will-change:transform,opacity;">SHUTTER · 36</h1>
  <script>
    const FPS = 60;
    window.__SHUTTER_TOTAL_FRAMES__ = 180; // 3s @ 60fps
    window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
    window.__SHUTTER_RENDER_FRAME__ = (frame) => {
      const t = frame / FPS;
      const p = Math.min(1, t / 0.8);
      const ease = 1 - Math.pow(1 - p, 3);
      const el = document.getElementById('title');
      el.style.opacity = ease.toFixed(4);
      el.style.transform = `translateY(${((1 - ease) * 48).toFixed(2)}px) scale(${(0.92 + 0.08 * ease).toFixed(4)})`;
    };
  </script>
</body>
</html>
```

> **Determinism Guard**: `shutter-motion` blocks `Math.random()`, `Date.now()`, and `requestAnimationFrame()` by default so renders are bit-for-bit repeatable across machines. Pass `--allow-nondeterminism` only when rendering legacy pages.

---

## CLI Reference

| Option | Description | Default |
| --- | --- | --- |
| `--html <file>` | Local HTML entry file (served via temporary ESM-capable HTTP server) | — |
| `--url <url>` | Target HTTP(S) URL (alternative to `--html`) | — |
| `--root <dir>` | Override static server root when using `--html` | Auto-detected |
| `--out <file.mp4>` | Output MP4 path (omit for stills-only capture) | — |
| `--width` / `--height` | Viewport dimensions (use `3840` / `2160` for 4K) | `1920` / `1080` |
| `--fps <n>` | Frames per second | `60` |
| `--frames <n>` | Exact total frames (takes precedence over `--duration`) | — |
| `--duration <sec>` | Duration in seconds | Auto-probed via `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | Optional audio track to mux (padded and encoded as AAC 192k) | — |
| `--crf <n>` | H.264 CRF quality (lower = higher quality; `14–18` recommended) | `16` |
| `--preset <name>` | FFmpeg `libx264` preset | `medium` |
| `--format <png\|jpeg>` | Pipe frame capture format (stills are always lossless PNG) | `png` |
| `--stills <f1,f2,...>` | Export PNG stills at specific frame indices | — |
| `--stills-named <k:f,...>` | Export named PNG stills (e.g. `hero:0,end:599`) | — |
| `--stills-dir <dir>` | Output directory for PNG stills | `./stills` |
| `--chrome <path>` | Explicit Chrome/Chromium path (or `CHROME_PATH` env var) | Auto-detected |

---

## License & Author

Released under the [MIT License](./LICENSE) · Created and maintained by **Bruce玩AI (`@yort-feng`)**.
