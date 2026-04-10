import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import SectionHeader from "./SectionHeader";
import GlowCard from "./GlowCard";
import { X, Zap, Ambulance, Battery, Camera, ArrowRight } from "lucide-react";

const projects = [
  {
    id: 1,
    title: "LV EdgeFault Monitor",
    icon: Zap,
    short: "IoT based electrical fault detection system",
    description:
      "This system detects breakage in low voltage overhead power lines by monitoring voltage and current parameters. When abnormal conditions occur, the faulty section is isolated and a fault alert is transmitted using LoRa communication.",
    purpose: "Improve power grid reliability and enable faster fault detection.",
    technologies: ["Arduino", "LoRa", "Voltage/Current Sensors", "C"],
    architecture: ["Voltage/Current Sensors", "Microcontroller", "Fault Detection", "LoRa Transmission", "Control Center", "Section Isolation"],
  },
  {
    id: 2,
    title: "Smart Ambulance System",
    icon: Ambulance,
    short: "IoT based emergency response system",
    description:
      "An IoT based emergency response system with GPS based ambulance tracking, real-time location monitoring, hospital alert notifications, and smart traffic signal control to clear emergency routes.",
    purpose: "Reduce emergency response time and improve hospital readiness.",
    technologies: ["GPS Module", "ESP8266", "Cloud Platform", "MQTT"],
    architecture: ["GPS Module", "Ambulance Unit", "Cloud Server", "Hospital Alert", "Traffic Signal Control", "Route Clearance"],
  },
  {
    id: 3,
    title: "Peer to Peer Energy Trading",
    icon: Battery,
    short: "Decentralized energy sharing platform",
    description:
      "A platform where consumers with excess renewable energy can sell electricity directly to nearby users. Includes smart monitoring, communication between energy producers and consumers, and a decentralized energy exchange model.",
    purpose: "Support smart grids and efficient energy utilization.",
    technologies: ["Smart Meters", "IoT Platform", "Communication Protocols", "Python"],
    architecture: ["Energy Meter", "Smart Monitor", "Communication Layer", "Trading Platform", "Consumer Unit", "Grid Integration"],
  },
  {
    id: 4,
    title: "Smart Doorbell",
    icon: Camera,
    short: "IoT based home security system",
    description:
      "Built with ESP32-CAM, this system features motion detection, live video streaming to the owner, remote access control, and solenoid lock activation for secure visitor management.",
    purpose: "Enable remote monitoring and smart visitor access control.",
    technologies: ["ESP32-CAM", "WiFi", "Solenoid Lock", "Cloud Platform"],
    architecture: ["Motion Sensor", "ESP32-CAM", "WiFi", "Cloud Platform", "Mobile Notification", "Door Unlock"],
  },
];

const ProjectsSection = () => {
  const [selected, setSelected] = useState<(typeof projects)[0] | null>(null);

  return (
    <section className="relative py-24 px-4 max-w-6xl mx-auto">
      <SectionHeader title="PROJECTS" subtitle="// Featured builds" id="projects" />

      <div className="grid md:grid-cols-2 gap-6">
        {projects.map((project, i) => (
          <GlowCard
            key={project.id}
            delay={i * 0.1}
            className="cursor-pointer group"
          >
            <div onClick={() => setSelected(project)}>
              <div className="flex items-start justify-between mb-3">
                <div className="p-2 bg-primary/10 rounded">
                  <project.icon size={20} className="text-primary" />
                </div>
              </div>
              <h3 className="font-orbitron text-sm text-foreground mb-2 group-hover:text-primary transition-all">
                {project.title}
              </h3>
              <p className="text-sm text-muted-foreground">{project.short}</p>
              <div className="mt-4 font-mono-tech text-xs text-primary/60 group-hover:text-primary transition-all">
                &gt; CLICK TO EXPAND DETAILS
              </div>
            </div>
          </GlowCard>
        ))}
      </div>

      {/* Detail Modal */}
      <AnimatePresence>
        {selected && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/90 backdrop-blur-sm"
            onClick={() => setSelected(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-card neon-border-bright rounded p-8 max-w-xl w-full relative max-h-[85vh] overflow-y-auto"
            >
              <button
                onClick={() => setSelected(null)}
                className="absolute top-4 right-4 text-muted-foreground hover:text-foreground"
              >
                <X size={18} />
              </button>
              <div className="flex items-center gap-3 mb-4">
                <div className="p-2 bg-primary/10 rounded">
                  <selected.icon size={24} className="text-primary" />
                </div>
                <h3 className="font-orbitron text-lg text-foreground">{selected.title}</h3>
              </div>

              {/* Description */}
              <p className="text-secondary-foreground leading-relaxed mb-4">{selected.description}</p>

              {/* Purpose */}
              <div className="p-3 bg-secondary/30 neon-border rounded mb-4">
                <span className="font-mono-tech text-xs text-primary">PURPOSE: </span>
                <span className="text-sm text-secondary-foreground">{selected.purpose}</span>
              </div>

              {/* Technologies */}
              <div className="mb-4">
                <h4 className="font-orbitron text-xs tracking-widest text-primary mb-3">TECHNOLOGIES USED</h4>
                <div className="flex flex-wrap gap-2">
                  {selected.technologies.map((tech) => (
                    <span key={tech} className="px-3 py-1.5 bg-secondary/50 neon-border rounded font-mono-tech text-xs text-secondary-foreground">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Architecture */}
              <div>
                <h4 className="font-orbitron text-xs tracking-widest text-primary mb-3">SYSTEM ARCHITECTURE</h4>
                <div className="flex flex-wrap items-center gap-2">
                  {selected.architecture.map((step, j) => (
                    <div key={step} className="flex items-center gap-2">
                      <span className="px-3 py-1.5 bg-secondary/50 neon-border rounded font-mono-tech text-xs text-secondary-foreground">
                        {step}
                      </span>
                      {j < selected.architecture.length - 1 && (
                        <ArrowRight size={14} className="text-primary/60 flex-shrink-0" />
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsSection;
