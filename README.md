# 活 · Clock

> Pixel 3a 桌面摆件时钟 · Fluid Vision · 流曜

基于 Pixel 3a 设备二次利用的桌面摆件时钟 PWA 应用。单文件交付，无框架无依赖。

## v19.1 打磨与修复（Fluid Vision）

- **视差单位修复**：新增归一化变量 `--parallax-nx/ny`，修复设备倾斜 `rotateX(px*deg)` 与液态折射层位置计算的非法 CSS 计算
- **移动端陀螺仪生效**：修复 `initParallax()` 在非桌面提前 return 导致手机端视差从未初始化的问题；改为事件驱动缓动，静止后自动停止 rAF 更省电
- **清理死代码**：移除从未被绘制的 `horizonCanvas` / `coronaCanvas` / `weatherParticles` 三块残留 canvas 及其样式，Canvas 层从 11 → 9，降低 GPU 内存占用
- **天气粒子兼容性**：Canvas 绘制改用 `rgba()`（兼容旧 Chromium 不支持 oklch），晴天/息屏/省电/AOD 时降频休眠，不再空转 rAF
- **环境变量不再互相覆盖**：昼夜节律与天气反射合成（`deskReflectBase × weatherReflectFactor`）；光环传感器工作时不再被分钟级定时器覆盖亮度
- **深夜静流**：quiet-hours 下天气粒子降至 35% 微光、闪电静默
- **无障碍**：所有设置开关补充 `aria-label`；页面标题同步版本号

## v19.0 "Fluid Vision / 流曜" 新特性

- **Liquid Glass 15.0**：新增液态折射层(`.glass-fluid`)和色散层(`.glass-ca`)，悬停时展现流体光线扰动效果；backdrop saturate 提升至 1.15
- **天气响应粒子系统**：Canvas 粒子 overlay 根据 WMO 天气码实时切换 — 晴天/多云/雾/雨/雪/阵雨/暴风雨七种模式；暴风雨自带闪电闪烁效果
- **层次视差系统**：桌面模式下鼠标移动驱动三层视差（NEAR/MID/FAR）；移动端陀螺仪驱动；设备主体 rotateX/Y 跟随倾斜
- **OLED Care 6.0**：深夜振幅自动降至 40%（Amplitude-aware wander）；Dusk/Dawn 微静模式（21-23/5-6:50）新增玻璃色散效果
- **桌面环境反射**：桌面模式反射层 opacity 根据天气动态联动（晴天0.6/多云0.4/雨雾0.7）；新增 --desk-reflect-opacity 变量
- **季节色系 v19**：春夏秋冬全部重新校准；新增场景饱和度映射
- **环境光谱 v19**：env-fog 0.12→0.13、env-nebula 0.36→0.38、env-aurora 0.20→0.22 — 更 vivid 的色彩氛围
- **AOD 深度优化**：quiet-hours 模式下新增 horizon-corona-pulse 三层全部隐藏
- **Info Strip 天气联动**：天气卡片反射强度随天气自然变化

## v18.0 "Ambient Life / 寰·息" 特性（继承）

- **Liquid Glass 14.0**：边缘光晕层 `.glass-rim`、backdrop blur 28px
- **OLED Care 5.0**：像素漂移优化、深夜振幅自动降低
- **地平线辉光系统**：日照驱动 `--horizon-glow-intensity`
- **环境节律**：降低背景层 opacity、更静谧的画面
- **Quiet Hours 23:00-05:00**：breath-speed 提升、辉光归零

## v17.0 "Liminal Glow / 阈·光" 特性（继承）

- **Soul Clock 灵魂时钟**：第5种时钟面 — 12 时辰 × 12 种花卉
- **情绪脉冲引擎**：`--bloom-level` / `--soul-humidity` / `--soul-warmth` 三变量
- **植被场系统**：floralCanvas + mossCanvas + pollenCanvas 三层生态
- **四重李萨如 OLED 保护**
- **天气驱动边缘光晕**：晴天 rim 0.35、雨雾 0.12-0.22

## 时钟模式

1. **数字钟面** — `numeric` — 超大数字 HH:MM:SS 显示
2. **指针钟面** — `analog` — SVG 绘制的模拟时钟
3. **文字钟面** — `word` — 十二时辰 + 时段描述
4. **Flip 翻页钟面** — `flip` — 仿真翻页动画
5. **Soul 灵魂钟面** — `soul` — 十二时辰花卉变换

## 消息投递

```
?msg=内容&title=标题        # URL 投递
BroadcastChannel('pixel3a-clock')
localStorage.pixel3a-clock-inbox-v2
pushInboxMessage(title, body, opts)
```

## 资讯订阅

设置 → 资讯订阅 可增删 RSS / Atom 源、改刷新时间、填代理前缀。支持 CORS 代理自动回退链（3 个代理）。

## 纸条变量

| 变量 | 含义 |
|------|------|
| `{worked}` | 已工作时间（从 8:30 起） |
| `{countdown}` | 距下班倒计时 |
| `{weather}` | 天气图标 |
| `{temp}` | 温度 |
| `{toFriday}` | 距周五天数 |
| `{sunrise}` | 日出时间 |
| `{sunset}` | 日落时间 |
| `{solar_term}` | 临近的二十四节气 |
| `#quote` | 随机语录 |
| `#affirmation` | 随机自我肯定 |

## Canvas 背景系统（9 层 Canvas + 氛围层）

| 层级 | ID | 描述 |
|------|-----|------|
| 沙纹 | `sandRippleCanvas` | 同心圆波动 |
| 流动光 | `flowLightCanvas` | 光带粒子漂移 |
| 光合植被 | `floralCanvas` | 飘动花瓣粒子 |
| 苔藓光场 | `mossCanvas` | 呼吸渐变色斑 |
| 花粉飘散 | `pollenCanvas` | 超细飘散粒子 |
| 星云 / 极光 / 神经极光 | `nebulaCanvas` / `auroraCanvas` / `neuralAuroraCanvas` | 极光 3 层 |
| 天气粒子 | `weatherCanvas` | **v19: 雨/雪/雾/暴风雨** |
| 情绪色温 | `#bgMood` | 天气情绪色温 overlay |
| 闪电闪烁 | `#stormFlash` | **v19: 暴风雨闪电 overlay** |

## CSS 变量系统（v19 新增/调整）

| 变量 | 说明 |
|------|------|
| `--glass-fluid` | 液态折射光晕颜色 |
| `--glass-ca-strength` | 色散强度（时间驱动） |
| `--parallax-x / --parallax-y` | 视差位移 px（鼠标/陀螺仪驱动） |
| `--parallax-nx / --parallax-ny` | **v19.1: 归一化视差 (-1..1)，供 rotate / 渐变位置使用** |
| `--weather-intensity` | 天气粒子整体 opacity |
| `--weather-rain-speed` | 雨滴速度倍率 |
| `--weather-snow-density` | 雪密度 |
| `--weather-leaf-count` | 落叶数量 |
| `--weather-lightning` | 闪电强度（暴风雨） |
| `--desk-reflect-opacity` | 桌面反射强度 |
| `--env-luminance` | 环境光亮度因子 |
| `--shadow-float` | 第五层浮动阴影 |

## 技术栈

- 纯 HTML + CSS + JavaScript 单文件（零依赖）
- Service Worker v19 离线缓存
- PWA 可安装（fullscreen 模式）
- OKLCH 广色域感知色彩空间
- 语义化 HTML + ARIA 无障碍支持
- BroadcastChannel 跨标签页通信

## 文件结构

```
├── index.html              # 主文件（含所有 HTML/CSS/JS，v19 ~4400 行）
├── sw.js                   # Service Worker v19
├── manifest.webmanifest    # PWA 清单 v19
├── icon.svg                # 自适应 SVG 图标 v19
└── README.md               # 本文档
```

## Pixel 3a 适配

- 打孔屏安全区（竖屏 34px 顶部 padding；横屏摆件归零并改为左右 20px 侧安全区）
- OLED 纯黑背景 (#000) + 像素漂移保护（5重李萨如 ±1.1px 总振幅，深夜自动 amplitude 0.4x）
- SDM670 SoC 友好的自适应帧率（DPR 限制 ≤2.5）
- 环境光自适应亮度调节（42%-106%，平滑过渡）
- 电池 <15% 自动省电模式（关闭所有 canvas）
- 生物节律：夜间动画降速 55%、深夜振幅降至 40%
- 地图使用 Open-Meteo（无需 API key）
- 天气 + AQI 均走 Open-Meteo 双 API

## v19 深度检测（tools/deep_check.py）

- [x] CSS 大括号平衡：**517/517**；CSS 选择器 474 · 变量 123 · keyframes 34
- [x] CSS 变量引用全部有定义或默认值兜底
- [x] JS 语法检查 (node --check)：**1706 行零错误**
- [x] DOM ID 引用一致性：**129 个 ID / 0 重复 / 0 个 JS 引用缺失**
- [x] 标签闭合：html/head/body/style/script 全部 1:1 闭合
- [x] Canvas 元素（9 个）全部有 JS 初始化引用
- [x] SW 缓存名 `clock-v19-fluid-vision` · ASSETS 文件齐全 · Manifest 图标齐全
- [x] 版本一致性：title / sw.js / manifest / icon / README 全部 v19
- [x] 无非 https 外部请求 · 图标按钮全部带 aria-label · 支持 reduced-motion
