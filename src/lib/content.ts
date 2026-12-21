export const REPO = "https://github.com/Leonxlnx/cinetic";
export const LINKS = {
  repo: REPO,
  release: `${REPO}/releases/tag/v3.0.0`,
  changelog: `${REPO}/blob/main/CHANGELOG.md`,
  studioGuide: `${REPO}/blob/main/docs/studio.md`,
  studioSkill: `${REPO}/skills/cinetic-studio/SKILL.md`,
  examplesJump: `${REPO}/tree/main/examples/jump`,
  examplesLaunch: `${REPO}/tree/main/examples/launch`,
  examplesLoop: `${REPO}/tree/main/examples/loop`,
  mediaReadme: `${REPO}/blob/media/README.md`,
  mediaCredits: `${REPO}/blob/media/cinetic-v3-launch.credits.md`,
  brand: `${REPO}/blob/main/docs/brand/README.md`,
  effects: `${REPO}/blob/main/skills/cinetic-studio/references/effects.md`,
  tools: `${REPO}/blob/main/skills/cinetic-studio/references/tools.md`,
};

export const INSTALL_CMD = "npx skills add Leonxlnx/cinetic --skill cinetic-studio";

export type InstallTab = {
  id: string;
  label: string;
  hint: string;
  lines: { prompt: string; cmd: string; tone?: "azure" | "red" | "teal" }[];
  note: string;
};

export const INSTALL_TABS: InstallTab[] = [
  {
    id: "skills",
    label: "一键安装",
    hint: "推荐",
    lines: [{ prompt: "$", cmd: INSTALL_CMD, tone: "azure" }],
    note: "在终端运行，把 Studio 装进你的智能体。也可以把 skills/cinetic-studio 整个文件夹复制到智能体的 skills 目录，或从 v3.0.0 Release 下载 ZIP / .skill 文件。请保持文件夹名称与内容不变。",
  },
  {
    id: "codex",
    label: "Codex 插件",
    hint: "CLI",
    lines: [
      { prompt: "$", cmd: "codex plugin marketplace add Leonxlnx/cinetic", tone: "azure" },
      { prompt: "$", cmd: "codex plugin add cinetic@cinetic", tone: "teal" },
    ],
    note: "在终端依次运行。Codex 与 Claude Code 插件都同时包含 Studio 和 Cinetic 2 的 Remotion 套件；新片请让智能体使用 Cinetic Studio。",
  },
  {
    id: "claude",
    label: "Claude Code 插件",
    hint: "会话内",
    lines: [
      { prompt: ">", cmd: "/plugin marketplace add Leonxlnx/cinetic", tone: "azure" },
      { prompt: ">", cmd: "/plugin install cinetic@cinetic", tone: "teal" },
    ],
    note: "在 Claude Code 会话里逐行输入。已有 React 与 Remotion 项目可以继续使用 cinetic 2 的套件。",
  },
  {
    id: "python",
    label: "本地渲染工具",
    hint: "可选",
    lines: [
      {
        prompt: "$",
        cmd: "python -m pip install numpy scipy skia-python uharfbuzz opencv-python-headless",
        tone: "azure",
      },
    ],
    note: "方向指南适用于任意渲染器。想用 Studio 自带的命令行工具，需要 Python 3.10+ 与带 libx264、ffprobe 的 FFmpeg；上面是完整工具链的可选依赖。",
  },
];

export const PALETTES = [
  {
    id: "Cobalt",
    name: "Cobalt",
    zh: "钴蓝墨水",
    desc: "蓝色墨水，橘色飞溅",
    swatch: "#06408A",
    ink: ["#032C66", "#06408A", "#0A57A8", "#0574C7", "#2E9BEF", "#8CCBF7"],
    drops: ["#F28A2E", "#F7B267", "#E06A1B"],
  },
  {
    id: "Coral",
    name: "Coral",
    zh: "珊瑚红墨水",
    desc: "红色墨水，紫色飞溅",
    swatch: "#B92E25",
    ink: ["#5E1410", "#8E211C", "#B92E25", "#D8413C", "#F0654F", "#F7A08C"],
    drops: ["#7D4FD6", "#A98BF0", "#5F35B8"],
  },
  {
    id: "Lagoon",
    name: "Lagoon",
    zh: "泻湖青墨水",
    desc: "松石绿墨水，粉色飞溅",
    swatch: "#0E7C78",
    ink: ["#07423F", "#0A5E5B", "#0E7C78", "#11938C", "#2FB5AC", "#8EDDD6"],
    drops: ["#F273A8", "#F8A9C6", "#DE4F8C"],
  },
] as const;

export type Palette = (typeof PALETTES)[number];

export type Film = {
  id: string;
  title: string;
  en: string;
  desc: string;
  src: string;
  poster: string;
  runtime: string;
  format: string;
  sound: string;
  tags: string[];
  orientation: "landscape" | "portrait";
  credits?: string;
  captions?: string;
  madeWith: string;
};

export const FEATURED_FILM: Film = {
  id: "v3-launch",
  title: "Cinetic v3 开场片",
  en: "cinetic-v3-launch",
  desc: "一堵移动的画面之墙折成 Cinetic 标志。由编程智能体使用 Cinetic Studio 制作，60 秒，带英文合成旁白与立体声。",
  src: "/media/v3-launch.mp4",
  poster: "/media/posters/v3-launch.webp",
  runtime: "60 秒",
  format: "1920 × 1080 · 60 fps",
  sound: "英文旁白 + 立体声",
  tags: ["开场片", "Studio 制作", "带声音"],
  orientation: "landscape",
  credits: LINKS.mediaCredits,
  captions: "/media/v3-launch.en.vtt",
  madeWith: "Cinetic Studio",
};

export const FILMS: Film[] = [
  {
    id: "kiln",
    title: "Kiln 发布预告",
    en: "kiln-launch-teaser",
    desc: "从一行改动的代码开始，25 秒长出一整支发布预告。",
    src: "/media/kiln-teaser.mp4",
    poster: "/media/posters/kiln-teaser.webp",
    runtime: "25 秒",
    format: "1920 × 1080 · 60 fps",
    sound: "带声音",
    tags: ["发布预告"],
    orientation: "landscape",
    madeWith: "Cinetic",
  },
  {
    id: "ledgerly",
    title: "Ledgerly 功能循环",
    en: "ledgerly-feature-loop",
    desc: "一张餐厅小票演示自动分账——静音、无缝、十秒一圈。",
    src: "/media/ledgerly-loop.mp4",
    poster: "/media/posters/ledgerly-loop.webp",
    runtime: "10 秒",
    format: "1920 × 1080 · 60 fps",
    sound: "静音无缝循环",
    tags: ["功能更新", "无缝循环"],
    orientation: "landscape",
    madeWith: "Cinetic",
  },
  {
    id: "quire",
    title: "Quire 竖屏产品短片",
    en: "quire-streaks-vertical",
    desc: "为手机而生的竖屏叙事：每周一，18 页。",
    src: "/media/quire-vertical.mp4",
    poster: "/media/posters/quire-vertical.webp",
    runtime: "12 秒",
    format: "1080 × 1920 · 60 fps",
    sound: "带声音",
    tags: ["竖屏", "产品短片"],
    orientation: "portrait",
    madeWith: "Cinetic",
  },
  {
    id: "halden",
    title: "Halden 标志动效",
    en: "halden-logo-sting",
    desc: "一个小写 h、一颗青色圆点，六秒钟落成一个字标。",
    src: "/media/halden-sting.mp4",
    poster: "/media/posters/halden-sting.webp",
    runtime: "6 秒",
    format: "1920 × 1080 · 60 fps",
    sound: "带声音",
    tags: ["标志动效"],
    orientation: "landscape",
    madeWith: "Cinetic",
  },
];

export const METHODS = [
  {
    id: "treatment",
    time: "00:00",
    name: "定处理方式",
    title: "先决定，这是什么片。",
    desc: "开场片、功能更新、视觉文章，还是带界面的完整演示？Studio 先读 brief 的观众、语气、时长、画幅与声音要求，再决定怎么讲。开放 brief 不硬凑时长——让内容决定长度。",
    bullets: [
      "单功能演示 16–22 秒，更新 20–28 秒，开场片 22–32 秒",
      "视觉文章 25–38 秒：提出一个问题，让证据动起来",
      "默认 1920 × 1080 · 60 fps；竖屏从一开始就按竖屏构图",
    ],
    snippet: "Use $cinetic-studio to make a 20-second feature film for our translator.",
    snippetLabel: "一句 brief 就能开工",
    linkLabel: "阅读 Studio 技能说明",
    link: LINKS.studioSkill,
  },
  {
    id: "script",
    time: "00:06",
    name: "排台词",
    title: "先让台词单独演一遍。",
    desc: "在渲染之前排练整份脚本：按真实节奏读出每一句，检查用词、阅读时间与间隔。打开 HTML 版本，还能对着本地配乐听一遍——这句话，真的来得及读完吗？",
    bullets: [
      "review.py --plan edit.json 按真实节奏彩排",
      "在时间轴上核对每句台词的起止与间隔",
      "与本地配乐一起试听，比较不同语言的版本",
    ],
    snippet: "python review.py --plan edit.json --seconds 45 --fps 60 --html",
    snippetLabel: "台词排练",
    linkLabel: "查看工作流指南",
    link: LINKS.studioGuide,
  },
  {
    id: "shots",
    time: "00:18",
    name: "造镜头",
    title: "把最强的想法，放进运动里。",
    desc: "用八种合成特效、运动字体、遮罩与镜头运动把想法拍出来。先解最难的几秒：开场、最难的衔接、最强的证明与结尾的标志。每一条路径都有可运行的示例，不靠感觉猜。",
    bullets: [
      "用真实轮廓、图像边界或测得的光影驱动转场",
      "让一个短语固定在基线，让下一句在它周围生长",
      "先做短样片验证最难的转场，再铺开整支片",
    ],
    snippet: "python skills/cinetic-studio/scripts/fx_preview.py --sheet FX.png --movie FX.mp4",
    snippetLabel: "八种合成特效预览",
    linkLabel: "浏览特效参考",
    link: LINKS.effects,
  },
  {
    id: "sound",
    time: "00:31",
    name: "配声音",
    title: "让耳朵来选配乐。",
    desc: "在本地试听室里，以同样响度切换两支配乐，单独听音效，再用单声道与小音箱检查。也可以让录音里的某个频段驱动画面，把音乐、动作与拟音的起音对准同一帧。",
    bullets: [
      "70 首配乐、18 组艺术家与乐团、57 个音效来源",
      "按响度对齐比较，保留来源与署名",
      "每次都把同一段画面放在一起听，而不是只看波形",
    ],
    snippet: "python listen.py a.wav b.wav --picture cut.mp4 --compare --speaker --out work/mixes",
    snippetLabel: "本地试听室",
    linkLabel: "查看工具参考",
    link: LINKS.tools,
  },
  {
    id: "review",
    time: "00:48",
    name: "审成片",
    title: "从导出的文件出发验片。",
    desc: "成片导出之后，检查时长、解码帧数、时间戳、色彩、音频，以及每句台词是否读得完。找出失去动量的段落，把最弱的一段和最强的一段并排再看一遍——然后才交付。",
    bullets: [
      "tempo.py 找出最安静与最活跃的段落",
      "review.py 检查导出文件、色彩字段与字幕节奏",
      "在手机宽度下静音看一遍，再带声音看一遍",
    ],
    snippet: "python tempo.py rough.mp4 --out pace.json --tail 1.2",
    snippetLabel: "节奏审查",
    linkLabel: "阅读成片检查指南",
    link: LINKS.studioGuide,
  },
];

export const BRIEFS = [
  {
    id: "01",
    title: "同一封邀请函，两种语气",
    meta: "20 秒 · 功能短片 · 带音乐、音效、署名与源码",
    accent: "var(--red)",
    prompt:
      "用 $cinetic-studio 为我们的翻译工具做一支 20 秒功能短片。展示同一封邀请函写给朋友、和写给新客户时有什么不同。交付带音乐、音效、署名和可编辑源码的成片。",
    note: "好剪辑会让「Zeit?」停在原地，而「Haben Sie」变成「Hast du」。",
  },
  {
    id: "02",
    title: "为什么不是每个月都有日食",
    meta: "解说短片 · 静音也能看懂",
    accent: "var(--teal)",
    prompt:
      "用 $cinetic-studio 解释为什么我们不是每个月都能看到日食。展示月球的影子如何移动。让答案在没有声音的情况下也清楚。",
    note: "一个视觉规则，一个能独立成立的解释。",
  },
  {
    id: "03",
    title: "用一条河，讲清新功能",
    meta: "发布短片 · 真实产品能力",
    accent: "var(--azure)",
    prompt:
      "用 $cinetic-studio 为我们的页面编辑器做一支发布片。用宣传册里的那条河，来展示新的文字环绕功能如何工作。",
    note: "把产品的真实能力，放进一个具体而陌生的画面。",
  },
];

export const RELEASES = [
  {
    version: "v3.0.0",
    date: "2026-12-16",
    title: "把运动设计交给编程智能体",
    desc: "一个可移植的 Studio 文件夹：八种合成工具、运动中的字体、声画同步与成片审查。从 brief 开始，得到影片和可编辑的源码。",
    tags: ["Studio", "八种合成工具", "运动字体", "本地试听室"],
    link: `${REPO}/releases/tag/v3.0.0`,
    current: true,
  },
  {
    version: "v2.0.0",
    date: "2026-11-29",
    title: "导演的方法，而不是模板",
    desc: "九条标准、十一步默认流程、192 个成品运动片段组成的片段库，以及五支示例片。差距来自导演，而不是特效。",
    tags: ["导演手册", "192 个片段", "Remotion 套件"],
    link: `${REPO}/releases/tag/v2.0.0`,
  },
  {
    version: "v1.5.1",
    date: "2026-11-04",
    title: "社区贡献与修正",
    desc: "更准确的 BT.709 色彩标签、由版面决定换行的台词布局、按章节展开的发布片，以及允许一个强调斜体的字体规则。",
    tags: ["BT.709", "布局换行", "章节结构"],
    link: `${REPO}/releases/tag/v1.5.1`,
  },
  {
    version: "v1.5.0",
    date: "2026-11-04",
    title: "场景库、真实音效与节奏门禁",
    desc: "34 个内置场景、真实授权音效，以及让「永不变速」成为硬规则的节奏门禁——电影感来自节奏，而不是滤镜。",
    tags: ["34 个场景", "真实音效", "节奏门禁"],
    link: `${REPO}/releases/tag/v1.5.0`,
  },
];

export const PROCESS_STEPS = [
  {
    n: "01",
    title: "安装 Studio",
    desc: "任选一种方式：一行 npx 命令、Codex 插件或 Claude Code 插件。",
  },
  {
    n: "02",
    title: "丢给它一个 brief",
    desc: "一句话说清产品、观众、时长与要展示的那个瞬间。",
  },
  {
    n: "03",
    title: "点名 $cinetic-studio",
    desc: "让智能体用 Studio 写脚本、做动画、配声音、查成片。",
  },
  {
    n: "04",
    title: "改一个词，重渲",
    desc: "影片和代码都在你手里：换一种墨水、一句文案，再来一遍。",
  },
];
