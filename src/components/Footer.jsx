import React from 'react';
import { useLanguage } from '../context/LanguageContext';
import { Cpu, Terminal } from 'lucide-react';

export default function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="relative bg-[#020005] py-16 px-4 sm:px-6 md:px-8 border-t border-white/5 overflow-hidden">
      
      {/* Background ambient grids */}
      <div className="absolute inset-x-0 bottom-0 h-40 cyber-grid opacity-10 pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Main top grid row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-start pb-12 border-b border-white/5">
          
          {/* Left Block: Logo Brand */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-violet-600 to-cyan-400 p-[1px] flex items-center justify-center">
                <div className="w-full h-full bg-[#080512] rounded-full flex items-center justify-center">
                  <Cpu className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              
              <div className="flex flex-col">
                <span className="text-white font-bold text-base tracking-tight leading-none font-technical">
                  {t.nav.brand}
                </span>
                <span className="text-[8px] text-cyan-400/80 font-mono tracking-widest uppercase mt-0.5 font-technical">
                  {t.nav.tagline}
                </span>
              </div>
            </div>

            <p className="text-xs text-gray-500 max-w-xs leading-relaxed">
              Global-scale trilingual cognitive abstraction platform. Empowering regional sovereign academic research and high-performance studying.
            </p>
          </div>

          {/* Center Block: Localized Legal Matrix Links */}
          <div className="flex flex-wrap gap-x-8 gap-y-4 justify-start md:justify-center">
            {t.footer.links.map((link, idx) => (
              <a
                key={idx}
                href="#"
                className="text-xs text-gray-400 hover:text-cyan-400 transition-colors duration-300 relative group font-mono uppercase tracking-wider"
              >
                {link}
                <span className="absolute bottom-0 left-0 w-0 h-[1px] bg-cyan-400 group-hover:w-full transition-all duration-300"></span>
              </a>
            ))}
          </div>

          {/* Right Block: Technical Social Icons */}
          <div className="flex md:justify-end items-center gap-3">
            {[
              { 
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
                  </svg>
                ), 
                href: "#" 
              },
              { 
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                  </svg>
                ), 
                href: "#" 
              },
              { 
                icon: (
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.779-1.75-1.75s.784-1.75 1.75-1.75 1.75.779 1.75 1.75-.784 1.75-1.75 1.75zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/>
                  </svg>
                ), 
                href: "#" 
              },
            ].map((soc, idx) => (
              <a
                key={idx}
                href={soc.href}
                className="w-9 h-9 rounded-full bg-white/5 hover:bg-indigo-600/25 border border-white/5 hover:border-indigo-500/50 flex items-center justify-center text-gray-400 hover:text-white transition-all duration-300"
              >
                {soc.icon}
              </a>
            ))}
          </div>

        </div>

        {/* Bottom copyright row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="text-[10px] text-gray-500 font-technical uppercase tracking-wider">
            {t.footer.rights}
          </div>
          
          <div className="flex items-center gap-1.5 font-mono text-[9px] text-gray-600">
            <Terminal className="w-3.5 h-3.5" />
            <span>ENCRYPTED SECURE PROTOCOL SHA-256</span>
          </div>
        </div>

      </div>

    </footer>
  );
}
