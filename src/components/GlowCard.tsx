import { motion } from "framer-motion";
import { ReactNode } from "react";

interface GlowCardProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

const GlowCard = ({ children, className = "", delay = 0 }: GlowCardProps) => (
  <motion.div
    initial={{ opacity: 0, y: 30 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-30px" }}
    transition={{ duration: 0.5, delay }}
    whileHover={{ scale: 1.02 }}
    className={`relative bg-card/80 neon-border rounded p-6 backdrop-blur-sm hover:neon-border-bright transition-all duration-300 ${className}`}
  >
    {/* Corner accents */}
    <div className="absolute top-0 left-0 w-3 h-3 border-t border-l border-primary/60" />
    <div className="absolute top-0 right-0 w-3 h-3 border-t border-r border-primary/60" />
    <div className="absolute bottom-0 left-0 w-3 h-3 border-b border-l border-primary/60" />
    <div className="absolute bottom-0 right-0 w-3 h-3 border-b border-r border-primary/60" />
    {children}
  </motion.div>
);

export default GlowCard;
