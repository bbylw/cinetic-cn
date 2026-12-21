import { Mark } from "./Mark";
import styles from "./Ticker.module.css";

const ITEMS = [
  "MOTION DESIGN FOR CODING AGENTS",
  "CINETIC STUDIO V3",
  "8 COMPOSITING EFFECTS",
  "KINETIC TYPOGRAPHY",
  "1920 × 1080 · 60 FPS",
  "MASTER AT −16 LUFS",
  "THE FILM AND THE CODE",
  "MIT LICENSED",
];

export function Ticker() {
  const row = (hidden: boolean) => (
    <ul className={styles.row} aria-hidden={hidden || undefined}>
      {ITEMS.map((item) => (
        <li key={item} className={styles.item}>
          <span>{item}</span>
          <Mark size={15} dark className={styles.mark} />
        </li>
      ))}
    </ul>
  );

  return (
    <div className={styles.ticker} aria-label="Cinetic 关键词">
      <div className={styles.track}>
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
