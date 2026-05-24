import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Terminal, ChevronRight } from 'lucide-react';

export default function ImpactSection() {
  const { t, language } = useLanguage();

  return (
    <section className="relative py-32 px-4 sm:px-6 md:px-8 overflow-hidden border-b border-white/5 bg-gradient-to-b from-[#020005] via-[#050212] to-[#010003]">
      
      {/* Heavy atmospheric glow orbs */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] sm:w-[650px] h-[350px] sm:h-[650px] bg-indigo-600/15 rounded-full blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[250px] sm:w-[450px] h-[250px] sm:h-[450px] bg-cyan-500/15 rounded-full blur-[120px] pointer-events-none z-0" />

      {/* Cyber Grid mask */}
      <div className="absolute inset-0 cyber-grid z-0 opacity-20 pointer-events-none" />

      {/* Giant Rotating AI Cognitive Sphere in background */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 sm:w-[450px] h-80 sm:h-[450px] z-0 pointer-events-none select-none opacity-60 sm:opacity-80">
        
        {/* Outer orbital ring */}
        <div className="absolute inset-0 rounded-full border border-indigo-500/25 animate-spin-slow" />
        
        {/* Mid dashed rotating ring */}
        <div className="absolute inset-8 rounded-full border border-dashed border-cyan-400/20 animate-spin-slow [animation-direction:reverse]" />
        
        {/* Inner SVG holographic star structure */}
        <svg className="absolute inset-16 w-[calc(100%-8rem)] h-[calc(100%-8rem)] text-indigo-500/20 animate-pulse" viewBox="0 0 100 100">
          <circle cx="50" cy="50" r="45" fill="none" stroke="currentColor" strokeWidth="0.5" strokeDasharray="3 3" />
          <path d="M50,5 L50,95 M5,50 L95,50" stroke="currentColor" strokeWidth="0.5" />
          <polygon points="50,15 85,50 50,85 15,50" fill="none" stroke="currentColor" strokeWidth="0.5" />
        </svg>

        {/* Core hot white-blue glow center */}
        <div className="absolute inset-28 rounded-full bg-cyan-400/25 blur-3xl animate-pulse" />
      </div>

      <div className="max-w-5xl mx-auto text-center relative z-10 flex flex-col items-center justify-center">
        
        {/* Cinematic micro-badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-[10px] font-mono tracking-[0.2em] uppercase mb-8"
        >
          <Sparkles className="w-3 h-3 text-cyan-400" />
          <span>COGNITIVE PLATFORM ENDING ACT</span>
        </motion.div>

        {/* Large Glowing Text */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold tracking-tight text-white mb-6 leading-tight max-w-3xl font-technical text-glow-purple"
        >
          {t.impact.heading}
        </motion.h2>

        {/* Subtext */}
        <motion.p
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="text-sm sm:text-base md:text-lg text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed"
        >
          {t.impact.subheading}
        </motion.p>

        {/* CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.4 }}
          className="flex flex-col sm:flex-row items-center gap-4 w-full sm:w-auto"
        >
          {/* Start Learning Outline Button */}
          <a
            href="#sandbox"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white text-black hover:bg-cyan-400 hover:text-black font-semibold text-sm transition-all duration-300 hover:shadow-[0_0_25px_rgba(6,182,212,0.6)] cursor-pointer"
          >
            <span>{t.impact.btnStart}</span>
            <ChevronRight className="w-4 h-4" />
          </a>

          {/* Join the Future glass button */}
          <a
            href="#features"
            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full bg-white/5 border border-white/10 hover:border-indigo-500/50 text-white font-semibold text-sm hover:bg-white/10 transition-all duration-300 shadow-[0_0_15px_rgba(0,0,0,0.5)] cursor-pointer hover:shadow-[0_0_20px_rgba(99,102,241,0.2)]"
          >
            <span>{t.impact.btnJoin}</span>
          </a>
        </motion.div>

        {/* Sovereign label notes */}
        <div className="mt-16 font-mono text-[9px] text-gray-600 tracking-widest flex items-center gap-2">
          <Terminal className="w-3.5 h-3.5" />
          <span>ESTABLISHED COGNITIVE GRIDS COHORT © 2026 // ALL PROTOCOLS ENFORCED</span>
        </div>

      </div>

    </section>
  );
}
