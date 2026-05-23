import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Terminal } from "lucide-react";

export default function LoadingScreen({ onComplete }) {
  const [logIndex, setLogIndex] = useState(0);
  const [logs, setLogs] = useState([
    "Preparing portfolio experience...",
    "Loading selected projects and highlights...",
    "Reviewing skills, contact details, and GitHub profile...",
    "Building a smooth and responsive interface...",
    "Finalizing internship-ready presentation...",
    "Launching Demelash Nigusie's portfolio...",
    "Portfolio ready."
  ]);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    // Staggered terminal typing effect
    const logInterval = setInterval(() => {
      setLogIndex((prev) => {
        if (prev < logs.length - 1) {
          return prev + 1;
        }
        clearInterval(logInterval);
        return prev;
      });
    }, 300);

    // Percentage progress tracker
    const progressInterval = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(progressInterval);
          setTimeout(onComplete, 500); // Complete screen loading
          return 100;
        }
        return prev + Math.floor(Math.random() * 8) + 4;
      });
    }, 100);

    return () => {
      clearInterval(logInterval);
      clearInterval(progressInterval);
    };
  }, [onComplete]);

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0, y: -50 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[100] bg-slate-50 flex flex-col items-center justify-center p-6 select-none"
    >
      {/* Visual background lights */}
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 top-1/4 left-1/4" />
      <div className="ambient-glow w-96 h-96 bg-neon-cyan/5 bottom-1/4 right-1/4" />

      <div className="w-full max-w-lg glass-panel p-6 rounded-2xl border border-white/10 relative overflow-hidden">
        {/* Terminal Header */}
        <div className="flex items-center justify-between border-b border-slate-200 pb-4 mb-4">
          <div className="flex items-center space-x-2">
            <Terminal size={16} className="text-neon-cyan" />
            <span className="text-xs font-mono font-bold text-slate-500">demme-shell ~ compiler-v1.0.0</span>
          </div>
          <div className="flex space-x-1.5">
            <span className="w-2.5 h-2.5 rounded-full bg-red-500/20 border border-red-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/20 border border-yellow-500/40" />
            <span className="w-2.5 h-2.5 rounded-full bg-green-500/20 border border-green-500/40" />
          </div>
        </div>

        {/* System Logs */}
        <div className="h-44 overflow-y-auto no-scrollbar font-mono text-[11px] sm:text-xs text-gray-500 space-y-2 mb-6">
          {logs.slice(0, logIndex + 1).map((log, index) => (
            <motion.p
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              key={index}
              className={`${
                index === logs.length - 1
                  ? "text-neon-emerald font-bold"
                  : index === logIndex
                  ? "text-neon-cyan"
                  : "text-slate-500"
              }`}
            >
              <span className="text-gray-600 mr-2">&gt;</span>
              {log}
            </motion.p>
          ))}
        </div>

        {/* Loading Progress Bar */}
        <div className="space-y-2">
          <div className="flex justify-between items-center text-xs font-mono font-bold text-slate-500">
            <span>COMPILING PORTFOLIO</span>
            <span className="text-neon-cyan">{Math.min(progress, 100)}%</span>
          </div>
          <div className="w-full h-1.5 bg-slate-100 rounded-full overflow-hidden border border-slate-200">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: `${Math.min(progress, 100)}%` }}
              className="h-full bg-gradient-to-r from-neon-purple via-neon-cyan to-neon-pink"
            />
          </div>
        </div>
      </div>
    </motion.div>
  );
}
