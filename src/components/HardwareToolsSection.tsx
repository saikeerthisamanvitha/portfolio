import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import { Cpu, Radio, Cloud, Wrench } from "lucide-react";

const categories = [
  {
    title: "MICROCONTROLLERS",
    icon: Cpu,
    items: ["Arduino Uno", "ESP8266", "ESP32", "Raspberry Pi"],
  },
  {
    title: "PROTOCOLS",
    icon: Radio,
    items: ["UART", "MQTT", "I2C"],
  },
  {
    title: "IoT PLATFORMS",
    icon: Cloud,
    items: ["Blynk", "ThingSpeak", "Adafruit IO"],
  },
  {
    title: "DEVELOPMENT TOOLS",
    icon: Wrench,
    items: ["Arduino IDE", "MATLAB (Fundamentals)"],
  },
];

const HardwareToolsSection = () => {
  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="HARDWARE & TOOLS" subtitle="// Development toolkit" id="hardware" />

      <div className="grid md:grid-cols-2 gap-6">
        {categories.map((cat, i) => (
          <GlowCard key={cat.title} delay={i * 0.1}>
            <div className="flex items-center gap-3 mb-4">
              <div className="p-2 bg-primary/10 rounded">
                <cat.icon size={18} className="text-primary" />
              </div>
              <h3 className="font-orbitron text-xs tracking-widest text-primary">{cat.title}</h3>
            </div>
            <div className="flex flex-wrap gap-2">
              {cat.items.map((item) => (
                <span
                  key={item}
                  className="px-3 py-1.5 bg-secondary/50 neon-border rounded font-mono-tech text-xs text-secondary-foreground hover:text-foreground hover:neon-border-bright transition-all cursor-default"
                >
                  {item}
                </span>
              ))}
            </div>
          </GlowCard>
        ))}
      </div>
    </section>
  );
};

export default HardwareToolsSection;
