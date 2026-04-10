import { useState } from "react";
import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Mail, Linkedin, Github, Send } from "lucide-react";

const ContactSection = () => {
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const mailto = `mailto:saikeerthisamanvitha@gmail.com?subject=Portfolio Contact from ${form.name}&body=${encodeURIComponent(form.message)}%0A%0AFrom: ${form.email}`;
    window.open(mailto);
  };

  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="CONTACT" subtitle="// Get in touch" id="contact" />

      <div className="grid md:grid-cols-2 gap-8">
        {/* Info panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="space-y-6"
        >
          <div className="bg-card/80 neon-border rounded p-6">
            <h3 className="font-orbitron text-xs tracking-widest text-primary mb-4">CONNECT</h3>
            <div className="space-y-4">
              <a
                href="mailto:saikeerthisamanvitha@gmail.com"
                className="flex items-center gap-3 text-secondary-foreground hover:text-foreground transition-colors group"
              >
                <div className="p-2 bg-primary/10 rounded group-hover:shadow-[0_0_10px_hsl(187_100%_50%/0.3)] transition-all">
                  <Mail size={16} className="text-primary" />
                </div>
                <span className="font-mono-tech text-xs">saikeerthisamanvitha@gmail.com</span>
              </a>
              <a
                href="https://www.linkedin.com/in/samanvitha221005"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-secondary-foreground hover:text-foreground transition-colors group"
              >
                <div className="p-2 bg-primary/10 rounded group-hover:shadow-[0_0_10px_hsl(187_100%_50%/0.3)] transition-all">
                  <Linkedin size={16} className="text-primary" />
                </div>
                <span className="font-mono-tech text-xs">linkedin.com/in/samanvitha221005</span>
              </a>
              <a
                href="https://github.com/saikeerthisamanvitha"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 text-secondary-foreground hover:text-foreground transition-colors group"
              >
                <div className="p-2 bg-primary/10 rounded group-hover:shadow-[0_0_10px_hsl(187_100%_50%/0.3)] transition-all">
                  <Github size={16} className="text-primary" />
                </div>
                <span className="font-mono-tech text-xs">github.com/saikeerthisamanvitha</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* Contact form */}
        <motion.form
          onSubmit={handleSubmit}
          initial={{ opacity: 0, x: 20 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="bg-card/80 neon-border rounded p-6 space-y-4"
        >
          <h3 className="font-orbitron text-xs tracking-widest text-primary mb-2">SEND A MESSAGE</h3>
          <div>
            <label className="font-mono-tech text-xs text-muted-foreground block mb-1">Name</label>
            <input
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-secondary/30 neon-border rounded px-3 py-2 font-mono-tech text-sm text-foreground focus:neon-border-bright focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="font-mono-tech text-xs text-muted-foreground block mb-1">Email</label>
            <input
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              className="w-full bg-secondary/30 neon-border rounded px-3 py-2 font-mono-tech text-sm text-foreground focus:neon-border-bright focus:outline-none transition-all"
            />
          </div>
          <div>
            <label className="font-mono-tech text-xs text-muted-foreground block mb-1">Message</label>
            <textarea
              required
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-secondary/30 neon-border rounded px-3 py-2 font-mono-tech text-sm text-foreground focus:neon-border-bright focus:outline-none transition-all resize-none"
            />
          </div>
          <button
            type="submit"
            className="w-full py-3 neon-border-bright font-orbitron text-xs tracking-widest text-foreground hover:bg-primary/10 transition-all flex items-center justify-center gap-2"
          >
            <Send size={14} />
            SEND MESSAGE
          </button>
        </motion.form>
      </div>
    </section>
  );
};

export default ContactSection;
