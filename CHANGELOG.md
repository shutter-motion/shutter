# Changelog

All notable changes to **Shutter (`shutter-motion`)** are documented in this file.

## [2.0.0] - 2026-12-16

### Added
- **New Default Flagship Theme (`ivory-bronze` · 象牙古铜)**: Warm ivory paper (`#F3EEE3`), deep ink (`#1A1714`), elevated card surface (`#FBF8F2`), and antique bronze (`#B8743F`) editorial palette replacing `emerald-jade`.
- **36 Standalone Zero-Dependency HTML Templates (`templates/1-01` – `5-08`)**: Every template is now exported as an immediately runnable single-file HTML document with deterministic `window.renderAt(t)` and live `requestAnimationFrame` loop, verified automatically by `scripts/build-templates.mjs` and `scripts/verify-templates.mjs`.
- **Curated Editorial Photography & SVG Duotone Grading (`02 Transitions & Cuts`)**: Added CC0 museum & custom architectural/material WebP stills (`assets/editorial_media/`, documented in `assets/CREDITS.md`) unified at runtime via an inline SVG duotone + focal bronze + 3% film grain filter pipeline.
- **Brand Identity Kit (`assets/brand/`)**: Custom vector & PNG icons, org avatar, and `1280×640` social preview banner.

### Changed
- **Gallery One-Click Clean Code Copy (`index.html`)**: Copying code from the Physics Inspector Drawer now generates a complete, standalone runnable HTML document preserving the active visual theme and tuned physics parameters.
- **Streamlined Repository Footprint**: Focused purely on the 36 zero-dependency templates, single-file live gallery, and Agent Skill (`SKILL.md`).

## [1.0.0] - 2026-12-10

### Added
- **Interactive Motion Gallery (`index.html`)**: 36 standalone pure-code CSS3D/SVG motion templates across 5 modules:
  - `01 Space & Camera` (`1-01`–`1-06`): Z-axis depth peel, CSS3D carousel, parallax window, orb rail, 3D flip card, optical focus zoom.
  - `02 Transitions & Cuts` (`2-01`–`2-06`): 18° blade wipe, 6-blade mechanical shutter, light shuttle relay, dynamic pill expand, split-mask wipe, pulse ripple cut.
  - `03 Data & Charts` (`3-01`–`3-08`): dual-wave liquid fill, mechanical odometer roll, pulse ring gauge, harmonic spring bars, Bezier growth curve, radar sweep, analog needle gauge, elastic comparison bars.
  - `04 Semantics & Structure` (`4-01`–`4-08`): 4-node causal topology, 3×3 beat matrix, Bento split focus, before/after slider, 3-step chain, hierarchy pulse tree, closed-loop orbit ring, stage spotlight sweep.
  - `05 Typography & Titles` (`5-01`–`5-08`): Z-slam hammer title, 110° gloss title, hollow outline scan, frosted broadcast caption pill, baseline masked rise, terminal typewriter, fluorescent underline, elastic 3D badge.
- **6 Built-In Themes**: `obsidian-champagne`, `cashmere-klein`, `neon-cyber`, `signal-orange`, `glacier-silver`, and `emerald-jade`.
- **Deterministic CLI Renderer (`cli/render.mjs`, `shutter` / `shutter-motion`)**:
  - Headless Chrome CDP frame stepping piped directly into FFmpeg (`libx264`, BT.709 color profile, `+faststart`).
  - Built-in Determinism Guard blocking `Math.random()`, `Date.now()`, and `requestAnimationFrame()` during render.
  - Supports 1080p60 and native 4K60 (`3840×2160`), optional AAC audio muxing (`--audio`), and PNG inspection stills (`--stills`, `--stills-named`).
- **Agent Skill (`SKILL.md`)**: Ready for `npx skills add shutter-motion/shutter`.
- **GitHub Pages Workflow (`.github/workflows/pages.yml`)**: Automatic static gallery deployment on push to `main`.
- **Bilingual Documentation**: Chinese (`README.md`) and English (`README.en.md`) under MIT License.
