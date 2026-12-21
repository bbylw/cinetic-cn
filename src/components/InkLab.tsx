import { useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import { LINKS, PALETTES } from "../lib/content";
import { CopyButton } from "./CopyButton";
import { Play } from "./Icons";
import { InkSplash } from "./InkSplash";
import { Reveal } from "./Reveal";
import styles from "./InkLab.module.css";

const CODE_COLOR: Record<string, string> = {
  Cobalt: "#79c1fa",
  Coral: "#ff9687",
  Lagoon: "#6fe0d6",
};

export function InkLab() {
  const [paletteId, setPaletteId] = useState<string>("Cobalt");
  const [playKey, setPlayKey] = useState(0);
  const frameRef = useRef<HTMLSpanElement>(null);
  const paletteRefs = useRef<(HTMLButtonElement | null)[]>([]);

  const palette = PALETTES.find((p) => p.id === paletteId) ?? PALETTES[0];
  const isCobalt = palette.id === "Cobalt";
  const cli = `python examples/jump/ink.py ${isCobalt ? "" : `--ink ${palette.id} `}--frame 270`;

  const choose = (id: string) => {
    if (id === palette.id) return;
    setPaletteId(id);
    setPlayKey((k) => k + 1);
  };

  const onPaletteKeyDown = (e: KeyboardEvent<HTMLDivElement>) => {
    const current = PALETTES.findIndex((p) => p.id === palette.id);
    let next = current;
    if (e.key === "ArrowRight" || e.key === "ArrowDown") next = (current + 1) % PALETTES.length;
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp")
      next = (current - 1 + PALETTES.length) % PALETTES.length;
    else if (e.key === "Home") next = 0;
    else if (e.key === "End") next = PALETTES.length - 1;
    else return;
    e.preventDefault();
    const target = PALETTES[next];
    choose(target.id);
    window.requestAnimationFrame(() => paletteRefs.current[next]?.focus());
  };

  return (
    <section id="lab" className={`section theme-cream ${styles.section}`}>
      <span className={`mono ${styles.bgCode}`} aria-hidden="true">
        00:46
      </span>

      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.head}>
          <span className="eyebrow">
            <b>04</b> 影片与代码一起交付
          </span>
          <h2 className="section-title">
            00:46，改<em>一个词</em>。
          </h2>
          <p className="lead">
            在 Cinetic v3 开场片里，编辑把 <code className={styles.inlineCode}>ink = "Cobalt"</code>{" "}
            改成 <code className={styles.inlineCode}>ink = "Coral"</code>
            ，同一段五秒的「jump」就换了一种墨水。现在，换一种墨水试试。
          </p>
        </Reveal>

        <div className={styles.grid}>
          <Reveal className={styles.editorCol}>
            <div className={styles.editor}>
              <div className={styles.editorBar}>
                <span className={`mono ${styles.file}`}>
                  <i />
                  <i />
                  <i />
                  examples/jump/ink.py
                </span>
                <span className={`mono ${styles.lang}`}>PYTHON</span>
              </div>

              <div className={styles.code} aria-label="示例代码">
                <div className={styles.codeLine}>
                  <span className={styles.ln}>1</span>
                  <code>
                    <span className={styles.cmt}># 改一个词，重渲同一段五秒的「jump」</span>
                  </code>
                </div>
                <div className={`${styles.codeLine} ${styles.active}`}>
                  <span className={styles.ln}>2</span>
                  <code>
                    ink ={" "}
                    <span className={styles.str} style={{ color: CODE_COLOR[palette.id] }}>
                      "{palette.id}"
                    </span>
                  </code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.ln}>3</span>
                  <code>&nbsp;</code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.ln}>4</span>
                  <code>
                    <span className={styles.kw}>def</span> <span className={styles.fn}>frame</span>
                    (at, palette):
                  </code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.ln}>5</span>
                  <code>
                    {"    "}surface = sk.Surface(<span className={styles.num}>1920</span>,{" "}
                    <span className={styles.num}>1080</span>)
                  </code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.ln}>6</span>
                  <code>
                    {"    "}spring.<span className={styles.fn}>draw</span>(surface.getCanvas(), at,
                    palette)
                  </code>
                </div>
                <div className={styles.codeLine}>
                  <span className={styles.ln}>7</span>
                  <code>
                    {"    "}
                    <span className={styles.kw}>return</span> cv.cvtColor(rgba, cv.COLOR_RGBA2RGB)
                  </code>
                </div>
              </div>

              <div className={styles.editorFoot}>
                <div
                  className={styles.paletteRow}
                  role="radiogroup"
                  aria-label="选择墨水颜色"
                  onKeyDown={onPaletteKeyDown}
                >
                  {PALETTES.map((p, i) => (
                    <button
                      key={p.id}
                      ref={(el) => {
                        paletteRefs.current[i] = el;
                      }}
                      type="button"
                      role="radio"
                      aria-checked={p.id === palette.id}
                      tabIndex={p.id === palette.id ? 0 : -1}
                      title={`${p.zh} · ${p.desc}`}
                      className={`${styles.paletteBtn} ${p.id === palette.id ? styles.paletteActive : ""}`}
                      onClick={() => choose(p.id)}
                    >
                      <span className={styles.dot} style={{ background: p.swatch }} />
                      {p.name}
                    </button>
                  ))}
                </div>
                <button
                  type="button"
                  className={styles.replay}
                  onClick={() => setPlayKey((k) => k + 1)}
                >
                  <Play size={11} />
                  再溅一次
                </button>
              </div>
            </div>

            <div className={styles.note}>
              <p>
                在示例项目中，运行 <code className={`${styles.cmd} ${styles.cmdCli}`}>{cli}</code>
                ，就会得到 <code className={styles.cmd}>{palette.id}-270.png</code>。
              </p>
              <div className={styles.noteActions}>
                <CopyButton text={cli} label="复制命令" copiedLabel="已复制命令" />
                <a className="text-link" href={LINKS.examplesJump} target="_blank" rel="noreferrer">
                  查看 jump 示例
                </a>
              </div>
            </div>
          </Reveal>

          <Reveal className={styles.previewCol} delay={0.1}>
            <div className={styles.preview}>
              <InkSplash palette={palette} playKey={playKey} frameRef={frameRef} />
              <span
                key={playKey}
                className={`${styles.jump} ${styles.jumpPlay}`}
                aria-hidden="true"
              >
                jump
              </span>
              <div className={`mono ${styles.previewTop}`}>
                <span>examples/jump</span>
                <span>SHOT 046</span>
              </div>
              <div className={`mono ${styles.previewBottom}`}>
                <span className={styles.fname}>{palette.id}-270.png</span>
                <span className={styles.frameCount}>
                  FRAME <span ref={frameRef}>000</span>/299
                </span>
              </div>
            </div>
            <div className={styles.previewMeta}>
              <p>
                <strong>{palette.zh}</strong> · {palette.desc}
              </p>
              <p className="mono">1920 × 1080 · 60 FPS · 300 帧 / 5 秒</p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
