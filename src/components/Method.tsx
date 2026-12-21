import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { METHODS } from "../lib/content";
import { Reveal } from "./Reveal";
import styles from "./Method.module.css";

export function Method() {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const step = METHODS[active];
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);

  useEffect(() => {
    const tab = tabRefs.current[active];
    const rail = tab?.parentElement;
    if (!tab || !rail) return;
    const left = tab.offsetLeft - rail.clientWidth / 2 + tab.clientWidth / 2;
    rail.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % METHODS.length;
    else if (e.key === "ArrowLeft") next = (active - 1 + METHODS.length) % METHODS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = METHODS.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="method" className={`section ${styles.section}`}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">
            <b>06</b> 导演方法
          </span>
          <div className={styles.headRow}>
            <h2 className="section-title">
              一帧一帧，
              <em>都有章法</em>。
            </h2>
            <p className="lead">
              Studio 把导演的方法写成了智能体能照着做的步骤——它不是滤镜菜单，而是一张从 brief
              到成片的剪辑台。点开任意一站看看。
            </p>
          </div>
        </Reveal>

        <Reveal className={styles.railWrap} delay={0.06}>
          <span className={`mono ${styles.railHint}`} aria-hidden="true">
            左右滑动，查看全部五站
          </span>
          <div
            className={styles.rail}
            role="tablist"
            aria-label="剪辑台的五个阶段"
            onKeyDown={onKeyDown}
          >
            {METHODS.map((m, i) => (
              <button
                key={m.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`method-tab-${m.id}`}
                aria-selected={active === i}
                aria-controls="method-panel"
                tabIndex={active === i ? 0 : -1}
                className={`${styles.stop} ${active === i ? styles.stopActive : ""}`}
                onClick={() => setActive(i)}
              >
                <span className={`mono ${styles.stopTime}`}>{m.time}</span>
                <span className={`mono ${styles.stopNum}`}>0{i + 1}</span>
                <span className={styles.stopName}>{m.name}</span>
                <span className={styles.stopBar} aria-hidden="true" />
              </button>
            ))}
          </div>

          <div
            className={styles.panel}
            id="method-panel"
            role="tabpanel"
            aria-labelledby={`method-tab-${step.id}`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={step.id}
                className={styles.panelInner}
                initial={reduce ? false : { opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, y: -10 }}
                transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.panelMain}>
                  <span className={`mono ${styles.panelKicker}`}>
                    <b>{step.time}</b> · {step.name}
                  </span>
                  <h3 className={styles.panelTitle}>{step.title}</h3>
                  <p className={styles.panelDesc}>{step.desc}</p>
                  <ul className={styles.bullets}>
                    {step.bullets.map((b) => (
                      <li key={b}>{b}</li>
                    ))}
                  </ul>
                  <a className="text-link" href={step.link} target="_blank" rel="noreferrer">
                    {step.linkLabel}
                  </a>
                </div>

                <div className={styles.panelAside}>
                  <span className={`mono ${styles.asideLabel}`}>{step.snippetLabel}</span>
                  <code className={`mono ${styles.asideCode}`}>
                    <span className={styles.asidePrompt}>$ </span>
                    {step.snippet}
                  </code>
                  <span className={`mono ${styles.asideFoot}`}>CINETIC STUDIO · V3.0.0</span>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
