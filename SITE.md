# Cinetic 展示站

[Cinetic](https://github.com/Leonxlnx/cinetic)（v3 / Cinetic Studio）的介绍与展示网站。Cinetic 是为编程智能体打造的运动设计技能：给它一句 brief，它会写脚本、做动画、卡音乐、查成片，并交付影片与可编辑源码。

- 线上地址：<https://cinetic.ndjp.net>
- 项目地址：<https://github.com/bbylw/cinetic-cn>

## 技术栈

- **Vite+ 1.11.1**（`vite-plus`，内置 Vite 8.4、Rolldown、Oxlint、Oxfmt、Vitest）· **pnpm 12.30.1**
- **React 19.3.1** + **TypeScript 7.1**
- **motion 15**（滚动进场、面板切换、弹窗动效）· **lenis 1.3**（平滑滚动）
- **Fontsource 可变字体**：Hanken Grotesk、Noto Sans SC、Noto Serif SC、JetBrains Mono
- 无 UI 组件库；版式与微动效均为手写 CSS Modules + Canvas 2D

## 页面结构

| 区块               | 说明                                                                              |
| ------------------ | --------------------------------------------------------------------------------- |
| Hero + 跑马灯      | 动态墨迹画布监控卡、三套墨水切换、逐词标题入场、鼠标视差与安装命令                |
| 01 认识 Cinetic    | 定位、三个支柱、开放 brief 的片长建议                                             |
| 02 快速开始        | 四种安装方式标签页（一键安装 / Codex / Claude Code / 本地工具），支持方向键与复制 |
| 03 Studio 里有什么 | 六张 Bento 卡片：可移植文件夹、八种合成特效、动态字体、声音、节奏审查、成片检查   |
| 04 00:46，改一个词 | 交互式墨迹实验室：Cobalt / Coral / Lagoon 三种配色的「jump」泼墨实时预览          |
| 05 作品            | v3 开场片与四支短片的强调式网格；悬停静音预览，点击弹窗带声音播放                 |
| 06 导演方法        | 五站剪辑台（定处理方式 · 排台词 · 造镜头 · 配声音 · 审成片），键盘可切换          |
| 07 试试这些 Brief  | 三张可复制的提词卡                                                                |
| CTA / 页脚         | 安装命令、站内导航、文档资源、回到顶部与版权说明                                  |

## 交互与无障碍

- 导航与页脚锚点会同步地址栏 hash，支持 `/#studio`、`/#films` 等深链直达
- 移动端抽屉支持焦点循环、Esc 关闭、背景 `inert` 与滚动锁定
- 影片弹窗支持焦点循环、Esc 关闭与关闭后焦点归还
- 安装方式与墨迹配色均支持方向键、Home / End 键操作
- Canvas 动画仅在进入视口且页面可见时运行，离开视口自动暂停；尊重 `prefers-reduced-motion`
- 提供跳到主要内容链接与可见焦点样式

## 字体与性能

`scripts/generate-fonts.mjs` 会扫描 `src/` 与 `index.html` 实际用到的字符，从 Fontsource 的 `unicode-range` 分片中生成 `src/fonts.generated.css`，只打包需要的字体分片：

```sh
pnpm fonts
```

运行 `pnpm build` 时会自动重新生成字体分片清单。演示影片与海报位于 `public/media/`，影片为网页重新编码的 H.264，海报为 WebP。

## 本地运行

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 生成字体清单 + 类型检查 + 生产构建到 dist/
pnpm preview    # 预览生产构建
pnpm check      # 格式、Lint、类型检查
```

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）会自动安装依赖、运行 `pnpm check` 与 `pnpm build`，并把 `dist/` 发布到 GitHub Pages。

- 自定义域：`cinetic.ndjp.net`（`public/CNAME` 会随构建写入 `dist/`）
- Pages 的 Source 设为 **GitHub Actions**，HTTPS 强制开启

## 媒体与素材

演示影片来自 Cinetic 项目的 `media` 分支，为网页重新编码（H.264、最长边 1280、`+faststart`）：

| 文件                 | 来源                                          | 时长    |
| -------------------- | --------------------------------------------- | ------- |
| `v3-launch.mp4`      | Cinetic v3 开场片（60 s，带英文旁白与立体声） | 10 MB   |
| `kiln-teaser.mp4`    | Kiln 发布预告                                 | 1.8 MB  |
| `ledgerly-loop.mp4`  | Ledgerly 静音功能循环                         | 0.65 MB |
| `quire-vertical.mp4` | Quire 竖屏短片（720 × 1280）                  | 0.6 MB  |
| `halden-sting.mp4`   | Halden 标志动效                               | 0.14 MB |

影片以 MIT 许可随项目发布；音乐与素材署名见 [v3 开场片署名](https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.credits.md)。

## 设计与无障碍

- 品牌色取自 Cinetic 标志规范：Ink `#0D1012`、Paper `#FCFDFE`、Azure `#0574C7`、Red `#D8413C`、Teal `#11938C`
- 提供 `robots.txt`、`sitemap.xml`、`site.webmanifest` 与 1200 × 630 分享图
- 已在 1440 / 1100 / 1024 / 768 / 390 宽度检查无横向溢出，生产构建无控制台报错与失败请求
