import { BRIEFS } from "../lib/content";
import { CopyButton } from "./CopyButton";
import { Reveal } from "./Reveal";
import styles from "./Briefs.module.css";

export function Briefs() {
  return (
    <section id="briefs" className={`section theme-cream ${styles.section}`}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">
            <b>07</b> 试试这些 Brief
          </span>
          <div className={styles.headRow}>
            <h2 className="section-title">
              复制，粘贴，
              <em>开拍</em>。
            </h2>
            <p className="lead">
              不知道从哪开始？把下面任意一段交给装了 Studio
              的智能体——或者把它换成你自己的产品。每张提词卡都能一键复制。
            </p>
          </div>
        </Reveal>

        <div className={styles.grid}>
          {BRIEFS.map((b, i) => (
            <Reveal key={b.id} className={styles.card} delay={i * 0.09} amount={0.15}>
              <div className={styles.cardTop}>
                <span className={`mono ${styles.scene}`}>SCENE {b.id}</span>
                <span className={`mono ${styles.meta}`}>{b.meta}</span>
              </div>
              <span className={styles.accent} style={{ background: b.accent }} aria-hidden="true" />
              <div className={styles.cardBody}>
                <h3 className={styles.title}>{b.title}</h3>
                <p className={styles.prompt}>{b.prompt}</p>
              </div>
              <div className={styles.cardFoot}>
                <span className={styles.note}>{b.note}</span>
                <CopyButton text={b.prompt} label="复制 brief" copiedLabel="已复制 brief" />
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.tip} delay={0.05}>
          小提示：在智能体里点名 <code>$cinetic-studio</code>
          ，并说清时长、画幅、是否需要声音。默认交付 1920 × 1080、60 fps。
        </Reveal>
      </div>
    </section>
  );
}
