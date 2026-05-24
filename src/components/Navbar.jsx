import React from 'react';
import { motion } from 'framer-motion';
import { useLanguage } from '../context/LanguageContext';
import { Globe, Cpu } from 'lucide-react';

export default function Navbar() {
  const { language, toggleLanguage, t } = useLanguage();

  const navLinks = [
    { label: t.nav.features, href: "#features" },
    { label: t.nav.problem, href: "#challenges" },
    { label: t.nav.demo, href: "#sandbox" },
    { label: t.nav.technology, href: "#architecture" },
    { label: t.nav.roadmap, href: "#roadmap" },
  ];

  const languages = [
    { code: 'en', label: 'EN' },
    { code: 'ru', label: 'RU' },
    { code: 'kk', label: 'KK' },
  ];

  return (
    <motion.header 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 px-4 md:px-8 py-4"
    >
      <div className="max-w-7xl mx-auto glass-panel rounded-full px-6 py-3 flex items-center justify-between border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,0.5)]">
        {/* Brand Logo */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 p-[1px] overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-tr from-violet-600 via-indigo-600 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-500 blur-sm"></div>
            <div className="w-full h-full bg-[#080512] rounded-full flex items-center justify-center relative z-10">
              <Cpu className="w-5 h-5 text-cyan-400 group-hover:text-white transition-colors duration-300" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-white font-bold text-lg md:text-xl tracking-tight leading-none font-technical text-glow-purple">
              {t.nav.brand}
            </span>
            <span className="text-[9px] text-cyan-400/80 font-mono tracking-widest uppercase mt-0.5 font-technical">
              {t.nav.tagline}
            </span>
          </div>
        </a>

        {/* Mid Navigation Links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link, idx) => (
            <a 
              key={idx} 
              href={link.href} 
              className="text-sm text-gray-400 hover:text-white transition-colors duration-300 relative group py-1"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-gradient-to-r from-cyan-400 to-violet-500 group-hover:w-full transition-all duration-300"></span>
            </a>
          ))}
        </nav>

        {/* Right Side: Language + Action CTA */}
        <div className="flex items-center gap-4">
          {/* Sliding Pill Language Selector */}
          <div className="flex items-center bg-black/40 border border-white/5 rounded-full p-1 relative">
            <div className="hidden sm:block pl-2 pr-1">
              <Globe className="w-3.5 h-3.5 text-gray-400" />
            </div>
            <div className="flex gap-1">
              {languages.map((lang) => (
                <button
                  key={lang.code}
                  onClick={() => toggleLanguage(lang.code)}
                  className={`relative px-2.5 py-1 text-[11px] font-bold rounded-full transition-colors duration-300 z-10 cursor-pointer ${
                    language === lang.code ? 'text-white' : 'text-gray-400 hover:text-gray-200'
                  }`}
                >
                  {language === lang.code && (
                    <motion.div
                      layoutId="activeLang"
                      transition={{ type: "spring", stiffness: 380, damping: 30 }}
                      className="absolute inset-0 bg-gradient-to-r from-indigo-600 to-cyan-500 rounded-full -z-10 shadow-[0_0_10px_rgba(99,102,241,0.5)]"
                    />
                  )}
                  {lang.label}
                </button>
              ))}
            </div>
          </div>

          {/* Action CTA Button */}
          <a 
            href="#sandbox" 
            className="hidden sm:inline-flex items-center justify-center px-5 py-2 text-xs font-semibold text-white bg-white/5 border border-white/10 hover:border-cyan-500/50 rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(255,255,255,0.02)] hover:shadow-[0_0_20px_rgba(6,182,212,0.15)] hover:bg-white/10"
          >
            {t.nav.start}
          </a>
        </div>
      </div>
    </motion.header>
  );
}
