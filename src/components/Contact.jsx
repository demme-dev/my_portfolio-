import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mail, Send, Github, MessageSquare, CheckCircle2 } from "lucide-react";

export default function Contact() {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const nameRegex = /^[A-Za-z][A-Za-z\s'-]{1,49}$/;

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const [formState, setFormState] = useState("idle");
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: null }));
    }
  };

  const validate = () => {
    const tempErrors = {};

    if (!formData.name.trim()) {
      tempErrors.name = "Name is required";
    } else if (!nameRegex.test(formData.name.trim())) {
      tempErrors.name = "Enter a valid name using letters only";
    }

    if (!formData.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!emailRegex.test(formData.email.trim())) {
      tempErrors.email = "Enter a valid email address";
    }

    if (formData.subject.trim() && formData.subject.trim().length < 3) {
      tempErrors.subject = "Subject must be at least 3 characters";
    } else if (formData.subject.length > 80) {
      tempErrors.subject = "Subject must be under 80 characters";
    }

    if (!formData.message.trim()) {
      tempErrors.message = "Message is required";
    } else if (formData.message.trim().length < 15) {
      tempErrors.message = "Message must be at least 15 characters";
    } else if (formData.message.length > 1000) {
      tempErrors.message = "Message must be under 1000 characters";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const subject = encodeURIComponent(
      formData.subject.trim() || `Portfolio message from ${formData.name.trim()}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name.trim()}\nEmail: ${formData.email.trim()}\n\nMessage:\n${formData.message.trim()}`
    );

    window.location.href = `mailto:demmenug@gmail.com?subject=${subject}&body=${body}`;
    setFormState("draft");
  };

  const contactCards = [
    {
      icon: <Mail size={22} className="text-neon-cyan" />,
      title: "Direct Email",
      value: "demmenug@gmail.com",
      link: "mailto:demmenug@gmail.com",
    },
    {
      icon: <MessageSquare size={22} className="text-neon-purple" />,
      title: "Telegram Chat",
      value: "@Demme12",
      link: "https://t.me/Demme12",
    },
  ];

  const socialLinks = [
    {
      icon: <Github size={20} />,
      url: "https://github.com/demme-dev",
      name: "GitHub",
      color: "hover:text-neon-cyan hover:border-neon-cyan hover:shadow-neon-cyan/20",
    },
  ];

  return (
    <section id="contact" className="py-24 relative overflow-hidden z-10">
      <div className="ambient-glow w-96 h-96 bg-neon-pink/5 top-10 left-10" />

      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Title */}
        <div className="text-center mb-16">
          <motion.h4
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-sm font-mono text-neon-cyan uppercase tracking-widest mb-2"
          >
            Start a Conversation
          </motion.h4>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight"
          >
            Contact Me
          </motion.h2>
          <motion.div
            initial={{ width: 0 }}
            whileInView={{ width: "80px" }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="h-[3px] bg-gradient-to-r from-neon-cyan to-neon-purple mx-auto mt-4 rounded-full"
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Panel: Info Cards */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 space-y-6 flex flex-col justify-between"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-900 leading-tight">
                Let's construct something amazing together!
              </h3>
              <p className="text-slate-600 leading-relaxed text-sm sm:text-base">
                Whether you want to discuss an internship, a software project, or simply connect, you can reach me through the links below.
              </p>

              <div className="grid grid-cols-1 gap-4 pt-4">
                {contactCards.map((card, idx) => (
                  <a
                    key={idx}
                    href={card.link}
                    target={card.link.startsWith("https:") ? "_blank" : undefined}
                    rel={card.link.startsWith("https:") ? "noopener noreferrer" : undefined}
                    className="glass-panel p-5 rounded-2xl flex items-center space-x-4 hover:scale-[1.02] transition-transform duration-300"
                  >
                    <div className="p-3 bg-slate-50 rounded-xl border border-slate-200">
                      {card.icon}
                    </div>
                    <div>
                      <h4 className="text-xs text-gray-500 font-bold font-mono uppercase tracking-wider">
                        {card.title}
                      </h4>
                      <p className="text-sm font-semibold text-slate-900 mt-0.5">{card.value}</p>
                    </div>
                  </a>
                ))}
              </div>
            </div>

            {/* Social profiles links */}
            <div className="space-y-4 pt-8 border-t border-slate-200">
              <h4 className="text-xs text-gray-500 font-bold font-mono uppercase tracking-wider">
                Follow my profiles
              </h4>
              <div className="flex items-center space-x-3">
                {socialLinks.map((link, idx) => (
                  <a
                    key={idx}
                    href={link.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`px-4 py-2.5 rounded-xl border border-slate-200 bg-white text-slate-600 flex items-center space-x-2 text-xs font-semibold transition-all duration-300 shadow-sm ${link.color}`}
                  >
                    {link.icon}
                    <span>{link.name}</span>
                  </a>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Panel: Glass Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-7 glass-panel p-8 rounded-3xl relative"
          >
            <AnimatePresence mode="wait">
              {formState === "draft" ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center justify-center text-center py-12 space-y-4"
                >
                  <div className="w-16 h-16 rounded-full bg-neon-emerald/10 border border-neon-emerald/20 flex items-center justify-center text-neon-emerald shadow-lg shadow-neon-emerald/10">
                    <CheckCircle2 size={32} />
                  </div>
                  <h3 className="text-2xl font-bold text-slate-900">Email draft prepared</h3>
                  <p className="text-slate-600 text-sm max-w-sm">
                    Your email app should open with your message. Review and send it there. If it did not open, email me at{" "}
                    <a className="font-semibold text-neon-cyan underline" href="mailto:demmenug@gmail.com">
                      demmenug@gmail.com
                    </a>
                    .
                  </p>
                  <button
                    onClick={() => setFormState("idle")}
                    className="px-6 py-2.5 text-xs font-semibold rounded-xl bg-white border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 transition-colors duration-300 cursor-pointer shadow-sm"
                  >
                    Edit message
                  </button>
                </motion.div>
              ) : (
                <motion.form
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  onSubmit={handleSubmit}
                  className="space-y-5"
                >
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    {/* Name */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-name" className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                        Your Name
                      </label>
                      <input
                        type="text"
                        id="contact-name"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                        maxLength={50}
                        aria-invalid={Boolean(errors.name)}
                        aria-describedby={errors.name ? "contact-name-error" : undefined}
                        className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                        placeholder="John Doe"
                      />
                      {errors.name && (
                        <p id="contact-name-error" className="text-[10px] text-red-700 font-mono" role="alert">{errors.name}</p>
                      )}
                    </div>

                    {/* Email */}
                    <div className="space-y-1.5">
                      <label htmlFor="contact-email" className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                        Email Address
                      </label>
                      <input
                        type="email"
                        id="contact-email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        required
                        className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                        placeholder="johndoe@example.com"
                        aria-invalid={Boolean(errors.email)}
                        aria-describedby={errors.email ? "contact-email-error" : undefined}
                      />
                      {errors.email && (
                        <p id="contact-email-error" className="text-[10px] text-red-700 font-mono" role="alert">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  {/* Subject */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-subject" className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                      Subject (Optional)
                    </label>
                    <input
                      type="text"
                      id="contact-subject"
                      name="subject"
                      value={formData.subject}
                      onChange={handleChange}
                      maxLength={80}
                      className="glass-input w-full px-4 py-3 rounded-xl text-sm"
                      placeholder="Collaboration opportunity"
                      aria-invalid={Boolean(errors.subject)}
                      aria-describedby={errors.subject ? "contact-subject-error" : undefined}
                    />
                    {errors.subject && (
                      <p id="contact-subject-error" className="text-[10px] text-red-700 font-mono" role="alert">{errors.subject}</p>
                    )}
                  </div>

                  {/* Message */}
                  <div className="space-y-1.5">
                    <label htmlFor="contact-message" className="text-xs font-mono font-bold text-gray-500 uppercase tracking-wider">
                      Your Message
                    </label>
                    <textarea
                      name="message"
                      id="contact-message"
                      rows={5}
                      value={formData.message}
                      onChange={handleChange}
                      maxLength={1000}
                      required
                      className="glass-input w-full px-4 py-3 rounded-xl text-sm resize-none"
                      placeholder="Hi Demelash, I would like to chat about..."
                      aria-invalid={Boolean(errors.message)}
                      aria-describedby={errors.message ? "contact-message-error" : undefined}
                    />
                    {errors.message && (
                      <p id="contact-message-error" className="text-[10px] text-red-700 font-mono" role="alert">{errors.message}</p>
                    )}
                  </div>

                  {/* Submit Button */}
                  <button
                    type="submit"
                    className="w-full relative flex items-center justify-center space-x-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-neon-purple to-neon-cyan text-white text-sm font-semibold shadow-lg shadow-neon-purple/20 hover:shadow-neon-cyan/30 hover:scale-[1.01] active:scale-[0.99] disabled:opacity-55 disabled:hover:scale-100 transition-all duration-300 cursor-pointer"
                  >
                    <span>Prepare Email</span>
                    <Send size={16} />
                  </button>
                </motion.form>
              )}
            </AnimatePresence>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
