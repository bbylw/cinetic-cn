import { useEffect, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { INSTALL_TABS, PROCESS_STEPS } from "../lib/content";
import { CopyButton } from "./CopyButton";
import { Reveal } from "./Reveal";
import styles from "./Install.module.css";

function Command({ cmd }: { cmd: string }) {
  const parts = cmd.split(" ");
  return (
    <code className={styles.cmd}>
      {parts.map((part, i) => {
        const isFlag = part.startsWith("--") || part.startsWith("-");
        const isAction = i === 0 || (i === 1 && parts[0] === "npx");
        const cls = isFlag ? styles.flag : isAction ? styles.action : undefined;
        return (
          <span key={`${part}-${i}`} className={cls}>
            {part}
            {i < parts.length - 1 ? " " : ""}
          </span>
        );
      })}
    </code>
  );
}

export function Install() {
  const [active, setActive] = useState(0);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = INSTALL_TABS[active];
  const allCommands = tab.lines.map((l) => l.cmd).join("\n");

  useEffect(() => {
    const tabEl = tabRefs.current[active];
    const list = tabEl?.parentElement;
    if (!tabEl || !list) return;
    const left = tabEl.offsetLeft - list.clientWidth / 2 + tabEl.clientWidth / 2;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    list.scrollTo({ left: Math.max(0, left), behavior: reduce ? "auto" : "smooth" });
  }, [active]);

  const onKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    let next = active;
    if (e.key === "ArrowRight") next = (active + 1) % INSTALL_TABS.length;
    else if (e.key === "ArrowLeft") next = (active - 1 + INSTALL_TABS.length) % INSTALL_TABS.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = INSTALL_TABS.length - 1;
    else return;
    e.preventDefault();
    setActive(next);
    tabRefs.current[next]?.focus();
  };

  return (
    <section id="install" className={`section theme-dark grain ${styles.section}`}>
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.top}>
          <Reveal>
            <span className="eyebrow">
              <b>02</b> 快速开始
            </span>
            <h2 className="section-title">
              三分钟，
              <em>开拍。</em>
            </h2>
            <p className="lead">
              选一种方式安装 Studio，然后在编程智能体里点名{" "}
              <code className={styles.inlineCode}>$cinetic-studio</code>。剩下的，交给导演。
            </p>
          </Reveal>

          <div className={styles.steps}>
            {PROCESS_STEPS.map((s, i) => (
              <Reveal key={s.n} delay={0.06 * i} className={styles.step}>
                <span className={`mono ${styles.stepNum}`}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.desc}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <Reveal className={styles.panelWrap} delay={0.08}>
          <div
            className={styles.tabs}
            role="tablist"
            aria-label="选择安装方式"
            onKeyDown={onKeyDown}
          >
            {INSTALL_TABS.map((t, i) => (
              <button
                key={t.id}
                ref={(el) => {
                  tabRefs.current[i] = el;
                }}
                type="button"
                role="tab"
                id={`install-tab-${t.id}`}
                aria-selected={active === i}
                aria-controls={`install-panel-${t.id}`}
                tabIndex={active === i ? 0 : -1}
                className={`${styles.tab} ${active === i ? styles.tabActive : ""}`}
                onClick={() => setActive(i)}
              >
                {t.label}
                <span className={`mono ${styles.tabHint}`}>{t.hint}</span>
              </button>
            ))}
          </div>

          <div
            className={styles.terminal}
            role="tabpanel"
            id={`install-panel-${tab.id}`}
            aria-labelledby={`install-tab-${tab.id}`}
          >
            <div className={styles.bar}>
              <div className={styles.dots} aria-hidden="true">
                <i />
                <i />
                <i />
              </div>
              <span className={`mono ${styles.barTitle}`}>
                ~/cinetic — {tab.id === "claude" ? "claude code" : "zsh"}
              </span>
              <CopyButton text={allCommands} onDark label="复制命令" />
            </div>
            <div className={styles.lines}>
              {tab.lines.map((line, i) => (
                <div key={i} className={styles.line}>
                  <span className={`mono ${styles.ps}`} aria-hidden="true">
                    {line.prompt}
                  </span>
                  <Command cmd={line.cmd} />
                </div>
              ))}
            </div>
            <p className={styles.note}>{tab.note}</p>
          </div>

          <ul className={styles.reqRow} aria-label="本地渲染要求">
            <li>Python 3.10+</li>
            <li>FFmpeg · libx264 · ffprobe</li>
            <li>可选：numpy · scipy · skia-python · uharfbuzz · opencv-python-headless</li>
            <li>渲染器不限：Skia / WebGL / 原生编辑器 / 3D</li>
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
