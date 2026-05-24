import React, { useEffect, useState, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { TrendingUp, Award, Users, BookOpen } from 'lucide-react';

// Custom Animated Counter Hook / Component
function AnimatedCounter({ value, duration = 2000 }) {
  const [count, setCount] = useState(0);
  const countRef = useRef(null);
  const isInView = useInView(countRef, { once: true, margin: "-100px" });

  useEffect(() => {
    if (!isInView) return;

    // Parse the numbers and potential decimals/suffixes
    const isFloat = value.includes('.');
    const numericStr = value.replace(/[^0-9.]/g, '');
    const target = parseFloat(numericStr);
    const suffix = value.replace(/[0-9.]/g, '');

    let start = 0;
    const end = target;
    const stepTime = 20;
    const totalSteps = duration / stepTime;
    const increment = (end - start) / totalSteps;
    
    let currentStep = 0;

    const timer = setInterval(() => {
      currentStep++;
      const nextVal = start + increment * currentStep;

      if (currentStep >= totalSteps) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(nextVal);
      }
    }, stepTime);

    return () => clearInterval(timer);
  }, [isInView, value, duration]);

  const displayValue = () => {
    const suffix = value.replace(/[0-9.]/g, '');
    if (value.includes('.')) {
      return count.toFixed(2) + suffix;
    }
    return Math.floor(count) + suffix;
  };

  return (
    <span ref={countRef} className="font-technical font-extrabold text-transparent bg-clip-text bg-gradient-to-b from-white via-indigo-100 to-indigo-400 text-glow-blue">
      {displayValue()}
    </span>
  );
}

export default function StatsSection() {
  const { t, language } = useLanguage();

  const getMetricIcon = (idx) => {
    switch (idx) {
      case 0: return <TrendingUp className="w-5 h-5 text-cyan-400" />;
      case 1: return <Award className="w-5 h-5 text-yellow-400" />;
      case 2: return <BookOpen className="w-5 h-5 text-indigo-400" />;
      case 3: return <Users className="w-5 h-5 text-emerald-400" />;
      default: return <TrendingUp className="w-5 h-5 text-cyan-400" />;
    }
  };

  const getMetricGraph = (idx) => {
    switch (idx) {
      case 0: // Fast spike
        return (
          <svg className="w-full h-10 text-cyan-500/20 absolute bottom-0 left-0" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,20 L10,18 L30,12 L50,14 L70,4 L100,0 L100,20 Z" fill="rgba(6, 182, 212, 0.05)" />
            <path d="M0,20 L10,18 L30,12 L50,14 L70,4 L100,0" fill="none" stroke="rgba(6, 182, 212, 0.6)" strokeWidth="1.5" className="drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" />
          </svg>
        );
      case 1: // Steeper Curve
        return (
          <svg className="w-full h-10 text-yellow-500/20 absolute bottom-0 left-0" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,20 Q30,18 50,8 T100,0 L100,20 Z" fill="rgba(234, 179, 8, 0.05)" />
            <path d="M0,20 Q30,18 50,8 T100,0" fill="none" stroke="rgba(234, 179, 8, 0.6)" strokeWidth="1.5" className="drop-shadow-[0_0_5px_rgba(234,179,8,0.8)]" />
          </svg>
        );
      case 2: // High stable flat
        return (
          <svg className="w-full h-10 text-indigo-500/20 absolute bottom-0 left-0" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,20 L20,15 L40,10 L60,8 L80,2 L100,1 L100,20 Z" fill="rgba(99, 102, 241, 0.05)" />
            <path d="M0,20 L20,15 L40,10 L60,8 L80,2 L100,1" fill="none" stroke="rgba(99, 102, 241, 0.6)" strokeWidth="1.5" className="drop-shadow-[0_0_5px_rgba(99,102,241,0.8)]" />
          </svg>
        );
      case 3: // Steps
        return (
          <svg className="w-full h-10 text-emerald-500/20 absolute bottom-0 left-0" viewBox="0 0 100 20" preserveAspectRatio="none">
            <path d="M0,20 L25,18 L25,12 L50,12 L50,8 L75,8 L75,2 L100,1 L100,20 Z" fill="rgba(16, 185, 129, 0.05)" />
            <path d="M0,20 L25,18 L25,12 L50,12 L50,8 L75,8 L75,2 L100,1" fill="none" stroke="rgba(16, 185, 129, 0.6)" strokeWidth="1.5" className="drop-shadow-[0_0_5px_rgba(16,185,129,0.8)]" />
          </svg>
        );
      default:
        return null;
    }
  };

  return (
    <section className="relative py-20 px-4 sm:px-6 md:px-8 border-b border-white/5 bg-black/30">
      
      {/* Background visual detail */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[250px] bg-indigo-900/5 glow-orb pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Header Tag */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.stats.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl font-bold tracking-tight text-white mb-2"
          >
            {t.stats.heading}
          </motion.h2>
        </div>

        {/* Dashboard Grid Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 items-stretch">
          {t.stats.cards.map((card, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.1 }}
              className="glass-panel border border-white/5 rounded-3xl p-6 relative overflow-hidden flex flex-col justify-between min-h-[180px] glass-panel-hover"
            >
              {/* Graphic background sparkline curve */}
              {getMetricGraph(idx)}

              {/* Card Header Info */}
              <div className="relative z-10 flex justify-between items-start">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  {getMetricIcon(idx)}
                </div>
                
                <span className="text-[9px] text-gray-500 font-mono font-semibold tracking-wider">
                  METRIC_P{idx + 1}
                </span>
              </div>

              {/* Numerical Glow Stats */}
              <div className="relative z-10 mt-6 mb-2">
                <div className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2">
                  <AnimatedCounter value={card.value} />
                </div>
                
                <div className="text-xs font-bold text-white tracking-tight uppercase leading-tight mb-1">
                  {card.label}
                </div>
                
                <div className="text-[11px] text-gray-400 leading-snug">
                  {card.desc}
                </div>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
