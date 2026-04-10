import { motion } from "framer-motion";
import LEDIndicator from "./LEDIndicator";

interface SectionHeaderProps {
  title: string;
  subtitle?: string;
  id?: string;
}

const SectionHeader = ({ title, subtitle, id }: SectionHeaderProps) => (
  <motion.div
    id={id}
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6 }}
    className="mb-12 scroll-mt-24"
  >
    <div className="flex items-center gap-3 mb-2">
      <LEDIndicator color="cyan" blinking />
      <div className="h-px flex-1 bg-gradient-to-r from-primary/40 to-transparent" />
    </div>
    <h2 className="text-2xl md:text-3xl font-orbitron font-bold text-foreground tracking-tight">
      {title}
    </h2>
    {subtitle && (
      <p className="mt-2 text-muted-foreground font-mono-tech text-sm">{subtitle}</p>
    )}
    <div className="mt-3 h-px bg-gradient-to-r from-primary/30 via-primary/10 to-transparent" />
  </motion.div>
);

export default SectionHeader;