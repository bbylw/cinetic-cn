import type { CSSProperties, ReactNode } from "react";
import { LINKS } from "../lib/content";
import { ArrowUpRight, Check } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Capabilities.module.css";

const TREE_ROWS = [
  { name: "SKILL.md", note: "方法 · 流程 · 标准" },
  { name: "scripts/", note: "fx · kinetic · stage · listen" },
  { name: "references/", note: "launch · effects · tools" },
  { name: "assets/", note: "listen.html · review.html" },
];

const SOUND_BARS = [
  18, 34, 52, 72, 44, 60, 86, 54, 38, 66, 92, 74, 48, 30, 56, 78, 96, 68, 42, 58, 84, 66, 40, 28,
  50, 70, 88, 62, 46, 36, 60, 80, 56, 38, 26, 44,
];

const TEMPO_BARS = Array.from({ length: 56 }, (_, i) => {
  const slow = i >= 34 && i <= 44;
  const base = 34 + 40 * Math.abs(Math.sin(i * 0.62) * Math.cos(i * 0.21));
  const detail = 18 * Math.abs(Math.sin(i * 1.7)) * (slow ? 0.25 : 1);
  const quiet = slow ? 0.32 : 1;
  return Math.max(12, Math.round((base + detail) * quiet));
});

const REVIEW_ROWS = [
  { label: "时长、帧数、时间戳", tc: "00:00" },
  { label: "色彩标签 Rec.709", tc: "00:12" },
  { label: "音频与响度 −16 LUFS", tc: "00:24" },
  { label: "每句台词都读得完", tc: "00:36" },
  { label: "最弱段落，并排复看", tc: "00:48" },
];

type CardProps = {
  index: string;
  tag: string;
  title: string;
  desc: string;
  visual: ReactNode;
  className?: string;
  delay?: number;
  link?: { href: string; label: string };
};

function Card({ index, tag, title, desc, visual, className = "", delay = 0, link }: CardProps) {
  return (
    <Reveal className={`${styles.card} ${className}`} delay={delay} amount={0.15}>
      <div className={styles.cardTop}>
        <span className={`mono ${styles.cardIndex}`}>{index}</span>
        <span className={`mono ${styles.cardTag}`}>{tag}</span>
      </div>
      <div className={styles.stage}>{visual}</div>
      <h3 className={styles.cardTitle}>{title}</h3>
      <p className={styles.cardDesc}>{desc}</p>
      {link ? (
        <a
          className={`text-link ${styles.cardLink}`}
          href={link.href}
          target="_blank"
          rel="noreferrer"
        >
          {link.label} <ArrowUpRight size={14} />
        </a>
      ) : null}
    </Reveal>
  );
}

/* ---------- Visual A: portable folder ---------- */
function TreeVisual() {
  return (
    <div className={styles.tree}>
      <div className={styles.treeHead}>
        <span className={`mono ${styles.treePath}`}>skills/cinetic-studio/</span>
        <span className={`mono ${styles.treeBadge}`}>便携</span>
      </div>
      <div className={styles.treeBody}>
        <span className={`mono ${styles.treeScan}`} aria-hidden="true" />
        {TREE_ROWS.map((r) => (
          <div key={r.name} className={styles.treeRow}>
            <span className={`mono ${styles.treeName}`}>{r.name}</span>
            <span className={`mono ${styles.treeNote}`}>{r.note}</span>
          </div>
        ))}
      </div>
      <div className={styles.treeFoot}>
        <span className={`mono ${styles.treeFootLabel}`}>渲染器不限</span>
        <div className={styles.renderers}>
          <span>Skia</span>
          <span>WebGL</span>
          <span>原生编辑器</span>
          <span>3D</span>
        </div>
      </div>
    </div>
  );
}

/* ---------- Visual B: effects tiles ---------- */
function EffectsVisual() {
  return (
    <div className={styles.fxGrid} aria-hidden="true">
      <div className={`${styles.fxTile} ${styles.fx1}`}>
        <i />
      </div>
      <div className={`${styles.fxTile} ${styles.fx2}`}>
        {Array.from({ length: 16 }, (_, i) => (
          <b key={i} />
        ))}
      </div>
      <div className={`${styles.fxTile} ${styles.fx3}`}>
        <i />
        <b />
      </div>
      <div className={`${styles.fxTile} ${styles.fx4}`}>
        <i />
      </div>
      <div className={`${styles.fxTile} ${styles.fx5}`}>
        <i />
        <b />
      </div>
      <div className={`${styles.fxTile} ${styles.fx6}`}>
        <i />
        <b />
        <em />
      </div>
      <div className={`${styles.fxTile} ${styles.fx7}`}>
        <i />
      </div>
      <div className={`${styles.fxTile} ${styles.fx8}`}>
        <i />
        <b />
      </div>
    </div>
  );
}

/* ---------- Visual C: kinetic type ---------- */
function TypeVisual() {
  return (
    <div className={styles.typeStage} aria-hidden="true">
      <div className={styles.typeLine}>
        <span className={styles.typeSlot}>
          <span className={styles.typeOld}>Haben Sie</span>
          <span className={styles.typeNew}>Hast du</span>
        </span>
        <span className={styles.typeKeep}>Zeit?</span>
      </div>
      <div className={`mono ${styles.typeCaption}`}>
        <span className={styles.typeBar} />
        formal → familiar · 一句话，语气就变了
      </div>
    </div>
  );
}

/* ---------- Visual D: sound ---------- */
function SoundVisual() {
  return (
    <div className={styles.sound} aria-hidden="true">
      <div className={styles.soundTop}>
        <span className={`mono ${styles.soundLabel}`}>listen.py — 试听室</span>
        <span className={`mono ${styles.soundLufs}`}>−16 LUFS</span>
      </div>
      <div className={styles.soundBars}>
        {SOUND_BARS.map((h, i) => (
          <span
            key={i}
            style={
              {
                "--h": `${h}%`,
                "--d": `${1.1 + (i % 5) * 0.17}s`,
                "--delay": `${(i % 7) * -0.23}s`,
              } as CSSProperties
            }
          />
        ))}
        <span className={styles.soundHead} />
      </div>
      <div className={styles.soundFacts}>
        <span>
          <b>70</b> 首配乐
        </span>
        <span>
          <b>18</b> 组艺术家
        </span>
        <span>
          <b>57</b> 个音效源
        </span>
      </div>
    </div>
  );
}

/* ---------- Visual E: tempo review ---------- */
function TempoVisual() {
  return (
    <div className={styles.tempo} aria-hidden="true">
      <div className={styles.tempoHead}>
        <span className={`mono ${styles.tempoFile}`}>rough.mp4</span>
        <span className={`mono ${styles.tempoFlag}`}>慢下来的 1.2 秒</span>
      </div>
      <div className={styles.tempoBars}>
        {TEMPO_BARS.map((h, i) => (
          <span key={i} style={{ height: `${h}%` }} />
        ))}
        <span className={styles.tempoWindow} />
        <span className={styles.tempoPlayhead} />
      </div>
      <div className={`mono ${styles.tempoAxis}`}>
        <span>00:00</span>
        <span>00:10</span>
        <span>00:20</span>
        <span>00:30</span>
      </div>
    </div>
  );
}

/* ---------- Visual F: review checklist ---------- */
function ReviewVisual() {
  return (
    <div className={styles.review}>
      {REVIEW_ROWS.map((r) => (
        <div key={r.label} className={styles.reviewRow}>
          <span className={styles.reviewCheck}>
            <Check size={13} />
          </span>
          <span className={styles.reviewLabel}>{r.label}</span>
          <span className={`mono ${styles.reviewTc}`}>{r.tc}</span>
        </div>
      ))}
      <span className={styles.reviewScan} aria-hidden="true" />
    </div>
  );
}

export function Capabilities() {
  return (
    <section id="studio" className={`section ${styles.section}`}>
      <div className="wrap">
        <Reveal className={styles.head}>
          <span className="eyebrow">
            <b>03</b> Studio 里有什么
          </span>
          <div className={styles.headRow}>
            <h2 className="section-title">
              一个文件夹，
              <em>一整套片场</em>。
            </h2>
            <p className="lead">
              《Cinetic
              v3》把导演需要的工具装进一个可移植的文件夹。从第一版样片到交付前的最后一帧，每一步都有趁手的家伙。
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          <Card
            index="01"
            tag="Portable"
            title="可移植的一个文件夹"
            desc="Studio 是一个独立文件夹，和渲染器无关。Python、Skia、原生编辑器、WebGL 或真正的 3D 都能出片；核心命令只依赖 Python 3.10+ 与 FFmpeg。"
            visual={<TreeVisual />}
            className={styles.span7}
            link={{ href: LINKS.studioGuide, label: "Studio 手册" }}
          />
          <Card
            index="02"
            tag="Compositing"
            title="八种合成特效"
            desc="用真实的轮廓驱动转场，在像素网格上对齐两个镜头，让墨迹在两个形状之间流动，或把一束光带过剪辑点。每条都有可运行的示例。"
            visual={<EffectsVisual />}
            className={styles.span5}
            delay={0.08}
            link={{ href: LINKS.effects, label: "特效参考" }}
          />
          <Card
            index="03"
            tag="Typography"
            title="让文字成为事件"
            desc="把共享的词固定在原地，让下一句在它周围生长。好剪辑能让「Haben Sie」变成「Hast du」，而「Zeit?」纹丝不动。"
            visual={<TypeVisual />}
            className={styles.span5}
            link={{ href: LINKS.studioSkill, label: "字体与运动" }}
          />
          <Card
            index="04"
            tag="Sound"
            title="声音与画面同行"
            desc="在本地试听室里按同样响度比较两支配乐，单独检查音效，或让录音里的某个频段驱动画面。素材来源与署名随片交付。"
            visual={<SoundVisual />}
            className={styles.span7}
            delay={0.08}
            link={{ href: LINKS.tools, label: "试听室" }}
          />
          <Card
            index="05"
            tag="Pace"
            title="找到慢下来的那几秒"
            desc="tempo.py 量出整支片子的视觉活动，指出最安静与最热闹的段落，再由你决定：哪一拍的停顿是呼吸，哪一拍该收紧。"
            visual={<TempoVisual />}
            className={styles.span7}
            link={{ href: LINKS.studioGuide, label: "节奏审查" }}
          />
          <Card
            index="06"
            tag="Delivery"
            title="交付前，先看成片"
            desc="review.py 检查时长、解码帧、时间戳、色彩、音频与每句台词的可读时间；把最弱的一段和最强的一段并排再看一遍。"
            visual={<ReviewVisual />}
            className={styles.span5}
            delay={0.08}
            link={{ href: LINKS.studioGuide, label: "成片检查" }}
          />
        </div>
      </div>
    </section>
  );
}
