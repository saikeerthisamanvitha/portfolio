import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import { Users, Leaf } from "lucide-react";

const roles = [
  {
    icon: Users,
    club: "Energy Conservation Club",
    role: "Technical and Hardware Lead",
    responsibilities: [
      "Managed hardware-related activities within the club",
      "Oversaw implementation of energy conservation projects",
      "Coordinated technical execution and system control tasks",
    ],
  },
  {
    icon: Leaf,
    club: "Renewable Energy and Green Tech Club",
    role: "Technical Contributor",
    responsibilities: [
      "Worked on renewable energy initiatives and green technology ideas",
      "Handled hardware components and technical development activities",
    ],
  },
];

const LeadershipSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="LEADERSHIP & CAMPUS INVOLVEMENT" subtitle="// Club roles" id="leadership" />

      <div className="grid md:grid-cols-2 gap-6">
        {roles.map((r, i) => (
          <GlowCard key={r.club} delay={i * 0.15}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded">
                <r.icon size={20} className="text-primary" />
              </div>
              <div>
                <h3 className="font-orbitron text-xs tracking-wider text-foreground">{r.club}</h3>
                <p className="font-mono-tech text-xs text-primary mt-1">{r.role}</p>
              </div>
            </div>
            <ul className="space-y-2">
              {r.responsibilities.map((resp) => (
                <li key={resp} className="flex items-start gap-2 text-sm text-secondary-foreground">
                  <span className="w-1.5 h-1.5 bg-primary/60 rounded-full mt-1.5 flex-shrink-0" />
                  {resp}
                </li>
              ))}
            </ul>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};

export default LeadershipSection;
