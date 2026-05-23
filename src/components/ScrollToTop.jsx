import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function ScrollToTop() {
  const [isVisible, setIsVisible] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      
      // Calculate scroll progress percentage
      if (docHeight > 0) {
        setScrollProgress((scrollTop / docHeight) * 100);
      }

      // Show/hide scroll to top button
      if (scrollTop > 300) {
        setIsVisible(true);
      } else {
        setIsVisible(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const handleScrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // SVG parameters
  const radius = 20;
  const strokeWidth = 2.5;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (scrollProgress / 100) * circumference;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.button
          initial={{ opacity: 0, scale: 0.8, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: 20 }}
          onClick={handleScrollToTop}
          className="fixed bottom-8 right-8 z-40 w-12 h-12 rounded-full flex items-center justify-center bg-white/90 backdrop-blur-md border border-slate-200 text-slate-700 cursor-pointer shadow-lg shadow-slate-300/45 active:scale-90 hover:scale-105 hover:border-neon-cyan/40 transition-all duration-300 group"
          aria-label="Scroll to top"
        >
          {/* Radial progress ring */}
          <svg className="absolute -rotate-90 w-12 h-12 pointer-events-none">
            <circle
              cx="24"
              cy="24"
              r={radius}
              stroke="rgba(255, 255, 255, 0.05)"
              strokeWidth={strokeWidth}
              fill="transparent"
            />
            <motion.circle
              cx="24"
              cy="24"
              r={radius}
              stroke="#06B6D4"
              strokeWidth={strokeWidth}
              fill="transparent"
              strokeDasharray={circumference}
              animate={{ strokeDashoffset }}
              transition={{ ease: "easeOut", duration: 0.1 }}
            />
          </svg>

          <ArrowUp
            size={18}
            className="text-gray-300 group-hover:text-neon-cyan group-hover:-translate-y-0.5 transition-all duration-300 stroke-[2.5]"
          />
        </motion.button>
      )}
    </AnimatePresence>
  );
}
