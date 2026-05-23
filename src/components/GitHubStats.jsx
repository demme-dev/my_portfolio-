import { motion } from "framer-motion";
import { Github, ArrowUpRight, FolderGit2, Code2, Sparkles } from "lucide-react";

export default function GitHubStats() {
  const highlights = [
    {
      title: "Open Source Profile",
      desc: "Explore my public repositories, code experiments, and projects that reflect my hands-on learning journey.",
      icon: <FolderGit2 className="text-neon-cyan" size={18} />,
    },
    {
      title: "Learning in Public",
      desc: "My GitHub shows how I practice consistently, publish projects, and improve my development skills over time.",
      icon: <Code2 className="text-neon-purple" size={18} />,
    },
    {
      title: "Project-Based Growth",
      desc: "I use GitHub to share portfolio work, course practice, and real coding progress as an aspiring developer.",
      icon: <Sparkles className="text-neon-pink" size={18} />,
    },
  ];

  return (
    <section id="github" className="py-24 relative overflow-hidden z-10">
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 bottom-12 right-12" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-neon-cyan uppercase tracking-widest mb-2"
          >
            Real Profile
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            GitHub Presence
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-4 grid grid-cols-1 gap-4 h-full">
            {highlights.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: idx * 0.1 }}
                className="glass-panel p-5 rounded-2xl flex flex-col justify-between"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs text-gray-500 font-bold font-mono uppercase tracking-wider">
                    GitHub Focus
                  </span>
                  <div className="p-2 bg-slate-50 rounded-xl border border-slate-200 shrink-0">
                    {item.icon}
                  </div>
                </div>
                <div className="mt-4 space-y-2">
                  <h3 className="text-lg font-bold text-slate-900 tracking-tight">{item.title}</h3>
                  <p className="text-sm text-slate-600 leading-relaxed">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-8 glass-panel p-6 sm:p-8 rounded-3xl"
          >
            <div className="relative overflow-hidden rounded-3xl border border-slate-200 bg-gradient-to-br from-sky-100 via-white to-indigo-50 p-8 sm:p-10">
              <div className="absolute -top-16 -right-10 h-40 w-40 rounded-full bg-neon-cyan/10 blur-3xl" />
              <div className="absolute -bottom-20 -left-8 h-44 w-44 rounded-full bg-neon-purple/10 blur-3xl" />

              <div className="relative z-10 max-w-2xl space-y-6">
                <div className="flex items-center gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-neon-cyan/10 flex items-center justify-center text-neon-cyan border border-neon-cyan/20 shadow-lg shadow-neon-cyan/10">
                    <Github size={26} />
                  </div>
                  <div>
                    <p className="text-xs font-mono uppercase tracking-[0.3em] text-neon-cyan">
                      Real GitHub Profile
                    </p>
                    <h3 className="text-2xl sm:text-3xl font-bold text-slate-900">
                      demme-dev
                    </h3>
                  </div>
                </div>

                <p className="text-slate-600 text-base sm:text-lg leading-relaxed">
                  Visit my GitHub to review the projects I have published, the work I am practicing,
                  and the code I am continuing to improve as a computer science student and aspiring developer.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-gray-500">Username</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">demme-dev</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-gray-500">Focus</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">Public Projects</p>
                  </div>
                  <div className="rounded-2xl border border-slate-200 bg-white/80 px-4 py-4">
                    <p className="text-xs font-mono uppercase tracking-wider text-gray-500">Profile Type</p>
                    <p className="mt-2 text-lg font-bold text-slate-900">Authentic</p>
                  </div>
                </div>

                <a
                  href="https://github.com/demme-dev"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-neon-purple/20 hover:shadow-neon-cyan/30 transition-all duration-300"
                >
                  <span>Open GitHub Profile</span>
                  <ArrowUpRight size={16} />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
