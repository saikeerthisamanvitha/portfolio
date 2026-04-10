import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import LEDIndicator from "./LEDIndicator";
import { GraduationCap } from "lucide-react";

const EducationSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="EDUCATION" subtitle="// Academic timeline" id="education" />

      <div className="relative">
        {/* Timeline line */}
        <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/40 via-primary/20 to-transparent" />

        {/* BTech */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mb-12 md:w-1/2 md:pr-12 ml-14 md:ml-0"
        >
          <div className="absolute -left-[2.55rem] md:left-auto md:-right-[0.55rem] top-2 w-4 h-4 rounded-full bg-background neon-border-bright flex items-center justify-center">
            <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_hsl(187_100%_50%/0.8)]" />
          </div>
          <div className="bg-card/80 neon-border rounded p-6 hover:neon-border-bright transition-all">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap size={18} className="text-primary" />
              <h3 className="font-orbitron text-sm text-foreground text-glow">BTech – EEE</h3>
            </div>
            <p className="font-mono-tech text-xs text-primary mb-1">Lendi Institute of Engineering and Technology</p>
            <div className="flex items-center gap-3 mb-3">
              <LEDIndicator color="yellow" label="Expected: May 2027" />
              <span className="font-mono-tech text-xs text-muted-foreground">CGPA: 8.79 / 10</span>
            </div>
          </div>
        </motion.div>

        {/* Intermediate */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="relative md:w-1/2 md:pl-12 md:ml-auto ml-14"
        >
          <div className="absolute -left-[2.55rem] md:-left-[0.55rem] top-2 w-4 h-4 rounded-full bg-background neon-border-bright flex items-center justify-center">
            <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_hsl(187_100%_50%/0.8)]" />
          </div>
          <div className="bg-card/80 neon-border rounded p-6 hover:neon-border-bright transition-all">
            <div className="flex items-center gap-2 mb-2">
              <GraduationCap size={18} className="text-primary" />
              <h3 className="font-orbitron text-sm text-foreground text-glow">Intermediate (MPC)</h3>
            </div>
            <p className="font-mono-tech text-xs text-primary mb-1">Narayana Junior College</p>
            <span className="font-mono-tech text-xs text-muted-foreground">CGPA: 9.89</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default EducationSection;