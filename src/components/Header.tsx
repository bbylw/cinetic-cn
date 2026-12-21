import { useEffect, useState } from "react";
import { INSTALL_CMD, LINKS, REPO } from "../lib/content";
import { scrollToId, setScrollLocked } from "../lib/smooth";
import { CopyButton } from "./CopyButton";
import { Github, Menu, Close } from "./Icons";
import { Mark } from "./Mark";
import styles from "./Header.module.css";

const NAV = [
  { id: "studio", label: "能力" },
  { id: "films", label: "影片" },
  { id: "method", label: "方法" },
  { id: "install", label: "安装" },
  { id: "releases", label: "版本" },
];

function formatStars(n: number) {
  if (n >= 1000) return `${(n / 1000).toFixed(1)}k`;
  return String(n);
}

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);
  const [stars, setStars] = useState(7726);

  useEffect(() => {
    const ids = NAV.map((n) => n.id);
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
      let current = "";
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= 160) current = id;
      }
      setActive(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    let alive = true;
    fetch("https://api.github.com/repos/Leonxlnx/cinetic")
      .then((r) => (r.ok ? r.json() : null))
      .then((data: { stargazers_count?: number } | null) => {
        if (alive && typeof data?.stargazers_count === "number") setStars(data.stargazers_count);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  useEffect(() => {
    setScrollLocked(open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    const onResize = () => {
      if (window.innerWidth > 960) setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
      setScrollLocked(false);
    };
  }, [open]);

  const go = (id: string) => {
    setOpen(false);
    // Let the drawer release the scroll lock before moving.
    window.setTimeout(() => scrollToId(id), open ? 60 : 0);
  };

  return (
    <>
      <header className={`${styles.header} ${scrolled ? styles.scrolled : ""}`}>
        <div className={`wrap ${styles.inner}`}>
          <a
            href="#top"
            className={styles.brand}
            aria-label="Cinetic 首页"
            onClick={(e) => {
              e.preventDefault();
              setOpen(false);
              if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: "smooth" });
            }}
          >
            <Mark size={30} className={styles.mark} />
            <span className={styles.wordmark}>cinetic</span>
            <span className={`mono ${styles.version}`}>v3</span>
          </a>

          <nav className={styles.nav} aria-label="主导航">
            {NAV.map((item) => (
              <button
                key={item.id}
                type="button"
                className={`${styles.link} ${active === item.id ? styles.active : ""}`}
                onClick={() => go(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <div className={styles.actions}>
            <a
              className={styles.starBtn}
              href={REPO}
              target="_blank"
              rel="noreferrer"
              aria-label={`在 GitHub 上查看 Cinetic，${stars} 颗星`}
            >
              <Github size={16} />
              <span className={styles.starCount}>{formatStars(stars)}</span>
            </a>
            <button
              type="button"
              className={`btn btn-primary ${styles.cta}`}
              onClick={() => go("install")}
            >
              安装 Studio
            </button>
            <button
              type="button"
              className={styles.burger}
              aria-label={open ? "关闭菜单" : "打开菜单"}
              aria-expanded={open}
              onClick={() => setOpen((v) => !v)}
            >
              {open ? <Close size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>

      <div className={`${styles.drawer} ${open ? styles.drawerOpen : ""}`} aria-hidden={!open}>
        <div className={styles.drawerInner}>
          <nav className={styles.drawerNav} aria-label="移动端导航">
            {NAV.map((item, i) => (
              <button
                key={item.id}
                type="button"
                className={styles.drawerLink}
                onClick={() => go(item.id)}
                tabIndex={open ? 0 : -1}
              >
                <span className={`mono ${styles.drawerIndex}`}>0{i + 1}</span>
                {item.label}
              </button>
            ))}
          </nav>
          <div className={styles.drawerFoot}>
            <p className={`mono ${styles.drawerCmdLabel}`}>安装 Studio</p>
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
              <Github size={18} /> GitHub · {formatStars(stars)} stars
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
