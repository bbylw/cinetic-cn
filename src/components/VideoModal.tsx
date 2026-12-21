import { AnimatePresence, motion } from "motion/react";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import type { Film } from "../lib/content";
import { setScrollLocked } from "../lib/smooth";
import { ArrowUpRight, Close } from "./Icons";
import styles from "./VideoModal.module.css";

type VideoModalProps = {
  film: Film | null;
  onClose: () => void;
};

export function VideoModal({ film, onClose }: VideoModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!film) return;
    setScrollLocked(true);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 120);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      setScrollLocked(false);
    };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film ? (
        <motion.div
          className={styles.backdrop}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-label={film.title}
            initial={{ opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
          >
            <div className={styles.head}>
              <div>
                <h3>{film.title}</h3>
                <p className="mono">
                  {film.runtime} · {film.format} · {film.sound}
                </p>
              </div>
              <button
                ref={closeRef}
                type="button"
                className={styles.close}
                onClick={onClose}
                aria-label="关闭播放器"
              >
                <Close size={20} />
              </button>
            </div>

            <div className={styles.player}>
              <video
                key={film.id}
                src={film.src}
                poster={film.poster}
                controls
                autoPlay
                playsInline
                preload="metadata"
              >
                {film.captions ? (
                  <track kind="captions" src={film.captions} srcLang="en" label="English" default />
                ) : null}
              </video>
            </div>

            <div className={styles.foot}>
              <p>{film.desc}</p>
              {film.credits ? (
                <a className="text-link" href={film.credits} target="_blank" rel="noreferrer">
                  音乐与素材署名 <ArrowUpRight size={14} />
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
