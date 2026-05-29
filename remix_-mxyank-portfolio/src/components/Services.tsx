import { useRef } from 'react';
import { Clapperboard, Home, Palette, Volume2, Sparkles } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SERVICES = [
  {
    num: "01",
    title: "Doc Editing",
    desc: "Raw footage into compelling narratives. Pacing, emotion, and story structure that keeps audiences locked in.",
    icon: Clapperboard
  },
  {
    num: "02",
    title: "Real Estate",
    desc: "Cinematic property tours that sell lifestyles. Smooth flow, aerial integration, and grading that makes spaces feel alive.",
    icon: Home
  },
  {
    num: "03",
    title: "Color Grading",
    desc: "DaVinci Resolve powered color science. Mood-driven LUTs, balanced skin tones, and consistent scene continuity.",
    icon: Palette
  },
  {
    num: "04",
    title: "Sound Design",
    desc: "Clean dialogue, layered ambience, and precise SFX. Audio that breathes with the picture, not against it.",
    icon: Volume2
  },
  {
    num: "05",
    title: "Motion VFX",
    desc: "Titles, lower thirds, logo reveals, and kinetic typography. After Effects precision for professional polish.",
    icon: Sparkles
  }
];

export function Services() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
    );
    
    gsap.fromTo(".service-card",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out', scrollTrigger: { trigger: ".service-grid", start: 'top 75%' } }
    );
  }, { scope: containerRef });

  return (
    <section id="services" ref={containerRef} className="py-24 bg-transparent relative">
      <div ref={headerRef} className="text-center mb-16 px-4">
        <p className="text-sm font-body text-cyan mb-3 tracking-widest uppercase">What I Do</p>
        <h2 className="section-heading">
          Services
        </h2>
      </div>

      <div className="service-grid grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-5 px-6 lg:px-12 max-w-[1600px] mx-auto">
        {SERVICES.map((srv, i) => {
          const Icon = srv.icon;
          return (
            <div 
              key={i} 
              className="service-card card liquid-glass group hover:-translate-y-1 relative"
            >
              {/* Top */}
              <div className="flex flex-col xs:flex-row items-start justify-between mb-6 gap-4">
                <div className="w-11 h-11 liquid-glass rounded-[0.75rem] flex items-center justify-center transition-colors duration-300">
                  <Icon className="w-5 h-5 text-stellar group-hover:text-cyan transition-colors" />
                </div>
                <span className="text-xs text-steel font-body shrink-0">{srv.num}</span>
              </div>
              
              {/* Middle */}
              <div className="flex-1">
                <h3 className="mb-3">
                  {srv.title}
                </h3>
              </div>
              
              {/* Bottom */}
              <div>
                <p>
                  {srv.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
