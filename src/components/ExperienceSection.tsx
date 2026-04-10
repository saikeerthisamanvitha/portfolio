import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import LEDIndicator from "./LEDIndicator";

const ExperienceSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="EXPERIENCE" subtitle="// Professional experience" id="experience" />

      <GlowCard>
        <div className="flex items-start justify-between flex-wrap gap-4 mb-4">
          <div>
            <h3 className="font-orbitron text-sm text-foreground text-glow">
              IoT & EMBEDDED SYSTEMS INTERN
            </h3>
            <p className="font-mono-tech text-xs text-primary mt-1">
              Embrizon Technologies (in collaboration with Wipro)
            </p>
          </div>
          <LEDIndicator color="cyan" label="COMPLETED" />
        </div>

        <div className="grid sm:grid-cols-2 gap-3 mt-6">
          {[
            "Microcontroller Interfacing",
            "Sensor Integration",
            "IoT Connectivity",
            "Hardware-Software Integration",
          ].map((skill) => (
            <div
              key={skill}
              className="flex items-center gap-2 px-3 py-2 bg-secondary/30 neon-border rounded"
            >
              <span className="w-1.5 h-1.5 bg-primary rounded-full shadow-[0_0_4px_hsl(187_100%_50%/0.6)]" />
              <span className="font-mono-tech text-xs text-secondary-foreground">{skill}</span>
            </div>
          ))}
        </div>
      </GlowCard>
    </section>
  );
};

export default ExperienceSection;
