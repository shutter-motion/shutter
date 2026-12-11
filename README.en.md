# Shutter (`SHUTTER · 36`)

[中文文档](./README.md)

**Shutter** is an open-source pure-code CSS3D/SVG motion template library, deterministic 60fps CLI renderer, and AI Agent Skill. Built with zero frontend runtime dependencies, it pipes frame-accurate Headless Chrome CDP captures directly into FFmpeg to render standalone HTML scenes into 1080p60 or 4K60 broadcast-grade MP4 video.

## Highlights

- **36 Pure-Code Motion Templates (5 Modules)**: Kinetic typography, data visualizations, 3D device & UI mockups, animated system diagrams, and broadcast transitions—all previewable live in the browser with one-click prompt copying.
- **6 Curated Visual Themes**: Obsidian Champagne, Cashmere Klein, Neon Cyber, Signal Orange, Glacier Silver, and Emerald Jade.
- **Deterministic 60fps / 4K CLI Renderer (`shutter-motion`)**: Enforces a determinism guard (blocking `Math.random`, `Date.now`, and `requestAnimationFrame`), steps frames via Chrome DevTools Protocol, and encodes BT.709 H.264 MP4 with optional audio muxing.
- **Built-In GitHub Pages Gallery**: Automatically deploys `index.html` via GitHub Actions on every push to `main`.
- **Native Agent Skill**: Ships with `SKILL.md` for direct installation via `npx skills add shutter-motion/shutter`.

## Quick Start

### 1. Browse the Gallery

Enable GitHub Pages on the repository for the hosted gallery, or clone the repo and open `index.html` locally in your browser.

### 2. Install as an Agent Skill

```bash
npx skills add shutter-motion/shutter
```

### 3. Render Video via CLI

Requirements: Node.js `>= 22`, Google Chrome / Chromium, and `ffmpeg`.

```bash
# Install globally
npm install -g shutter-motion

# Render 1080p60 MP4
shutter render --html ./scene.html --out ./out_1080p60.mp4 --width 1920 --height 1080 --fps 60 --duration 10

# Render native 4K60 MP4 with audio
shutter render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --duration 10 --crf 15 --audio ./master_mix.wav

# Capture PNG inspection stills only
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

Or run directly via `npx`:

```bash
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10
```

## Deterministic Timeline Contract

Expose the following hooks on `window` in any standalone HTML scene:

```js
window.__SHUTTER_TOTAL_FRAMES__ = 600; // e.g., 10s @ 60fps
window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
window.__SHUTTER_RENDER_FRAME__ = (frameIndex) => {
  const t = frameIndex / 60; // virtual time in seconds
  // Compute all CSS3D, SVG, and DOM states strictly from `t`
};
```

## CLI Options

| Option | Description | Default |
| --- | --- | --- |
| `--html <file>` | Local HTML entry file (served via temporary HTTP server) | — |
| `--url <url>` | Target HTTP(S) URL (alternative to `--html`) | — |
| `--out <file.mp4>` | Output MP4 path (omit for stills-only capture) | — |
| `--width` / `--height` | Viewport width and height | `1920` / `1080` |
| `--fps <n>` | Frames per second | `60` |
| `--duration <sec>` | Duration in seconds | Auto-probed from `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | Optional audio file to mux (AAC 192k) | — |
| `--crf <n>` | H.264 CRF quality (lower = higher quality) | `16` |
| `--stills <f1,f2>` | Comma-separated frame indices to save as PNG | — |
| `--chrome <path>` | Explicit Chrome binary path (or `CHROME_PATH` env) | Auto-detected |

## License

[MIT License](./LICENSE) © 2026 Bruce玩AI (`@yort-feng`)
