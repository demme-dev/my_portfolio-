import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Github } from "lucide-react";

export default function Hero() {
  const roles = [
    "Computer Science Student",
    "Frontend Developer",
    "React Learner",
    "Consistent Problem Solver"
  ];
  
  const [roleIndex, setRoleIndex] = useState(0);
  const [currentText, setCurrentText] = useState("");
  const [isDeleting, setIsDeleting] = useState(false);
  const [typingSpeed, setTypingSpeed] = useState(150);

  useEffect(() => {
    let timer;
    const fullText = roles[roleIndex];

    const handleType = () => {
      if (!isDeleting) {
        // Typing
        setCurrentText(fullText.substring(0, currentText.length + 1));
        
        if (currentText === fullText) {
          // Pause at full word
          timer = setTimeout(() => setIsDeleting(true), 2000);
          return;
        }
      } else {
        // Deleting
        setCurrentText(fullText.substring(0, currentText.length - 1));
        
        if (currentText === "") {
          setIsDeleting(false);
          setRoleIndex((prev) => (prev + 1) % roles.length);
          setTypingSpeed(100);
          return;
        }
      }

      setTypingSpeed(isDeleting ? 50 : 120);
    };

    timer = setTimeout(handleType, typingSpeed);
    return () => clearTimeout(timer);
  }, [currentText, isDeleting, roleIndex]);

  const handleReachOut = () => {
    const subject = encodeURIComponent("Portfolio Inquiry");
    const body = encodeURIComponent(
      "Hello Demelash,\n\nI visited your portfolio and would like to connect with you."
    );

    window.location.href = `mailto:demmenug@gmail.com?subject=${subject}&body=${body}`;
  };

  const handleDownloadCV = () => {
    // Generate a beautiful mock CV download by creating an on-the-fly summary of Demelash
    const cvText = `DEMELASH NIGUSIE - RESUME
Role: Computer Science 3rd Year Student & Beginner Frontend Developer
University: Jimma University
GitHub: https://github.com/demme-dev
Email: demmenug@gmail.com

SUMMARY:
A highly motivated 3rd-year Computer Science student and aspiring Frontend Developer. Dedicated to learning modern web technologies every single day, building responsive web applications, and constantly improving coding skills.

SKILLS:
- HTML, CSS, JavaScript
- React, Node.js
- PHP, Python, C++,java

EDUCATION:
Jimma University - B.S. in Computer Science (Expected 2027)

PROJECTS:
1. Lost and Found - Item reporting and tracking project.
2. Face Recognition - Computer vision practice project.
3. Ethiopian Flag - Frontend layout and design practice project.
4. Calculator - Arithmetic utility project with interactive UI.`;

    const blob = new Blob([cvText], { type: "text/plain" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "Demelash_Nigusie_Resume.txt";
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center justify-center pt-24 pb-16 overflow-hidden z-10"
    >
      {/* Radiant ambient lights */}
      <div className="ambient-glow w-[35rem] h-[35rem] bg-neon-purple/10 top-1/4 -left-36" />
      <div className="ambient-glow w-[30rem] h-[30rem] bg-neon-cyan/10 bottom-1/4 -right-24" />

      <div className="section-shell max-w-5xl mx-auto px-6 md:px-12 py-10 md:py-14 rounded-[28px] text-center flex flex-col items-center bg-white/90">
        {/* Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="px-4 py-1.5 rounded-full border border-sky-200 bg-sky-50 text-sky-700 text-xs font-semibold uppercase tracking-[0.2em] mb-6 flex items-center space-x-1.5"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-neon-cyan animate-ping" />
          <span>Available for Projects & Internships</span>
        </motion.div>

        {/* Hello Greeting */}
        <motion.h3
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="text-sm md:text-base font-mono text-slate-500 uppercase tracking-[0.35em] mb-3"
        >
          Hi, my name is
        </motion.h3>

        {/* Large Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-4xl sm:text-6xl md:text-7xl font-extrabold text-slate-950 tracking-tight leading-none mb-5"
        >
          Demelash Nigusie
        </motion.h1>

        {/* Typing Roles */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="h-12 text-lg sm:text-xl md:text-2xl font-mono font-medium text-slate-600 mb-8 flex justify-center items-center"
        >
          <span>I am a&nbsp;</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-600 via-sky-600 to-indigo-600 border-r-2 border-cyan-500 pr-1">
            {currentText}
          </span>
        </motion.div>

        {/* Bio summary */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-slate-600 text-sm sm:text-base md:text-lg max-w-3xl leading-relaxed mb-10"
        >
          I am a 3rd-year Computer Science student at Jimma University focused on building
          clean, responsive interfaces and strengthening my real-world development skills
          through consistent project work.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45 }}
          className="mb-10 grid w-full max-w-3xl grid-cols-1 gap-3 sm:grid-cols-3"
        >
          <div className="rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-left shadow-sm">
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">Focus</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Frontend Development</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-left shadow-sm">
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">Location</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Jimma University</p>
          </div>
          <div className="rounded-2xl border border-slate-200 bg-white/80 px-5 py-4 text-left shadow-sm">
            <p className="text-[10px] font-mono uppercase tracking-[0.25em] text-slate-400">Availability</p>
            <p className="mt-2 text-sm font-semibold text-slate-900">Internships & Projects</p>
          </div>
        </motion.div>

        {/* Buttons / CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4 w-full sm:w-auto"
        >
          <button
            onClick={handleReachOut}
            className="group relative flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-semibold shadow-lg shadow-slate-950/20 hover:shadow-slate-900/40 hover:scale-105 active:scale-95 transition-all duration-300 cursor-pointer w-full sm:w-auto"
          >
            <span>Contact Me</span>
            <ArrowRight size={16} className="group-hover:translate-x-1.5 transition-transform duration-300" />
          </button>

          <button
            onClick={handleDownloadCV}
            className="flex items-center justify-center space-x-2 px-8 py-3.5 rounded-xl border border-slate-200 bg-white text-slate-700 text-sm font-semibold hover:bg-slate-50 hover:text-slate-900 hover:border-slate-300 active:scale-95 transition-all duration-300 cursor-pointer w-full sm:w-auto shadow-sm w-full sm:w-auto"
          >
            <Download size={16} />
            <span>Download CV</span>
          </button>
        </motion.div>

        {/* Floating Social Icons */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mt-14 flex items-center space-x-6 text-slate-500"
        >
          <a
            href="https://github.com/demme-dev"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-neon-cyan transition-colors duration-300"
          >
            <Github size={22} />
          </a>
        </motion.div>
      </div>
    </section>
  );
}
