import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Brain, Zap, Globe, BarChart3, CheckCircle2 } from 'lucide-react';

// Custom Mouse Glow Card Wrapper Component
function GlowCard({ children, delayIndex }) {
  const cardRef = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isFocused, setIsFocused] = useState(false);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setCoords({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: delayIndex * 0.15, ease: [0.16, 1, 0.3, 1] }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsFocused(true)}
      onMouseLeave={() => setIsFocused(false)}
      className="relative flex flex-col justify-between glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 overflow-hidden glass-panel-hover"
    >
      {/* Dynamic Cursor Spotlight Radial Background Glow */}
      {isFocused && (
        <div
          className="pointer-events-none absolute -inset-px transition duration-300 z-0 opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${coords.x}px ${coords.y}px, rgba(99, 102, 241, 0.15), transparent 40%)`,
          }}
        />
      )}
      
      {/* Spotlight Border Glow */}
      {isFocused && (
        <div
          className="pointer-events-none absolute -inset-px transition duration-300 z-10 opacity-100"
          style={{
            background: `radial-gradient(150px circle at ${coords.x}px ${coords.y}px, rgba(6, 182, 212, 0.35), transparent 80%)`,
            maskImage: 'radial-gradient(circle, black, transparent)',
            WebkitMaskImage: 'radial-gradient(circle, black, transparent)'
          }}
        />
      )}

      <div className="relative z-10 w-full h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
}

export default function FeatureSection() {
  const { t, language } = useLanguage();

  const getFeatureIcon = (id) => {
    switch (id) {
      case 'summary':
        return <Brain className="w-6 h-6 text-cyan-400" />;
      case 'learning':
        return <Zap className="w-6 h-6 text-yellow-400 animate-pulse" />;
      case 'multilingual':
        return <Globe className="w-6 h-6 text-indigo-400" />;
      case 'analytics':
        return <BarChart3 className="w-6 h-6 text-emerald-400" />;
      default:
        return <Brain className="w-6 h-6 text-cyan-400" />;
    }
  };

  const getGlowShadow = (id) => {
    switch (id) {
      case 'summary':
        return 'group-hover:shadow-[0_0_20px_rgba(6,182,212,0.3)] bg-cyan-950/40 border-cyan-500/20';
      case 'learning':
        return 'group-hover:shadow-[0_0_20px_rgba(234,179,8,0.3)] bg-yellow-950/40 border-yellow-500/20';
      case 'multilingual':
        return 'group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] bg-indigo-950/40 border-indigo-500/20';
      case 'analytics':
        return 'group-hover:shadow-[0_0_20px_rgba(16,185,129,0.3)] bg-emerald-950/40 border-emerald-500/20';
      default:
        return 'group-hover:shadow-[0_0_20px_rgba(99,102,241,0.3)] bg-indigo-950/40 border-indigo-500/20';
    }
  };

  return (
    <section id="features" className="relative py-24 px-4 sm:px-6 md:px-8 border-b border-white/5">
      {/* Background orbs */}
      <div className="absolute top-1/3 left-0 w-[400px] h-[400px] bg-cyan-950/5 glow-orb" />
      <div className="absolute bottom-1/3 right-0 w-[400px] h-[400px] bg-violet-950/5 glow-orb" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-20">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.features.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {t.features.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t.features.subheading}
          </motion.p>
        </div>

        {/* Feature Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {t.features.cards.map((card, idx) => (
            <GlowCard key={card.id} delayIndex={idx}>
              
              {/* Card Top: Icon & Title */}
              <div>
                <div className="flex items-center justify-between mb-6">
                  {/* Icon wrap with custom color border */}
                  <div className={`w-12 h-12 rounded-2xl flex items-center justify-center border transition-all duration-500 group ${getGlowShadow(card.id)}`}>
                    {getFeatureIcon(card.id)}
                  </div>
                  
                  {/* Digital technical tag */}
                  <span className="text-[9px] text-gray-500 font-mono tracking-widest uppercase">
                    MOD_C_0{idx + 1} // ACTIVE
                  </span>
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-white mb-3">
                  {card.title}
                </h3>
                
                <p className="text-sm text-gray-400 leading-relaxed mb-8">
                  {card.description}
                </p>
              </div>

              {/* Card Bottom: Sub-Features Tech List */}
              <div className="border-t border-white/5 pt-6 mt-4">
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase block mb-4">
                  CORE TECHNICAL PROTOCOLS
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {card.subFeatures.map((sub, sIdx) => (
                    <div key={sIdx} className="flex items-start gap-2.5">
                      <CheckCircle2 className="w-4 h-4 text-cyan-500/80 flex-shrink-0 mt-0.5" />
                      <span className="text-xs text-gray-300 leading-tight">
                        {sub}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

            </GlowCard>
          ))}
        </div>

      </div>
    </section>
  );
}
