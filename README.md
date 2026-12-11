<div align="center">

# Shutter

**纯代码 HTML / CSS3D / SVG 动效库 + 确定性 60fps 渲染 CLI + Agent Skill**

[English](./README.en.md) · [在线画廊](./index.html) · [Changelog](./CHANGELOG.md) · [Agent Skill](./SKILL.md)

</div>

用单文件 HTML 写 60fps / 4K 动效，零前端依赖，通过 Headless Chrome CDP 逐帧步进并管道直连 FFmpeg 输出 BT.709 MP4。内置 36 套动效模板、6 套配色主题和 `SKILL.md`，既能手写，也能直接让 AI Agent 生成可渲染代码。

## 安装与使用

### 作为 Agent Skill 使用

```bash
npx skills add shutter-motion/shutter
```

### 使用 CLI 渲染视频

需要 Node.js `>= 22`、Chrome / Chromium 和 `ffmpeg`。

```bash
# 免安装直接运行
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10

# 或全局安装
npm install -g shutter-motion
shutter render --html ./scene.html --out ./out_4k.mp4 --width 3840 --height 2160 --fps 60 --crf 15 --audio ./mix.wav

# 仅导出指定帧 PNG（用于快速视觉检查）
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

### 浏览 36 套模板

直接打开根目录的 [`index.html`](./index.html)（或访问仓库开启 GitHub Pages 后的在线页面），可实时预览全部 36 套模板、切换 6 套主题，并复制对应模板的 Agent 提示词。

## 场景协议

任意单文件 HTML 暴露 `window.__SHUTTER_RENDER_FRAME__(frame)` 即可被 CLI 确定性渲染：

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

CLI 默认开启 Determinism Guard，禁止渲染期调用 `Math.random()`、`Date.now()` 和 `requestAnimationFrame()`，保证不同机器渲染结果逐帧一致（如需放行可加 `--allow-nondeterminism`）。

## 模板与主题

- **5 大模块 · 36 套模板**：`1-01~1-06` 空间与运镜、`2-01~2-06` 转场与衔接、`3-01~3-08` 数字与图表、`4-01~4-08` 语义与结构、`5-01~5-08` 文字与标题。完整清单见 [`SKILL.md`](./SKILL.md)。
- **6 套主题（`data-theme`）**：`obsidian-champagne`、`cashmere-klein`、`neon-cyber`、`signal-orange`、`glacier-silver`、`emerald-jade`。

## CLI 参数

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| `--html <file>` | 本地 HTML 文件（自动起临时静态服务） | — |
| `--url <url>` | 目标页面 URL（与 `--html` 二选一） | — |
| `--out <file.mp4>` | 输出 MP4 路径（不传则仅导静帧） | — |
| `--width` / `--height` | 视口宽高（4K 为 `3840` / `2160`） | `1920` / `1080` |
| `--fps <n>` | 帧率 | `60` |
| `--frames <n>` / `--duration <sec>` | 渲染帧数或秒数 | 读取 `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | 混流音轨（自动补齐长度，AAC 192k） | — |
| `--crf <n>` / `--preset <name>` | H.264 质量与编码预设 | `16` / `medium` |
| `--stills <f1,f2>` / `--stills-named <k:f>` | 导出 PNG 静帧 | — |
| `--chrome <path>` | 手动指定 Chrome 路径（或 `CHROME_PATH`） | 自动探测 |

## License

[MIT](./LICENSE) © Bruce玩AI (`@yort-feng`)
