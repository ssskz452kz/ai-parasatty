import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { AlertCircle, TrendingUp, BarChart2, Cpu, Globe, ArrowRight } from 'lucide-react';

export default function ProblemSection() {
  const { t, language } = useLanguage();
  const [activeTab, setActiveTab] = useState(0);

  // Infographic rendering data based on selected index
  const renderVisualInfographic = (index) => {
    switch (index) {
      case 0: // Information Overload
        return (
          <div className="w-full h-full flex flex-col justify-between font-technical">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="text-[10px] text-red-400 font-mono tracking-widest uppercase">COGNITIVE SATURATION WARN</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">NODE_COMPRESSION_RATIO: 10:1</span>
            </div>
            
            <div className="flex-1 flex flex-col justify-center gap-4">
              <div className="bg-red-950/20 border border-red-500/20 rounded-xl p-4 flex gap-3 items-center">
                <AlertCircle className="w-8 h-8 text-red-400 flex-shrink-0" />
                <div>
                  <div className="text-xs font-bold text-white mb-1">Global Academic Publication Volume</div>
                  <div className="text-[11px] text-gray-400">Over 3.4M new research papers indexed annually. Reading them manually requires 120 hours/week.</div>
                </div>
              </div>

              {/* Mini Interactive Bar Chart */}
              <div className="space-y-2 bg-white/5 border border-white/5 rounded-xl p-4">
                <span className="text-[10px] text-cyan-400 font-mono uppercase tracking-wider block">Publications Scale (Millions)</span>
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-gray-400">Year 2010</span>
                    <span className="text-white font-mono">1.2M</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '40%' }} transition={{ duration: 1 }} className="bg-cyan-500/50 h-full" />
                  </div>
                  
                  <div className="flex items-center justify-between text-[10px]">
                    <span className="text-gray-400">Year 2026 (Now)</span>
                    <span className="text-cyan-400 font-bold font-mono">3.4M+</span>
                  </div>
                  <div className="w-full bg-white/5 rounded-full h-1.5 overflow-hidden">
                    <motion.div initial={{ width: 0 }} animate={{ width: '100%' }} transition={{ duration: 1 }} className="bg-cyan-400 h-full shadow-[0_0_8px_rgba(6,182,212,0.8)]" />
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-white/5">
              ANALYSIS_LOG: DATA OVERFLOW DETECTED // SUGGEST MULTILILINGUAL AI COGNITIVE PARSING
            </div>
          </div>
        );

      case 1: // Inefficient Studying
        return (
          <div className="w-full h-full flex flex-col justify-between font-technical">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
                <span className="text-[10px] text-cyan-400 font-mono tracking-widest uppercase">RETENTION CURVE METRICS</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">EFFICIENCY_MULTIPLIER: +350%</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="bg-white/5 border border-white/5 rounded-xl p-3 text-center">
                  <div className="text-[10px] text-gray-400 uppercase font-mono mb-1">Standard Reading</div>
                  <div className="text-2xl font-extrabold text-red-400 font-technical">15%</div>
                  <div className="text-[9px] text-gray-500 mt-1">Knowledge retention after 48 hours</div>
                </div>
                <div className="bg-cyan-950/20 border border-cyan-500/20 rounded-xl p-3 text-center shadow-[0_0_15px_rgba(6,182,212,0.05)]">
                  <div className="text-[10px] text-cyan-400 uppercase font-mono mb-1">AI Abstraction</div>
                  <div className="text-2xl font-extrabold text-cyan-400 font-technical">85%</div>
                  <div className="text-[9px] text-cyan-300/80 mt-1">Active cognitive absorption</div>
                </div>
              </div>

              {/* Graph Graphic */}
              <div className="h-20 bg-black/40 border border-white/5 rounded-xl relative p-2 overflow-hidden flex items-end">
                <svg className="w-full h-full absolute inset-0 text-cyan-500/20" viewBox="0 0 100 30" preserveAspectRatio="none">
                  {/* Standard Decline Line */}
                  <path d="M0,5 Q30,25 100,28" fill="none" stroke="rgba(248,113,113,0.5)" strokeWidth="1" />
                  {/* AI Learning Curve */}
                  <path d="M0,5 Q20,2 60,6 T100,10" fill="none" stroke="rgba(34,211,238,1)" strokeWidth="1.5" className="drop-shadow-[0_0_5px_rgba(6,182,212,0.8)]" />
                </svg>
                <div className="w-full flex justify-between relative z-10 text-[8px] text-gray-500 px-1 font-mono">
                  <span>Day 1</span>
                  <span>Day 7</span>
                  <span>Day 30</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-white/5">
              METRIC_STREAM: OPTIMIZED RETENTION ACHIEVED VIA COMPRESSED CORE SEMANTIC LAYERS
            </div>
          </div>
        );

      case 2: // Lack of personalized learning
        return (
          <div className="w-full h-full flex flex-col justify-between font-technical">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
                <span className="text-[10px] text-violet-400 font-mono tracking-widest uppercase">COGNITIVE PATH ADAPTATION</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">ACTIVE_AGENTS: 4</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-3">
              <div className="text-xs text-gray-400 leading-relaxed mb-1">
                Standard curriculums force all students into a fixed speed. Our dynamic AI engine tracks individual response latency, focus shifts, and vocabulary comprehension to alter study schedules on the fly.
              </div>

              {/* Dynamic Adaptation Network Graphic */}
              <div className="relative h-24 border border-white/5 rounded-xl bg-black/40 overflow-hidden flex items-center justify-center">
                <div className="absolute inset-0 flex items-center justify-between px-6 z-10 text-[9px] font-mono text-gray-500">
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-white/5 border border-white/20 flex items-center justify-center text-white">S</div>
                    <span>Student</span>
                  </div>
                  <div className="flex-1 h-px border-t border-dashed border-cyan-500/30 mx-2 relative">
                    <span className="absolute top-1/2 left-1/3 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                    <span className="absolute top-1/2 left-2/3 -translate-y-1/2 w-1.5 h-1.5 rounded-full bg-violet-400 animate-ping" />
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-indigo-500/20 border border-indigo-400/50 flex items-center justify-center text-cyan-400">AI</div>
                    <span>Parasatty</span>
                  </div>
                  <div className="flex-1 h-px border-t border-dashed border-cyan-500/30 mx-2" />
                  <div className="flex flex-col items-center gap-1">
                    <div className="w-6 h-6 rounded-full bg-green-500/10 border border-green-400/30 flex items-center justify-center text-green-400">K</div>
                    <span>Knowledge</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-white/5">
              ADAPT_ENGINE: MONITORING LATENCY // RECONFIGURING SPACED REPETITION SCHEDULER
            </div>
          </div>
        );

      case 3: // Academic paper complexity
        return (
          <div className="w-full h-full flex flex-col justify-between font-technical">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-yellow-400 animate-pulse" />
                <span className="text-[10px] text-yellow-400 font-mono tracking-widest uppercase">SEMANTIC PARSING SCHEMATICS</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">PARSING_MODEL: NLP-COGNITIVE-v4</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-3">
              <div className="text-[10px] text-gray-400 font-mono border-l-2 border-yellow-500/50 pl-3 py-1">
                "The utilization of complex multi-layered neural embeddings demonstrates quadratic computational complexity in self-attention matrices..."
              </div>
              
              <div className="flex items-center justify-center my-1 text-cyan-400">
                <ArrowRight className="w-4 h-4 animate-pulse" />
              </div>

              <div className="bg-cyan-950/20 border border-cyan-500/25 rounded-xl p-3 flex items-center gap-3">
                <Cpu className="w-5 h-5 text-cyan-400 flex-shrink-0" />
                <div className="text-xs font-semibold text-white">
                  AI Compression: <span className="text-cyan-300">"Self-attention mechanisms require heavy computing power at scale."</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-white/5">
              PARSER: ACADEMIC TEXT RAW INPUT SUCCESSFULLY PARSED INTO COMPRESSED METADATA NODES
            </div>
          </div>
        );

      case 4: // Language barriers
        return (
          <div className="w-full h-full flex flex-col justify-between font-technical">
            <div className="flex items-center justify-between border-b border-white/10 pb-4 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                <span className="text-[10px] text-green-400 font-mono tracking-widest uppercase">CROSS-LINGUAL NLP SYNAPSE</span>
              </div>
              <span className="text-[9px] text-gray-500 font-mono">SUPPORTED: EN | RU | KK</span>
            </div>

            <div className="flex-1 flex flex-col justify-center gap-3">
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white/5 border border-white/5 rounded-xl px-4 py-2 text-xs">
                  <span className="text-gray-400 font-mono">English Source</span>
                  <span className="text-white font-semibold">AI Learning Assistant</span>
                </div>
                <div className="flex items-center justify-between bg-indigo-950/20 border border-indigo-500/20 rounded-xl px-4 py-2 text-xs">
                  <span className="text-indigo-400 font-mono">Russian Vector</span>
                  <span className="text-white font-semibold">Интеллектуальный помощник</span>
                </div>
                <div className="flex items-center justify-between bg-cyan-950/20 border border-cyan-500/20 rounded-xl px-4 py-2 text-xs">
                  <span className="text-cyan-400 font-mono">Kazakh Synapse</span>
                  <span className="text-cyan-300 font-bold">Интеллектуалды оқу көмекшісі</span>
                </div>
              </div>
            </div>

            <div className="text-[10px] text-gray-500 font-mono mt-4 pt-3 border-t border-white/5">
              TRANSLATION_ROUTER: TRILINGUAL SYNERGY STABILIZED WITHOUT FACTUAL CORE DEVIATIONS
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <section id="challenges" className="relative py-24 px-4 sm:px-6 md:px-8 border-b border-white/5">
      {/* Background glow lines */}
      <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-purple-600/15 glow-orb" />
      <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-cyan-400/20 glow-orb" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-16">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.problem.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {t.problem.heading}
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1 }}
            className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto leading-relaxed"
          >
            {t.problem.subheading}
          </motion.p>
        </div>

        {/* Dashboard Grid Container */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Side: Dynamic Tabs List */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-3">
            {t.problem.cards.map((item, idx) => (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                onClick={() => setActiveTab(idx)}
                className={`w-full text-left p-4 sm:p-5 rounded-2xl border transition-all duration-300 relative overflow-hidden cursor-pointer ${
                  activeTab === idx
                    ? 'bg-gradient-to-r from-indigo-950/40 to-black border-indigo-500/50 shadow-[0_0_20px_rgba(99,102,241,0.15)]'
                    : 'bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/10'
                }`}
              >
                {/* Active side indicator glow */}
                {activeTab === idx && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute left-0 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan-400 to-indigo-500"
                  />
                )}

                <div className="flex items-start gap-4">
                  {/* Sci-fi number indicator */}
                  <span className={`text-xs font-mono font-bold mt-0.5 ${activeTab === idx ? 'text-cyan-400' : 'text-gray-500'}`}>
                    [0{idx + 1}]
                  </span>

                  <div className="flex-1">
                    <h3 className={`text-base font-bold mb-1.5 transition-colors duration-300 ${activeTab === idx ? 'text-white' : 'text-gray-300'}`}>
                      {item.title}
                    </h3>
                    <p className="text-xs text-gray-400 leading-relaxed line-clamp-2">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Right Side: Holographic Visual Board */}
          <div className="lg:col-span-7 flex flex-col">
            <motion.div 
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="w-full flex-1 glass-panel rounded-3xl p-6 sm:p-8 border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.6)] flex flex-col justify-between relative overflow-hidden hologram-scanner"
            >
              {/* Radial gradient glow backing */}
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] h-[350px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

              {/* Holographic Header Details */}
              <div className="relative z-10 flex-1 flex flex-col justify-between">
                <div className="flex justify-between items-center text-[10px] text-gray-500 font-mono tracking-wider uppercase mb-6">
                  <span>Hologram Source: PLATFORM_SOLVER</span>
                  <span>SYSTEM_ONLINE // AI42</span>
                </div>

                {/* Animated Info Panel Content */}
                <div className="flex-1 flex flex-col justify-center">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={`visual-${activeTab}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.4 }}
                      className="w-full min-h-[220px]"
                    >
                      {renderVisualInfographic(activeTab)}
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}
