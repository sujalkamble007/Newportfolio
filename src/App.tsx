import { useState, useEffect } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { ThemeProvider } from "@/components/theme-provider";
import { VisitorProvider } from "@/context/VisitorContext";
import { Nav } from "@/components/nav";
import { Footer } from "@/components/footer";
import { SideIndex } from "@/components/SideIndex";
import { Hero } from "@/sections/Hero";
import { About } from "@/sections/About";
import { Contact } from "@/sections/Contact";
import { Projects } from "@/sections/Projects";
import { Experience } from "@/sections/Experience";
import { Achievements } from "@/sections/Achievements";
import { TechStack } from "@/sections/TechStack";
import { Writing } from "@/sections/Writing";
import { GithubActivity } from "@/sections/GithubActivity";
import { CommandPalette } from "@/components/command-palette";
import { WritingPage } from "@/pages/WritingPage";
import { Konami } from "@/components/konami";
import { playClickSound, playScrollSound, unlockAudio, isAudioUnlocked, isSoundMuted } from "@/utils/sound";
import { MotionConfig, AnimatePresence, motion } from "framer-motion";
import { Volume2 } from "lucide-react";
import { Analytics } from "@vercel/analytics/react";

function ScrollToTop() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (hash) {
      const id = hash.replace("#", "");
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: "auto" });
        return;
      }
    }
    window.scrollTo(0, 0);
  }, [pathname, hash]);
  return null;
}

function MainLayout({ onOpenPalette }: { onOpenPalette: () => void }) {
  return (
    <>
      <Hero onOpenPalette={onOpenPalette} />
      <About />
      <Contact />
      <Projects isSearchable={false} />
      <Experience isDetailed={false} />
      <Achievements />
      <TechStack />
      {/* <Writing /> */}
      <GithubActivity />
    </>
  );
}

export function App() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [audioReady, setAudioReady] = useState(() => isAudioUnlocked() || isSoundMuted());

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  // Unlock AudioContext on first user gesture and play click/tap sound on interactive elements
  useEffect(() => {
    const selector = 'button, a, [role="button"], input[type="button"], input[type="submit"], summary';
    const markReady = () => setAudioReady(true);
    unlockAudio(markReady);
    const handleUnlock = () => unlockAudio(markReady);
    const handleClick = (e: MouseEvent) => {
      unlockAudio(markReady);
      if (e.target instanceof Element && e.target.closest(selector)) {
        playClickSound();
      }
    };
    window.addEventListener("pointerdown", handleUnlock, { capture: true, passive: true });
    window.addEventListener("keydown", handleUnlock, { capture: true, passive: true });
    window.addEventListener("touchstart", handleUnlock, { capture: true, passive: true });
    window.addEventListener("click", handleClick, { capture: true });
    return () => {
      window.removeEventListener("pointerdown", handleUnlock, { capture: true });
      window.removeEventListener("keydown", handleUnlock, { capture: true });
      window.removeEventListener("touchstart", handleUnlock, { capture: true });
      window.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  // Directional scroll sound (stops cleanly at top and bottom edges)
  useEffect(() => {
    const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampY = () => Math.max(0, Math.min(window.scrollY, getMaxScroll()));

    let lastY = clampY();
    let lastPlayedAt = 0;

    const handleScroll = () => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) return;

      const currentY = clampY();
      const atTop = currentY <= 2;
      const atBottom = currentY >= maxScroll - 2;
      const delta = currentY - lastY;
      const now = performance.now();

      if (atTop || atBottom) {
        lastY = currentY;
        return;
      }

      if (Math.abs(delta) >= 70 && now - lastPlayedAt >= 65) {
        playScrollSound(delta > 0 ? "down" : "up");
        lastY = currentY;
        lastPlayedAt = now;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Dynamically load the cursor-following pixel cat (oneko.js)
  useEffect(() => {
    if (document.getElementById("oneko-script")) return;

    const script = document.createElement("script");
    script.id = "oneko-script";
    script.src = "/oneko.js";
    script.async = true;
    document.body.appendChild(script);

    return () => {
      script.remove();
      const neko = document.getElementById("oneko");
      if (neko) neko.remove();
    };
  }, []);

  return (
    <ThemeProvider>
      <MotionConfig reducedMotion="user">
        <VisitorProvider>
          <BrowserRouter>
            <Analytics />
            <ScrollToTop />
            <Konami />
            <div className="min-h-screen bg-[var(--bg)] font-sans text-[var(--fg)] antialiased transition-colors duration-300 relative">
              <Nav onOpenPalette={() => setPaletteOpen(true)} />
              <SideIndex />

              <main className="relative z-10">
                <Routes>
                  <Route path="/" element={<MainLayout onOpenPalette={() => setPaletteOpen(true)} />} />
                  <Route path="/projects" element={<Projects isSearchable={true} />} />
                  <Route
                    path="/experience"
                    element={
                      <>
                        <Experience isDetailed={true} />
                        <Achievements />
                      </>
                    }
                  />
                  <Route path="/contact" element={<Contact detailed />} />
                  <Route path="/writing" element={<WritingPage />} />
                </Routes>
              </main>

              <Footer />
              <CommandPalette open={paletteOpen} onClose={() => setPaletteOpen(false)} />
              <AnimatePresence>
                {!audioReady && (
                  <motion.button
                    type="button"
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.25 }}
                    onClick={() => unlockAudio(() => setAudioReady(true))}
                    className="fixed bottom-5 left-1/2 z-40 -translate-x-1/2 inline-flex items-center gap-2 rounded-full border border-[var(--line)] bg-[var(--card)]/90 px-3.5 py-1.5 font-mono text-[11px] text-[var(--muted)] shadow-lg backdrop-blur-md transition-colors hover:text-[var(--fg)] cursor-pointer whitespace-nowrap"
                  >
                    <Volume2 size={13} aria-hidden />
                    <span>Click anywhere to enable sound</span>
                  </motion.button>
                )}
              </AnimatePresence>
            </div>
          </BrowserRouter>
        </VisitorProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
