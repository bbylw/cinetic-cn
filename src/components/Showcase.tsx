import { useEffect, useRef } from "react";
import { FEATURED_FILM, FILMS, LINKS } from "../lib/content";
import type { Film } from "../lib/content";
import { Play, Speaker } from "./Icons";
import { Reveal } from "./Reveal";
import styles from "./Showcase.module.css";

type FilmCardProps = {
  film: Film;
  onOpen: (film: Film) => void;
  className: string;
  delay?: number;
};

function FilmCard({ film, onOpen, className, delay = 0 }: FilmCardProps) {
  const videoRef = useRef<HTMLVideoElement>(null);

  // On touch devices there is no hover: loop the muted preview while in view.
  useEffect(() => {
    const v = videoRef.current;
    if (!v) return;
    if (!window.matchMedia("(hover: none)").matches) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        if (entry.isIntersecting) {
          if (v.readyState < 2) v.load();
          v.play().catch(() => {});
        } else {
          v.pause();
        }
      },
      { threshold: 0.55 },
    );
    io.observe(v);
    return () => io.disconnect();
  }, []);

  const play = () => {
    const v = videoRef.current;
    if (!v) return;
    if (v.readyState < 2) v.load();
    v.play().catch(() => {});
  };

  const stop = () => {
    const v = videoRef.current;
    if (!v) return;
    v.pause();
    try {
      v.currentTime = 0;
    } catch {
      // seek can fail before metadata is ready
    }
  };

  return (
    <Reveal className={className} delay={delay} amount={0.1}>
      <button
        type="button"
        className={`${styles.card} ${film.orientation === "portrait" ? styles.cardPortrait : ""}`}
        onClick={() => onOpen(film)}
        onPointerEnter={(e) => {
          if (e.pointerType === "mouse") play();
        }}
        onPointerLeave={(e) => {
          if (e.pointerType === "mouse") stop();
        }}
        aria-label={`播放《${film.title}》，${film.runtime}，${film.format}，${film.sound}`}
      >
        <video
          ref={videoRef}
          className={styles.video}
          src={film.src}
          poster={film.poster}
          muted
          loop
          playsInline
          preload="none"
          tabIndex={-1}
          aria-hidden="true"
        />
        <span className={styles.cardShade} aria-hidden="true" />
        <span className={`mono ${styles.cardTop}`} aria-hidden="true">
          <span className={styles.chip}>{film.runtime}</span>
          <span className={styles.chip}>
            {film.sound.includes("静音") ? <Speaker size={12} /> : null}
            {film.tags[0]}
          </span>
        </span>
        <span className={styles.cardPlay} aria-hidden="true">
          <Play size={17} />
        </span>
        <span className={styles.cardMeta}>
          <span className={styles.cardTitle}>{film.title}</span>
          <span className={styles.cardDesc}>{film.desc}</span>
        </span>
      </button>
    </Reveal>
  );
}

type ShowcaseProps = {
  onOpen: (film: Film) => void;
};

export function Showcase({ onOpen }: ShowcaseProps) {
  return (
    <section id="films" className={`section theme-dark grain ${styles.section}`}>
      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.head}>
          <span className="eyebrow">
            <b>05</b> 作品
          </span>
          <div className={styles.headRow}>
            <h2 className="section-title">
              先看<em>成片</em>。
            </h2>
            <p className="lead">
              这些影片都由编程智能体使用 Cinetic 制作——包括这支 60 秒的 v3
              开场片。点开任意一支，带上声音看。
            </p>
          </div>
        </Reveal>

        <Reveal className={styles.featuredWrap} delay={0.06}>
          <button
            type="button"
            className={styles.featured}
            onClick={() => onOpen(FEATURED_FILM)}
            aria-label={`播放《${FEATURED_FILM.title}》，60 秒，带声音`}
          >
            <img
              className={styles.featuredPoster}
              src={FEATURED_FILM.poster}
              alt=""
              loading="lazy"
              decoding="async"
            />
            <span className={styles.featuredShade} aria-hidden="true" />
            <span className={`mono ${styles.featuredTop}`} aria-hidden="true">
              <span className={styles.featuredTag}>FEATURED FILM</span>
              <span className={styles.featuredTag}>{FEATURED_FILM.runtime} · 带声音</span>
            </span>
            <span className={styles.bigPlay} aria-hidden="true">
              <Play size={28} />
            </span>
            <span className={styles.featuredMeta}>
              <span className={styles.featuredTitle}>{FEATURED_FILM.title}</span>
              <span className={styles.featuredSub}>{FEATURED_FILM.desc}</span>
              <span className={`mono ${styles.featuredSpecs}`}>
                {FEATURED_FILM.format} · {FEATURED_FILM.sound} · {FEATURED_FILM.madeWith}
              </span>
            </span>
          </button>
        </Reveal>

        <div className={styles.grid}>
          <FilmCard film={FILMS[0]} onOpen={onOpen} className={styles.cardKiln} delay={0.02} />
          <FilmCard film={FILMS[2]} onOpen={onOpen} className={styles.cardQuire} delay={0.1} />
          <FilmCard film={FILMS[1]} onOpen={onOpen} className={styles.cardLedgerly} delay={0.06} />
          <FilmCard film={FILMS[3]} onOpen={onOpen} className={styles.cardHalden} delay={0.1} />
        </div>

        <Reveal className={styles.credit} delay={0.05}>
          <p>
            四支短片与 v3 开场片均以 MIT 许可随项目发布；部分音乐与素材来自第三方，署名见各片
            credits。
          </p>
          <div className={styles.creditLinks}>
            <a href={LINKS.mediaReadme} target="_blank" rel="noreferrer">
              媒体分支说明
            </a>
            <a href={LINKS.mediaCredits} target="_blank" rel="noreferrer">
              v3 开场片署名
            </a>
            <a href={LINKS.examplesLaunch} target="_blank" rel="noreferrer">
              跟着剪辑图学开场片
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
