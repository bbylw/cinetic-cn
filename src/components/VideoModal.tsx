import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";
import type { MouseEvent } from "react";
import type { Film } from "../lib/content";
import { setScrollLocked } from "../lib/smooth";
import { Close } from "./Icons";
import styles from "./VideoModal.module.css";

type VideoModalProps = {
  film: Film | null;
  onClose: () => void;
};

export function VideoModal({ film, onClose }: VideoModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!film) return;
    const previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const background = [
      document.querySelector("header"),
      document.querySelector("main"),
      document.querySelector("footer"),
    ].filter((el): el is HTMLElement => el instanceof HTMLElement);
    for (const el of background) el.inert = true;
    setScrollLocked(true);
    const focusTimer = window.setTimeout(() => closeRef.current?.focus(), 90);

    const getFocusable = () => {
      if (!dialogRef.current) return [];
      return Array.from(
        dialogRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        ),
      ).filter((el) => el.offsetParent !== null);
    };

    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
        return;
      }
      if (e.key !== "Tab") return;
      const focusable = getFocusable();
      if (focusable.length === 0) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    window.addEventListener("keydown", onKey, true);
    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey, true);
      for (const el of background) el.inert = false;
      setScrollLocked(false);
      previous?.focus({ preventScroll: true });
    };
  }, [film, onClose]);

  return (
    <AnimatePresence>
      {film ? (
        <motion.div
          className={styles.backdrop}
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0 }}
          transition={{ duration: 0.3 }}
          onClick={onClose}
        >
          <motion.div
            ref={dialogRef}
            className={styles.dialog}
            role="dialog"
            aria-modal="true"
            aria-labelledby="video-modal-title"
            aria-describedby="video-modal-desc"
            initial={reduce ? false : { opacity: 0, y: 26, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? undefined : { opacity: 0, y: 18, scale: 0.98 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e: MouseEvent<HTMLDivElement>) => e.stopPropagation()}
          >
            <div className={styles.head}>
              <div>
                <h3 id="video-modal-title">{film.title}</h3>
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
                tabIndex={-1}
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
              <p id="video-modal-desc">{film.desc}</p>
              {film.credits ? (
                <a className="text-link" href={film.credits} target="_blank" rel="noreferrer">
                  音乐与素材署名
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
