import React, { useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Terminal, ChevronRight } from 'lucide-react';

export default function Hero() {
  const { t, language } = useLanguage();
  const canvasRef = useRef(null);

  // Background Canvas Particles & Lines
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const particles = [];
    const particleCount = Math.min(60, Math.floor(width / 25));

    class Particle {
      constructor() {
        this.x = Math.random() * width;
        this.y = Math.random() * height;
        this.vx = (Math.random() - 0.5) * 0.4;
        this.vy = (Math.random() - 0.5) * 0.4;
        this.radius = Math.random() * 2 + 1;
        this.alpha = Math.random() * 0.5 + 0.2;
        this.pulseSpeed = 0.005 + Math.random() * 0.01;
        this.pulseDir = Math.random() > 0.5 ? 1 : -1;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 0 || this.x > width) this.vx *= -1;
        if (this.y < 0 || this.y > height) this.vy *= -1;

        // Pulsating glow
        this.alpha += this.pulseSpeed * this.pulseDir;
        if (this.alpha > 0.75 || this.alpha < 0.15) {
          this.pulseDir *= -1;
        }
      }

      draw() {
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(6, 182, 212, ${this.alpha})`;
        ctx.fill();
      }
    }

    for (let i = 0; i < particleCount; i++) {
      particles.push(new Particle());
    }

    const drawLines = () => {
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 120) {
            const alpha = (1 - dist / 120) * 0.15;
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(99, 102, 241, ${alpha})`;
            ctx.lineWidth = 0.6;
            ctx.stroke();
          }
        }
      }
    };

    const animate = () => {
      ctx.clearRect(0, 0, width, height);

      // Radial dark background base
      const gradient = ctx.createRadialGradient(
        width / 2, height / 2, 50,
        width / 2, height / 2, Math.max(width, height) * 0.7
      );
      gradient.addColorStop(0, '#160e40'); // Rich royal-indigo spotlight
      gradient.addColorStop(0.4, '#090520'); // Deep cosmic purple
      gradient.addColorStop(1, '#03010b'); // Slightly brighter base black
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, width, height);

      particles.forEach((p) => {
        p.update();
        p.draw();
      });

      drawLines();
      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener('resize', handleResize);
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <section className="relative min-h-screen w-full flex items-center justify-center overflow-hidden py-24 px-4 sm:px-6">
      {/* Realtime Particle Canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 z-0 pointer-events-none" />

      {/* Cyber Grid Mask overlays */}
      <div className="absolute inset-0 cyber-grid z-[1] pointer-events-none opacity-65" />
      <div className="absolute inset-0 cyber-grid-radial z-[1] pointer-events-none" />

      {/* Drifting Ambient Glowing Orbs */}
      <div className="absolute top-1/4 left-1/4 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-indigo-500/25 glow-orb animate-drift-1 z-[2]" />
      <div className="absolute bottom-1/4 right-1/4 w-[300px] sm:w-[450px] h-[300px] sm:h-[450px] bg-cyan-400/25 glow-orb animate-drift-2 z-[2]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] sm:w-[600px] h-[400px] sm:h-[600px] bg-purple-500/20 glow-orb animate-pulse-glow z-[2]" />

      {/* Hero Content Area */}
      <div className="relative z-10 max-w-5xl mx-auto text-center flex flex-col items-center justify-center pt-8">
        
        {/* Core Lang Tag / Micro Tag */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-cyan-400 text-[10px] font-mono tracking-[0.2em] uppercase mb-8 shadow-[0_0_15px_rgba(6,182,212,0.1)]"
        >
          <Sparkles className="w-3 h-3 text-cyan-400 animate-pulse" />
          <span>{t.hero.platform}</span>
          <span className="w-1.5 h-1.5 rounded-full bg-cyan-500 animate-ping" />
          <span className="text-white/60 ml-1">{t.hero.langTag}</span>
        </motion.div>

        {/* Central Orb & Titles Container */}
        <div className="relative w-full flex flex-col items-center">
          
          {/* Holographic AI Centerpiece Orb */}
          <div className="absolute -top-36 sm:-top-48 left-1/2 -translate-x-1/2 w-72 sm:w-96 h-72 sm:h-96 pointer-events-none select-none z-0">
            {/* Outer Spinning Dash Circle */}
            <div className="absolute inset-0 rounded-full border border-dashed border-indigo-500/20 animate-spin-slow" />
            
            {/* Mid Glowing Ring */}
            <div className="absolute inset-4 rounded-full border border-cyan-500/30 animate-pulse-glow shadow-[0_0_50px_rgba(6,182,212,0.15)]" />
            
            {/* Core Neural Brain Glow */}
            <div className="absolute inset-12 rounded-full bg-gradient-to-tr from-violet-500/65 via-indigo-500/60 to-cyan-300/65 blur-3xl animate-pulse" />
            <div className="absolute inset-0 rounded-full bg-indigo-500/20 blur-3xl animate-pulse-glow" />
            <div className="absolute inset-24 rounded-full bg-gradient-to-br from-purple-500/30 to-cyan-300/30 border border-white/20 backdrop-blur-md flex items-center justify-center shadow-[inset_0_0_20px_rgba(255,255,255,0.2)]">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shadow-[0_0_15px_rgba(255,255,255,0.2)]">
                <div className="w-4 h-4 rounded-full bg-cyan-400 animate-ping" />
              </div>
            </div>
          </div>

          {/* Primary Cinematic Title */}
          <motion.h1
            key={`title-${language}`}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="text-6xl sm:text-7xl md:text-8xl font-extrabold tracking-tight text-white mb-6 relative z-10 font-technical"
          >
            <span className="bg-clip-text text-transparent bg-gradient-to-b from-white via-gray-100 to-gray-400">
              AI Парасатты
            </span>
          </motion.h1>

          {/* Dynamic Multilingual Subtitle */}
          <motion.h2
            key={`subtitle-${language}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="text-xl sm:text-2xl md:text-3xl font-semibold tracking-tight mb-6 bg-clip-text text-transparent bg-gradient-to-r from-cyan-400 via-indigo-200 to-purple-400 relative z-10"
          >
            {t.hero.subtitle}
          </motion.h2>

          {/* Long Description */}
          <motion.p
            key={`desc-${language}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1.2, delay: 0.4 }}
            className="text-sm sm:text-base md:text-lg text-gray-400 max-w-2xl mx-auto mb-10 leading-relaxed relative z-10"
          >
            {t.hero.description}
          </motion.p>
        </div>

        {/* Action Button CTA Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 relative z-10 w-full sm:w-auto"
        >
          {/* Summary Sandbox Link Button */}
          <a
            href="#sandbox"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-gradient-to-r from-violet-600 via-indigo-600 to-cyan-500 font-semibold text-sm text-white hover:from-violet-500 hover:via-indigo-500 hover:to-cyan-400 transition-all duration-300 shadow-[0_0_30px_rgba(99,102,241,0.4)] hover:shadow-[0_0_40px_rgba(6,182,212,0.6)] cursor-pointer hover:scale-[1.03]"
          >
            <span>{t.hero.btnSummary}</span>
            <ChevronRight className="w-4 h-4 text-white" />
          </a>

          {/* Feature Highlights Link Button */}
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-white/20 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300 cursor-pointer shadow-[0_0_20px_rgba(0,0,0,0.4)] hover:scale-[1.03]"
          >
            <span>{t.hero.btnFeatures}</span>
          </a>
        </motion.div>

        {/* Little Stats Label */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.9 }}
          className="mt-16 flex items-center gap-6 font-technical text-xs text-gray-500/80 tracking-wider"
        >
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span>{t.hero.activeUsers}</span>
          </div>
          <div className="w-px h-3 bg-white/10" />
          <div className="flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" />
            <span>SECURE SOVEREIGN GRID v4</span>
          </div>
        </motion.div>

      </div>

      {/* Cinematic bottom transition blur overlay */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-t from-[#050312] to-transparent z-[5] pointer-events-none" />
    </section>
  );
}
