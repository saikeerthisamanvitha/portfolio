import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Trophy } from "lucide-react";

const achievements = [
  { title: "3rd Prize – Vista 2025 National Technical Fest", org: "Vignan Institute of Technology" },
  { title: "2nd Prize – Startup Idea Competition – Technimble 2K25", org: "NSRIT" },
  { title: "1st Prize – Paper Presentation – 58th Engineers' Day", org: "IEI Student Chapter" },
  { title: "Round 1 Qualified – EClearnix National Hackathon", org: "" },
  { title: "Round 1 Selected – Smart India Hackathon", org: "" },
  { title: "Top 5 Finalist – National UG Project Competition", org: "Modern College of Engineering, Pune" },
];

const AchievementsSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="ACHIEVEMENTS" subtitle="// Milestones" id="achievements" />

      <div className="grid md:grid-cols-2 gap-4">
        {achievements.map((a, i) => (
          <motion.div
            key={a.title}
            initial={{ opacity: 0, x: i % 2 === 0 ? -20 : 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="flex items-start gap-4 p-4 bg-card/60 neon-border rounded hover:neon-border-bright transition-all"
          >
            <div className="mt-1 p-1.5 bg-primary/10 rounded flex-shrink-0">
              <Trophy size={16} className="text-primary" />
            </div>
            <div>
              <p className="font-rajdhani text-sm text-foreground font-semibold">{a.title}</p>
              {a.org && <p className="font-mono-tech text-xs text-muted-foreground mt-1">{a.org}</p>}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default AchievementsSection;