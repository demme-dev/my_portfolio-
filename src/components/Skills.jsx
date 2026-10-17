import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Code2, Server, Cpu, Database, Wrench } from "lucide-react";

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState("all");

  const skillCategories = [
    { id: "all", label: "All Skills" },
    { id: "frontend", label: "Frontend" },
    { id: "backend", label: "Backend" },
    { id: "languages", label: "Programming languages" },
    { id: "databases", label: "Databases" },
    { id: "tools", label: "Development tools" },
  ];

  const skills = [
    {
      name: "HTML",
      category: "frontend",
      icon: <Code2 className="text-neon-cyan" size={20} />,
      colorClass: "from-neon-cyan to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      name: "CSS",
      category: "frontend",
      icon: <Code2 className="text-neon-purple" size={20} />,
      colorClass: "from-neon-purple to-indigo-500",
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "JavaScript",
      category: "frontend",
      icon: <Code2 className="text-neon-pink" size={20} />,
      colorClass: "from-neon-pink to-pink-500",
      glowColor: "rgba(236, 72, 153, 0.4)",
    },
    {
      name: "React",
      category: "frontend",
      icon: <Code2 className="text-neon-cyan" size={20} />,
      colorClass: "from-neon-cyan to-teal-500",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      name: "Node.js & Express",
      category: "backend",
      icon: <Server className="text-neon-purple" size={20} />,
      colorClass: "from-neon-purple to-purple-600",
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "PHP",
      category: "backend",
      icon: <Database className="text-neon-pink" size={20} />,
      colorClass: "from-neon-pink to-indigo-600",
      glowColor: "rgba(236, 72, 153, 0.4)",
    },
    {
      name: "Python",
      category: "languages",
      icon: <Cpu className="text-neon-emerald" size={20} />,
      colorClass: "from-neon-emerald to-green-500",
      glowColor: "rgba(16, 185, 129, 0.4)",
    },
    {
      name: "C++",
      category: "languages",
      icon: <Cpu className="text-neon-cyan" size={20} />,
      colorClass: "from-neon-cyan to-blue-600",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      name: "Java",
      category: "languages",
      icon: <Cpu className="text-neon-purple" size={20} />,
      colorClass: "from-neon-purple to-indigo-500",
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "MySQL",
      category: "databases",
      icon: <Database className="text-neon-cyan" size={20} />,
      colorClass: "from-neon-cyan to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      name: "Git & GitHub",
      category: "tools",
      icon: <Wrench className="text-neon-purple" size={20} />,
      colorClass: "from-neon-purple to-indigo-500",
      glowColor: "rgba(139, 92, 246, 0.4)",
    },
    {
      name: "VS Code",
      category: "tools",
      icon: <Wrench className="text-neon-cyan" size={20} />,
      colorClass: "from-neon-cyan to-blue-500",
      glowColor: "rgba(6, 182, 212, 0.4)",
    },
    {
      name: "Vite",
      category: "tools",
      icon: <Wrench className="text-neon-pink" size={20} />,
      colorClass: "from-neon-pink to-orange-500",
      glowColor: "rgba(236, 72, 153, 0.4)",
    },
  ];

  const filteredSkills =
    activeCategory === "all"
      ? skills
      : skills.filter((skill) => skill.category === activeCategory);

  return (
    <section id="skills" className="py-24 relative overflow-hidden z-10">
      {/* Background glow spot */}
      <div className="ambient-glow w-96 h-96 bg-neon-cyan/5 bottom-10 left-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-neon-purple uppercase tracking-widest mb-2"
          >
            My Technical Arsenal
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            Skills & Abilities
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-neon-purple to-neon-cyan mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="mx-auto mb-12 max-w-5xl rounded-[28px] border border-slate-200 bg-white/90 px-5 py-5">
        {/* Filter Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          {skillCategories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              aria-pressed={activeCategory === cat.id}
              className={`px-5 py-2 text-xs font-semibold rounded-full border transition-all duration-300 cursor-pointer ${
                activeCategory === cat.id
                  ? "bg-gradient-to-r from-neon-purple to-neon-cyan border-transparent text-white shadow-lg shadow-slate-950/20"
                  : "bg-white border-slate-200 text-slate-500 hover:text-slate-900 hover:border-slate-300 shadow-sm"
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills Cards Grid */}
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredSkills.map((skill) => (
              <motion.div
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                key={skill.name}
                className="glass-panel p-6 rounded-2xl flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Background soft glow on card hover */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                  style={{
                    background: `radial-gradient(circle at 50% 50%, ${skill.glowColor} 0%, transparent 60%)`,
                  }}
                />

                <div className="relative z-10 flex items-center gap-3">
                  <div className="flex items-center space-x-3">
                    <div className="p-2 bg-slate-50 rounded-xl border border-slate-200">
                      {skill.icon}
                    </div>
                    <span className="font-bold text-slate-900 tracking-wide">{skill.name}</span>
                  </div>
                </div>

                <div className="relative z-10 mt-5">
                  <span className="text-[10px] uppercase tracking-wider text-slate-500 font-bold font-mono">
                    {skill.category}
                  </span>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
        </div>
      </div>
    </section>
  );
}
