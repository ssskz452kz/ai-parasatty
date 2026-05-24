import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Sparkles, Calendar, Terminal } from 'lucide-react';

export default function Roadmap() {
  const { t, language } = useLanguage();

  return (
    <section id="roadmap" className="relative py-24 px-4 sm:px-6 md:px-8 border-b border-white/5">
      {/* Background radial orbs */}
      <div className="absolute top-1/4 right-0 w-[400px] h-[400px] bg-cyan-950/5 glow-orb" />
      <div className="absolute bottom-1/4 left-0 w-[400px] h-[400px] bg-purple-950/5 glow-orb" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="text-center mb-24">
          <motion.span
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-[10px] text-cyan-400 font-mono tracking-[0.25em] uppercase font-bold px-3 py-1 rounded-full bg-cyan-500/5 border border-cyan-500/10 inline-block mb-3"
          >
            {t.roadmap.tag}
          </motion.span>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight text-white mb-4"
          >
            {t.roadmap.heading}
          </motion.h2>
        </div>

        {/* Timeline Container */}
        <div className="relative w-full">
          
          {/* Central Connecting Line */}
          <div className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-white/10 hidden md:block" />
          
          {/* Scroll-Reactive Glowing Neon Line */}
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="absolute left-1/2 -translate-x-1/2 top-0 w-0.5 bg-gradient-to-b from-indigo-500 via-cyan-400 to-purple-500 shadow-[0_0_12px_rgba(6,182,212,0.6)] hidden md:block"
          />

          {/* Left-Side Line for Mobile Viewports */}
          <div className="absolute left-4 top-0 bottom-0 w-px bg-white/10 md:hidden" />
          <motion.div
            initial={{ height: 0 }}
            whileInView={{ height: '100%' }}
            viewport={{ once: true }}
            transition={{ duration: 2 }}
            className="absolute left-4 top-0 w-0.5 bg-gradient-to-b from-indigo-500 to-cyan-400 shadow-[0_0_10px_rgba(6,182,212,0.5)] md:hidden"
          />

          {/* Staggered Timeline Cards */}
          <div className="space-y-16 md:space-y-24 relative z-10 w-full">
            {t.roadmap.timeline.map((item, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <div key={idx} className="relative w-full flex flex-col md:flex-row items-start md:items-center">
                  
                  {/* Left spacer for horizontal staggered layout */}
                  <div className={`w-full md:w-1/2 flex justify-end pr-12 hidden md:flex ${isEven ? 'md:order-1' : 'md:order-2'}`}>
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? -40 : 40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className="w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-[0_15px_35px_rgba(0,0,0,0.6)] text-right"
                    >
                      <span className="inline-flex items-center gap-1.5 font-technical text-xs text-indigo-400 font-bold tracking-widest mb-3 uppercase">
                        <Terminal className="w-3.5 h-3.5" />
                        <span>MILESTONE_S0{idx + 1} // ENGAGED</span>
                      </span>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight">
                        {item.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>
                  </div>

                  {/* Pulsing Central Node Indicator */}
                  <div className="absolute left-4 md:left-1/2 -translate-x-1/2 top-1.5 md:top-auto flex items-center justify-center z-20">
                    {/* Ring Glow Pulse */}
                    <div className="absolute w-8 h-8 rounded-full bg-cyan-500/10 border border-cyan-400/30 animate-pulse-glow" />
                    
                    {/* Radar Ping Expand Ring */}
                    <div className="absolute w-6 h-6 rounded-full bg-cyan-500/20 border border-cyan-400/50 animate-ping" />
                    
                    {/* Main Technical Central Node */}
                    <div className="w-4 h-4 rounded-full bg-gradient-to-tr from-indigo-600 to-cyan-400 border border-white flex items-center justify-center shadow-[0_0_15px_rgba(6,182,212,0.8)]">
                      <div className="w-1.5 h-1.5 rounded-full bg-white" />
                    </div>

                    {/* Technical Year Tag Floating Above Node */}
                    <div className="absolute -top-7 font-technical font-bold text-xs tracking-wider text-cyan-400 text-glow-blue select-none">
                      {item.year}
                    </div>
                  </div>

                  {/* Right Card / Mobile Card container */}
                  <div className={`w-full md:w-1/2 pl-12 md:pl-12 flex justify-start ${isEven ? 'md:order-2' : 'md:order-1'}`}>
                    
                    {/* Rendered on Right for horizontal stagger, or as the main element on mobile */}
                    <motion.div
                      initial={{ opacity: 0, x: isEven ? 40 : -40 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true, margin: "-80px" }}
                      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                      className={`w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-[0_15px_35px_rgba(0,0,0,0.6)] ${
                        isEven ? 'md:hidden' : 'block'
                      }`}
                    >
                      <span className="inline-flex items-center gap-1.5 font-technical text-xs text-cyan-400 font-bold tracking-widest mb-3 uppercase">
                        <Calendar className="w-3.5 h-3.5" />
                        <span>MILESTONE_S0{idx + 1} // ACTIVE</span>
                      </span>
                      
                      <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight">
                        {item.title}
                      </h3>
                      
                      <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </motion.div>

                    {/* Staggered reverse support showing card details for desktop viewports */}
                    {isEven && (
                      <motion.div
                        initial={{ opacity: 0, x: 40 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true, margin: "-80px" }}
                        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                        className="w-full max-w-lg glass-panel rounded-3xl p-6 sm:p-8 border border-white/5 shadow-[0_15px_35px_rgba(0,0,0,0.6)] hidden md:block"
                      >
                        <span className="inline-flex items-center gap-1.5 font-technical text-xs text-indigo-400 font-bold tracking-widest mb-3 uppercase">
                          <Terminal className="w-3.5 h-3.5" />
                          <span>MILESTONE_S0{idx + 1} // ENGAGED</span>
                        </span>
                        
                        <h3 className="text-lg sm:text-xl font-bold text-white mb-2 leading-tight">
                          {item.title}
                        </h3>
                        
                        <p className="text-xs sm:text-sm text-gray-400 leading-relaxed">
                          {item.desc}
                        </p>
                      </motion.div>
                    )}

                  </div>

                </div>
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}
