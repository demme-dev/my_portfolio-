import { Github, Mail } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const socialLinks = [
    {
      icon: <Github size={20} />,
      url: "https://github.com/demme-dev",
      label: "GitHub",
      color: "hover:text-neon-cyan hover:border-neon-cyan",
    },
    {
      icon: <Mail size={20} />,
      url: "mailto:demmenug@gmail.com",
      label: "Email",
      color: "hover:text-neon-pink hover:border-neon-pink",
    },
  ];

  return (
    <footer className="relative w-full border-t border-slate-200/80 py-10 bg-white/75 overflow-hidden z-10">
      {/* Background glow spot */}
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 -bottom-48 -right-48" />
      <div className="ambient-glow w-96 h-96 bg-neon-cyan/5 -bottom-48 -left-48" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        {/* Brand Details */}
        <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-slate-900 tracking-wider">DEMELASH NIGUSIE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neon-emerald animate-pulse" />
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            Full-Stack Developer · Fourth-year Computer Science student.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              target={link.url.startsWith("https:") ? "_blank" : undefined}
              rel={link.url.startsWith("https:") ? "noopener noreferrer" : undefined}
              className={`w-10 h-10 rounded-xl flex items-center justify-center border border-slate-200 bg-white text-slate-500 transition-all duration-300 shadow-sm ${link.color}`}
              aria-label={link.label}
            >
              {link.icon}
            </a>
          ))}
        </div>

        {/* Legal / Heart */}
        <div className="flex flex-col items-center md:items-end space-y-1 text-xs text-slate-500">
          <p>&copy; {currentYear} Demelash Nigusie. All rights reserved.</p>
          <p className="flex items-center space-x-1">
            <span>Built with React + Tailwind + Framer Motion</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
