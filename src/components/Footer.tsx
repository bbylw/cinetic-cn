import { INSTALL_CMD, LINKS } from "../lib/content";
import { scrollToId, scrollToTop } from "../lib/smooth";
import { CopyButton } from "./CopyButton";
import { Github } from "./Icons";
import { Mark } from "./Mark";
import { Reveal } from "./Reveal";
import styles from "./Footer.module.css";

const BROWSE = [
  { id: "studio", label: "Studio 能力" },
  { id: "lab", label: "墨迹实验室" },
  { id: "films", label: "影片" },
  { id: "method", label: "导演方法" },
  { id: "briefs", label: "示例 Brief" },
];

const RESOURCES = [
  { href: LINKS.studioGuide, label: "Studio 手册" },
  { href: LINKS.studioSkill, label: "Studio 技能说明" },
  { href: LINKS.effects, label: "八种合成特效" },
  { href: LINKS.tools, label: "工具参考" },
  { href: LINKS.brand, label: "品牌标志规范" },
];

const MORE = [
  { href: LINKS.examplesJump, label: "示例：改一个词" },
  { href: LINKS.examplesLaunch, label: "示例：开场片剪辑" },
  { href: LINKS.mediaReadme, label: "媒体分支说明" },
  { href: LINKS.mediaCredits, label: "开场片署名" },
  { href: LINKS.release, label: "v3.0.0 发布" },
];

export function Footer() {
  return (
    <footer className={`theme-dark grain ${styles.footer}`}>
      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.cta}>
          <Mark size={46} dark className={styles.ctaMark} />
          <h2 className={styles.ctaTitle}>
            <span>现在，让智能体</span>
            <span className={styles.ctaLineTwo}>
              <em>开拍</em>。
            </span>
          </h2>
          <p className={styles.ctaSub}>
            安装 Cinetic Studio，把下一支开场片交给编程智能体——记得把源码也一起收下。
          </p>
          <div className={styles.cmdBar}>
            <span className={`mono ${styles.prompt}`}>$</span>
            <code className="mono">{INSTALL_CMD}</code>
            <CopyButton text={INSTALL_CMD} onDark />
          </div>
          <div className={styles.ctaBtns}>
            <a className="btn btn-primary" href={LINKS.repo} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub
            </a>
            <a className="btn btn-ghost" href={LINKS.release} target="_blank" rel="noreferrer">
              v3.0.0 发布说明
            </a>
          </div>
        </Reveal>

        <div className={styles.footerGrid}>
          <div className={styles.brandCol}>
            <div className={styles.brandRow}>
              <Mark size={30} dark />
              <span className={styles.wordmark}>cinetic</span>
            </div>
            <p>
              为编程智能体打造的运动设计技能。
              <br />
              影片和代码，一起交付。
            </p>
            <p className={`mono ${styles.license}`}>MIT © 2026 Leonxlnx</p>
          </div>

          <nav className={styles.linksCol} aria-label="站内导航">
            <h3 className="mono">浏览</h3>
            {BROWSE.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToId(item.id);
                }}
              >
                {item.label}
              </a>
            ))}
          </nav>

          <nav className={styles.linksCol} aria-label="文档资源">
            <h3 className="mono">资源</h3>
            {RESOURCES.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </nav>

          <nav className={styles.linksCol} aria-label="更多资料">
            <h3 className="mono">更多</h3>
            {MORE.map((item) => (
              <a key={item.href} href={item.href} target="_blank" rel="noreferrer">
                {item.label}
              </a>
            ))}
          </nav>
        </div>

        <div className={styles.bottom}>
          <p className={styles.legal}>影片、品牌标志与第三方素材归原作者及相应权利人所有。</p>
          <div className={styles.bottomMeta}>
            <span className={`mono ${styles.built}`}>VITE+ 1.11 · PNPM 12</span>
            <button type="button" className={styles.topBtn} onClick={() => scrollToTop()}>
              回到顶部
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
