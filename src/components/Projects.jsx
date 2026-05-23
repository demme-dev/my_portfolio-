import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "Lost and Found",
      desc: "A streamlined lost-and-found platform designed to help users report missing items, manage recovered belongings, and improve the process of reconnecting people with their property.",
      techs: ["HTML", "CSS", "JavaScript"],
      image: null,
      github: "https://github.com/demme-dev/triple-armstrong/tree/main/triple-armstrong",
      demo: "#",
      glowColor: "rgba(249, 115, 22, 0.28)",
      accentClass: "from-orange-500/30 via-amber-400/20 to-yellow-300/10",
      badgeClass: "bg-orange-400/15 text-orange-200 border-orange-300/20",
      previewLabel: "Recovery System",
    },
    {
      title: "Face Recognition",
      desc: "A computer vision project centered on facial recognition workflows, demonstrating practical experience with image processing, detection logic, and identity-based analysis.",
      techs: ["Python", "OpenCV", "Computer Vision"],
      image: null,
      github: "https://github.com/demme-dev/face_recognation",
      demo: "#",
      glowColor: "rgba(236, 72, 153, 0.28)",
      accentClass: "from-fuchsia-500/30 via-pink-400/20 to-cyan-300/10",
      badgeClass: "bg-pink-400/15 text-pink-200 border-pink-300/20",
      previewLabel: "Vision AI",
    },
    {
      title: "Ethiopian Flag",
      desc: "A front-end design exercise focused on accurately recreating the Ethiopian flag with clean structure, balanced styling, and attention to visual detail.",
      techs: ["HTML", "CSS"],
      image: null,
      github: "https://github.com/demme-dev/ethiopia_flag",
      demo: "#",
      glowColor: "rgba(34, 197, 94, 0.28)",
      accentClass: "from-green-500/30 via-yellow-400/20 to-red-500/15",
      badgeClass: "bg-green-400/15 text-green-200 border-green-300/20",
      previewLabel: "Flag Design",
    },
    {
      title: "Calculator",
      desc: "A calculator application built to perform everyday arithmetic operations through a clean interface with clear input handling and responsive interaction.",
      techs: ["HTML", "CSS", "JavaScript"],
      image: null,
      github: "https://github.com/demme-dev/Calculator",
      demo: "#",
      glowColor: "rgba(59, 130, 246, 0.28)",
      accentClass: "from-blue-500/30 via-sky-400/20 to-cyan-300/10",
      badgeClass: "bg-blue-400/15 text-blue-200 border-blue-300/20",
      previewLabel: "Utility App",
    },
  ];

  return (
    <section id="projects" className="py-24 relative overflow-hidden z-10">
      {/* Background glow spots */}
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 top-1/4 left-1/3" />
      <div className="ambient-glow w-96 h-96 bg-neon-pink/5 bottom-1/4 right-1/4" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-neon-pink uppercase tracking-widest mb-2"
          >
            My Creations
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            Completed Projects
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-neon-pink to-neon-purple mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              whileHover={{ y: -8 }}
              className="glass-panel rounded-2xl overflow-hidden flex flex-col h-full group relative"
            >
              {/* Card glowing backdrop */}
              <div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none z-0"
                style={{
                  background: `radial-gradient(circle at 50% 30%, ${project.glowColor} 0%, transparent 60%)`,
                }}
              />

              {/* Project Image Panel */}
              <div className="relative h-48 overflow-hidden z-10 shrink-0">
                {project.image ? (
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                  />
                ) : (
                  <div className={`w-full h-full relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${project.accentClass || "from-white/10 via-transparent to-white/5"} px-6 text-center`}>
                    <div className="absolute -top-10 -left-8 h-28 w-28 rounded-full bg-white/10 blur-2xl" />
                    <div className="absolute -bottom-12 right-0 h-32 w-32 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.18),transparent_40%)]" />
                    <div className="relative z-10 flex flex-col items-center gap-3">
                      <span className={`rounded-full border px-3 py-1 text-[10px] font-mono uppercase tracking-[0.25em] ${project.badgeClass || "bg-white/10 text-white/80 border-white/10"}`}>
                        {project.previewLabel || "Project"}
                      </span>
                      <span className="text-lg font-bold text-white tracking-wide">
                        {project.title}
                      </span>
                    </div>
                  </div>
                )}
                <div className="absolute inset-0 bg-slate-950/35 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center space-x-3">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full transition-colors duration-300"
                    title="View Source Code"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href={project.demo}
                    className="p-3 bg-white/10 hover:bg-white/20 border border-white/10 text-white rounded-full transition-colors duration-300"
                    title="View Mock Demo"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </div>

              {/* Card Details */}
              <div className="p-6 flex flex-col justify-between flex-grow relative z-10">
                <div className="space-y-3">
                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-neon-cyan transition-colors duration-300">
                    {project.title}
                  </h3>
                  <p className="text-slate-600 text-xs sm:text-sm leading-relaxed line-clamp-4">
                    {project.desc}
                  </p>
                </div>

                <div className="space-y-4 pt-6">
                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {project.techs.map((tech, idx) => (
                      <span
                        key={idx}
                        className="text-[10px] font-mono font-medium px-2 py-0.5 rounded bg-slate-50 border border-slate-200 text-slate-500"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  {/* Footer links */}
                  <div className="flex items-center justify-between border-t border-slate-200 pt-4 text-xs font-semibold">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center space-x-1.5 text-slate-500 hover:text-neon-cyan transition-colors duration-300"
                    >
                      <Github size={14} />
                      <span>Code Repository</span>
                    </a>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
