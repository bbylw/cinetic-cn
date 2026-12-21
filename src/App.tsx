import { motion, useReducedMotion, useScroll, useSpring } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { About } from "./components/About";
import { Briefs } from "./components/Briefs";
import { Capabilities } from "./components/Capabilities";
import { Footer } from "./components/Footer";
import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { InkLab } from "./components/InkLab";
import { Install } from "./components/Install";
import { Method } from "./components/Method";
import { Showcase } from "./components/Showcase";
import { Ticker } from "./components/Ticker";
import { Timeline } from "./components/Timeline";
import { VideoModal } from "./components/VideoModal";
import type { Film } from "./lib/content";
import { setupLenis } from "./lib/smooth";

export default function App() {
  const [film, setFilm] = useState<Film | null>(null);
  const reduce = useReducedMotion();
  const openFilm = useCallback((f: Film) => setFilm(f), []);
  const closeFilm = useCallback(() => setFilm(null), []);

  useEffect(() => setupLenis(), []);

  const { scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 140, damping: 30, restDelta: 0.001 });

  return (
    <>
      {!reduce ? (
        <motion.div className="scroll-progress" style={{ scaleX: progress }} aria-hidden="true" />
      ) : null}
      <Header />
      <main>
        <Hero onPlay={openFilm} />
        <Ticker />
        <About />
        <Install />
        <Capabilities />
        <InkLab />
        <Showcase onOpen={openFilm} />
        <Method />
        <Briefs />
        <Timeline />
      </main>
      <Footer />
      <VideoModal film={film} onClose={closeFilm} />
    </>
  );
}
