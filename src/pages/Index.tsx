import { Moon, Sun } from "lucide-react";

import CircuitBackground from "@/components/CircuitBackground";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import AboutSection from "@/components/AboutSection";
import SkillsSection from "@/components/SkillsSection";
import ProfessionalStrengthsSection from "@/components/ProfessionalStrengthsSection";
import ProjectsSection from "@/components/ProjectsSection";
import HardwareToolsSection from "@/components/HardwareToolsSection";
import ExperienceSection from "@/components/ExperienceSection";
import LeadershipSection from "@/components/LeadershipSection";
import StartupExperienceSection from "@/components/StartupExperienceSection";
import CertificationsSection from "@/components/CertificationsSection";
import AchievementsSection from "@/components/AchievementsSection";
import EducationSection from "@/components/EducationSection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

type Props = {
  toggleTheme: () => void;
  theme: string;
};

const Index = ({ toggleTheme, theme }: Props) => {
  return (
    <div className="relative min-h-screen bg-background scanline">

      {/* 🌙☀️ TOGGLE BUTTON */}
      <button
        onClick={toggleTheme}
        style={{
          position: "fixed",
          top: "20px",
          right: "20px",
          padding: "8px",
          borderRadius: "50%",
          background: "transparent",
          border: "1px solid cyan",
          zIndex: 9999,
          cursor: "pointer"
        }}
      >
        {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
      </button>

      <CircuitBackground />
      <Navbar />

      <main className="relative z-10">
        <HeroSection />
        <AboutSection />
        <SkillsSection />
        <ProfessionalStrengthsSection />
        <ProjectsSection />
        <HardwareToolsSection />
        <ExperienceSection />
        <LeadershipSection />
        <StartupExperienceSection />
        <CertificationsSection />
        <AchievementsSection />
        <EducationSection />
        <ContactSection />
      </main>

      <Footer />
    </div>
  );
};

export default Index;