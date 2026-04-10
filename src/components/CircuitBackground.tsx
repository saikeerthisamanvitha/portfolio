import { useEffect, useRef } from "react";

const CircuitBackground = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    const nodes: { x: number; y: number; connections: number[] }[] = [];
    const nodeCount = 30;

    for (let i = 0; i < nodeCount; i++) {
      nodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        connections: [],
      });
    }

    for (let i = 0; i < nodes.length; i++) {
      for (let j = i + 1; j < nodes.length; j++) {
        const dist = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
        if (dist < 250) {
          nodes[i].connections.push(j);
        }
      }
    }

    let offset = 0;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      offset += 0.5;

      nodes.forEach((node) => {
        node.connections.forEach((j) => {
          const target = nodes[j];
          ctx.beginPath();
          ctx.strokeStyle = `rgba(0, 229, 255, 0.06)`;
          ctx.lineWidth = 1;

          const midX = node.x + (target.x - node.x) * 0.5;
          ctx.moveTo(node.x, node.y);
          ctx.lineTo(midX, node.y);
          ctx.lineTo(midX, target.y);
          ctx.lineTo(target.x, target.y);
          ctx.stroke();

          const totalLen = Math.abs(midX - node.x) + Math.abs(target.y - node.y) + Math.abs(target.x - midX);
          const progress = ((offset * 0.5 + j * 50) % totalLen) / totalLen;

          let px: number, py: number;
          const seg1 = Math.abs(midX - node.x) / totalLen;
          const seg2 = (Math.abs(midX - node.x) + Math.abs(target.y - node.y)) / totalLen;

          if (progress < seg1) {
            const t = progress / seg1;
            px = node.x + (midX - node.x) * t;
            py = node.y;
          } else if (progress < seg2) {
            const t = (progress - seg1) / (seg2 - seg1);
            px = midX;
            py = node.y + (target.y - node.y) * t;
          } else {
            const t = (progress - seg2) / (1 - seg2);
            px = midX + (target.x - midX) * t;
            py = target.y;
          }

          ctx.beginPath();
          ctx.arc(px, py, 2, 0, Math.PI * 2);
          ctx.fillStyle = `rgba(0, 229, 255, 0.4)`;
          ctx.fill();
        });
      });

      nodes.forEach((node) => {
        ctx.beginPath();
        ctx.arc(node.x, node.y, 3, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, 0.15)`;
        ctx.fill();

        ctx.beginPath();
        ctx.arc(node.x, node.y, 1.5, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(0, 229, 255, 0.3)`;
        ctx.fill();
      });

      requestAnimationFrame(draw);
    };

    const animId = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 z-0 pointer-events-none"
      style={{ opacity: 0.6 }}
    />
  );
};

export default CircuitBackground;