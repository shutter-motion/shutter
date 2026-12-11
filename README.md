<div align="center">

# Shutter

**面向 Claude Code、Codex 与 AI 编程助手的纯代码动效 Skill & 60fps / 4K 渲染引擎**

**中文** | [English](./README.en.md)

[交互式画廊（`index.html`）](./index.html) · [Agent Skill 规范](./SKILL.md) · [更新日志](./CHANGELOG.md) · [MIT License](./LICENSE)

<br />

<img src="./assets/preview.gif" alt="Shutter animated 6-shot preview: Physics Law, Space & Camera, Transitions, Data & Charts, Semantics & Structure, Typography & Titles" width="100%" />

<sub>从左到右、从上到下：回撤蓄力与急刹 · 01 空间与运镜 · 02 转场与衔接 · 03 数字与图表 · 04 语义与结构 · 05 文字与标题</sub>

</div>

## 它能做什么

对 Claude Code、Codex 或任意支持 Agent Skills 的 AI 工具说一句：*「用 Shutter 帮我做一段 15 秒的产品发布动效」*。

Agent 会从 **36 套调校好的纯代码 CSS3D / SVG 镜头配方** 中按语义配镜、套用你指定的配色主题、写出单文件 HTML 虚拟时间轴场景，再通过内置的 Headless Chrome CDP → FFmpeg 渲染器，逐帧输出 1080p60 或原生 4K60 的 BT.709 MP4。

**它不是 AI 视频生成模型。** 每一帧都是由纯代码画出来的——文字永远锐利、数据精确到个位数、改一句文案或换一套配色不用重新抽卡，也不需要装 After Effects 或拉起一套 React 打包工程。

## 为什么做它

做技术科普和产品演示视频时，最卡人的往往不是写不出代码，而是**不知道「那种高级的动效到底该怎么跟 AI 描述」**。让 AI 自由发挥，十次有九次会给你吐出匀速平移、生硬淡入的 PPT。

真正让画面有质感的，是回撤蓄力、过冲刹停、景深剥离、机械快门咬合这些具体的镜头语言。所以我把这套动效体系拆成了 **5 大模块、36 套纯代码配方和 6 套配色主题**，做成打开浏览器就能实时预览、点一下就能复制提示词的画廊，再补上一个零前端依赖的确定性 60fps 渲染器，让任何人都能用自然语言当自己的动效导演。

## 安装

专为 Claude Code、Codex 及支持 Agent Skills 的 AI 编程工具调校。

**方式一：直接把仓库交给你正在用的 AI**

```text
帮我安装这个 Skill：shutter-motion/shutter
```

**方式二：使用 `skills` CLI 一行安装**

```bash
npx skills add shutter-motion/shutter
```

**方式三：手动克隆并建立软链**

```bash
git clone git@github.com:shutter-motion/shutter.git
cd shutter
ln -s "$(pwd)" ~/.claude/skills/shutter   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/shutter    # Codex
```

**渲染视频 CLI（可选，将生成的 HTML 导出为 60fps / 4K MP4 或 PNG 静帧）**

```bash
npx shutter-motion render --html ./scene.html --out ./out.mp4 --fps 60 --duration 10
```

## 怎么用

直接描述你想要的画面，不需要记复杂命令。

| 你对 AI 说 | 会发生什么 |
| --- | --- |
| `用 shutter 帮我做一段 15 秒的开源项目发布开场，主题用羊绒米白×克莱因蓝` | Agent 按文案语义自动从 5 大模块挑镜头，生成可渲染的 `scene.html` |
| `用 [3-02 机械里程滚数翻牌] 和 [3-04 谐波弹簧柱阵] 展示这组性能跑分数据` | 按你指定的模板编号精准复现动效节奏，替换成你的真实数据 |
| `把 [2-02 六叶机械快门光圈] 作为第 1 幕和第 2 幕之间的转场` | 只改转场镜头，保留前后时长和配色不变 |
| `帮我把这个 scene.html 渲染成 4K60 MP4，并混入 master_mix.wav` | 调用 `shutter-motion` 确定性渲染器输出 `3840×2160` 60fps BT.709 成片 |

不想装 Skill？直接打开 [`index.html`](./index.html)（或仓库开启 GitHub Pages 后的在线画廊），挑中任意模板后点「复制提示词」粘贴进任意 AI 对话即可。

## 36 套镜头库（5 大模块 × 6 套主题）

| 模块 | 数量 | 代表镜头 |
| --- | --- | --- |
| **01 空间与运镜** (`1-01`–`1-06`) | 6 套 | Z 轴三层景深剥离、CSS3D 环形卡片转台、视差推拉景深窗、Orb Rail 光轨折线巡航、3D 透视翻转卡、光学焦点呼吸缩放 |
| **02 转场与衔接** (`2-01`–`2-06`) | 6 套 | 18° 光学斜刀擦除、六叶机械快门光圈、光梭破框接力、灵动状态胶囊展开、双屏遮罩擦除、脉冲涟漪扩散切场 |
| **03 数字与图表** (`3-01`–`3-08`) | 8 套 | 96% 双波液面灌满、机械里程滚数翻牌、脉冲圆环进度仪表、谐波弹簧柱阵、贝塞尔生长曲线、雷达扫描脉冲盘、模拟指针仪表盘、弹性对比双柱卡 |
| **04 语义与结构** (`4-01`–`4-08`) | 8 套 | 四节点因果拓扑脉冲、3×3 鼓点累格矩阵、Bento 模块分裂聚焦、优劣对比交互滑杆、三步进度链条、层级架构脉冲树、闭环星轨流程圈、舞台聚光灯焦点扫掠 |
| **05 文字与标题** (`5-01`–`5-08`) | 8 套 | 蓄力重锤落字与扫光、香槟金 110° 斜向扫光标题、字形镂空流光扫描、气口毛玻璃胶囊字幕、逐字遮罩弹性上浮、终端打字机与呼吸光标、重点金句荧光划线、物理弹性徽章弹跳 |

**内置 6 套视觉主题（通过 `data-theme` 一键切换）**：`obsidian-champagne`（黑曜香槟）、`cashmere-klein`（羊绒米白 × 克莱因蓝）、`neon-cyber`（霓虹青粉）、`signal-orange`（工业机能橙）、`glacier-silver`（冰川钛蓝）、`emerald-jade`（翡翠黑金）。

## 你会拿到什么

| 产出 | 说明 |
| --- | --- |
| **成品 MP4** | `1920×1080` 或原生 `3840×2160`，60fps，H.264 BT.709，支持 `--audio` 混入 AAC 音轨 |
| **单文件 HTML 源码** | 零第三方 JS 依赖，浏览器打开即可预览，任何文案、字号、配色和时长随时可改 |
| **关键帧 PNG 静帧** | `--stills` / `--stills-named` 秒出无损 PNG，方便渲染长片前做逐幕视觉质检 |
| **交互式模板画廊** | 根目录 `index.html`，支持模块筛选、6 主题实时换肤与一键复制模板提示词 |

## 渲染原理与虚拟时间轴协议

传统网页录屏依赖 `requestAnimationFrame`，机器一卡就掉帧、音画漂移。Shutter 的 CLI（`cli/render.mjs`）反其道而行：

1. 启动本地临时静态服务并拉起 Headless Chrome（CDP）。
2. 默认注入 **Determinism Guard**，禁用渲染期的 `Math.random()`、`Date.now()` 和 `requestAnimationFrame()`。
3. 逐帧调用页面的 `window.__SHUTTER_RENDER_FRAME__(frameIndex)`，截屏后通过 `image2pipe` 零落盘直连 FFmpeg 编码。

只要你的 HTML 暴露下面 3 行钩子，就能保证在任何机器上渲染出逐帧完全一致的视频：

```js
window.__SHUTTER_TOTAL_FRAMES__ = 600; // 10s @ 60fps
window.__SHUTTER_READY__ = document.fonts ? document.fonts.ready : Promise.resolve();
window.__SHUTTER_RENDER_FRAME__ = (frameIndex) => {
  const t = frameIndex / 60;
  // 所有 CSS3D / SVG / DOM 状态严格由 t 计算得出
};
```

<details>
<summary><b>展开查看 CLI 完整命令与参数速查</b></summary>

```bash
# 全局安装后可直接使用短命令 shutter
npm install -g shutter-motion

# 1080p60 常规渲染
shutter render --html ./scene.html --out ./out_1080p60.mp4 --fps 60 --duration 10

# 原生 4K60 + 音轨混流
shutter render --html ./scene.html --out ./out_4k60.mp4 --width 3840 --height 2160 --fps 60 --crf 15 --audio ./master_mix.wav

# 仅抓取关键帧 PNG 做视觉质检
shutter render --html ./scene.html --stills 0,120,300 --stills-dir ./stills
```

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| `--html <file>` | 本地 HTML 入口文件（自动启动临时静态服务器） | — |
| `--url <url>` | 目标页面 URL（与 `--html` 二选一） | — |
| `--out <file.mp4>` | 输出 MP4 路径（不传则仅导出静帧） | — |
| `--width` / `--height` | 渲染分辨率宽高 | `1920` / `1080` |
| `--fps <n>` | 帧率 | `60` |
| `--frames <n>` / `--duration <sec>` | 精确帧数或渲染秒数 | 自动探测 `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | 混流音轨（自动尾部补静音，AAC 192k） | — |
| `--crf <n>` / `--preset <name>` | H.264 画质系数与编码预设 | `16` / `medium` |
| `--stills <f1,f2>` / `--stills-named <k:f>` | 导出指定帧或命名 PNG 静帧 | — |
| `--chrome <path>` | 手动指定 Chrome / Chromium 路径（或设置 `CHROME_PATH`） | 自动探测 |

</details>

## 环境要求与仓库结构

- **Node.js `>= 22`**（原生 `WebSocket` 与 `fetch` 支持）
- **Google Chrome / Chromium**（Headless CDP 截帧）
- **FFmpeg**（H.264 BT.709 编码与音轨混流）

```text
shutter/
├── SKILL.md                    # Agent Skill 入口与 36 套模板索引
├── index.html                  # 交互式 36 模板画廊（单文件零依赖）
├── cli/
│   └── render.mjs              # Headless Chrome CDP -> FFmpeg 确定性渲染器
├── assets/
│   └── preview.jpg             # README 6 镜头预览图
├── .github/workflows/
│   └── pages.yml               # GitHub Pages 自动部署工作流
├── CHANGELOG.md                # 版本发布日志
└── package.json                # npm 包配置（shutter-motion）
```

## License & Author

基于 [MIT License](./LICENSE) 开源 · 由 **Bruce玩AI (`@yort-feng`)** 创作与维护。
