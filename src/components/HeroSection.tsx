import { motion } from "framer-motion";
import { Download, Mail, ChevronDown, Linkedin, Github } from "lucide-react";

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden circuit-grid">
      {/* Waveform decoration */}
      <div className="absolute bottom-0 left-0 right-0 h-32 opacity-20">
        <svg viewBox="0 0 1440 100" className="w-[200%] animate-[wave_20s_linear_infinite]">
          <path d="M0,50 Q60,20 120,50 T240,50 T360,50 T480,50 T600,50 T720,50 T840,50 T960,50 T1080,50 T1200,50 T1320,50 T1440,50" 
            fill="none" stroke="hsl(187 100% 50% / 0.3)" strokeWidth="1" />
          <path d="M0,60 Q60,30 120,60 T240,60 T360,60 T480,60 T600,60 T720,60 T840,60 T960,60 T1080,60 T1200,60 T1320,60 T1440,60" 
            fill="none" stroke="hsl(187 100% 50% / 0.15)" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground mb-4 tracking-wider"
          style={{ fontFamily: "'Orbitron', monospace" }}
        >
          SAMANVITHA
          <br />
          <span className="text-3xl md:text-5xl lg:text-6xl">BONUMAHANTHI</span>
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex items-center justify-center gap-3 mb-4"
        >
          <div className="h-px w-12 bg-primary/40" />
          <p className="font-orbitron text-sm md:text-base text-primary tracking-[0.3em]">
            IoT & EMBEDDED INNOVATOR
          </p>
          <div className="h-px w-12 bg-primary/40" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1 }}
          className="font-rajdhani text-lg md:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto"
        >
          Creating smarter solutions through IoT and embedded innovation.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 1.3 }}
          className="flex flex-wrap justify-center gap-4 mb-8"
        >
          <a href="#projects" className="group px-6 py-3 neon-border-bright font-orbitron text-xs tracking-wider text-foreground hover:bg-primary/10 transition-all duration-300 flex items-center gap-2">
            <span className="w-2 h-2 bg-primary rounded-full" />
            VIEW PROJECTS
          </a>
          <a href="/resume.pdf" download className="group px-6 py-3 neon-border font-orbitron text-xs tracking-wider text-muted-foreground hover:text-foreground hover:neon-border-bright transition-all duration-300 flex items-center gap-2">
            <Download size={14} />
            DOWNLOAD RESUME
          </a>
          <a href="#contact" className="group px-6 py-3 neon-border font-orbitron text-xs tracking-wider text-muted-foreground hover:text-foreground hover:neon-border-bright transition-all duration-300 flex items-center gap-2">
            <Mail size={14} />
            CONTACT ME
          </a>
        </motion.div>

        {/* Social Links */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 1.6 }}
          className="flex justify-center gap-5"
        >
          <a href="https://www.linkedin.com/in/samanvitha221005" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-card/60 neon-border rounded hover:neon-border-bright hover:bg-primary/10 transition-all group">
            <Linkedin size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a href="https://github.com/saikeerthisamanvitha" target="_blank" rel="noopener noreferrer" className="p-2.5 bg-card/60 neon-border rounded hover:neon-border-bright hover:bg-primary/10 transition-all group">
            <Github size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
          <a href="mailto:saikeerthisamanvitha@gmail.com" className="p-2.5 bg-card/60 neon-border rounded hover:neon-border-bright hover:bg-primary/10 transition-all group">
            <Mail size={18} className="text-muted-foreground group-hover:text-primary transition-colors" />
          </a>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 text-primary/40"
      >
        <ChevronDown size={24} />
      </motion.div>
    </section>
  );
};

export default HeroSection;
