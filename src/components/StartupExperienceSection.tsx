import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import { Rocket } from "lucide-react";

const highlights = [
  "Designing and assembling LED bulbs and tube lights",
  "Working with electrical components and hardware assembly",
  "Supporting the production of energy-efficient lighting products",
  "Participating in marketing and product sales",
  "Promoting and selling products within the campus community",
];

const StartupExperienceSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="STARTUP EXPERIENCE" subtitle="// Entrepreneurial exposure" id="startup" />

      <GlowCard>
        <div className="flex items-center gap-3 mb-4">
          <div className="p-2 bg-primary/10 rounded">
            <Rocket size={20} className="text-primary" />
          </div>
          <div>
            <h3 className="font-orbitron text-xs tracking-wider text-foreground">Student-Led Startup Initiative</h3>
            <p className="font-mono-tech text-xs text-primary mt-1">Energy-Efficient Lighting Solutions</p>
          </div>
        </div>

        <p className="text-sm text-secondary-foreground leading-relaxed mb-4">
          Participated in a student-led startup initiative focused on energy-efficient lighting solutions,
          gaining practical exposure to both engineering development and product commercialization.
        </p>

        <ul className="space-y-2">
          {highlights.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm text-secondary-foreground">
              <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mt-1.5 flex-shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </GlowCard>
    </section>
  );
};

export default StartupExperienceSection;
