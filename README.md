# Cinetic 中文站

[Cinetic](https://github.com/Leonxlnx/cinetic)（v3 / Cinetic Studio）的中文介绍与展示网站。Cinetic 是为编程智能体打造的运动设计技能：给它一句 brief，它会写脚本、做动画、卡音乐、查成片，并交付影片与可编辑的源码。

> 本站为非官方中文介绍站，内容译写自官方仓库的 README、docs 与 CHANGELOG；影片、音乐与品牌标志的权利归原作者及相应权利人所有。

- 线上地址：<https://cinetic.ndjp.net>
- 仓库：<https://github.com/bbylw/cinetic-cn>

## 部署

推送到 `main` 后，GitHub Actions（`.github/workflows/deploy.yml`）会自动安装依赖、运行 `pnpm check` 与 `pnpm build`，并把 `dist/` 发布到 GitHub Pages。

- 自定义域：`cinetic.ndjp.net`（`public/CNAME` 会随构建写入 `dist/`；DNS 的 A / AAAA 记录指向 GitHub Pages）
- Pages 的 Source 设为 **GitHub Actions**，HTTPS 强制开启

## 技术栈

- **Vite+ 1.11.1**（`vite-plus`，内置 Vite 8.4、Rolldown、Oxlint、Oxfmt、Vitest）· **pnpm 12.30.1**
- **React 19.3** + **TypeScript 7.0**
- **motion 15**（滚动进场、面板切换、弹窗动效）· **lenis 1.3**（平滑滚动）
- **Fontsource 可变字体**：Hanken Grotesk（品牌拉丁字）、Noto Sans SC、Noto Serif SC（标题衬线）、JetBrains Mono（代码与时间码）
- 无 UI 组件库；全部版式与微动效为手写 CSS Modules + Canvas 2D

## 本地运行

```sh
pnpm install
pnpm dev        # http://localhost:5173
pnpm build      # 类型检查 + 生产构建到 dist/
pnpm preview    # 预览生产构建
pnpm check      # vp check：格式、Lint、类型检查
```

## 页面结构

| 区块               | 说明                                                                                    |
| ------------------ | --------------------------------------------------------------------------------------- |
| Hero + 跑马灯      | 动态墨迹画布监控卡（`InkFlow`）、逐词标题入场、鼠标视差、实时 GitHub Stars              |
| 01 认识 Cinetic    | 定位、三个支柱、开放 brief 的片长建议                                                   |
| 02 快速开始        | 四种安装方式的终端标签页（一键安装 / Codex / Claude Code / 本地工具），可复制命令       |
| 03 Studio 里有什么 | 六张 Bento 卡片：可移植文件夹、八种合成特效、动态字体、声音、节奏审查、成片检查         |
| 04 00:46，改一个词 | 交互式墨迹实验室（`InkSplash`）：Cobalt / Coral / Lagoon 三种配色的「jump」泼墨实时预览 |
| 05 作品            | 官方 v3 开场片与四支短片的强调式网格；悬停静音预览，点击弹窗带声音播放                  |
| 06 导演方法        | 五站剪辑台（定处理方式 → 排台词 → 造镜头 → 配声音 → 审成片），键盘左右键可切换          |
| 07 试试这些 Brief  | 三张可复制的提词卡                                                                      |
| 08 版本            | v3.0.0 → v1.5.0 里程碑与发布链接                                                        |
| CTA / 页脚         | 安装命令、仓库链接、署名与非官方声明                                                    |

## 目录

```text
public/
  brand/            官方标志（浅色 / 深色 / lockup）
  media/            压缩后的演示影片、字幕与海报（WebP）
src/
  components/       每个区块一个组件 + 同名 CSS Module
    InkFlow.tsx      Hero 墨迹画布
    InkSplash.tsx    交互式泼墨画布
    VideoModal.tsx   影片弹窗播放器
  lib/
    content.ts       全部文案、影片、版本与链接数据
    smooth.ts        Lenis 初始化与滚动锁定
  index.css          设计令牌、全局样式、按钮与共享关键帧
```

## 媒体与素材

演示影片来自官方仓库的 `media` 分支，为网页重新编码（H.264、最长边 1280、`+faststart`）：

| 文件                 | 来源                                          | 时长    |
| -------------------- | --------------------------------------------- | ------- |
| `v3-launch.mp4`      | Cinetic v3 开场片（60 s，带英文旁白与立体声） | 10 MB   |
| `kiln-teaser.mp4`    | Kiln 发布预告                                 | 1.8 MB  |
| `ledgerly-loop.mp4`  | Ledgerly 静音功能循环                         | 0.65 MB |
| `quire-vertical.mp4` | Quire 竖屏短片（720 × 1280）                  | 0.6 MB  |
| `halden-sting.mp4`   | Halden 标志动效                               | 0.14 MB |

影片以 MIT 许可随仓库发布；音乐与素材署名见[官方 credits](https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.credits.md)。

## 字体说明

中文可变字体通过 `@fontsource-variable` 自托管，按 `unicode-range` 分片：构建产物包含全部分片（约 25 MB），但浏览器只按页面实际用到的字符下载对应分片。

## 设计与无障碍

- 品牌色取自官方标志规范：Ink `#0D1012`、Paper `#FCFDFE`、Azure `#0574C7`、Red `#D8413C`、Teal `#11938C`
- 尊重 `prefers-reduced-motion`：关闭平滑滚动、画布动画与进场位移
- 弹窗支持 Esc 关闭、焦点落到关闭按钮并锁定页面滚动；标签栏支持方向键
- 已在 1440 / 1100 / 1024 / 768 / 390 宽度检查无横向溢出，生产构建无控制台报错与失败请求
