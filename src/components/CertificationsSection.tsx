import { motion } from "framer-motion";
import SectionHeader from "./SectionHeader";
import { Award } from "lucide-react";

const certs = [
  { title: "IoT – IIT Kharagpur (NPTEL)", badge: "Elite + Silver" },
  { title: "VLSI Design Flow: RTL to GDS – IIIT Delhi (NPTEL)", badge: "Elite" },
  { title: "IoT Network Specialist – Skill India + Reliance Foundation", badge: "Certified" },
];

const CertificationsSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="CERTIFICATIONS" subtitle="// Verified credentials" id="certifications" />

      <div className="grid md:grid-cols-3 gap-6">
        {certs.map((cert, i) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            whileHover={{ scale: 1.03 }}
            className="relative bg-card/80 neon-border rounded p-6 text-center hover:neon-border-bright transition-all group"
          >
            <div className="mx-auto w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:shadow-[0_0_20px_hsl(187_100%_50%/0.3)] transition-all">
              <Award size={24} className="text-primary" />
            </div>
            <h3 className="font-rajdhani text-sm text-foreground font-semibold mb-2">{cert.title}</h3>
            <span className="font-orbitron text-[10px] tracking-wider text-primary">
              {cert.badge}
            </span>
          </motion.div>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;