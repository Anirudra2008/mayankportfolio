import { useRef } from 'react';
import { Mail, MessageCircle, Instagram } from 'lucide-react';
import { motion } from 'framer-motion';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

export function Contact() {
  const headerRef = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    if (!headerRef.current) return;
    gsap.fromTo(headerRef.current,
      { y: 30, opacity: 0 },
      { y: 0, opacity: 1, duration: 1, ease: 'power2.out', scrollTrigger: { trigger: headerRef.current, start: 'top 80%' } }
    );
  }, []);

  return (
    <section id="contact" className="py-24 relative overflow-hidden flex flex-col items-center justify-center min-h-[70vh] bg-transparent">
      
      <div ref={headerRef} className="text-center mb-12 relative z-10 px-4 w-full">
        <p className="text-sm font-body text-cyan mb-3 tracking-widest uppercase">Get In Touch</p>
        <h2 className="section-heading mb-6">
          Let's Create
        </h2>
        <p className="text-steel font-body font-light text-base max-w-md mx-auto leading-relaxed">
          Have a documentary, property tour, or brand film in mind? Reach out and let's build something cinematic.
        </p>
      </div>

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 relative z-10">
        <a 
          href="https://mail.google.com/mail/?view=cm&fs=1&to=mayyyankk.2110@gmail.com"
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass w-16 h-16 rounded-full flex items-center justify-center text-white hover:scale-105 transition-all duration-300"
          aria-label="Send an email"
        >
          <Mail className="w-6 h-6 transition-colors" />
        </a>
        
        <a 
          href="https://wa.me/919310180597"
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass w-16 h-16 rounded-full flex items-center justify-center text-white hover:scale-105 transition-all duration-300"
          aria-label="Message on WhatsApp"
        >
          <MessageCircle className="w-6 h-6 transition-colors" />
        </a>
        
        <a 
          href="https://www.instagram.com/maynixar/?utm_source=ig_web_button_share_sheet"
          target="_blank"
          rel="noopener noreferrer"
          className="liquid-glass w-16 h-16 rounded-full flex items-center justify-center text-white hover:scale-105 transition-all duration-300"
          aria-label="Visit Instagram profile"
        >
          <Instagram className="w-6 h-6 transition-colors" />
        </a>
      </div>

      <div className="mt-12 text-center relative z-10">
        <p className="text-sm text-steel font-body px-4">
          Instagram <a href="https://www.instagram.com/maynixar/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" className="text-cyan hover:underline">@maynixar</a> &middot; Response within 24 hours
        </p>
      </div>
    </section>
  );
}
