import { motion } from 'framer-motion';
import { BlurText } from './BlurText';
import { Play, ArrowUpRight, ChevronDown } from 'lucide-react';

export function Hero() {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-screen w-full flex flex-col items-center justify-center overflow-hidden">
      {/* Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-24 pb-12 w-full">
        {/* Headline */}
        <h1 className="text-5xl md:text-7xl lg:text-[5.5rem] font-heading italic text-stellar leading-[0.85] max-w-3xl tracking-[-3px] text-center flex justify-center">
          <BlurText text="Crafting Stories That Move People" />
        </h1>

        {/* Subheading */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8, duration: 0.8, ease: "easeOut" }}
          className="mt-6 text-sm md:text-base text-steel max-w-xl font-body font-light leading-relaxed text-center"
        >
          Mayank is a video editor specializing in documentary narratives and real estate walkthroughs. Based on precision, built on rhythm, delivered with cinematic intent.
        </motion.p>

        {/* CTAs */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1.1, duration: 0.6, ease: "easeOut" }}
          className="flex flex-col sm:flex-row items-center gap-6 mt-8"
        >
          <button 
            onClick={() => scrollToSection('showreel')}
            className="btn liquid-glass-strong transition-transform hover:scale-105"
          >
            <span>View Showreel</span>
            <Play className="h-4 w-4 fill-current" />
          </button>
          
          <button 
            onClick={() => scrollToSection('contact')}
            className="btn-secondary group"
          >
            <span>Start a Project</span>
            <ArrowUpRight className="h-4 w-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
          </button>
        </motion.div>

        {/* Stats Row */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.3, duration: 0.8, ease: "easeOut" }}
          className="flex sm:flex-row flex-col items-stretch gap-4 mt-16 sm:mt-10"
        >
          <div className="stat-card liquid-glass">
            <svg className="w-7 h-7 text-white/50 mb-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            <div>
              <div className="number">2+</div>
              <div className="label">Years Experience</div>
            </div>
          </div>
          
          <div className="stat-card liquid-glass">
            <svg className="w-7 h-7 text-white/50 mb-auto" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 4v16M17 4v16M3 8h4m10 0h4M3 12h18M3 16h4m10 0h4M4 20h16a1 1 0 001-1V5a1 1 0 00-1-1H4a1 1 0 00-1 1v14a1 1 0 001 1z" />
            </svg>
            <div>
              <div className="number">50+</div>
              <div className="label">Projects Delivered</div>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1, y: [0, 8, 0] }}
        transition={{ 
          opacity: { delay: 1.5, duration: 1 }, 
          y: { repeat: Infinity, duration: 2, ease: "easeInOut" } 
        }}
        className="absolute bottom-8 text-steel/50 z-10"
      >
        <ChevronDown className="w-6 h-6" />
      </motion.div>
    </section>
  );
}
