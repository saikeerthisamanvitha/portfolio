import LEDIndicator from "./LEDIndicator";

const Footer = () => (
  <footer className="border-t border-border py-8 px-4">
    <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <div className="flex items-center gap-2">
        <LEDIndicator color="cyan" blinking />
        <span className="font-mono-tech text-xs text-muted-foreground">
          © 2025 Samanvitha Bonumahanthi • All Systems Operational
        </span>
      </div>
      <div className="font-mono-tech text-xs text-muted-foreground">
        Built with ⚡ IoT & Embedded Passion
      </div>
    </div>
  </footer>
);

export default Footer;