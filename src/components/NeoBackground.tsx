"use client";

import { useEffect, useRef } from "react";

export default function NeoBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Set canvas size
    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener("resize", resize);

    // Layer 4: Ink Dust Particles
    const inkParticles: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
    }> = [];

    for (let i = 0; i < 50; i++) {
      inkParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 0.5,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.3 + 0.1,
      });
    }

    // Layer 3: Hologram Grid
    let scanPulseX = -200;
    const gridSpacing = 40;

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // Layer 3: Hologram Overlay - Neon Grid
      ctx.strokeStyle = "rgba(99, 232, 255, 0.08)";
      ctx.lineWidth = 1;

      // Vertical lines
      for (let x = 0; x < canvas.width; x += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }

      // Horizontal lines
      for (let y = 0; y < canvas.height; y += gridSpacing) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }

      // Scan pulse (moving beam)
      scanPulseX += 2;
      if (scanPulseX > canvas.width + 200) {
        scanPulseX = -200;
      }

      const gradient = ctx.createLinearGradient(
        scanPulseX - 100,
        0,
        scanPulseX + 100,
        0
      );
      gradient.addColorStop(0, "rgba(99, 232, 255, 0)");
      gradient.addColorStop(0.5, "rgba(99, 232, 255, 0.3)");
      gradient.addColorStop(1, "rgba(99, 232, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(scanPulseX - 100, 0, 200, canvas.height);

      // Layer 4: Ink Dust Particles
      inkParticles.forEach((particle) => {
        ctx.fillStyle = `rgba(255, 255, 255, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Move particle upward
        particle.y -= particle.speed;
        if (particle.y < -10) {
          particle.y = canvas.height + 10;
          particle.x = Math.random() * canvas.width;
        }
      });

      requestAnimationFrame(animate);
    };

    animate();

    return () => {
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <>
      {/* Canvas for dynamic effects */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: 0.6 }}
      />

      {/* Layer 1: Floating Newspaper Sheets */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="newspaper-sheet newspaper-sheet-1" />
        <div className="newspaper-sheet newspaper-sheet-2" />
        <div className="newspaper-sheet newspaper-sheet-3" />
        <div className="newspaper-sheet newspaper-sheet-4" />
      </div>

      {/* Layer 2: Scrolling Headlines */}
      <div className="fixed top-1/4 left-0 w-full pointer-events-none z-0 overflow-hidden opacity-20">
        <div className="headline-scroll">
          <span className="text-4xl font-serif text-white/30">
            BREAKING NEWS • TRUTH VERIFIED • FACT CHECK COMPLETE • MISINFORMATION DETECTED • 
            BREAKING NEWS • TRUTH VERIFIED • FACT CHECK COMPLETE • MISINFORMATION DETECTED •
          </span>
        </div>
      </div>

      <div className="fixed top-2/3 left-0 w-full pointer-events-none z-0 overflow-hidden opacity-15">
        <div className="headline-scroll-reverse">
          <span className="text-3xl font-serif text-white/30">
            EDITORIAL REVIEW • AI ANALYSIS • SOURCE VERIFICATION • DATA INTEGRITY • 
            EDITORIAL REVIEW • AI ANALYSIS • SOURCE VERIFICATION • DATA INTEGRITY •
          </span>
        </div>
      </div>
    </>
  );
}
