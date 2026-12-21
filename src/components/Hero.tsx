import { motion, useMotionValue, useReducedMotion, useSpring } from "motion/react";
import { useState } from "react";
import type { KeyboardEvent, PointerEvent } from "react";
import { FEATURED_FILM, INSTALL_CMD, PALETTES } from "../lib/content";
import type { Film } from "../lib/content";
import { scrollToId } from "../lib/smooth";
import { CopyButton } from "./CopyButton";
import { Play } from "./Icons";
import { InkFlow } from "./InkFlow";
import { Mark } from "./Mark";
import styles from "./Hero.module.css";

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.085, delayChildren: 0.1 } },
};

const rise = {
  hidden: { y: "115%" },
  show: { y: "0%", transition: { duration: 1.05, ease: [0.16, 1, 0.3, 1] as const } },
};

const fade = {
  hidden: { opacity: 0, y: 18 },
  show: { opacity: 1, y: 0, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] as const } },
};

type HeroProps = {
  onPlay: (film: Film) => void;
};

export function Hero({ onPlay }: HeroProps) {
  const reduce = useReducedMotion();
  const rx = useMotionValue(0);
  const ry = useMotionValue(0);
  const srx = useSpring(rx, { stiffness: 110, damping: 18, mass: 0.6 });
  const sry = useSpring(ry, { stiffness: 110, damping: 18, mass: 0.6 });
  const [paletteId, setPaletteId] = useState<string>(PALETTES[0].id);
  const palette = PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0];

  const handleMove = (e: PointerEvent<HTMLDivElement>) => {
    if (reduce || e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    ry.set(px * 11);
    rx.set(-py * 8);
  };

  const handleLeave = () => {
    rx.set(0);
    ry.set(0);
  };

  const handlePaletteKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = PALETTES.findIndex((p) => p.id === paletteId);
    let next = current;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % PALETTES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (current - 1 + PALETTES.length) % PALETTES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PALETTES.length - 1;
    else return;
    e.preventDefault();
    const id = PALETTES[next].id;
    setPaletteId(id);
    window.requestAnimationFrame(() => document.getElementById(`hero-ink-${id}`)?.focus());
  };

  return (
    <section className={styles.hero} id="top">
      <div className={styles.grid} aria-hidden="true" />
      <div className={styles.glow} aria-hidden="true" />

      <div className={`wrap ${styles.inner}`}>
        <motion.div
          className={styles.copy}
          variants={container}
          initial={reduce ? false : "hidden"}
          animate="show"
        >
          <motion.div className={styles.badge} variants={fade}>
            <span className={styles.pulse} />
            <span className="mono">v3.0.0 已发布</span>
            <span className={styles.badgeDivider} />
            <span>Motion design for coding agents</span>
          </motion.div>

          <h1 className={styles.title}>
            <span className={styles.line}>
              <motion.span className={styles.word} variants={rise}>
                把一句
              </motion.span>
              <motion.span className={`${styles.word} ${styles.brief}`} variants={rise}>
                brief
              </motion.span>
              <motion.span className={styles.word} variants={rise}>
                ，
              </motion.span>
            </span>
            <span className={styles.line}>
              <motion.span className={styles.word} variants={rise}>
                拍成一部
              </motion.span>
              <motion.span className={`${styles.word} ${styles.film} serif`} variants={rise}>
                电影
              </motion.span>
              <motion.span className={styles.word} variants={rise}>
                。
              </motion.span>
            </span>
          </h1>

          <motion.p className={styles.sub} variants={fade}>
            <strong>Cinetic</strong> 是为编程智能体打造的运动设计技能。给它一个
            brief——开场片、功能演示、产品更新或解说片——它会写脚本、做动画、卡音乐、查成片。交付的不只是影片，还有能改的代码。
          </motion.p>

          <motion.div className={styles.ctas} variants={fade}>
            <button type="button" className="btn btn-primary" onClick={() => scrollToId("install")}>
              安装 Studio
            </button>
            <button
              type="button"
              className={`btn btn-ghost ${styles.watch}`}
              onClick={() => onPlay(FEATURED_FILM)}
            >
              <span className={styles.playDot}>
                <Play size={11} />
              </span>
              观看 60 秒短片
            </button>
          </motion.div>

          <motion.div className={styles.cmdBar} variants={fade}>
            <span className={`mono ${styles.prompt}`}>$</span>
            <code className="mono">{INSTALL_CMD}</code>
            <CopyButton text={INSTALL_CMD} />
          </motion.div>

          <motion.dl className={styles.stats} variants={fade}>
            <div className={styles.stat}>
              <dt className="mono">GitHub Stars</dt>
              <dd>
                7.7k<span>+</span>
              </dd>
            </div>
            <div className={styles.stat}>
              <dt className="mono">合成特效</dt>
              <dd>
                8<span> 种</span>
              </dd>
            </div>
            <div className={styles.stat}>
              <dt className="mono">源码交付</dt>
              <dd>
                100<span>%</span>
              </dd>
            </div>
          </motion.dl>
        </motion.div>

        <div
          className={styles.stage}
          onPointerMove={handleMove}
          onPointerLeave={handleLeave}
          style={{ perspective: 1200 }}
        >
          <motion.div
            className={styles.monitorWrap}
            initial={reduce ? false : { opacity: 0, y: 46, rotate: 1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1], delay: 0.25 }}
          >
            <motion.div
              className={styles.monitor}
              style={reduce ? undefined : { rotateX: srx, rotateY: sry }}
              aria-hidden="true"
            >
              <div className={styles.perf} aria-hidden="true" />
              <div className={styles.screen}>
                <InkFlow
                  className={styles.ink}
                  seed={3}
                  base={palette.canvas.base}
                  mid={palette.canvas.mid}
                  light={palette.canvas.light}
                  accent={palette.canvas.accent}
                />
                <div className={`mono ${styles.screenTop}`}>
                  <span className={styles.rec}>
                    <i />
                    REC
                  </span>
                  <span>SHOT 046</span>
                </div>
                <div className={styles.jump} aria-hidden="true">
                  jump
                </div>
                <div className={`mono ${styles.screenBottom}`}>
                  <span>00:46:12</span>
                  <span>1920 × 1080 · 60 FPS</span>
                </div>
                <span className={`mono ${styles.cross} ${styles.crossA}`} aria-hidden="true">
                  +
                </span>
                <span className={`mono ${styles.cross} ${styles.crossB}`} aria-hidden="true">
                  +
                </span>
              </div>
              <div className={styles.perf} aria-hidden="true" />
            </motion.div>

            <div className={`${styles.floatCard} mono`} aria-hidden="true">
              ink ={" "}
              <span className={styles.floatValue} style={{ color: palette.ink[4] }}>
                "{palette.id}"
              </span>
            </div>

            <div
              className={styles.floatPalette}
              role="radiogroup"
              aria-label="切换展示墨水配色"
              onKeyDown={handlePaletteKey}
            >
              {PALETTES.map((p) => (
                <button
                  key={p.id}
                  id={`hero-ink-${p.id}`}
                  type="button"
                  role="radio"
                  aria-checked={palette.id === p.id}
                  aria-label={`${p.zh} · ${p.desc}`}
                  title={`${p.zh} · ${p.desc}`}
                  tabIndex={palette.id === p.id ? 0 : -1}
                  className={`${styles.swatch} ${palette.id === p.id ? styles.swatchActive : ""}`}
                  style={{ background: p.swatch }}
                  onClick={() => setPaletteId(p.id)}
                />
              ))}
              <span className={`mono ${styles.swatchLabel}`}>{palette.name}</span>
            </div>

            <div className={styles.seal} aria-hidden="true">
              <svg viewBox="0 0 120 120" className={styles.sealRing}>
                <defs>
                  <path
                    id="seal-circle"
                    d="M 60,60 m -44,0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                  />
                </defs>
                <text className={styles.sealText}>
                  <textPath href="#seal-circle">
                    EDITABLE SOURCE · CINETIC STUDIO V3 · THE FILM ·
                  </textPath>
                </text>
              </svg>
              <span className={styles.sealCenter}>
                <Mark size={26} />
              </span>
            </div>
          </motion.div>

          <div className={`mono ${styles.caption}`}>
            <span>FIG. 01 — 影片与代码一起交付</span>
            <span className={styles.captionRight}>CINETIC V3 / 2026</span>
          </div>
        </div>
      </div>
    </section>
  );
}
