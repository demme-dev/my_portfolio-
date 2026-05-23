import { Github, Mail, Linkedin, Compass } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const handleLinkedInClick = (e) => {
    e.preventDefault();
    window.alert("LinkedIn account is temporarily banned. Please contact me by email, Telegram, or GitHub.");
  };

  const socialLinks = [
    {
      icon: <Github size={20} />,
      url: "https://github.com/demme-dev",
      label: "GitHub",
      color: "hover:text-neon-cyan hover:border-neon-cyan hover:shadow-neon-cyan/20",
    },
    {
      icon: <Linkedin size={20} />,
      url: "#",
      label: "LinkedIn",
      color: "hover:text-neon-purple hover:border-neon-purple hover:shadow-neon-purple/20",
      onClick: handleLinkedInClick,
    },
    {
      icon: <Mail size={20} />,
      url: "mailto:demmenug@gmail.com",
      label: "Email",
      color: "hover:text-neon-pink hover:border-neon-pink hover:shadow-neon-pink/20",
    },
  ];

  return (
    <footer className="relative w-full border-t border-white/10 py-12 bg-[#05070d] overflow-hidden z-10">
      {/* Background glow spot */}
      <div className="ambient-glow w-96 h-96 bg-neon-purple/5 -bottom-48 -right-48" />
      <div className="ambient-glow w-96 h-96 bg-neon-cyan/5 -bottom-48 -left-48" />

      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row justify-between items-center space-y-6 md:space-y-0">
        {/* Brand Details */}
        <div className="flex flex-col items-center md:items-start space-y-2 text-center md:text-left">
          <div className="flex items-center space-x-2">
            <span className="font-bold text-white tracking-wider">DEMELASH NIGUSIE</span>
            <span className="w-1.5 h-1.5 rounded-full bg-neon-emerald animate-pulse" />
          </div>
          <p className="text-xs text-slate-400 max-w-sm">
            Computer Science Student & Frontend Developer. Constantly building and learning.
          </p>
        </div>

        {/* Social Icons */}
        <div className="flex items-center space-x-4">
          {socialLinks.map((link, idx) => (
            <a
              key={idx}
              href={link.url}
              onClick={link.onClick}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-10 h-10 rounded-xl flex items-center justify-center border border-white/10 bg-white/5 text-slate-400 transition-all duration-300 shadow-sm ${link.color}`}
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
