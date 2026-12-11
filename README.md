<div align="center">

# SHUTTER · 36

**纯代码 CSS3D / SVG 动效模板库 · 确定性 60fps / 4K 渲染引擎 · AI Agent Skill**

*零前端框架依赖 · 帧级确定性不丢帧 · 一键装进 AI 编程助手*

[English](./README.en.md) · [在线模板画廊（index.html）](./index.html) · [Agent Skill 规范](./SKILL.md) · [MIT License](./LICENSE)

</div>

---

## 为什么做 Shutter？

写技术科普、产品发布会、AI 工具演示视频时，动效制作长期卡在三个痛点里：

- **AE / 剪辑软件太重**：改一个数字、换一套配色就要重新进工程渲染，AI 无法直接生成和批量修改。
- **传统网页录屏不可靠**：依赖 `requestAnimationFrame` 和本机性能，一复杂就掉帧、音画漂移、分辨率锁死在屏幕大小。
- **前端视频框架链路太长**：为了做一段 15 秒的卡片动效，要拉起整套 React / Webpack / 依赖树。

**Shutter 的解法很简单**：把动效还原成**单文件纯 HTML + CSS3D + SVG**，配合一套严格锁死时间的 **Headless Chrome CDP → FFmpeg 确定性渲染管线**，再封装成 AI 可直接调用的 **Agent Skill**。

| 维度 | Shutter (`shutter-motion`) | 传统录屏 | Remotion / 前端视频框架 | After Effects |
| --- | --- | --- | --- | --- |
| 运行依赖 | 零前端依赖（单文件 HTML） | 浏览器 + 录屏软件 | React + 打包工具链 | 商业软件 + 插件生态 |
| 帧率与精度 | 确定性 60fps，绝不掉帧 | 受本机性能波动 | 确定性渲染 | 关键帧渲染 |
| 4K 导出 | 原生 `3840×2160` 矢量无损 | 受限于显示器分辨率 | 支持 | 支持 |
| AI 直接生成 | 原生 `SKILL.md`，36 套模板开箱即用 | 难以控制时序 | 需要维护组件工程 | 无法直接生成工程 |
| 色彩空间 | 强制 BT.709 广播级标准 | 易偏色/发灰 | 可配置 | 专业级 |

---

## 工作流架构

```text
  AI Agent (SKILL.md) / 手写代码
               │
               ▼
   单文件 HTML (CSS3D / SVG + 虚拟时间轴 __SHUTTER_RENDER_FRAME__)
               │
               ▼
   shutter-motion CLI (内置临时静态服务 + Determinism Guard)
               │  └─ 禁用 Math.random / Date.now / requestAnimationFrame
               ▼
   Headless Chrome CDP (逐帧步进 + 精准截屏)
               │  └─ image2pipe 零落盘直连管道
               ▼
   FFmpeg (libx264 · BT.709 · CRF 15~16 · AAC 音轨混流)
               │
               ▼
   1080p60 / 4K60 广播级 MP4  +  关键帧 PNG 质检静帧
```

---

## 30 秒快速开始

### 1. 预览 36 套动效模板与 6 套视觉主题

- **在线画廊**：在仓库开启 GitHub Pages 后直接访问（推送 `main` 分支即通过 `.github/workflows/pages.yml` 自动部署）。
- **本地预览**：克隆仓库后直接用浏览器打开根目录的 `index.html`，支持实时切换 6 套配色、按 5 大模块筛选，以及一键复制可直接喂给 AI 的模板提示词。

### 2. 一键安装为 AI Agent Skill

```bash
npx skills add shutter-motion/shutter
```

安装后，直接对你的 AI 编程助手说：

> 使用 `shutter` Skill，基于模板 `[3-02 机械里程滚数翻牌]` 和主题 `cashmere-klein`，帮我生成一个 10 秒 1080p60 的纯代码 HTML 场景。

### 3. 用 CLI 渲染 1080p60 / 4K60 视频

前置环境：Node.js `>= 22`、本机已安装 Google Chrome / Chromium 与 `ffmpeg`。

```bash
# 方式 A：免安装直接运行（推荐）
npx shutter-motion render \
  --html ./scene.html \
  --out ./out_1080p60.mp4 \
  --width 1920 --height 1080 --fps 60 --duration 10

# 方式 B：全局安装后使用短命令 shutter
npm install -g shutter-motion

# 渲染原生 4K60 并混入成品音轨
shutter render \
  --html ./scene.html \
  --out ./out_4k60.mp4 \
  --width 3840 --height 2160 --fps 60 --duration 10 \
  --crf 15 --audio ./master_mix.wav

# 仅导出指定帧的 PNG 静帧做视觉质检（不编码视频，秒出）
shutter render \
  --html ./scene.html \
  --stills 0,120,300 --stills-dir ./stills
```

---

## 6 套旗舰视觉主题

所有模板均通过 CSS 变量与 `data-theme` 驱动，支持一键全局换肤：

| 编号 | Theme ID | 主题名称 | 主色 Accent | 底色 Background | 适用风格 |
| --- | --- | --- | --- | --- | --- |
| `01` | `obsidian-champagne` | 香槟钛金 | `#E69D6C` | `#0b0d13` | 旗舰发布会、高端科技暗色 |
| `02` | `cashmere-klein` | 羊绒米白 × 克莱因蓝 | `#1D4ED8` | `#F5F2EB` | 杂志社论、高辨识度浅色 |
| `03` | `neon-cyber` | 霓虹青粉 | `#22D3EE` | `#0b0817` | 赛博高对比、AI 与潮流科技 |
| `04` | `signal-orange` | 工业机能橙 | `#FF5A1F` | `#0b0d11` | 硬件评测、工业精密仪表 |
| `05` | `glacier-silver` | 冰川钛蓝 | `#38BDF8` | `#0b0d11` | 冷静极客、云原生与架构 |
| `06` | `emerald-jade` | 翡翠黑金 | `#10B981` | `#0b0d11` | 金融数据、增长与性能对比 |

---

## 36 套纯代码动效模板目录（5 大模块）

### 01 空间与运镜（6 套）
| 编号 | 模板名称 | 动效机制 |
| --- | --- | --- |
| `1-01` | Z 轴三层景深剥离 | 单张 UI 卡沿 `Z=0 / +42 / +84px` 等距弹性剥离，脱离二维平面 |
| `1-02` | CSS3D 环形卡片转台 | 三张玻璃微缩卡以 `rotateY(0° / ±52°)` 间歇步进弹性轮转切换焦点 |
| `1-03` | 视差推拉景深窗 | 前景浮窗与背景图层按 `1:2.2` 视差速度反向平移，营造电影镜头横移感 |
| `1-04` | 光轨折线巡航 (Orb Rail) | Port-to-Port 45° 倒角电路轨道配合慢呼吸快门球与柔性曲线彗尾 |
| `1-05` | 3D 透视翻转卡 | 双面透视卡片以 180° 弹簧过冲翻转，平滑切换指标正面与代码背面 |
| `1-06` | 光学焦点呼吸缩放 | 取景框四角对焦标随物理脉冲锁定中心主体，模拟电影定焦镜头呼吸感 |

### 02 转场与衔接（6 套）
| 编号 | 模板名称 | 动效机制 |
| --- | --- | --- |
| `2-01` | 18° 光学斜刀擦除 | 锋利 18° 发光斜刀横扫屏幕，以 `clip-path` 同步切出下一幕主题 |
| `2-02` | 六叶机械快门光圈 | 6 片 SVG 几何快门叶片向圆心瞬间咬合，再以物理过冲弹性弹开 |
| `2-03` | 光梭破框接力 | 高速光梭从前序卡片爆射穿出并撞击目标框体，触发弹性受击回弹 |
| `2-04` | 灵动状态胶囊展开 | 真圆润 `border-radius: 999px` 胶囊先微缩蓄力再弹性展开，联动实时声波 |
| `2-05` | 双屏遮罩擦除换面 | 左右对开或单向高光分割线顺滑推进，双版本画面无闪白无缝对比 |
| `2-06` | 脉冲涟漪扩散切场 | 双层同心光波从焦点爆发扩散，带出新卡片状态并平滑消散能量余波 |

<details>
<summary><b>展开查看 03 数字与图表（8 套）、04 语义与结构（8 套）、05 文字与标题（8 套）</b></summary>

### 03 数字与图表（8 套）
| 编号 | 模板名称 | 动效机制 |
| --- | --- | --- |
| `3-01` | 96% 双波液面灌满 | 镂空巨型数字内部注入双相位正弦液体波浪，随百分比丝滑灌满 |
| `3-02` | 机械里程滚数翻牌 | 五位机械数字条按错峰延迟高速滚动，终点带紧致过冲刹停 |
| `3-03` | 脉冲圆环进度仪表 | 高对比 SVG 进度环按物理过冲冲线并随节拍呼吸脉冲，居中数字同步读数 |
| `3-04` | 谐波弹簧柱阵 | 8 根圆柱按钢琴键错峰过冲弹起并持续踩点律动，峰值柱体带辉光高亮 |
| `3-05` | 贝塞尔生长曲线 | 平滑趋势折线沿 `stroke-dashoffset` 生长，终点高亮光珠实时锚定峰值 |
| `3-06` | 雷达扫描脉冲盘 | 同心坐标网格配合 360° 扫描光束与目标回波点，适合多维能力评估 |
| `3-07` | 模拟指针仪表盘 | 180° 半圆刻度盘配合带惯性回弹的物理指针，直观呈现算力与帧率峰值 |
| `3-08` | 弹性对比双柱卡 | 旧方案与新方案双柱错峰弹性拔起，强化倍数级性能提升的视觉反差 |

### 04 语义与结构（8 套）
| 编号 | 模板名称 | 动效机制 |
| --- | --- | --- |
| `4-01` | 四节点因果拓扑脉冲 | 三次贝塞尔架构连线逐级绘制并传导高亮光点，一眼讲透复杂链路 |
| `4-02` | 3×3 鼓点累格矩阵 | 按螺旋鼓点依次点亮九宫格并最终锁定中央 CORE 焦点框 |
| `4-03` | Bento 模块分裂聚焦 | 非对称 Bento 宫格逐块错峰弹性入场，自动高亮当前讲述的核心面板 |
| `4-04` | 优劣对比交互滑杆 | Before / After 双态视图通过发光中线拉杆实时拉锯对比 |
| `4-05` | 三步进度链条点亮 | 三段式工作流节点随连接线逐级点亮并触发弹跳确认，适合教程拆解 |
| `4-06` | 层级架构脉冲树 | 根节点向双分支子节点逐级传导能量脉冲，清晰呈现父子架构映射 |
| `4-07` | 闭环星轨流程圈 | 三段虚线轨道携发光卫星球匀速公转，表达持续迭代与闭环反馈 |
| `4-08` | 舞台聚光灯焦点扫掠 | 柔和径向聚光灯沿三枚选项平稳滑移，被照亮模块自动提亮描边与对比度 |

### 05 文字与标题（8 套）
| 编号 | 模板名称 | 动效机制 |
| --- | --- | --- |
| `5-01` | 蓄力重锤落字与扫光 | 核心动词从 `translateZ(220px)` 重锤砸落激起波纹，随后斜向高光扫字 |
| `5-02` | 香槟金斜向扫光标题 | 110° 金属高光流束匀速掠过主标题，打造旗舰发布会级主视觉落版 |
| `5-03` | 字形镂空流光扫描 | 极细金属描边字形配合 110° 扫光渐变，呈现高级电影片头质感 |
| `5-04` | 气口毛玻璃胶囊字幕 | 踩准口播气口，逐字遮罩弹性上浮进入毛玻璃高对比广播字幕胶囊 |
| `5-05` | 逐字遮罩弹性上浮 | 隐藏式基线遮罩槽内逐字错峰弹出，杜绝生硬淡入，强化字组节奏感 |
| `5-06` | 终端打字机与呼吸光标 | 等宽极客命令逐字符键入并配合高对比高亮光标闪烁，适合开源工具演示 |
| `5-07` | 重点金句荧光划线 | 关键词底部平滑拉出渐发光下划线，精准引导观众视线聚焦核心结论 |
| `5-08` | 物理弹性徽章弹跳 | 三维质感胶囊标签带蓄力压扁与过冲弹起效果，适合版本发布与状态角标 |

</details>

---

## 编写你自己的可渲染场景（最小示例）

任何单文件 HTML 只要实现 `window.__SHUTTER_RENDER_FRAME__(frameIndex)`，就能直接交给 `shutter render` 渲染：

```html
<!doctype html>
<html lang="zh-CN">
<body style="margin:0;width:1920px;height:1080px;background:#0b0d13;display:grid;place-items:center;overflow:hidden;">
  <h1 id="title" style="font:700 96px/1 system-ui;color:#E69D6C;will-change:transform,opacity;">SHUTTER · 36</h1>
  <script>
    const FPS = 60;
    window.__SHUTTER_TOTAL_FRAMES__ = 180; // 3 秒 @ 60fps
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

> **确定性守卫说明**：渲染器默认拦截 `Math.random()`、`Date.now()` 和 `requestAnimationFrame()`，确保同一段代码在任何机器、任何时刻渲染出的每一帧都完全一致。若确实需要放行（如兼容旧页面），可追加 `--allow-nondeterminism`。

---

## CLI 参数速查

| 参数 | 说明 | 默认值 |
| --- | --- | --- |
| `--html <file>` | 本地 HTML 入口文件（自动拉起临时静态 HTTP 服务，原生支持 ESM） | — |
| `--url <url>` | 目标 HTTP(S) 页面地址（与 `--html` 二选一） | — |
| `--root <dir>` | 覆盖 `--html` 模式下的静态服务根目录 | 自动向上探测 |
| `--out <file.mp4>` | 输出 MP4 路径（不传则仅执行静帧导出） | — |
| `--width` / `--height` | 渲染分辨率宽高（4K 传 `3840` / `2160`） | `1920` / `1080` |
| `--fps <n>` | 目标帧率 | `60` |
| `--frames <n>` | 精确渲染总帧数（优先级高于 `--duration`） | — |
| `--duration <sec>` | 渲染时长（秒） | 自动读取 `__SHUTTER_TOTAL_FRAMES__` |
| `--audio <file>` | 可选音轨文件（自动补齐尾部静音并编码为 AAC 192k） | — |
| `--crf <n>` | H.264 画质系数（越小画质越高，推荐 `14~18`） | `16` |
| `--preset <name>` | FFmpeg `libx264` 编码预设 | `medium` |
| `--format <png\|jpeg>` | 管道截帧格式（静帧固定为无损 PNG） | `png` |
| `--stills <f1,f2,...>` | 导出指定帧索引的 PNG 静帧 | — |
| `--stills-named <k:f,...>` | 按自定义名称导出关键帧 PNG（如 `hero:0,end:599`） | — |
| `--stills-dir <dir>` | PNG 静帧输出目录 | `./stills` |
| `--chrome <path>` | 手动指定 Chrome / Chromium 路径（或设置 `CHROME_PATH`） | 自动探测 |

---

## 仓库结构

```text
shutter/
├── index.html                  # 36 套模板交互式在线画廊（单文件零依赖）
├── bruce_avatar.png            # 画廊创作者头像资源
├── cli/
│   └── render.mjs              # Headless Chrome CDP → FFmpeg 确定性渲染 CLI
├── SKILL.md                    # AI Agent Skill 规范文件（npx skills add 入口）
├── .github/workflows/
│   └── pages.yml               # GitHub Pages 自动构建与部署工作流
├── package.json                # npm 包配置（shutter-motion）
├── README.md                   # 中文文档
├── README.en.md                # English documentation
└── LICENSE                     # MIT 开源协议
```

---

## 开源协议与作者

基于 [MIT License](./LICENSE) 开源 · 由 **Bruce玩AI (`@yort-feng`)** 创作与维护。

欢迎提交 Issue、PR 或分享你用 Shutter 渲染的作品。
