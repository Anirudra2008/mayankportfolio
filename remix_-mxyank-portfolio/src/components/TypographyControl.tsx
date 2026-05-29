import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Sparkles, Eye } from 'lucide-react';

export function TypographyControl() {
  const [theme, setTheme] = useState<'heritage' | 'avantgarde'>('heritage');

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'avantgarde') {
      root.classList.add('theme-avantgarde');
    } else {
      root.classList.remove('theme-avantgarde');
    }
  }, [theme]);

  return (
    <div className="fixed bottom-6 right-6 z-50 pointer-events-auto">
      <motion.div 
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="liquid-glass px-4 py-2.5 rounded-full flex items-center gap-3 bg-black/45 backdrop-blur-md shadow-2xl border border-white/5"
      >
        {/* Typographic Label Accent */}
        <div className="flex items-center gap-1.5 border-r border-white/10 pr-3">
          <Sparkles className="w-3.5 h-3.5 text-cyan animate-pulse animate-duration-3000" />
          <span className="ui-label text-[10px] tracking-widest text-stellar/55 font-semibold whitespace-nowrap">
            STYLE DECK
          </span>
        </div>

        {/* System Buttons */}
        <div className="flex items-center gap-1.5 bg-white/5 p-0.5 rounded-full relative">
          
          {/* Heritage System Button */}
          <button
            onClick={() => setTheme('heritage')}
            className={`relative px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide uppercase transition-all duration-300 z-10 select-none cursor-pointer flex items-center gap-1 ${
              theme === 'heritage' 
                ? 'text-black font-semibold' 
                : 'text-steel hover:text-stellar'
            }`}
          >
            {theme === 'heritage' && (
              <motion.span 
                layoutId="activeTheme"
                className="absolute inset-0 bg-white rounded-full -z-10 shadow-md"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="font-heading italic not-italic">Heritage</span>
          </button>

          {/* Avantgarde System Button */}
          <button
            onClick={() => setTheme('avantgarde')}
            className={`relative px-3 py-1.5 rounded-full text-[11px] font-medium tracking-wide uppercase transition-all duration-300 z-10 select-none cursor-pointer flex items-center gap-1 ${
              theme === 'avantgarde' 
                ? 'text-black font-semibold' 
                : 'text-steel hover:text-stellar'
            }`}
          >
            {theme === 'avantgarde' && (
              <motion.span 
                layoutId="activeTheme"
                className="absolute inset-0 bg-white rounded-full -z-10 shadow-md"
                transition={{ type: "spring", stiffness: 380, damping: 30 }}
              />
            )}
            <span className="font-sans font-extrabold normal-case">Avant-Garde</span>
          </button>

        </div>
      </motion.div>
    </div>
  );
}
