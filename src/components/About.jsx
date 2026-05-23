import { motion } from "framer-motion";
import { BookOpen, Award, Flame, MonitorPlay } from "lucide-react";

export default function About() {
  const cards = [
    {
      icon: <BookOpen className="text-neon-cyan" size={24} />,
      title: "Education",
      desc: "3rd Year Computer Science student at Jimma University, building deep concepts in data structures, algorithms, databases, and software engineering.",
    },
    {
      icon: <Flame className="text-neon-purple" size={24} />,
      title: "Daily Practice",
      desc: "Committed to coding every single day. I build, break, refactor, and deploy small-to-large projects to solidify my frontend capabilities.",
    },
    {
      icon: <MonitorPlay className="text-neon-pink" size={24} />,
      title: "Tech Horizon",
      desc: "Proficient in HTML, CSS, JavaScript, and React. Also highly comfortable working with backends using PHP, Node.js, and scripting with Python and C++.",
    },
  ];

  return (
    <section id="about" className="py-24 relative overflow-hidden z-10">
      {/* Visual background lights */}
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 top-1/3 right-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-neon-cyan uppercase tracking-widest mb-2"
          >
            Getting to know me
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            About Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full"
          />
        </div>

        {/* Info Grid */}
        <div className="section-shell grid grid-cols-1 lg:grid-cols-12 gap-12 items-center rounded-[28px] px-6 py-8 md:px-10 md:py-10 bg-white/90">
          {/* Text Description */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-6 space-y-6"
          >
            <h3 className="text-2xl font-bold text-slate-900">
              Building practical skills with consistent work
            </h3>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              I am a 3rd-year Computer Science student at Jimma University with growing experience in front-end development. My background in C++, Python, and core computer science subjects has helped me build strong problem-solving habits.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              I enjoy creating interfaces that are clear, responsive, and useful. My current focus is improving with HTML, CSS, JavaScript, and React while also staying comfortable with backend concepts through Node.js and PHP.
            </p>
            <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
              Outside the classroom, I keep learning through personal projects, open-source exploration, and regular coding practice that helps me turn theory into real applications.
            </p>

            <div className="pt-4 flex flex-wrap gap-4">
              <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-neon-cyan" />
                <span>Continuous Learning</span>
              </div>
              <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-neon-purple" />
                <span>Jimma University CS</span>
              </div>
              <div className="flex items-center space-x-2 bg-white border border-slate-200 rounded-xl px-4 py-2 text-xs font-semibold text-slate-700 shadow-sm">
                <span className="w-2 h-2 rounded-full bg-neon-emerald" />
                <span>Full-Stack Curious</span>
              </div>
            </div>
          </motion.div>

          {/* Value Cards */}
          <div className="lg:col-span-6 grid grid-cols-1 gap-6">
            {cards.map((card, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="glass-panel p-6 rounded-2xl flex items-start space-x-5"
              >
                <div className="p-3 bg-slate-50 rounded-xl border border-slate-200 shrink-0">
                  {card.icon}
                </div>
                <div className="space-y-1">
                  <h4 className="text-lg font-bold text-slate-900">{card.title}</h4>
                  <p className="text-slate-600 text-sm leading-relaxed">{card.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
