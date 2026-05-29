import { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { X, Play, ArrowUpRight } from 'lucide-react';
import { FadingVideo } from './FadingVideo';

gsap.registerPlugin(ScrollTrigger);

const PROJECTS = [
  { 
    id: 1, 
    num: "01",
    title: 'Estate Luxe', 
    tag: 'Real Estate / Architecture', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-modern-suburban-house-exterior-1110-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-modern-suburban-house-exterior-1110-small.mp4',
    description: 'Exploring clean architectural lines, material warmth, and geometric precision in modern luxury residential masterpieces.'
  },
  { 
    id: 2, 
    num: "02",
    title: 'Mountain Doc', 
    tag: 'Documentary Film / Nature', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-forest-stream-in-the-sunlight-529-small.mp4',
    description: 'An intimate visual odyssey capturing raw, majestic peaks, pristine alpine streams, and the resilience of high-altitude ecosystems.'
  },
  { 
    id: 3, 
    num: "03",
    title: 'Urban Flow', 
    tag: 'Narrative Storytelling / Metro', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-city-traffic-on-a-highway-at-night-280-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-city-traffic-on-a-highway-at-night-280-small.mp4',
    description: 'A sensory immersion into the metropolitan bloodstream, mapping neon lights, fast transit, and isolated late-night dreamers.'
  },
  { 
    id: 4, 
    num: "04",
    title: 'Coastal Living', 
    tag: 'Commercial Film / Travel', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-driving-over-buildings-3006-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-aerial-view-of-city-driving-over-buildings-3006-small.mp4',
    description: 'A premium aerial perspective translating the seamless lifestyle transition between deep marine blues and clifftop properties.'
  },
  { 
    id: 5, 
    num: "05",
    title: 'Heritage Tales', 
    tag: 'Cultural Documentary', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-taking-photos-from-different-angles-of-a-model-34421-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-taking-photos-from-different-angles-of-a-model-34421-small.mp4',
    description: 'Documenting fragile ancestral lineages, enduring traditions, and personal narratives of craftsmen dedicated to raw creation.'
  },
  { 
    id: 6, 
    num: "06",
    title: 'Neon Nights', 
    tag: 'Spec Brand Trailer', 
    src: 'https://assets.mixkit.co/videos/preview/mixkit-curved-modern-architecture-building-4161-large.mp4', 
    thumb: 'https://assets.mixkit.co/videos/preview/mixkit-curved-modern-architecture-building-4161-small.mp4',
    description: 'A high-concept aesthetic showcase merging hyper-stylized light trails, ambient synth keys, and structural nighttime glass.'
  }
];

export function Showreel() {
  const [activeProject, setActiveProject] = useState<typeof PROJECTS[0] | null>(null);
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [activeMobileIndex, setActiveMobileIndex] = useState<number>(0);
  
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
    );
  }, { scope: containerRef });

  return (
    <section id="showreel" ref={containerRef} className="min-h-screen py-24 relative overflow-hidden flex flex-col justify-center">
      
      {/* Structural visual grid overlay for premium feel */}
      <div 
        className="absolute inset-0 z-0 pointer-events-none opacity-5"
        style={{
          maskImage: 'linear-gradient(to bottom, transparent, #fff 15%, #fff 85%, transparent)',
          WebkitMaskImage: 'linear-gradient(to bottom, transparent, #fff 15%, #fff 85%, transparent)'
        }}
      >
        <div className="h-full w-full bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
      </div>

      <div ref={headerRef} className="text-center mb-16 relative z-10 px-4">
        <p className="text-xs font-mono text-cyan mb-2 tracking-[0.3em] uppercase">Digital Showreels</p>
        <h2 className="section-heading text-stellar">
          Our Work
        </h2>
        <p className="text-sm font-light text-steel max-w-xl mx-auto mt-4 leading-relaxed font-body">
          A curated interactive showcase featuring six distinct sections of cinematic narratives, visual pacing, and premium production.
        </p>
      </div>

      {/* Accordion Gallery Main Container */}
      <div className="relative w-full max-w-7xl mx-auto px-4 md:px-8 z-10">
        
        {/* DESKTOP ACCORDION LAYOUT (hidden on screens smaller than lg) */}
        <div id="desktop-accordion" className="hidden lg:flex flex-row w-full h-[550px] gap-3 items-stretch justify-center">
          {PROJECTS.map((project, i) => {
            const isActive = activeIndex === i;
            return (
              <motion.div
                id={`showreel-card-${project.id}`}
                key={project.id}
                onMouseEnter={() => setActiveIndex(i)}
                onClick={() => setActiveProject(project)}
                animate={{ 
                  flexGrow: isActive ? 4.2 : 0.7,
                  transition: { type: "spring", stiffness: 150, damping: 22, mass: 0.9 }
                }}
                className={`relative overflow-hidden rounded-[1.5rem] border ${
                  isActive ? 'border-cyan/30 shadow-[0_0_30px_rgba(0,240,255,0.15)]' : 'border-white/5'
                } cursor-pointer flex flex-col justify-between p-6 transition-all duration-300 group select-none`}
                style={{ flexBasis: '0%' }}
              >
                {/* Looping Sample Video Background */}
                <video
                  src={project.thumb}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none transition-all duration-700 brightness-[0.85]"
                  style={{
                    filter: isActive ? 'grayscale(0%) contrast(1.1) brightness(1)' : 'grayscale(50%) contrast(0.9) brightness(0.4)',
                    transform: isActive ? 'scale(1.04)' : 'scale(1)',
                  }}
                />

                {/* Ambient glow scrim gradient overlay */}
                <div 
                  className="absolute inset-0 z-1 bg-gradient-to-t from-black via-black/30 to-black/40 transition-opacity duration-500"
                  style={{ opacity: isActive ? 0.92 : 0.6 }}
                />

                {/* Card Top Row elements */}
                <div className="relative z-10 flex items-center justify-between">
                  <span className="font-mono text-sm font-semibold tracking-wider text-cyan/95 bg-black/40 px-3 py-1 rounded-full border border-white/5 backdrop-blur-[4px]">
                    {project.num}
                  </span>
                  
                  {isActive && (
                    <motion.span 
                      initial={{ opacity: 0, scale: 0.8, x: 10 }} 
                      animate={{ opacity: 1, scale: 1, x: 0 }}
                      className="text-[10px] tracking-[0.2em] font-mono font-medium text-purple-400 bg-black/55 px-3 py-1 rounded-full border border-purple-500/10 backdrop-blur-[4px] uppercase"
                    >
                      Featured Reel
                    </motion.span>
                  )}
                </div>

                {/* Content switching section (Vertical title vs Full horiz block) */}
                <div className="relative z-10 w-full mt-auto">
                  <AnimatePresence mode="wait">
                    {!isActive ? (
                      <motion.div
                        key="vertical-layout"
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 0.7, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.2 }}
                        className="flex flex-col items-center justify-end h-[360px]"
                      >
                        <h3 
                          className="font-heading italic text-2xl text-stellar origin-center tracking-tight rotate-[-90deg] whitespace-nowrap mb-12 select-none"
                        >
                          {project.title}
                        </h3>
                      </motion.div>
                    ) : (
                      <motion.div
                        key="horizontal-layout"
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.35, ease: "easeOut" }}
                        className="flex flex-col gap-2"
                      >
                        <span className="text-xs text-cyan tracking-[0.25em] font-mono uppercase">
                          {project.tag}
                        </span>
                        
                        <h3 className="text-stellar text-3xl font-heading italic tracking-tight mb-2">
                          {project.title}
                        </h3>

                        <p className="text-sm font-light text-stellar/70 font-body leading-relaxed max-w-md">
                          {project.description}
                        </p>

                        <div className="flex items-center gap-3 mt-4 pt-2">
                          <button
                            id={`showreel-play-btn-${project.id}`}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveProject(project);
                            }}
                            className="bg-white hover:bg-cyan text-black px-5 py-2.5 rounded-full font-body text-xs font-semibold tracking-wider uppercase transition-all duration-300 flex items-center gap-2 hover:scale-105 active:scale-95 shadow-lg group/btn"
                          >
                            <Play className="w-3.5 h-3.5 fill-current" />
                            Play Trailer
                          </button>
                          
                          <div className="h-8 w-[1px] bg-white/10" />
                          
                          <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] uppercase">
                            4K Ultra HD
                          </span>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* MOBILE & TABLET ACCORDION LAYOUT (hidden on screens lg and larger) */}
        <div id="mobile-accordion" className="flex lg:hidden flex-col gap-4 w-full max-w-lg mx-auto">
          {PROJECTS.map((project, i) => {
            const isMobileActive = activeMobileIndex === i;
            return (
              <motion.div
                id={`showreel-mobile-card-${project.id}`}
                key={`mobile-${project.id}`}
                onClick={() => {
                  if (isMobileActive) {
                    setActiveProject(project);
                  } else {
                    setActiveMobileIndex(i);
                  }
                }}
                animate={{ 
                  height: isMobileActive ? 280 : 96,
                  transition: { type: "spring", stiffness: 180, damping: 22 }
                }}
                className={`relative w-full rounded-[1.25rem] overflow-hidden border ${
                  isMobileActive ? 'border-cyan/40 bg-zinc-900/40 shadow-lg' : 'border-white/5 bg-zinc-950/25'
                } cursor-pointer p-5 flex flex-col justify-between group overflow-hidden select-none`}
              >
                {/* Video Background */}
                <video
                  src={project.thumb}
                  muted
                  autoPlay
                  loop
                  playsInline
                  className="absolute inset-0 w-full h-full object-cover z-0 pointer-events-none brightness-[0.7]"
                  style={{
                    filter: isMobileActive ? 'grayscale(0%) brightness(0.6)' : 'grayscale(40%) brightness(0.3)'
                  }}
                />

                {/* Dark overlay */}
                <div className="absolute inset-0 z-1 bg-gradient-to-t from-black via-black/40 to-transparent" />

                {/* Closed / Open content conditional layouts */}
                <div className="relative z-10 flex flex-col h-full justify-between">
                  
                  {/* Top line of metadata */}
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="font-mono text-xs font-semibold text-cyan/95 bg-black/50 px-2 py-0.5 rounded border border-white/5 font-body">
                        {project.num}
                      </span>
                      <span className="text-[10px] tracking-[0.15em] font-mono text-stellar/60 uppercase">
                        {project.tag}
                      </span>
                    </div>
                    {isMobileActive && (
                      <ArrowUpRight className="w-4 h-4 text-cyan/80" />
                    )}
                  </div>

                  {/* Text panel depending on active mode */}
                  {!isMobileActive ? (
                    <div className="flex items-center justify-between mt-auto pt-4">
                      <h3 className="font-heading italic text-xl text-stellar tracking-tight">
                        {project.title}
                      </h3>
                      <span className="text-[10px] font-mono tracking-widest text-[#9CA3AF] uppercase">
                        Tap To Open
                      </span>
                    </div>
                  ) : (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25 }}
                      className="flex flex-col gap-2 mt-auto pt-4"
                    >
                      <h3 className="font-heading italic text-2xl text-stellar leading-none">
                        {project.title}
                      </h3>
                      <p className="text-xs font-light text-stellar/75 leading-relaxed font-body max-w-sm">
                        {project.description}
                      </p>
                      
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setActiveProject(project);
                        }}
                        className="bg-white text-black text-xs font-bold uppercase tracking-wider px-4 py-2 mt-2 rounded-full self-start flex items-center gap-1.5"
                      >
                        <Play className="w-3 h-3 fill-current" />
                        Watch Film
                      </button>
                    </motion.div>
                  )}

                </div>
              </motion.div>
            );
          })}
        </div>

      </div>

      {/* Fullscreen FadingVideo Lightbox Modal (unchanged per instructions: "only the theme, no video will be replaced") */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            id="showreel-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-void/98 backdrop-blur-xl flex flex-col items-center justify-center pointer-events-auto"
          >
            <button 
              className="absolute top-6 right-6 lg:top-8 lg:right-8 liquid-glass rounded-full p-4 text-stellar/60 hover:text-cyan hover:scale-110 transition-all z-10 cursor-pointer"
              onClick={() => setActiveProject(null)}
            >
              <X className="w-6 h-6" />
            </button>
            <div className="w-full max-w-5xl aspect-[16/9] px-4 md:px-12 relative overflow-hidden flex items-center justify-center">
               <FadingVideo 
                 src={activeProject.src} 
                 className="w-full h-full object-contain md:rounded-[1.25rem] overflow-hidden" 
                 altText={activeProject.title}
                 autoPlay // Fallback
               />
            </div>
            <motion.div 
               initial={{ opacity: 0, y: 20 }}
               animate={{ opacity: 1, y: 0 }}
               transition={{ delay: 0.3 }}
               className="mt-8 text-center px-4"
             >
               <h3 className="font-heading italic text-3xl text-stellar">{activeProject.title}</h3>
               <p className="text-sm text-cyan font-body mt-2 tracking-widest uppercase">{activeProject.tag}</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

