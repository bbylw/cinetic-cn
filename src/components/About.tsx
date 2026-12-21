import { Reveal } from "./Reveal";
import styles from "./About.module.css";

const PILLARS = [
  {
    n: "01",
    title: "从一句 brief 出发",
    desc: "不需要参考片也能开始。有参考时，告诉智能体要研究哪一刻的节奏与运动：它会比较本地文件，同时为你创作原创画面。",
  },
  {
    n: "02",
    title: "让文字成为事件",
    desc: "每支片只立一个视觉规则，再把它带进字体、转场与真实的产品状态里。观众先读懂一句话，然后才注意到画面动了。",
  },
  {
    n: "03",
    title: "成片与源码一起交付",
    desc: "每条命令、每份素材和每个决定都留在可编辑的工程里。改一个词、换一句台词，重渲一遍，就是另一支片子。",
  },
];

const FORMATS = [
  { name: "单功能演示", time: "16–22 秒" },
  { name: "功能更新", time: "20–28 秒" },
  { name: "开场片 / 发布片", time: "22–32 秒" },
  { name: "视觉文章", time: "25–38 秒" },
  { name: "循环与标志动效", time: "4–10 秒" },
];

export function About() {
  return (
    <section id="about" className="section">
      <div className="wrap">
        <div className={styles.top}>
          <Reveal>
            <span className="eyebrow">
              <b>01</b> 认识 Cinetic
            </span>
            <h2 className="section-title">
              不是模板拼贴，
              <br />是<em>导演的方法</em>。
            </h2>
          </Reveal>

          <Reveal delay={0.12} className={styles.body}>
            <p className={styles.first}>
              <strong>Cinetic v3</strong>{" "}
              是一个为编程智能体打造的运动设计技能。把开场片、功能演示、产品更新或解说片的 brief
              交给你的智能体，Cinetic Studio
              会帮它写脚本、让画面动起来、把剪辑卡在音乐上，并在交付前检查成片。
            </p>
            <p>
              你可以只给一句 brief；也可以给一段参考片，并指出想研究的那一刻。Studio
              会比较本地文件里的节奏与运动，同时为你创作原创画面。
            </p>
            <p>
              默认输出 1920 × 1080、60 fps 的横屏成片。需要竖屏、其他尺寸或时长，在 brief
              里说明即可。
            </p>
          </Reveal>
        </div>

        <div className={styles.pillars}>
          {PILLARS.map((p, i) => (
            <Reveal key={p.n} delay={i * 0.1} className={styles.pillar}>
              <span className={`mono ${styles.pillarNum}`}>{p.n}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.formats}>
          <div className={styles.formatsHead}>
            <span className={`mono ${styles.formatsLabel}`}>开放 brief 的片长建议</span>
            <span className={styles.formatsNote}>不硬凑时长——让内容决定长度</span>
          </div>
          <div className={styles.formatsGrid}>
            {FORMATS.map((f) => (
              <div key={f.name} className={styles.format}>
                <span className={styles.formatName}>{f.name}</span>
                <span className={styles.formatTime}>{f.time}</span>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
