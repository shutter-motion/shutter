<div align="center">

# Shutter

**Pure-code HTML / CSS3D / SVG motion library, deterministic 60fps CLI renderer & Agent Skill**

[中文](./README.md) · [Gallery](./index.html) · [Changelog](./CHANGELOG.md) · [Agent Skill](./SKILL.md)

</div>

Write 60fps / 4K motion graphics in standalone HTML with zero frontend dependencies. Shutter steps frames deterministically via Headless Chrome CDP and pipes directly to FFmpeg for BT.709 MP4 output. Ships with 36 templates, 6 themes, and a ready-to-install `SKILL.md` for AI coding agents.

## Install & Usage

### As an Agent Skill

```bash
npx skills add shutter-motion/shutter
```

### Render via CLI

Requires Node.js `>= 22`, Chrome / Chromium, and `ffmpeg`.

```bash
# Run directly with npx
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10

# Or install globally
npm install -g shutter-motion
shutter render --html ./scene.html --out ./out_4k.mp4 --width 3840 --height 2160 --fps 60 --crf 15 --audio ./mix.wav

# Capture PNG stills only for fast visual QA
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

### Browse the Gallery

Open [`index.html`](./index.html) locally (or visit the GitHub Pages site) to preview all 36 templates live, switch across 6 themes, and copy prompts for your AI agent.

## Scene Contract

Any standalone HTML exposing `window.__SHUTTER_RENDER_FRAME__(frame)` renders out of the box:

```html
<!doctype html>
<html>
<body style="margin:0;width:1920px;height:1080px;background:#0b0d13;display:grid;place-items:center;">
  <h1 id="t" style="font:700 88px/1 system-ui;color:#E69D6C;">SHUTTER</h1>
  <script>
    window.__SHUTTER_TOTAL_FRAMES__ = 180;
    window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
    window.__SHUTTER_RENDER_FRAME__ = (frame) => {
      const p = Math.min(1, (frame / 60) / 0.8);
      const e = 1 - Math.pow(1 - p, 3);
      const el = document.getElementById('t');
      el.style.opacity = e.toFixed(4);
      el.style.transform = `translateY(${((1 - e) * 40).toFixed(2)}px)`;
    };
  </script>
</body>
</html>
```

The CLI enables a Determinism Guard by default—blocking `Math.random()`, `Date.now()`, and `requestAnimationFrame()`—so renders are identical across machines. Pass `--allow-nondeterminism` to opt out.

## Templates & Themes

- **5 Modules · 36 Templates**: Space & Camera (`1-01`–`1-06`), Transitions & Cuts (`2-01`–`2-06`), Data & Charts (`3-01`–`3-08`), Semantics & Structure (`4-01`–`4-08`), Typography & Titles (`5-01`–`5-08`). See [`SKILL.md`](./SKILL.md) for the full catalog.
- **6 Themes (`data-theme`)**: `obsidian-champagne`, `cashmere-klein`, `neon-cyber`, `signal-orange`, `glacier-silver`, `emerald-jade`.

## CLI Options

| Option | Description | Default |
| --- | --- | --- |
| `--html <file>` | Local HTML entry (starts temporary static server) | — |
| `--url <url>` | Target URL (alternative to `--html`) | — |
| `--out <file.mp4>` | Output MP4 path (omit for stills-only) | — |
| `--width` / `--height` | Viewport dimensions (`3840` / `2160` for 4K) | `1920` / `1080` |
| `--fps <n>` | Frame rate | `60` |
| `--frames <n>` / `--duration <sec>` | Frame count or duration in seconds | `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | Optional audio track to mux (AAC 192k) | — |
| `--crf <n>` / `--preset <name>` | H.264 quality and x264 preset | `16` / `medium` |
| `--stills <f1,f2>` / `--stills-named <k:f>` | Export PNG stills | — |
| `--chrome <path>` | Explicit Chrome path (or `CHROME_PATH`) | Auto-detected |

## License

[MIT](./LICENSE) © Bruce玩AI (`@yort-feng`)
