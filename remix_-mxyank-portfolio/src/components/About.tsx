import { useRef } from 'react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);
  
  useGSAP(() => {
    if (!containerRef.current) return;
    
    // Left Image Animation
    gsap.fromTo(".about-image", 
      { x: -50, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: "top 75%" } }
    );
    
    // Right Content Animation
    gsap.fromTo(".about-content", 
      { x: 50, opacity: 0 }, 
      { x: 0, opacity: 1, duration: 0.8, ease: "power3.out", scrollTrigger: { trigger: containerRef.current, start: "top 75%" } }
    );

    // Number counters
    gsap.utils.toArray('.stat-number').forEach((el: any) => {
      const target = parseFloat(el.getAttribute('data-target') || '0');
      gsap.fromTo(el, 
        { textContent: 0 },
        {
          textContent: target,
          duration: 2,
          ease: "power1.out",
          snap: { textContent: 1 },
          scrollTrigger: { trigger: containerRef.current, start: "top 70%" }
        }
      );
    });
  }, { scope: containerRef });

  return (
    <section id="about" ref={containerRef} className="py-24 relative overflow-hidden">
      <div className="flex flex-col lg:flex-row items-center justify-center gap-12 lg:gap-20 px-6 lg:px-20 max-w-7xl mx-auto w-full">
        
        {/* Left (Image) */}
        <div className="about-image relative w-full max-w-[420px] shrink-0">
          <div className="absolute -inset-[1px] rounded-[1.25rem] bg-gradient-to-b from-cyan/20 to-violet/20 -z-10 blur-[2px]"></div>
          
          <div className="relative w-full aspect-[3/4] rounded-[1.25rem] overflow-hidden liquid-glass flex items-center justify-center">
            {/* Fallback image if preferred, or generic pattern */}
            <div className="absolute inset-0 mix-blend-multiply" />
            <img 
              src="/Client.jpeg" 
              alt="Mayank - Video Editor"
              className="w-full h-full object-cover opacity-80"
              loading="lazy"
              referrerPolicy="no-referrer"
            />
            {/* Experience Badge */}
            <div className="absolute bottom-4 right-4 liquid-glass badge !px-6 !py-4 shadow-xl z-20 hover:scale-105 transition-transform duration-300">
              <span className="font-heading italic text-2xl text-stellar block">2+ Yrs</span>
            </div>
          </div>
        </div>

        {/* Right (Content) */}
        <div className="about-content flex flex-col items-start w-full max-w-2xl">
          <p className="text-sm font-body text-cyan mb-3 tracking-widest uppercase">About</p>
          <h2 className="section-heading mb-6">
            Mayank
          </h2>
          
          <p className="text-base text-steel font-body font-light leading-relaxed max-w-lg">
            I'm a video editor with over two years of professional experience in documentary and real estate content. My workflow lives inside DaVinci Resolve and After Effects — where color, rhythm, and detail meet. I don't just cut footage; I sculpt time to tell stories that resonate and sell.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {['DaVinci Resolve', 'After Effects', 'Premiere Pro', 'Audition', 'Media Encoder'].map(tool => (
              <span key={tool} className="badge liquid-glass">
                {tool}
              </span>
            ))}
          </div>

          <div className="grid grid-cols-3 gap-6 sm:gap-12 mt-12 w-full max-w-md border-t border-slate-800/50 pt-8 relative">
            <div>
              <div className="flex items-end">
                <span className="stat-number text-4xl font-heading italic text-cyan tracking-tight leading-none" data-target="50">0</span>
                <span className="text-3xl font-heading italic text-cyan leading-none">+</span>
              </div>
              <p className="text-xs text-steel font-body mt-2">Projects</p>
            </div>
            <div>
              <div className="flex items-end">
                <span className="stat-number text-4xl font-heading italic text-cyan tracking-tight leading-none" data-target="2">0</span>
                <span className="text-3xl font-heading italic text-cyan leading-none">+</span>
              </div>
              <p className="text-xs text-steel font-body mt-2">Years</p>
            </div>
            <div>
              <div className="flex items-end">
                <span className="stat-number text-4xl font-heading italic text-cyan tracking-tight leading-none" data-target="100">0</span>
                <span className="text-3xl font-heading italic text-cyan leading-none">%</span>
              </div>
              <p className="text-xs text-steel font-body mt-2">Commitment</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
