---
name: shutter
description: Pure-code CSS3D/SVG motion template library — 36 standalone templates across 5 modules and 6 decoupled visual themes, ready for any AI coding tool (Claude Code, Antigravity, WorkBuddy, Codex, etc.).
---

# Shutter (`SHUTTER · 36`) — Pure-Code Motion Template Library & Skill

Shutter is a **pure-code motion template library** consisting of **36 standalone HTML/CSS3D/SVG templates** organized into **5 modules** and paired with **6 decoupled visual themes**. It is neither a frontend library that requires `import` nor an AI video generation model: every template delivers complete, zero-dependency code and ready-to-use AI instructions that any AI coding tool can copy, customize, and run directly in a browser.

## 1. Deliverables

1. **36 Standalone Pure-Code Templates & AI Instructions**: Self-contained HTML/CSS/SVG/JS recipes with explicit physical motion curves (anticipation, overshoot, settle, 40ms stagger, and deterministic time-stepping `renderAt(t)`).
2. **Interactive Live Gallery (`index.html`)**: Single-file browser gallery to preview all 36 templates, switch across all 6 visual themes live, and copy ready-made code or AI prompts in one click.
3. **Agent Skill (`SKILL.md`)**: Canonical catalog, visual theme tokens, media grading recipe, and authoring guidelines for AI coding tools.

## 2. Template Catalog & Standalone Files (5 Modules · 36 Templates)

Each template is exported as a **zero-dependency, immediately runnable standalone HTML file** in `templates/` (with `window.renderAt(t)` and `requestAnimationFrame` built in). **AI coding tools should read the target `templates/{id}-{slug}.html` file directly** rather than parsing the full `index.html` gallery.

1. **01 空间与运镜 (`1-01` – `1-06`)**:
   - `1-01` Z 轴三层景深剥离 → `templates/1-01-z-depth-peel.html`
   - `1-02` CSS3D 环形卡片转台 → `templates/1-02-css3d-turntable.html`
   - `1-03` 视差推拉景深窗 → `templates/1-03-parallax-depth-window.html`
   - `1-04` 光轨折线巡航 → `templates/1-04-orb-rail-cruise.html`
   - `1-05` 3D 透视翻转卡 → `templates/1-05-perspective-flip-card.html`
   - `1-06` 光学焦点呼吸缩放 → `templates/1-06-optical-focus-breathe.html`
2. **02 转场与衔接 (`2-01` – `2-06`)**:
   - `2-01` 18° 光学斜刀擦除 → `templates/2-01-optical-blade-wipe.html`
   - `2-02` 六叶机械快门光圈 → `templates/2-02-six-blade-iris-shutter.html`
   - `2-03` 光梭破框接力 → `templates/2-03-light-shuttle-relay.html`
   - `2-04` 灵动状态胶囊展开 → `templates/2-04-dynamic-status-capsule.html`
   - `2-05` 双屏遮罩擦除换面 → `templates/2-05-split-mask-wipe.html`
   - `2-06` 脉冲涟漪扩散切场 → `templates/2-06-ripple-mask-transition.html`
3. **03 数字与图表 (`3-01` – `3-08`)**:
   - `3-01` 96% 双波液面灌满 → `templates/3-01-liquid-fill-metric.html`
   - `3-02` 机械里程滚数翻牌 → `templates/3-02-mechanical-odometer.html`
   - `3-03` 脉冲圆环进度仪表 → `templates/3-03-pulse-ring-gauge.html`
   - `3-04` 谐波弹簧柱阵 → `templates/3-04-harmonic-spring-bars.html`
   - `3-05` 贝塞尔生长曲线 → `templates/3-05-bezier-growth-curve.html`
   - `3-06` 雷达扫描脉冲盘 → `templates/3-06-radar-pulse-sweep.html`
   - `3-07` 模拟指针仪表盘 → `templates/3-07-analog-needle-gauge.html`
   - `3-08` 弹性对比双柱卡 → `templates/3-08-elastic-compare-bars.html`
4. **04 语义与结构 (`4-01` – `4-08`)**:
   - `4-01` 四节点因果拓扑脉冲 → `templates/4-01-causal-topology-pulse.html`
   - `4-02` 3×3 鼓点累格矩阵 → `templates/4-02-rhythm-matrix-grid.html`
   - `4-03` Bento 模块分裂聚焦 → `templates/4-03-bento-split-focus.html`
   - `4-04` 优劣对比交互滑杆 → `templates/4-04-before-after-slider.html`
   - `4-05` 三步进度链条点亮 → `templates/4-05-three-step-progress-chain.html`
   - `4-06` 层级架构脉冲树 → `templates/4-06-hierarchy-pulse-tree.html`
   - `4-07` 闭环星轨流程圈 → `templates/4-07-closed-loop-orbit.html`
   - `4-08` 舞台聚光灯焦点扫掠 → `templates/4-08-stage-spotlight-sweep.html`
5. **05 文字与标题 (`5-01` – `5-08`)**:
   - `5-01` 蓄力重锤落字与扫光 → `templates/5-01-hammer-drop-headline.html`
   - `5-02` 古铜斜向扫光标题 → `templates/5-02-metallic-sheen-title.html`
   - `5-03` 字形镂空流光扫描 → `templates/5-03-hollow-stroke-sweep.html`
   - `5-04` 气口毛玻璃胶囊字幕 → `templates/5-04-glass-capsule-subtitle.html`
   - `5-05` 逐字遮罩弹性上浮 → `templates/5-05-masked-char-rise.html`
   - `5-06` 终端打字机与呼吸光标 → `templates/5-06-terminal-typewriter.html`
   - `5-07` 重点金句荧光划线 → `templates/5-07-highlighter-underline.html`
   - `5-08` 物理弹性徽章弹跳 → `templates/5-08-spring-3d-badge.html`

## 3. Built-In Visual Themes (6 Presets)

Motion choreography and color tokens are strictly decoupled via CSS custom properties (`html[data-theme="..."]`):

- `01` `obsidian-champagne` — 黑曜香槟 (`#E69D6C` on `#0B0D13`)
- `02` `cashmere-klein` — 羊绒米白 × 克莱因蓝 (`#1D4ED8` on `#F5F2EB`)
- `03` `neon-cyber` — 霓虹青粉 (`#22D3EE` on `#0B0817`)
- `04` `signal-orange` — 机能信号橙 (`#FF5A1F` on `#0B0D11`)
- `05` `glacier-silver` — 冰川钛蓝 (`#38BDF8` on `#0B0D11`)
- `06` `ivory-bronze` — 象牙古铜 (`#B8743F` on `#F3EEE3`, ink `#1A1714`, card `#FBF8F2`)

### Palette Discipline for `ivory-bronze` (象牙纸 × 墨黑 × 古铜)
- **Stage**: `radial-gradient(circle at 50% 42%, #F3EEE3 0%, #EAE3D4 60%, #DFD6C4 100%)` with 48px dot grid `rgba(26,23,20,0.07)`.
- **Hierarchy**: Ink `#1A1714`, secondary text `rgba(26,23,20,0.55)` (minimum 4.5:1 contrast), hairline `rgba(26,23,20,0.14)`, card `#FBF8F2` with shadow `0 40px 90px rgba(70,50,30,0.20)`.
- **Focus Discipline**: Reserve antique bronze `#B8743F` (highlight `#E2B48A`) strictly for the active focus element (≤ 10% of frame area). Use warm shadows and hairline bronze strokes instead of white glows on light paper.

## 4. Curated Editorial Media & Unified Duotone Grading

Templates with image or video slots (especially `02 转场与衔接`) use curated editorial still-life, material, and architectural assets in `assets/editorial_media/` (see `assets/CREDITS.md` for full licensing).

To guarantee visual cohesion across all images and clips, apply the same SVG filter pipeline:
- **Duotone mapping (`#shutter-duotone-ink-ivory`)**: Convert luminance to grayscale and remap darks to `#1A1714` and lights to `#F3EEE3` via `<feColorMatrix>` / `<feComponentTransfer>`.
- **Focal bronze tint (`#shutter-duotone-focal-bronze`)**: Optionally overlay antique bronze `#B8743F` at 8%–12% opacity on the focal frame.
- **Film grain**: Overlay 3% fine monochromatic grain (`<feTurbulence>`).

## 5. Pure-Code Authoring Rules

- Output a **single self-contained HTML file** with zero external JS/CSS dependencies so it opens directly in any modern browser.
- Drive every transform, clip-path, SVG `stroke-dashoffset`, and video frame (`video.currentTime = t`) deterministically from a single elapsed time parameter `t`.
- Avoid linear easing on hero motions: combine anticipation (`-8%` to `-18%`), fast burst, slight overshoot, and clean settle, with `40ms` stagger across grouped layers.
