import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import LoadingScreen from "./components/LoadingScreen";
import BackgroundParticles from "./components/BackgroundParticles";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import GitHubStats from "./components/GitHubStats";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import ScrollToTop from "./components/ScrollToTop";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <>
      <AnimatePresence mode="wait">
        {isLoading && (
          <LoadingScreen onComplete={() => setIsLoading(false)} />
        )}
      </AnimatePresence>

      {!isLoading && (
        <div className="relative min-h-screen overflow-x-hidden bg-bg-darker text-slate-900 selection:bg-neon-cyan/20 selection:text-slate-950">
          {/* Animated Background Canvas */}
          <BackgroundParticles />

          {/* Glowing accent layout lights */}
          <div className="ambient-glow w-[40rem] h-[40rem] bg-neon-purple/5 -top-40 -left-40" />
          <div className="ambient-glow w-[40rem] h-[40rem] bg-neon-cyan/5 top-1/2 right-0 translate-y-[-50%]" />

          {/* Nav Header */}
          <Navbar />

          {/* Main Layout Sections */}
          <main className="relative z-10">
            <Hero />
            <About />
            <Skills />
            <Projects />
            <GitHubStats />
            <Contact />
          </main>

          {/* Page Footer */}
          <Footer />

          {/* Scroll Utilities */}
          <ScrollToTop />
        </div>
      )}
    </>
  );
}
