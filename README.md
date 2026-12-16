# 活 · Clock

> Pixel 3a 桌面摆件时钟 · v20.0 Lumen 浮光 · 单文件零依赖 PWA

基于 Pixel 3a 设备二次利用的桌面摆件时钟。面向 393 × 807 CSS px（1080×2220 @2.75×）竖屏与 807×393 横屏摆件，桌面打开（≥900px）自动切换为 Pixel 3a 真机预览。

## v20.0 "Lumen / 浮光" 特性

- **单 Canvas 环境引擎**：星云光团 / 极光光带 / 沙纹涟漪 / 浮尘 / 雨雪雾云与闪电全部合并进 1 个 Canvas、1 个循环（Canvas 9 → 1），30fps 上限，夜间自动降至 15fps，AOD / 省电 / 息屏时休眠
- **轻量液态玻璃**：去除昂贵的旋转 conic 渐变，只保留柔和顶光与细边框；卡片结构更扁平，文字对比度上调（`--text-2 74% / --text-3 62%`）
- **专属 393×807 竖屏布局**：状态栏 → 时钟舞台 → 日期行 → 纸条 → 天气卡 → 倒计时/AQI 双卡 → 消息中心 → 底部信息条；横屏（807×393）自动切换为左钟右卡的网格摆件布局
- **5 种钟面**：数字 / 指针 / 文字（十二时辰）/ 翻页 / 灵魂（时辰花卉），支持左右滑动、键盘 ← → 与桌面 HUD 切换，并记住上次选择
- **昼夜主色**：`ACCENT_STOPS` 24 小时插值 `--accent-rgb`，季节 class（春/夏/秋/冬）、时段 class（dawn/morning/afternoon/evening/night + quiet-hours / dusk-dawn）
- **智能天气**：Open-Meteo 实时天气 + 逐时降水概率 + 空气质量（US AQI），定位失败自动回退青岛；天气驱动背景情绪色温、粒子类型与「智能一句话」建议
- **智能纸条**：`{worked} {countdown} {weather} {temp} {desc} {aqi} {toFriday} {toWeekend} {sunrise} {sunset} {solar_term}` 与 `#quote #affirmation #smart #greeting #weather_tip`，按设定间隔轮换
- **信息组件**：日期 + 节气倒计时、下班倒计时环、AQI 环、日出/日落/月相、东京世界时钟（可选）、消息中心
- **消息投递**：`?msg=内容&title=标题` / `BroadcastChannel('pixel3a-clock')` / `pushInboxMessage()` / 系统通知
- **资讯订阅**：RSS / Atom 定时抓取（CORS 代理自动回退），结果投递到消息中心
- **桌面小水母「泡」**：随天气 / 时段切换情绪（sunny / rain / snow / fog / storm / sleepy），点击互动说话
- **桌面真机预览（≥900px）**：Pixel 3a "Just Black" 机身 + 打孔 + 屏幕反光 + 实体按键 + 鼠标视差微倾 + 左侧舞台说明（≥1180px）+ 底部 HUD（竖屏/横屏 · 5 钟面切换）
- **OLED Care**：像素漂移（全屏缓动 ±1.1px）、AOD 微亮、深夜降亮降频、电量 <15% 自动省电（关 Canvas / 玻璃模糊）
- **无障碍与舒适**：`prefers-reduced-motion` 全局降级、图标按钮 aria-label、开关 role=switch + aria-checked、设置面板底部抽屉（横屏双列）
- **离线可用**：Service Worker `clock-v20-lumen`，同源资源网络优先 + `no-cache`（刷新即最新，断网回退缓存）

## 时钟模式

| # | 钟面 | id | 说明 |
|---|------|----|------|
| 0 | 数字 | `faceNumeric` | HH:MM + 秒 + 问候语 |
| 1 | 指针 | `faceAnalog` | SVG 指针钟（60 刻度 + 12 数字） |
| 2 | 文字 | `faceWord` | 十二时辰 + 时段描述 + 分钟进度条 |
| 3 | 翻页 | `faceFlip` | 仿真翻页动画 |
| 4 | 灵魂 | `faceSoul` | 十二时辰 × 时段花卉 |

## 设置项

- 时间与纸条：下班时间、纸条间隔、纸条内容（支持变量与 `#` 短语）
- 界面元素：显示秒数 / 天气卡片 / 世界时钟 / 桌面小水母 / 消息中心 / 整点报时
- 环境与护屏：氛围强度（静谧 / 平衡 / 流光）、AOD 微亮、禅模式、像素漂移
- 摆件朝向：自动 / 竖屏 / 横屏摆件（桌面预览中直接切换机身方向）
- 通知：系统通知开关与授权
- 资讯订阅：定时抓取、订阅源管理、CORS 代理前缀

## 文件结构

```
pixel3a-clock/
├── index.html              # 主文件（HTML + CSS + JS 单文件，v20）
├── sw.js                   # Service Worker · clock-v20-lumen
├── manifest.webmanifest    # PWA 清单 v20
├── icon.svg                # 自适应 SVG 图标（浮光表盘）
└── README.md               # 本文档
```

## 技术要点

- 纯 HTML + CSS + JavaScript，零依赖、零构建
- CSS 容器查询（`container-type: size`）+ `cqh` 单位驱动横竖屏自适应
- OKLCH / 插值 RGB 双轨色彩系统；`--parallax-nx/ny` 归一化视差驱动机身 3D 倾斜与背景层次
- Service Worker 离线缓存（网络优先 + no-cache 校验）
- BroadcastChannel 跨标签页通信、Notification API、AmbientLightSensor（可用时）、Battery API
- 地图与天气：Open-Meteo（无需 Key）；逆地理编码：BigDataCloud

## 深度检测（tools/deep_check.py v3）

- [x] CSS 括号 / 变量引用 / keyframes 引用全部一致
- [x] JS 语法（node --check）零错误、函数无重名
- [x] DOM id：无重复 / JS 引用全部存在
- [x] 标签闭合（div/section/aside/button/svg/canvas…）
- [x] Canvas 均有 JS 引用
- [x] SW 缓存名 `clock-v20-lumen` · ASSETS 齐全 · Manifest 版本 / 图标一致
- [x] 无非 https 外部请求 · 无内联事件 · 无 eval
- [x] 图标按钮 aria-label · 开关 aria-checked · 支持 reduced-motion
