"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export default function NeoBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [windowWidth, setWindowWidth] = useState(2000); // Default for SSR

  useEffect(() => {
    // Set actual window width on client
    setWindowWidth(window.innerWidth);
    
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const resize = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      setWindowWidth(window.innerWidth);
    };
    resize();
    window.addEventListener("resize", resize);

    // Floating paper dust particles
    const paperDust: Array<{
      x: number;
      y: number;
      size: number;
      speed: number;
      opacity: number;
      drift: number;
    }> = [];

    for (let i = 0; i < 40; i++) {
      paperDust.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        size: Math.random() * 2 + 1,
        speed: Math.random() * 0.3 + 0.1,
        opacity: Math.random() * 0.15 + 0.05,
        drift: (Math.random() - 0.5) * 0.5,
      });
    }

    let time = 0;

    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      time += 0.005;

      // Subtle paper dust particles
      paperDust.forEach((particle) => {
        ctx.fillStyle = `rgba(139, 69, 19, ${particle.opacity})`;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();

        particle.y -= particle.speed;
        particle.x += particle.drift;
        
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

  // Newspaper headline snippets
  const headlines = [
    "BREAKING NEWS",
    "VERIFIED",
    "TRUTH MATTERS",
    "FACT CHECK",
    "EDITORIAL",
    "ANALYSIS",
    "INVESTIGATION",
    "REPORT",
  ];

  return (
    <>
      {/* Canvas for subtle dust particles */}
      <canvas
        ref={canvasRef}
        className="fixed inset-0 pointer-events-none z-0"
        style={{ opacity: 0.6 }}
      />

      {/* Newspaper cutout shapes with torn edges */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        {/* Large cutout pieces */}
        {[...Array(8)].map((_, i) => (
          <motion.div
            key={`cutout-${i}`}
            className="absolute bg-white/40 backdrop-blur-sm"
            style={{
              width: `${200 + Math.random() * 300}px`,
              height: `${150 + Math.random() * 200}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 30 - 15}deg)`,
              clipPath: `polygon(
                ${Math.random() * 5}% ${Math.random() * 5}%,
                ${95 + Math.random() * 5}% ${Math.random() * 5}%,
                ${98 + Math.random() * 2}% ${95 + Math.random() * 5}%,
                ${Math.random() * 5}% ${98 + Math.random() * 2}%
              )`,
              boxShadow: `
                2px 4px 12px rgba(0, 0, 0, 0.06),
                4px 8px 20px rgba(0, 0, 0, 0.03)
              `,
              border: '1px solid rgba(139, 69, 19, 0.08)',
            }}
            animate={{
              y: [0, -15, 0],
              rotate: [
                Math.random() * 30 - 15,
                Math.random() * 30 - 12,
                Math.random() * 30 - 15,
              ],
              opacity: [0.3, 0.5, 0.3],
            }}
            transition={{
              duration: 20 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
            }}
          >
            {/* Newspaper text texture */}
            <div className="absolute inset-0 opacity-30">
              <div className="text-[8px] leading-tight text-gray-600 p-4 font-serif overflow-hidden">
                {headlines[i % headlines.length].repeat(20)}
              </div>
            </div>
          </motion.div>
        ))}

        {/* Small torn paper pieces */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={`small-${i}`}
            className="absolute bg-amber-50/60"
            style={{
              width: `${40 + Math.random() * 80}px`,
              height: `${30 + Math.random() * 60}px`,
              top: `${Math.random() * 100}%`,
              left: `${Math.random() * 100}%`,
              transform: `rotate(${Math.random() * 360}deg)`,
              clipPath: `polygon(
                ${Math.random() * 10}% ${Math.random() * 10}%,
                ${90 + Math.random() * 10}% ${Math.random() * 10}%,
                ${95 + Math.random() * 5}% ${90 + Math.random() * 10}%,
                ${Math.random() * 10}% ${95 + Math.random() * 5}%
              )`,
              boxShadow: '1px 2px 6px rgba(0, 0, 0, 0.04)',
            }}
            animate={{
              x: [0, (Math.random() - 0.5) * 30],
              y: [0, (Math.random() - 0.5) * 30],
              rotate: [
                Math.random() * 360,
                Math.random() * 360 + 10,
              ],
              opacity: [0.2, 0.4, 0.2],
            }}
            transition={{
              duration: 15 + Math.random() * 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 1.5,
            }}
          />
        ))}

        {/* Newspaper text snippets */}
        {headlines.map((headline, i) => (
          <motion.div
            key={`headline-${i}`}
            className="absolute font-serif text-gray-800/20 font-bold whitespace-nowrap"
            style={{
              fontSize: `${16 + Math.random() * 12}px`,
              top: `${10 + i * 12}%`,
              left: `${Math.random() * 80}%`,
              transform: `rotate(${Math.random() * 10 - 5}deg)`,
              textShadow: '1px 1px 2px rgba(255, 255, 255, 0.8)',
            }}
            animate={{
              x: [-100, windowWidth + 100],
              opacity: [0, 0.3, 0.3, 0],
            }}
            transition={{
              duration: 40 + i * 5,
              repeat: Infinity,
              ease: "linear",
              delay: i * 3,
            }}
          >
            {headline}
          </motion.div>
        ))}

        {/* Decorative lines like ruled paper */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.03]">
          <defs>
            <pattern
              id="ruled-lines"
              x="0"
              y="0"
              width="100%"
              height="30"
              patternUnits="userSpaceOnUse"
            >
              <line
                x1="0"
                y1="29"
                x2="100%"
                y2="29"
                stroke="rgba(139, 69, 19, 0.3)"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#ruled-lines)" />
        </svg>

        {/* Corner fold effects on some cutouts */}
        {[...Array(4)].map((_, i) => (
          <motion.div
            key={`fold-${i}`}
            className="absolute"
            style={{
              width: '150px',
              height: '150px',
              top: `${20 + i * 25}%`,
              right: `${10 + i * 20}%`,
              background: 'linear-gradient(135deg, rgba(255, 255, 255, 0.4) 0%, transparent 50%)',
              clipPath: 'polygon(0 0, 100% 0, 0 100%)',
              boxShadow: '-2px 2px 8px rgba(0, 0, 0, 0.08)',
            }}
            animate={{
              opacity: [0.2, 0.4, 0.2],
              scale: [1, 1.05, 1],
            }}
            transition={{
              duration: 12,
              repeat: Infinity,
              ease: "easeInOut",
              delay: i * 2,
            }}
          />
        ))}
      </div>
    </>
  );
}