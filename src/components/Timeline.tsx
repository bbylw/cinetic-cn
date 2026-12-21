import { LINKS, RELEASES } from "../lib/content";
import { ArrowUpRight, Star } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Timeline.module.css";

export function Timeline() {
  return (
    <section id="releases" className={`section ${styles.section}`}>
      <div className="wrap">
        <Reveal>
          <span className="eyebrow">
            <b>08</b> 版本
          </span>
          <div className={styles.headRow}>
            <h2 className="section-title">
              还在<em>加速</em>。
            </h2>
            <p className="lead">
              从第一个公开版本到 v3，Cinetic
              把「导演的方法」一步步装进了智能体的工具箱。四个值得记住的版本：
            </p>
          </div>
        </Reveal>

        <div className={styles.rows}>
          {RELEASES.map((r, i) => (
            <Reveal
              key={r.version}
              delay={i * 0.05}
              className={`${styles.row} ${r.current ? styles.current : ""}`}
            >
              <div className={styles.rowVersion}>
                <span className={styles.version}>{r.version}</span>
                {r.current ? (
                  <span className={`mono ${styles.latest}`}>
                    <i />
                    最新
                  </span>
                ) : null}
                <span className={`mono ${styles.date}`}>{r.date}</span>
              </div>
              <div className={styles.rowMain}>
                <h3>{r.title}</h3>
                <p>{r.desc}</p>
                <div className={styles.tags}>
                  {r.tags.map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
              <a
                className={styles.rowLink}
                href={r.link}
                target="_blank"
                rel="noreferrer"
                aria-label={`查看 ${r.version} 发布说明`}
              >
                <ArrowUpRight size={18} />
              </a>
            </Reveal>
          ))}
        </div>

        <Reveal className={styles.foot} delay={0.05}>
          <a className="text-link" href={LINKS.changelog} target="_blank" rel="noreferrer">
            阅读完整更新日志 <ArrowUpRight size={14} />
          </a>
          <span className={`mono ${styles.stars}`}>
            <Star size={13} /> 7,700+ GitHub Stars · MIT Licensed
          </span>
        </Reveal>
      </div>
    </section>
  );
}
