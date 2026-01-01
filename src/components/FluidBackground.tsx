import { useEffect, useRef } from "react";

export function FluidBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    let animationId: number;
    let time = 0;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Wave flow parameters
    const waves: Array<{
      y: number;
      amplitude: number;
      frequency: number;
      speed: number;
      width: number;
      opacity: number;
    }> = [];

    // Create flowing wave lines
    for (let i = 0; i < 40; i++) {
      waves.push({
        y: (canvas.height / 40) * i,
        amplitude: Math.random() * 60 + 40,
        frequency: Math.random() * 0.01 + 0.005,
        speed: Math.random() * 0.5 + 0.3,
        width: Math.random() * 3 + 1,
        opacity: Math.random() * 0.4 + 0.2,
      });
    }

    // Mouse position
    let mouseX = canvas.width / 2;
    let mouseY = canvas.height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    window.addEventListener("mousemove", handleMouseMove);

    const animate = () => {
      // Fill background with gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, "#E4F3FF");
      gradient.addColorStop(1, "#E3F6F4");
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      time += 0.01;

      // Draw flowing waves
      waves.forEach((wave, index) => {
        ctx.beginPath();
        ctx.strokeStyle = `rgba(100, 180, 255, ${wave.opacity})`;
        ctx.lineWidth = wave.width;
        ctx.lineCap = "round";

        for (let x = 0; x <= canvas.width; x += 2) {
          // Create flowing sine wave
          const baseY = wave.y;
          const flowOffset = Math.sin(x * wave.frequency + time * wave.speed) * wave.amplitude;
          
          // Add mouse influence
          const dx = x - mouseX;
          const dy = baseY - mouseY;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const mouseInfluence = Math.max(0, 1 - distance / 200) * 30;
          
          const y = baseY + flowOffset + mouseInfluence * (dy / distance || 0);

          if (x === 0) {
            ctx.moveTo(x, y);
          } else {
            ctx.lineTo(x, y);
          }
        }

        ctx.stroke();

        // Draw darker shadow lines for depth
        if (index % 3 === 0) {
          ctx.beginPath();
          ctx.strokeStyle = `rgba(50, 140, 220, ${wave.opacity * 0.6})`;
          ctx.lineWidth = wave.width * 1.5;

          for (let x = 0; x <= canvas.width; x += 2) {
            const baseY = wave.y + 2;
            const flowOffset = Math.sin(x * wave.frequency + time * wave.speed + 0.1) * wave.amplitude;
            
            const dx = x - mouseX;
            const dy = baseY - mouseY;
            const distance = Math.sqrt(dx * dx + dy * dy);
            const mouseInfluence = Math.max(0, 1 - distance / 200) * 30;
            
            const y = baseY + flowOffset + mouseInfluence * (dy / distance || 0);

            if (x === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }

          ctx.stroke();
        }
      });

      // Add some noise/texture overlay
      ctx.globalAlpha = 0.03;
      for (let i = 0; i < 1000; i++) {
        const x = Math.random() * canvas.width;
        const y = Math.random() * canvas.height;
        const size = Math.random() * 2;
        ctx.fillStyle = Math.random() > 0.5 ? "#000" : "#fff";
        ctx.fillRect(x, y, size, size);
      }
      ctx.globalAlpha = 1;

      animationId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", handleMouseMove);
      if (animationId) {
        cancelAnimationFrame(animationId);
      }
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
