import { INSTALL_CMD, LINKS } from "../lib/content";
import { CopyButton } from "./CopyButton";
import { ArrowUpRight, Github } from "./Icons";
import { Mark } from "./Mark";
import { Reveal } from "./Reveal";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`theme-dark grain ${styles.footer}`}>
      <div className={`wrap ${styles.inner}`}>
        <Reveal className={styles.cta}>
          <Mark size={46} dark className={styles.ctaMark} />
          <h2 className={styles.ctaTitle}>
            现在，让智能体<em>开拍</em>。
          </h2>
          <p className={styles.ctaSub}>
            安装 Cinetic Studio，把下一支开场片交给你的编程智能体——记得把源码也一起收下。
          </p>
          <div className={styles.cmdBar}>
            <span className={`mono ${styles.prompt}`}>$</span>
            <code className="mono">{INSTALL_CMD}</code>
            <CopyButton text={INSTALL_CMD} onDark />
          </div>
          <div className={styles.ctaBtns}>
            <a className="btn btn-primary" href={LINKS.repo} target="_blank" rel="noreferrer">
              <Github size={18} /> GitHub 仓库
            </a>
            <a className="btn btn-ghost" href={LINKS.release} target="_blank" rel="noreferrer">
              v3.0.0 发布说明 <ArrowUpRight size={16} />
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

          <nav className={styles.linksCol} aria-label="仓库链接">
            <h3 className="mono">仓库</h3>
            <a href={LINKS.repo} target="_blank" rel="noreferrer">
              GitHub 仓库
            </a>
            <a href={LINKS.release} target="_blank" rel="noreferrer">
              v3.0.0 发布
            </a>
            <a href={LINKS.changelog} target="_blank" rel="noreferrer">
              更新日志
            </a>
            <a href={LINKS.studioSkill} target="_blank" rel="noreferrer">
              Studio 技能说明
            </a>
          </nav>

          <nav className={styles.linksCol} aria-label="上手">
            <h3 className="mono">上手</h3>
            <a href={LINKS.studioGuide} target="_blank" rel="noreferrer">
              Studio 手册
            </a>
            <a href={LINKS.examplesJump} target="_blank" rel="noreferrer">
              示例：改一个词
            </a>
            <a href={LINKS.examplesLaunch} target="_blank" rel="noreferrer">
              示例：开场片的剪辑
            </a>
            <a href={LINKS.effects} target="_blank" rel="noreferrer">
              八种合成特效
            </a>
          </nav>

          <nav className={styles.linksCol} aria-label="影片与品牌">
            <h3 className="mono">影片与品牌</h3>
            <a href={LINKS.mediaReadme} target="_blank" rel="noreferrer">
              媒体分支
            </a>
            <a href={LINKS.mediaCredits} target="_blank" rel="noreferrer">
              开场片署名
            </a>
            <a href={LINKS.brand} target="_blank" rel="noreferrer">
              品牌标志规范
            </a>
            <a href={LINKS.tools} target="_blank" rel="noreferrer">
              工具参考
            </a>
          </nav>
        </div>

        <div className={styles.bottom}>
          <p>
            本站为 Cinetic 的非官方中文介绍站，内容译写自官方 README、docs 与
            CHANGELOG；影片、音乐与品牌标志的权利归原作者及相应权利人所有。
          </p>
          <p className={`mono ${styles.built}`}>BUILT WITH VITE+ 1.11 · PNPM</p>
        </div>
      </div>
    </footer>
  );
}
