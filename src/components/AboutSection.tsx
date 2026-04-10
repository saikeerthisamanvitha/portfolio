import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import LEDIndicator from "./LEDIndicator";
import { Cpu, Wifi, CircuitBoard, Zap } from "lucide-react";

const focusAreas = [
  { icon: Cpu, label: "Embedded Systems" },
  { icon: Wifi, label: "Internet of Things" },
  { icon: CircuitBoard, label: "Electronics Design" },
  { icon: Zap, label: "Smart Systems Development" },
];

const AboutSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="ABOUT" subtitle="// Profile overview" id="about" />

      <div className="grid md:grid-cols-5 gap-8">
        <GlowCard className="md:col-span-3">
          <p className="text-secondary-foreground leading-relaxed text-base mb-4">
            Electrical and Electronics Engineering student with a strong interest in
            <span className="text-foreground font-semibold"> Embedded Systems</span> and
            <span className="text-foreground font-semibold"> Internet of Things</span>.
            Focused on developing intelligent systems that combine hardware, software, and communication technologies.
          </p>
          <p className="text-secondary-foreground leading-relaxed text-base">
            Interested in building smart devices using microcontrollers, sensors, and IoT platforms
            to create connected solutions that solve real-world problems.
          </p>
          <div className="mt-6 pt-4 border-t border-border flex flex-wrap gap-4 font-mono-tech text-xs text-muted-foreground">
            <span>📍 Vizianagaram, Andhra Pradesh, India</span>
          </div>
        </GlowCard>

        <div className="md:col-span-2 space-y-4">
          {focusAreas.map((area, i) => (
            <motion.div
              key={area.label}
              initial={{ opacity: 0, x: 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.4 }}
              className="flex items-center gap-4 p-4 bg-card/60 neon-border rounded hover:neon-border-bright transition-all"
            >
              <div className="p-2 bg-primary/10 rounded">
                <area.icon size={20} className="text-primary" />
              </div>
              <div className="flex-1">
                <p className="font-orbitron text-xs text-foreground">{area.label}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
