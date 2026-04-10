import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Users, Handshake, Heart, RefreshCw, Lightbulb, Puzzle } from "lucide-react";

const strengths = [
  { icon: Users, title: "Leadership" },
  { icon: Handshake, title: "Team Collaboration" },
  { icon: Heart, title: "Empathy" },
  { icon: RefreshCw, title: "Flexibility" },
  { icon: Lightbulb, title: "Creativity" },
  { icon: Puzzle, title: "Problem Solving" },
];

const ProfessionalStrengthsSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="PROFESSIONAL STRENGTHS" subtitle="// Core competencies" id="strengths" />

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {strengths.map((s, i) => (
          <motion.div
            key={s.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="flex flex-col items-center gap-3 p-6 bg-card/60 neon-border rounded hover:neon-border-bright transition-all group"
          >
            <div className="p-3 bg-primary/10 rounded-full group-hover:bg-primary/15 transition-colors">
              <s.icon size={22} className="text-primary" />
            </div>
            <p className="font-orbitron text-xs tracking-wider text-foreground text-center">{s.title}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default ProfessionalStrengthsSection;
