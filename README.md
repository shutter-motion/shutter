<div align="center">

<img src="./assets/brand/shutter-icon.svg" alt="Shutter · 36" width="76" height="76" />

# Shutter · 36

**告别 AI 动效 PPT 味 — 面向 Claude Code、Antigravity、WorkBuddy、Codex 等 AI 工具的纯代码物理动效模板库与 Agent Skill**

**中文** | [English](./README.en.md)

[▶ 打开在线画廊](https://shutter-motion.github.io/shutter/) · [Agent Skill 规范](./SKILL.md) · [素材授权清单](./assets/CREDITS.md) · [更新日志](./CHANGELOG.md) · [MIT License](./LICENSE)

<br />

<sub>一行命令安装为 Agent Skill（支持 Claude Code / Codex / Antigravity / WorkBuddy）：</sub>

```bash
npx skills add shutter-motion/shutter
```

</div>

<br />

## 实时预览：5 大模块 · 36 套模板 · 6 套解耦主题

<table>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-01-space.gif" alt="01 空间与运镜" width="100%" /></a><br />
      <b>01 空间与运镜 · 6 套</b>（<code>1-01</code>–<code>1-06</code>）<br />
      <sub>Z 轴三层景深剥离 · CSS3D 环形卡片转台 · 视差推拉景深窗 · 光轨折线巡航 · 3D 透视翻转卡 · 光学焦点呼吸缩放</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-02-transitions.gif" alt="02 转场与衔接" width="100%" /></a><br />
      <b>02 转场与衔接 · 6 套</b>（<code>2-01</code>–<code>2-06</code>）<br />
      <sub>18° 光学斜刀擦除 · 六叶机械快门光圈 · 光梭破框接力 · 灵动状态胶囊展开 · 双屏遮罩擦除换面 · 脉冲涟漪扩散切场</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-03-data.gif" alt="03 数字与图表" width="100%" /></a><br />
      <b>03 数字与图表 · 8 套</b>（<code>3-01</code>–<code>3-08</code>）<br />
      <sub>96% 双波液面灌满 · 机械里程滚数翻牌 · 脉冲圆环进度仪表 · 谐波弹簧柱阵 · 贝塞尔生长曲线 · 雷达扫描脉冲盘 · 模拟指针仪表盘 · 弹性对比双柱卡</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-04-structure.gif" alt="04 语义与结构" width="100%" /></a><br />
      <b>04 语义与结构 · 8 套</b>（<code>4-01</code>–<code>4-08</code>）<br />
      <sub>四节点因果拓扑脉冲 · 3×3 鼓点累格矩阵 · Bento 模块分裂聚焦 · 优劣对比交互滑杆 · 三步进度链条点亮 · 层级架构脉冲树 · 闭环星轨流程圈 · 舞台聚光灯焦点扫掠</sub>
    </td>
  </tr>
  <tr>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-05-typography.gif" alt="05 文字与标题" width="100%" /></a><br />
      <b>05 文字与标题 · 8 套</b>（<code>5-01</code>–<code>5-08</code>）<br />
      <sub>蓄力重锤落字与扫光 · 古铜斜向扫光标题 · 字形镂空流光扫描 · 气口毛玻璃胶囊字幕 · 逐字遮罩弹性上浮 · 终端打字机与呼吸光标 · 重点金句荧光划线 · 物理弹性徽章弹跳</sub>
    </td>
    <td width="50%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/v2-06-themes.gif" alt="6 套视觉主题一键切换" width="100%" /></a><br />
      <b>6 套预设主题 · 动作与配色彻底解耦</b><br />
      <sub>默认旗舰 <code>ivory-bronze</code> 象牙古铜 · <code>obsidian-champagne</code> 黑曜香槟 · <code>cashmere-klein</code> 羊绒克莱因 · <code>neon-cyber</code> 赛博霓虹 · <code>signal-orange</code> 工业机能橙 · <code>glacier-silver</code> 冰川钛蓝</sub>
    </td>
  </tr>
</table>

<p align="center">
  <b><a href="https://shutter-motion.github.io/shutter/">▶ 打开在线画廊：实时预览 36 套动效 · 一键切换 6 套主题 · 调参并复制代码 / AI 指令</a></b>
</p>

## 快速开始

### 方式一：打开在线画廊（免安装）

直接访问 [在线画廊](https://shutter-motion.github.io/shutter/)（或本地双击 `index.html`），挑好模块、主题和弹簧参数后，点「一键复制纯净代码」或「复制 Skill 指令」粘贴给任意 AI 工具即可。

### 方式二：安装为 Agent Skill

```bash
npx skills add shutter-motion/shutter
```

或使用 HTTPS 克隆并建立软链（支持 Claude Code / Codex / Antigravity / Cursor 等）：

```bash
git clone https://github.com/shutter-motion/shutter.git
cd shutter
mkdir -p ~/.agents/skills ~/.claude/skills ~/.codex/skills
ln -s "$(pwd)" ~/.agents/skills/shutter   # Antigravity / Cursor / 通用 Agent Skills
ln -s "$(pwd)" ~/.claude/skills/shutter   # Claude Code
ln -s "$(pwd)" ~/.codex/skills/shutter    # Codex
```

### 方式三：免安装直取单文件模板（网页版 AI / WorkBuddy / 浏览器直开）

无需安装任何命令行工具——直接打开仓库 [`templates/`](./templates/) 目录，里面已导出全部 **36 个零依赖单文件 HTML**（`1-01` ～ `5-08`）：
- 双击任意 `.html` 即可在浏览器 60fps 独立运行；
- 把单个模板文件直接拖进 **WorkBuddy、Claude、ChatGPT、Gemini** 等任意对话窗口，说一句「按这个模板的物理节奏改成我的文案/数据」，AI 就能零偏差套用。

### 自然语言调用示例

| 你对 AI 说 | 输出效果 |
| --- | --- |
| `用 Shutter 的 ivory-bronze 象牙古铜主题，帮我做一段 15 秒的产品发布开场` | AI 按文案节奏从 5 大模块组合模板，输出单文件 60fps HTML |
| `用 [3-02 机械里程滚数翻牌] 和 [3-04 谐波弹簧柱阵] 展示这组性能跑分数据` | 精准复现物理过冲与错峰节拍，替换为你的真实指标 |
| `把 [2-02 六叶机械快门光圈] 用在两张实拍图的转场里，并套用象牙墨黑双色调` | 直接复用全画幅 6 叶机械快门与 SVG 双色调颗粒滤镜配方 |

## 6 套内置主题

通过 `html[data-theme="..."]` 一键切换，动效结构零修改：

<table>
  <tr>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/ivory-bronze.svg" alt="01 象牙古铜 ivory-bronze" width="100%" /></a><br />
      <b>01 象牙古铜（默认）</b><br />
      <code>ivory-bronze</code> · <sub>象牙纸 × 墨黑 × 古铜，画册编辑质感</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/obsidian-champagne.svg" alt="02 黑曜石香槟 obsidian-champagne" width="100%" /></a><br />
      <b>02 黑曜石香槟</b><br />
      <code>obsidian-champagne</code> · <sub>深墨底 × 香槟钛金，旗舰发布会</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/cashmere-klein.svg" alt="03 羊绒克莱因 cashmere-klein" width="100%" /></a><br />
      <b>03 羊绒克莱因</b><br />
      <code>cashmere-klein</code> · <sub>暖米白 × 克莱因蓝，理性设计感</sub>
    </td>
  </tr>
  <tr>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/neon-cyber.svg" alt="04 赛博霓虹 neon-cyber" width="100%" /></a><br />
      <b>04 赛博霓虹</b><br />
      <code>neon-cyber</code> · <sub>深紫暗场 × 青粉霓虹，极客科技感</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/signal-orange.svg" alt="05 工业机能橙 signal-orange" width="100%" /></a><br />
      <b>05 工业机能橙</b><br />
      <code>signal-orange</code> · <sub>暗钛灰 × 信号橙，硬核工程仪表</sub>
    </td>
    <td width="33.3%" valign="top">
      <a href="https://shutter-motion.github.io/shutter/"><img src="./assets/themes/glacier-silver.svg" alt="06 冰川钛蓝 glacier-silver" width="100%" /></a><br />
      <b>06 冰川钛蓝</b><br />
      <code>glacier-silver</code> · <sub>冷暗底 × 冰川蓝与暖铂金，遥测质感</sub>
    </td>
  </tr>
</table>

## 为什么做 Shutter

用 AI 做产品演示和科普动效时，真正卡人的往往不是 AI 写不出代码，而是**很难把「有质感的动效」准确描述给 AI**。如果只说「加点高级动画」，十次有九次会得到匀速平移、整块淡入的 PPT 味画面。

Shutter 把整套影视级纯代码动效拆成了**AI 能直接读懂和复用的标准配方**：

- **它不是需要 `import` 的前端组件库**——零第三方依赖、无需打包构建，单文件 HTML 拖进浏览器就能 60fps 运行。
- **它不是抽卡式 AI 视频生成模型**——每一帧都由确定性时间函数 `renderAt(t)` 纯代码绘制，文字锐利、数据精确，改一句文案或换一套配色不用重新生成。

## 底层动效法则

所有 36 套模板都建立在同一套物理与视觉纪律之上：

| 法则 | 核心机制 | 解决的问题 |
| --- | --- | --- |
| **01 · 分量感** | 反向回撤蓄力 → 爆发 → `1.25×` 过冲 → 阻尼急刹微颤 | 消除 `linear` 匀速漂移的塑料感 |
| **02 · 呼吸感** | 组内元素按 `40ms` 错峰级联入场 | 打破所有模块同时弹出、整块糊脸的僵硬感 |
| **03 · 连贯感** | 光轨引导、18° 斜刀、六叶机械快门与共享元素变形 | 避免生硬跳切导致的观众视线断流 |
| **视觉解耦** | 动作逻辑与 CSS 变量色板彻底分离；实拍/静物转场统一走 SVG 双色调 + 3% 颗粒滤镜 | 改一行 `data-theme` 即可全套换肤，画面风格始终一体 |

## 仓库交付物

仓库只包含三样开箱即用的核心内容：

1. **36 套独立纯代码模板（[`templates/`](./templates/)）与 AI 指令**：覆盖 5 大导演镜头模块，每套均为零依赖单文件 HTML，双击即跑，内含完整物理弹簧公式与 `renderAt(t)` 确定性时间轴。
2. **单文件交互画廊 [`index.html`](./index.html)**：零依赖浏览器画廊，支持按模块筛选、6 套主题实时换肤、悬停重播，点击任意卡片可打开**物理调参抽屉**（实时调节过冲强度 / 错峰间隔 / 倍速）并一键复制纯净独立代码或 Agent Skill 指令。
3. **Agent Skill [`SKILL.md`](./SKILL.md)**：面向各类 AI 编程工具的完整目录索引、6 套主题色板规范、双色调图片滤镜配方与确定性时间轴编写准则。

## 仓库结构

```text
shutter/
├── SKILL.md                    # Agent Skill 规范、36 套模板索引与主题/调色准则
├── index.html                  # 交互式 36 模板单文件在线画廊（含调参抽屉与一键复制）
├── templates/                  # 36 个零依赖可独立运行的单文件 HTML 模板（1-01 ~ 5-08）
├── scripts/                    # 独立模板构建与自动化活性校验脚本（build / verify）
├── assets/
│   ├── brand/                  # 组织头像、项目图标 / Favicon 与社交预览图（SVG + PNG）
│   ├── themes/                 # 6 套内置主题的纯矢量卡片预览（SVG）
│   ├── editorial_media/        # 02 转场模块示范用静物/材质/建筑 WebP 图片（统一双色调）
│   ├── CREDITS.md              # 示范图片素材的来源与授权登记表
│   └── v2-01-space.gif ~ v2-06-themes.gif
├── .github/workflows/
│   └── pages.yml               # GitHub Pages 自动校验与部署工作流
├── CHANGELOG.md                # 版本发布日志
├── package.json                # 包元数据配置
└── LICENSE                     # MIT 开源协议
```

## License & Author

基于 [MIT License](./LICENSE) 开源 · 由 **Bruce玩AI (`@yort-feng`)** 创作与维护。
