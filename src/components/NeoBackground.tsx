"use client";

import { useEffect, useRef } from "react";
import { motion } from "framer-motion";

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

    // Layer 4: Ink Dust Particles (now cyan/accent colored)
    const inkParticles: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      hue: number;
    }> = [];

    for (let i = 0; i < 80; i++) {
      inkParticles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 3 + 1,
        speed: Math.random() * 0.5 + 0.2,
        opacity: Math.random() * 0.4 + 0.2,
        hue: Math.random() * 20 + 180, // Cyan-blue range
      });
    }

    // Floating data nodes
    const dataNodes: Array<{
      x: number;
      y: number;
      radius: number;
      pulsePhase: number;
      driftX: number;
      driftY: number;
    }> = [];

    for (let i = 0; i < 15; i++) {
      dataNodes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        radius: Math.random() * 4 + 2,
        pulsePhase: Math.random() * Math.PI * 2,
        driftX: (Math.random() - 0.5) * 0.3,
        driftY: (Math.random() - 0.5) * 0.3,
      });
    }

    // Layer 3: Hologram Grid
    let scanPulseX = -200;
    const gridSpacing = 40;
    let time = 0;

    // Animation loop
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.01;

      // Layer 3: Hologram Overlay - Animated Neon Grid
      ctx.strokeStyle = "rgba(99, 232, 255, 0.12)";
      ctx.lineWidth = 1;

      // Vertical lines with wave distortion
      for (let x = 0; x < canvas.width; x += gridSpacing) {
        ctx.beginPath();
        for (let y = 0; y < canvas.height; y += 10) {
          const wave = Math.sin(time + y * 0.01) * 3;
          if (y === 0) {
            ctx.moveTo(x + wave, y);
          } else {
            ctx.lineTo(x + wave, y);
          }
        }
        ctx.stroke();
      }

      // Horizontal lines with wave distortion
      for (let y = 0; y < canvas.height; y += gridSpacing) {
        ctx.beginPath();
        for (let x = 0; x < canvas.width; x += 10) {
          const wave = Math.sin(time + x * 0.01) * 3;
          if (x === 0) {
            ctx.moveTo(x, y + wave);
          } else {
            ctx.lineTo(x, y + wave);
          }
        }
        ctx.stroke();
      }

      // Scan pulse (moving beam with enhanced glow)
      scanPulseX += 3;
      if (scanPulseX > canvas.width + 200) {
        scanPulseX = -200;
      }

      const gradient = ctx.createLinearGradient(
        scanPulseX - 150,
        0,
        scanPulseX + 150,
        0
      );
      gradient.addColorStop(0, "rgba(99, 232, 255, 0)");
      gradient.addColorStop(0.3, "rgba(99, 232, 255, 0.2)");
      gradient.addColorStop(0.5, "rgba(99, 232, 255, 0.4)");
      gradient.addColorStop(0.7, "rgba(99, 232, 255, 0.2)");
      gradient.addColorStop(1, "rgba(99, 232, 255, 0)");

      ctx.fillStyle = gradient;
      ctx.fillRect(scanPulseX - 150, 0, 300, canvas.height);

      // Layer 4: Enhanced Ink Dust Particles (cyan colored)
      inkParticles.forEach((particle) => {
        const glowIntensity = 0.3 + Math.sin(time * 2 + particle.x) * 0.2;
        
        // Outer glow
        const glowGradient = ctx.createRadialGradient(
          particle.x, particle.y, 0,
          particle.x, particle.y, particle.size * 4
        );
        glowGradient.addColorStop(0, `hsla(${particle.hue}, 100%, 70%, ${particle.opacity * glowIntensity})`);
        glowGradient.addColorStop(1, `hsla(${particle.hue}, 100%, 70%, 0)`);
        
        ctx.fillStyle = glowGradient;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size * 4, 0, Math.PI * 2);
        ctx.fill();

        // Core particle
        ctx.fillStyle = `hsla(${particle.hue}, 100%, 70%, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        // Move particle upward with slight horizontal drift
        particle.y -= particle.speed;
        particle.x += Math.sin(particle.y * 0.01) * 0.5;
        
        if (particle.y < -10) {
          particle.y = canvas.height + 10;
          particle.x = Math.random() * canvas.width;
        }
      });

      // Floating data nodes with connections
      dataNodes.forEach((node, i) => {
        node.pulsePhase += 0.03;
        const pulse = Math.sin(node.pulsePhase) * 0.5 + 0.5;
        const currentRadius = node.radius * (1 + pulse * 0.5);

        // Draw connections to nearby nodes
        dataNodes.forEach((otherNode, j) => {
          if (i < j) {
            const dx = otherNode.x - node.x;
            const dy = otherNode.y - node.y;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance < 200) {
              const opacity = (1 - distance / 200) * 0.15;
              ctx.strokeStyle = `rgba(99, 232, 255, ${opacity})`;
              ctx.lineWidth = 1;
              ctx.beginPath();
              ctx.moveTo(node.x, node.y);
              ctx.lineTo(otherNode.x, otherNode.y);
              ctx.stroke();
            }
          }
        });

        // Draw node with glow
        const nodeGlow = ctx.createRadialGradient(
          node.x, node.y, 0,
          node.x, node.y, currentRadius * 3
        );
        nodeGlow.addColorStop(0, `rgba(99, 232, 255, ${0.4 * pulse})`);
        nodeGlow.addColorStop(1, "rgba(99, 232, 255, 0)");
        
        ctx.fillStyle = nodeGlow;
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius * 3, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(99, 232, 255, ${0.6 + pulse * 0.4})`;
        ctx.beginPath();
        ctx.arc(node.x, node.y, currentRadius, 0, Math.PI * 2);
        ctx.fill();

        // Drift movement
        node.x += node.driftX;
        node.y += node.driftY;

        // Wrap around edges
        if (node.x < -20) node.x = canvas.width + 20;
        if (node.x > canvas.width + 20) node.x = -20;
        if (node.y < -20) node.y = canvas.height + 20;
        if (node.y > canvas.height + 20) node.y = -20;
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
        style={{ opacity: 0.8 }}
      />

      {/* Layer 1: Animated Floating Newspaper Sheets */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {[1, 2, 3, 4, 5].map((i) => (
          <motion.div
            key={i}
            className="absolute w-[400px] h-[500px] border border-accent/10 backdrop-blur-sm"
            style={{
              background: "linear-gradient(135deg, rgba(99, 232, 255, 0.03) 0%, rgba(181, 156, 255, 0.02) 100%)",
              top: `${Math.random() * 80}%`,
              left: `${Math.random() * 80}%`,
            }}
            animate={{
              y: [0, -30, 0],
              rotate: [0, 2, -2, 0],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 15 + i * 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 3,
            }}
          />
        ))}
      </div>

      {/* Layer 2: Scrolling Headlines with accent color */}
      <div className="fixed top-1/4 left-0 w-full pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="whitespace-nowrap"
          animate={{ x: [0, -2000] }}
          transition={{
            duration: 40,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="text-4xl font-serif text-accent/20 neon-text">
            BREAKING NEWS • TRUTH VERIFIED • FACT CHECK COMPLETE • MISINFORMATION DETECTED • 
            BREAKING NEWS • TRUTH VERIFIED • FACT CHECK COMPLETE • MISINFORMATION DETECTED •
          </span>
        </motion.div>
      </div>

      <div className="fixed top-2/3 left-0 w-full pointer-events-none z-0 overflow-hidden">
        <motion.div
          className="whitespace-nowrap"
          animate={{ x: [-2000, 0] }}
          transition={{
            duration: 35,
            repeat: Infinity,
            ease: "linear",
          }}
        >
          <span className="text-3xl font-serif text-accent/15">
            EDITORIAL REVIEW • AI ANALYSIS • SOURCE VERIFICATION • DATA INTEGRITY • 
            EDITORIAL REVIEW • AI ANALYSIS • SOURCE VERIFICATION • DATA INTEGRITY •
          </span>
        </motion.div>
      </div>

      {/* Floating glitch text fragments */}
      <div className="fixed inset-0 pointer-events-none z-0">
        {["VERIFY", "TRUTH", "DATA", "SCAN", "FACT"].map((text, i) => (
          <motion.div
            key={text}
            className="absolute text-accent/30 font-mono text-xs font-bold"
            style={{
              top: `${20 + i * 15}%`,
              left: `${10 + i * 20}%`,
            }}
            animate={{
              opacity: [0, 0.5, 0],
              y: [0, -100],
              x: [0, Math.random() * 50 - 25],
            }}
            transition={{
              duration: 8,
              repeat: Infinity,
              delay: i * 2,
              ease: "easeOut",
            }}
          >
            {text}
          </motion.div>
        ))}
      </div>
    </>
  );
}