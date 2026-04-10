interface LEDIndicatorProps {
  color?: "cyan" | "red" | "yellow";
  size?: "sm" | "md";
  blinking?: boolean;
  label?: string;
}

const LEDIndicator = ({ color = "cyan", size = "sm", blinking = false, label }: LEDIndicatorProps) => {
  const sizeClasses = size === "sm" ? "w-2 h-2" : "w-3 h-3";
  const colorMap = {
    cyan: "bg-primary shadow-[0_0_6px_hsl(187_100%_50%/0.8)]",
    red: "bg-red-500 shadow-[0_0_6px_rgba(255,0,0,0.8)]",
    yellow: "bg-yellow-400 shadow-[0_0_6px_rgba(255,255,0,0.8)]",
  };

  return (
    <span className="inline-flex items-center gap-1.5">
      <span
        className={`${sizeClasses} rounded-full ${colorMap[color]} ${blinking ? "led-blink" : ""}`}
      />
      {label && <span className="text-xs font-mono-tech text-muted-foreground">{label}</span>}
    </span>
  );
};

export default LEDIndicator;