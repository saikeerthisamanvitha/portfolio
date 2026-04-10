import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";

const skillCategories = [
  {
    title: "PROGRAMMING",
    skills: ["C", "Python", "MATLAB"],
  },
  {
    title: "PROTOCOLS",
    skills: ["UART", "MQTT", "I2C"],
  },
  {
    title: "HARDWARE",
    skills: ["Arduino Uno", "ESP8266", "ESP32", "Raspberry Pi"],
  },
  {
    title: "PLATFORMS",
    skills: ["Arduino IDE", "Adafruit IO", "Blynk", "ThingSpeak"],
  },
];

const coreKnowledge = [
  "Embedded Systems Design",
  "Analog Electronics",
  "Digital Electronics",
  "Signals and Systems",
  "Power Systems",
  "Electrical Machines",
];

const SkillsSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="SKILLS" subtitle="// Technical proficiencies" id="skills" />

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {skillCategories.map((cat, ci) => (
          <GlowCard key={cat.title} delay={ci * 0.1}>
            <h3 className="font-orbitron text-xs tracking-widest text-primary mb-4 flex items-center gap-2">
              <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_6px_hsl(187_100%_50%/0.8)]" />
              {cat.title}
            </h3>
            <div className="flex flex-wrap gap-2">
              {cat.skills.map((skill) => (
                <motion.span
                  key={skill}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="px-3 py-1.5 bg-secondary/50 neon-border rounded font-mono-tech text-xs text-secondary-foreground hover:text-foreground hover:neon-border-bright transition-all cursor-default"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>

      <GlowCard>
        <h3 className="font-orbitron text-xs tracking-widest text-primary mb-4 flex items-center gap-2">
          <span className="w-2 h-2 bg-primary rounded-full shadow-[0_0_6px_hsl(187_100%_50%/0.8)]" />
          CORE ENGINEERING KNOWLEDGE
        </h3>
        <div className="flex flex-wrap gap-2">
          {coreKnowledge.map((item) => (
            <motion.span
              key={item}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="px-3 py-1.5 bg-secondary/50 neon-border rounded font-mono-tech text-xs text-secondary-foreground hover:text-foreground hover:neon-border-bright transition-all cursor-default"
            >
              {item}
            </motion.span>
          ))}
        </div>
      </GlowCard>
    </section>
  );
};

export default SkillsSection;