# Shutter (`SHUTTER · 36`)

[English Documentation](./README.en.md)

**Shutter** 是一套开源的纯代码 CSS3D / SVG 动效模板库、确定性 60fps 渲染引擎与 AI Agent Skill。零第三方前端框架依赖，通过虚拟时间轴协议与 Headless Chrome CDP → FFmpeg 管线，将单文件 HTML 精准渲染为 1080p60 / 4K60 广播级 MP4 视频。

## 核心特性

- **36 套纯代码动效模板（5 大模块）**：覆盖片头字幕、数据可视化、3D 设备与界面演示、系统架构流、转场与片尾，全部支持浏览器内实时预览与提示词一键复制。
- **6 套高质感视觉主题**：黑曜香槟、羊绒米白 × 克莱因蓝、霓虹青粉、信号橙黑、冰川银白、翡翠深绿，一键切换。
- **确定性 60fps / 4K 渲染 CLI（`shutter-motion`）**：内置虚拟时间轴守卫（禁用 `Math.random` / `Date.now` / `requestAnimationFrame`），通过 Chrome DevTools Protocol 逐帧截屏并管道直连 FFmpeg，不丢帧、不漂移，支持 BT.709 色彩空间与音频混流。
- **开箱即用 GitHub Pages 画廊**：推送至 `main` 分支后，自动通过 GitHub Actions 部署 `index.html` 在线模板画廊。
- **原生 Agent Skill 支持**：仓库内置 `SKILL.md`，支持通过 `npx skills add shutter-motion/shutter` 一键安装到 AI 编程助手。

## 快速开始

### 1. 预览 36 套模板

推送并启用 GitHub Pages 后可直接在线访问画廊，或克隆本仓库后直接用浏览器打开根目录的 `index.html`。

### 2. 安装为 Agent Skill

```bash
npx skills add shutter-motion/shutter
```

### 3. 使用 CLI 渲染视频

环境要求：Node.js `>= 22`、本机已安装 Google Chrome / Chromium 与 `ffmpeg`。

```bash
# 全局安装
npm install -g shutter-motion

# 渲染 1080p60 MP4
shutter render --html ./scene.html --out ./out_1080p60.mp4 --width 1920 --height 1080 --fps 60 --duration 10

# 渲染原生 4K60 MP4 并混入音轨
shutter render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --duration 10 --crf 15 --audio ./master_mix.wav

# 仅导出关键帧 PNG 静帧用于质检
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

也可以免全局安装直接运行：

```bash
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10
```

## 虚拟时间轴协议

任何需要交给 `shutter-motion` 渲染的 HTML 文件，只需在 `window` 上暴露以下接口：

```js
window.__SHUTTER_TOTAL_FRAMES__ = 600; // 总帧数（如 10s @ 60fps）
window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
window.__SHUTTER_RENDER_FRAME__ = (frameIndex) => {
  const t = frameIndex / 60; // 当前秒数
  // 严格根据 t 驱动所有 DOM / CSS3D / SVG 状态
};
```

## 常用 CLI 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| `--html <file>` | 本地 HTML 入口文件（自动启动临时静态服务器） | — |
| `--url <url>` | 目标 HTTP(S) 页面地址（与 `--html` 二选一） | — |
| `--out <file.mp4>` | 输出 MP4 路径（不传则仅导出静帧） | — |
| `--width` / `--height` | 渲染分辨率宽高 | `1920` / `1080` |
| `--fps <n>` | 帧率 | `60` |
| `--duration <sec>` | 渲染时长（秒） | 自动探测 `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | 可选音轨文件（混流为 AAC 192k） | — |
| `--crf <n>` | H.264 画质系数（越小画质越高） | `16` |
| `--stills <f1,f2>` | 导出指定帧索引的 PNG 静帧 | — |
| `--chrome <path>` | 手动指定 Chrome 可执行文件路径（也可用 `CHROME_PATH`） | 自动探测 |

## 开源协议

[MIT License](./LICENSE) © 2026 Bruce玩AI (`@yort-feng`)
