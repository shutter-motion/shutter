<div align="center">

# Shutter

**面向 Claude Code、Codex 与 AI 编程助手的纯代码 CSS3D / SVG 动效 Skill**

**中文** | [English](./README.en.md)

[▶ 在线画廊](https://shutter-motion.github.io/shutter/) · [Agent Skill 规范](./SKILL.md) · [更新日志](./CHANGELOG.md) · [MIT License](./LICENSE)

</div>

<br />

## 实时预览：5 大模块 · 36 套镜头 · 6 套主题

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-01-space.gif" alt="01 空间与运镜" width="100%" /></a><br />
      <b>01 空间与运镜 · 6 套</b>（<code>1-01</code>–<code>1-06</code>）<br />
      <sub>Z 轴三层景深剥离 · CSS3D 环形卡片转台 · 视差推拉景深窗 · Orb Rail 光轨巡航 · 3D 透视翻转卡 · 光学焦点呼吸缩放</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-02-transitions.gif" alt="02 转场与衔接" width="100%" /></a><br />
      <b>02 转场与衔接 · 6 套</b>（<code>2-01</code>–<code>2-06</code>）<br />
      <sub>18° 光学斜刀擦除 · 六叶机械快门光圈 · 光梭破框接力 · 灵动状态胶囊展开 · 双屏遮罩擦除 · 脉冲涟漪扩散切场</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-03-data.gif" alt="03 数字与图表" width="100%" /></a><br />
      <b>03 数字与图表 · 8 套</b>（<code>3-01</code>–<code>3-08</code>）<br />
      <sub>96% 双波液面灌满 · 机械里程滚数翻牌 · 脉冲圆环进度仪表 · 谐波弹簧柱阵 · 贝塞尔生长曲线 · 雷达扫描盘 · 指针仪表 · 对比双柱</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-04-structure.gif" alt="04 语义与结构" width="100%" /></a><br />
      <b>04 语义与结构 · 8 套</b>（<code>4-01</code>–<code>4-08</code>）<br />
      <sub>四节点因果拓扑脉冲 · 3×3 鼓点累格矩阵 · Bento 模块分裂聚焦 · Before/After 交互滑杆 · 三步进度链 · 层级脉冲树 · 闭环星轨 · 舞台聚光灯</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-05-typography.gif" alt="05 文字与标题" width="100%" /></a><br />
      <b>05 文字与标题 · 8 套</b>（<code>5-01</code>–<code>5-08</code>）<br />
      <sub>蓄力重锤落字 · 香槟金 110° 扫光 · 字形镂空流光 · 气口毛玻璃字幕 · 逐字遮罩上浮 · 终端打字机 · 金句荧光划线 · 弹性 3D 徽章</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-06-themes.gif" alt="6 套视觉主题一键切换" width="100%" /></a><br />
      <b>6 套旗舰主题 · 动作与配色彻底解耦</b><br />
      <sub><code>obsidian-champagne</code> 黑曜香槟 · <code>cashmere-klein</code> 羊绒米白×克莱因蓝 · <code>neon-cyber</code> 霓虹青粉 · <code>signal-orange</code> 机能橙 · <code>glacier-silver</code> 冰川钛蓝 · <code>emerald-jade</code> 翡翠黑金</sub>
    </td>
  </tr>
</table>

<p align="center">
  <b><a href="https://shutter-motion.github.io/shutter/">▶ 打开在线画廊，实时切换 6 套主题并一键复制全部 36 套模板提示词</a></b>
</p>

## 它能做什么

对 Claude Code、Codex 或任意支持 Agent Skills 的 AI 工具说一句：*「用 Shutter 帮我做一段 15 秒的产品发布动效」*。

Agent 会自动从 **36 套调校好的纯代码 CSS3D / SVG 镜头配方** 中按语义配镜、套用你指定的配色主题、写出单文件 HTML 虚拟时间轴场景，并直接帮你渲染出 1080p60 或原生 4K60 的 BT.709 MP4 成片。

**它不是 AI 视频生成模型。** 每一帧都是由纯代码画出来的——文字永远锐利、数据精确到个位数、改一句文案或换一套配色不用重新抽卡，也不需要装 After Effects 或拉起一套 React 打包工程。

## 为什么做它

做技术科普和产品演示视频时，最卡人的往往不是写不出代码，而是**不知道「那种高级的动效到底该怎么跟 AI 描述」**。让 AI 自由发挥，十次有九次会给你吐出匀速平移、生硬淡入的 PPT。

真正让画面有质感的，是回撤蓄力、过冲刹停、景深剥离、机械快门咬合这些具体的镜头语言。所以我把这套动效体系拆成了 **5 大模块、36 套纯代码配方和 6 套配色主题**，做成打开浏览器就能实时预览、点一下就能复制提示词的画廊，再打包成 Agent Skill，让任何人都能用自然语言当自己的动效导演。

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

## 怎么用

直接描述你想要的画面，不需要记任何命令。

| 你对 AI 说 | 会发生什么 |
| --- | --- |
| `用 shutter 帮我做一段 15 秒的开源项目发布开场，主题用羊绒米白×克莱因蓝` | Agent 按文案语义自动从 5 大模块挑镜头，写好源码并直接出片 |
| `用 [3-02 机械里程滚数翻牌] 和 [3-04 谐波弹簧柱阵] 展示这组性能跑分数据` | 按你指定的模板编号精准复现动效节奏，替换成你的真实数据 |
| `把 [2-02 六叶机械快门光圈] 作为第 1 幕和第 2 幕之间的转场` | 只改转场镜头，保留前后时长和配色不变 |
| `把成片导出成 4K60 MP4，并混入我的配音 master_mix.wav` | Agent 自动调用内置确定性渲染管线输出 `3840×2160` 60fps 成片 |

不想装 Skill？直接打开[在线画廊](https://shutter-motion.github.io/shutter/)，挑中任意模板后点「复制提示词」粘贴进任意 AI 对话即可。

## 你会拿到什么

| 产出 | 说明 |
| --- | --- |
| **成品 MP4** | `1920×1080` 或原生 `3840×2160`，60fps，H.264 BT.709，支持音轨混流 |
| **单文件 HTML 源码** | 零第三方 JS 依赖，浏览器打开即可预览，任何文案、字号、配色和时长随时可改 |
| **关键帧 PNG 静帧** | 渲染长片前自动抓关键帧做逐幕视觉质检，确认无遮挡、无溢出再出全片 |
| **交互式在线画廊** | 支持模块筛选、6 套主题实时换肤与一键复制模板提示词 |

## 为什么不掉帧

传统网页录屏依赖 `requestAnimationFrame`，机器一卡就掉帧、音画漂移。Shutter 内置的确定性渲染管线（`cli/render.mjs`）由 Agent 自动驱动：

1. 启动本地临时静态服务并拉起 Headless Chrome（CDP）。
2. 默认注入 **Determinism Guard**，禁用渲染期的 `Math.random()`、`Date.now()` 和 `requestAnimationFrame()`。
3. 逐帧步进 `window.__SHUTTER_RENDER_FRAME__(frameIndex)`，通过 `image2pipe` 零落盘直连 FFmpeg 编码为 BT.709 MP4。

## 环境要求与仓库结构

- **Node.js `>= 22`**（原生 `WebSocket` 与 `fetch` 支持）
- **Google Chrome / Chromium**（Headless CDP 逐帧截屏）
- **FFmpeg**（H.264 BT.709 编码与音轨混流）

```text
shutter/
├── SKILL.md                    # Agent Skill 入口与 36 套模板索引
├── index.html                  # 交互式 36 模板画廊（单文件零依赖）
├── cli/
│   └── render.mjs              # Agent 内置调用的确定性渲染管线
├── assets/
│   ├── v2-01-space.gif           # 01 空间与运镜动图
│   ├── v2-02-transitions.gif     # 02 转场与衔接动图
│   ├── v2-03-data.gif            # 03 数字与图表彰显动图
│   ├── v2-04-structure.gif       # 04 语义与结构动图
│   ├── v2-05-typography.gif      # 05 文字与标题动图
│   └── v2-06-themes.gif          # 6 套主题实时换肤动图
├── .github/workflows/
│   └── pages.yml               # GitHub Pages 自动部署工作流
├── CHANGELOG.md                # 版本发布日志
└── package.json                # npm 包配置（shutter-motion）
```

## License & Author

基于 [MIT License](./LICENSE) 开源 · 由 **Bruce玩AI (`@yort-feng`)** 创作与维护。
