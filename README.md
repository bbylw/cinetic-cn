<h1 align="center">
  <a href="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.mp4">
    <img src="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.gif" alt="Cinetic v3 · 为编程智能体打造的运动设计。一堵移动的画面之墙折成 Cinetic 标志。" width="752">
  </a>
</h1>

<p align="center">
  <a href="https://raw.githubusercontent.com/Leonxlnx/cinetic/media/cinetic-v3-launch.mp4"><b>带声音观看</b></a> · 60 秒 · 1080p60 ·
  <a href="https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.en.vtt">字幕</a> ·
  <a href="https://github.com/Leonxlnx/cinetic/blob/media/cinetic-v3-launch.credits.md">署名</a>
</p>

<p align="center">
  <a href="https://github.com/sponsors/Leonxlnx"><img src="https://raw.githubusercontent.com/Leonxlnx/cinetic/main/.github/sponsor.svg" alt="在 GitHub 上赞助 Leon Lin"></a>
</p>

**Cinetic v3** 是为编程智能体打造的运动设计技能。把开场片、功能演示、产品更新或解说片的 brief 交给你的智能体，Cinetic Studio 会帮它写脚本、让画面动起来、把剪辑卡在音乐上，并在交付前检查成片。你得到的是影片，**还有能改它的代码**。

这支一分钟的展示片就是用 Studio 制作的。片中的片段都是你可以拍出的影片示例。

<p align="center">
  <a href="#install-studio">安装 Studio</a> ·
  <a href="https://github.com/Leonxlnx/cinetic/tree/main/examples/jump">试试改稿</a> ·
  <a href="https://github.com/Leonxlnx/cinetic/tree/main/examples/launch">学习剪辑</a> ·
  <a href="https://github.com/Leonxlnx/cinetic/blob/main/docs/studio.md">实战指南</a>
</p>

<a id="install-studio"></a>

## 安装 Studio

选择一种安装方式即可。如果只想安装独立的技能，在终端运行：

```sh
npx skills add Leonxlnx/cinetic --skill cinetic-studio
```

或者把 [`skills/cinetic-studio`](https://github.com/Leonxlnx/cinetic/tree/main/skills/cinetic-studio) 复制到你的智能体的 skills 目录。[v3 下载页](https://github.com/Leonxlnx/cinetic/releases/tag/v3.0.0) 提供内容相同的 ZIP 包与 `.skill` 文件，任选其一即可。请保持文件夹名称与内容不变。

### Codex 与 Claude Code 插件

两个插件都同时包含 Studio 和 [Cinetic 2 Remotion 套件](https://github.com/Leonxlnx/cinetic/blob/main/docs/setup.md)。制作新片时，让智能体使用 Cinetic Studio；已有项目可以继续使用 `cinetic`。

**Codex CLI** · 在终端运行以下命令。

```sh
codex plugin marketplace add Leonxlnx/cinetic
codex plugin add cinetic@cinetic
```

**Claude Code** · 在 Claude Code 里逐行运行以下命令。

```text
/plugin marketplace add Leonxlnx/cinetic
/plugin install cinetic@cinetic
```

### 本地渲染

**工具** · 导演指南与渲染器无关。内置的本地工具需要 Python 3.10+，以及带 libx264 与 ffprobe 的 FFmpeg。要使用完整工具集，请在影片项目的 Python 环境里运行：

```sh
python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless
```

[安装细节与第一批命令](https://github.com/Leonxlnx/cinetic/blob/main/docs/studio.md#start-small) · [阅读技能说明](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/SKILL.md) · [使用你自己的渲染器](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/tools.md) · [新特性](https://github.com/Leonxlnx/cinetic/blob/main/CHANGELOG.md)

## 开场片里有什么

**在 00:46 改一个词。** 在 [Jump 示例](https://github.com/Leonxlnx/cinetic/tree/main/examples/jump) 里，把 `ink = "Cobalt"` 改成 `ink = "Coral"`。先渲染一帧检查配色，然后看这个单词起跳，墨迹泼满整页。

**看懂剪辑。** [跟着剪辑图](https://github.com/Leonxlnx/cinetic/tree/main/examples/launch) 排练台词、逐帧检查衔接，或倾听画笔落到纸上的那一刻。想要无缝动画，试试 [四秒循环](https://github.com/Leonxlnx/cinetic/tree/main/examples/loop)。

## 试试这些 Brief

> 用 $cinetic-studio 为我们的翻译工具做一支 20 秒功能短片。展示同一封邀请函写给朋友、和写给新客户时有什么不同。交付带音乐、音效、署名和可编辑源码的成片。

好的剪辑可以让「Zeit?」停在原地，而「Haben Sie」变成「Hast du」。观众一眼就能看出正式德语变成了熟络的语气。产品只需打开到足以展示如何切换语气即可。

> 用 $cinetic-studio 解释为什么我们不是每个月都能看到日食。展示月球的影子如何移动。让答案在没有声音的情况下也清楚。

> 用 $cinetic-studio 为我们的页面编辑器做一支发布片。用宣传册里的那条河，展示新的文字环绕功能如何工作。

Studio 没有参考片也能开始。如果有参考片，告诉智能体要研究哪一个瞬间：它会比较本地文件里的节奏与运动，同时为你创作原创画面。默认的横屏格式是 1920 × 1080、60 fps；需要其他尺寸或时长，请在 brief 里说明。

## v3 里有什么

| 创作决策                 | Studio 给智能体的能力                                                                                                                                                                                                                                                                                                                                                                 |
| ------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| 什么应该先动？           | [开场指导](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/launch.md) 与 [定时脚本排练](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/tools.md#play-the-words-before-there-is-a-movie)                                                                                                                                |
| 什么在剪辑点保持不动？   | [字体与运动](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/type-and-vfx.md)：实测基线、轮廓与间距                                                                                                                                                                                                                                                    |
| 一个镜头如何变成下一个？ | [八种合成特效](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/effects.md)：可运行示例、遮罩与时间                                                                                                                                                                                                                                                     |
| 哪支配乐与画面最合？     | [本地试听室](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/tools.md#listen-against-one-picture)：匹配响度、切换曲目、单独检查音效                                                                                                                                                                                                                    |
| 剪辑在哪里慢下来？       | [节奏审查](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/effects.md#review-the-weak-seconds)、[并排回放](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/tools.md#compare-two-moments) 与 [导出检查](https://github.com/Leonxlnx/cinetic/blob/main/skills/cinetic-studio/references/tools.md#review-a-delivered-file) |

### 看特效动起来

在仓库检出目录中，安装可选依赖后，渲染一段无声测试与一张接触表。下面的命令会把结果写到当前目录的 `out/`。

```sh
python skills/cinetic-studio/scripts/fx_preview.py --sheet out/FX.png --movie out/FX.mp4
python skills/cinetic-studio/scripts/tempo.py out/FX.mp4 --out out/pace.json --tail 1
```

接着在一版粗剪上试试 `tempo.py`。把最安静的段落与最热闹的段落对着播一遍，再决定观众是否需要这段停顿，然后才动手剪。[浏览实战指南](https://github.com/Leonxlnx/cinetic/blob/main/docs/studio.md) 查看完整示例。

## 参与贡献

运行 `python evals/studio.py`，可在一份隔离的 Studio 副本上测试合成器、字体、音频比较、编码与导出审查。加上 `--pack cinetic-studio.zip` 可以把测试过的文件夹另存到新路径。CI 也会检查现有的 Remotion 套件。[开发说明](https://github.com/Leonxlnx/cinetic/blob/main/docs/studio-previews.md) 介绍了七个预览。[发布检查](https://github.com/Leonxlnx/cinetic/blob/main/docs/release/README.md) 说明了如何在本地构建并验证下载包。

## 许可证

[MIT](https://github.com/Leonxlnx/cinetic/blob/main/LICENSE) © 2026 Leonxlnx。Studio 的声音目录链接到各自条款下的录音，请检查每条录音的许可，并把所需的署名放进你的影片。开场片及其第三方素材不包含在技能包内。

---

_本文件是 [Cinetic 官方 README](https://github.com/Leonxlnx/cinetic/blob/main/README.md) 的中文翻译，供中文读者阅读；如有出入，以英文原文为准。_
