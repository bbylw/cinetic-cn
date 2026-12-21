import { useEffect, useRef, useState } from "react";
import { INSTALL_CMD, LINKS, REPO, STARS } from "../lib/content";
import { scrollToId, scrollToTop, setScrollLocked } from "../lib/smooth";
import { CopyButton } from "./CopyButton";
import { Github, Menu, Close } from "./Icons";
import { Mark } from "./Mark";
import styles from "./Header.module.css";

const NAV = [
  { id: "studio", label: "能力" },
  { id: "lab", label: "实验室" },
  { id: "films", label: "影片" },
  { id: "method", label: "方法" },
  { id: "briefs", label: "示例" },
];

function formatStars(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const drawerRef = useRef<HTMLDivElement>(null);
  const burgerRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    let frame = 0;
    const update = () => {
      frame = 0;
      setScrolled(window.scrollY > 16);
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    setScrollLocked(open);
    const background = [document.querySelector("main"), document.querySelector("footer")].filter(
      (el): el is HTMLElement => el instanceof HTMLElement,
    );
    for (const el of background) el.inert = open;

    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        burgerRef.current?.focus();
        return;
      }
      if (e.key !== "Tab") return;
      const drawerItems = drawerRef.current
        ? Array.from(
            drawerRef.current.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => el.offsetParent !== null)
        : [];
      const focusables = [burgerRef.current, ...drawerItems].filter((el): el is HTMLElement =>
        Boolean(el),
      );
      if (focusables.length === 0) return;
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };
    const onResize = () => {
      if (window.innerWidth > 1080) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    const focusTimer = window.setTimeout(() => {
      drawerRef.current?.querySelector<HTMLElement>("a[href]")?.focus();
    }, 180);

    return () => {
      window.clearTimeout(focusTimer);
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      for (const el of background) el.inert = false;
      setScrollLocked(false);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Let the drawer release the scroll lock before moving.
    window.setTimeout(() => scrollToId(id), open ? 120 : 0);
  };

  return (
    <>
      <header
        className={`${styles.header} ${scrolled ? styles.scrolled : ""} ${open ? styles.headerOpen : ""}`}
      >
        <div className={`wrap ${styles.inner}`}>
          <a
            href="#top"
            className={styles.brand}
            aria-label="Cinetic 首页"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              scrollToTop();
            }}
          >
            <Mark size={30} className={styles.mark} />
            <span className={styles.wordmark}>cinetic</span>
            <span className={`mono ${styles.version}`}>v3</span>
          </a>

          <nav className={styles.nav} aria-label="主导航">
            {NAV.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.link} ${active === item.id ? styles.active : ""}`}
                aria-current={active === item.id ? "location" : undefined}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className={styles.actions}>
            <a
              className={styles.starBtn}
              href={REPO}
              target="_blank"
              rel="noreferrer"
              aria-label={`在 GitHub 上查看 Cinetic，${STARS} 颗星`}
            >
              <Github size={16} />
              <span className={styles.starCount}>{formatStars(STARS)}</span>
            </a>
            <button
              type="button"
              className={`btn btn-primary ${styles.cta}`}
              onClick={() => go("install")}
            >
              安装 Studio
            </button>
            <button
              ref={burgerRef}
              type="button"
              className={styles.burger}
              aria-label={open ? "关闭菜单" : "打开菜单"}
              aria-expanded={open}
              aria-controls="mobile-nav"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div
        ref={drawerRef}
        id="mobile-nav"
        className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`}
        aria-hidden={!open}
        role="dialog"
        aria-modal={open || undefined}
        aria-label="站内导航"
      >
        <div className={styles.drawerInner}>
          <nav className={styles.drawerNav} aria-label="移动端导航">
            {NAV.map((item, i) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={styles.drawerLink}
                onClick={(e) => {
                  e.preventDefault();
                  go(item.id);
                }}
                tabIndex={open ? 0 : -1}
              >
                <span className={`mono ${styles.drawerIndex}`}>0{i + 1}</span>
                {item.label}
              </a>
            ))}
          </nav>
          <div className={styles.drawerFoot}>
            <button
              type="button"
              className={`btn btn-primary ${styles.drawerCta}`}
              onClick={() => go("install")}
              tabIndex={open ? 0 : -1}
            >
              安装 Studio
            </button>
            <p className={`mono ${styles.drawerCmdLabel}`}>终端安装</p>
            <div className={styles.drawerCmd}>
              <code>{INSTALL_CMD}</code>
              <CopyButton text={INSTALL_CMD} />
            </div>
            <a
              className={styles.drawerGithub}
              href={LINKS.repo}
              target="_blank"
              rel="noreferrer"
              tabIndex={open ? 0 : -1}
            >
              <Github size={18} /> GitHub · {formatStars(STARS)} stars
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
