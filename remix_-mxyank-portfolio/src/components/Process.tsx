import { useRef } from 'react';
import { MessageSquare, Scissors, CheckCircle } from 'lucide-react';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const STEPS = [
  {
    num: "01",
    title: "Brief",
    desc: "You share your vision, references, and raw assets. We lock the creative direction, timeline, and deliverables before a single cut is made.",
    icon: MessageSquare
  },
  {
    num: "02",
    title: "Edit",
    desc: "I assemble the narrative, grade the color, design the sound, and refine every frame. Feedback rounds are built into the workflow.",
    icon: Scissors
  },
  {
    num: "03",
    title: "Deliver",
    desc: "Final exports in every format you need — broadcast, social, web. Clean files, organized project archives, and post-launch support.",
    icon: CheckCircle
  }
];

export function Process() {
  const containerRef = useRef<HTMLDivElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
    );

    gsap.fromTo(".process-step",
      { y: 40, opacity: 0 },
      { y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: 'power2.out', scrollTrigger: { trigger: ".process-container", start: 'top 75%' } }
    );
  }, { scope: containerRef });

  return (
    <section id="process" ref={containerRef} className="py-24 relative overflow-hidden bg-transparent">
      
      <div ref={headerRef} className="text-center mb-16 px-4 relative z-10">
        <p className="text-sm font-body text-cyan mb-3 tracking-widest uppercase">How It Works</p>
        <h2 className="section-heading">
          Process
        </h2>
      </div>

      <div className="process-container flex flex-col md:flex-row items-center md:items-stretch justify-center gap-8 px-6 lg:px-20 max-w-6xl mx-auto">
        {STEPS.map((step, i) => {
          const Icon = step.icon;
          const isLast = i === STEPS.length - 1;

          return (
            <div key={i} className="process-step flex-1 card liquid-glass relative w-full max-w-sm md:max-w-none group">
              {/* Mobile connecting line pseudo element */}
              
              <div className="text-6xl font-heading italic text-cyan/10 absolute top-4 right-4 pointer-events-none transition-transform duration-500 group-hover:scale-110">
                {step.num}
              </div>
              
              <div className="w-12 h-12 liquid-glass rounded-[0.75rem] flex items-center justify-center mb-6 relative z-10 transition-colors duration-300">
                <Icon className="w-5 h-5 text-stellar" />
              </div>
              
              <h3 className="relative z-10">
                {step.title}
              </h3>
              
              <p className="relative z-10">
                {step.desc}
              </p>

              {/* Desktop Connector Line */}
              {!isLast && (
                <div className="hidden md:block absolute top-[4.5rem] -right-4 w-8 h-[1px] bg-gradient-to-r from-cyan/30 to-transparent z-20 pointer-events-none" />
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
