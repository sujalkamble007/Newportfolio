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
import { playClickSound, playScrollSound, playScrollBoundarySound } from "@/utils/sound";
import { MotionConfig } from "framer-motion";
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

  // Tactile click/tap sound on interactive elements
  useEffect(() => {
    const selector = 'button, a, [role="button"], input[type="button"], input[type="submit"], summary';
    const handleClick = (e: MouseEvent) => {
      if (e.target instanceof Element && e.target.closest(selector)) {
        playClickSound();
      }
    };
    window.addEventListener("click", handleClick, { capture: true });
    return () => window.removeEventListener("click", handleClick, { capture: true });
  }, []);

  // Mechanical scroll-wheel sound with top/bottom boundary stop
  useEffect(() => {
    const getMaxScroll = () => Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const clampY = () => Math.max(0, Math.min(window.scrollY, getMaxScroll()));

    let lastY = clampY();
    let lastPlayedAt = 0;
    let lastBoundaryAt = 0;
    let touchStartY = 0;
    let wasAtTop = lastY <= 2;
    let wasAtBottom = getMaxScroll() > 0 && lastY >= getMaxScroll() - 2;

    const triggerBoundary = (now: number) => {
      if (now - lastBoundaryAt >= 120) {
        playScrollBoundarySound();
        lastBoundaryAt = now;
      }
    };

    const handleScroll = () => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) return;

      const currentY = clampY();
      const atTop = currentY <= 2;
      const atBottom = currentY >= maxScroll - 2;
      const delta = currentY - lastY;
      const now = performance.now();

      if ((atTop && !wasAtTop) || (atBottom && !wasAtBottom)) {
        triggerBoundary(now);
        lastY = currentY;
        lastPlayedAt = now;
      } else if (!atTop && !atBottom && Math.abs(delta) >= 120 && now - lastPlayedAt >= 85) {
        playScrollSound(delta > 0 ? "down" : "up");
        lastY = currentY;
        lastPlayedAt = now;
      }

      wasAtTop = atTop;
      wasAtBottom = atBottom;
    };

    const handleWheel = (e: WheelEvent) => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) return;
      const currentY = clampY();
      const atTop = currentY <= 2;
      const atBottom = currentY >= maxScroll - 2;

      if ((atTop && e.deltaY < -2) || (atBottom && e.deltaY > 2)) {
        triggerBoundary(performance.now());
      }
    };

    const handleTouchStart = (e: TouchEvent) => {
      touchStartY = e.touches[0]?.clientY ?? 0;
    };

    const handleTouchMove = (e: TouchEvent) => {
      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) return;
      const currentTouchY = e.touches[0]?.clientY ?? touchStartY;
      const deltaY = touchStartY - currentTouchY; // > 0 means trying to scroll down
      const currentY = clampY();
      const atTop = currentY <= 2;
      const atBottom = currentY >= maxScroll - 2;

      if ((atTop && deltaY < -8) || (atBottom && deltaY > 8)) {
        triggerBoundary(performance.now());
        touchStartY = currentTouchY;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchmove", handleTouchMove, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchmove", handleTouchMove);
    };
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
            </div>
          </BrowserRouter>
        </VisitorProvider>
      </MotionConfig>
    </ThemeProvider>
  );
}

export default App;
