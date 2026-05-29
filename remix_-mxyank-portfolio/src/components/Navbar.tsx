import { Menu, X, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ClientLogo } from './ClientLogo';

const NAV_LINKS = [
  { label: 'Showreel', id: 'showreel' },
  { label: 'Services', id: 'services' },
  { label: 'About', id: 'about' },
  { label: 'Process', id: 'process' },
  { label: 'Contact', id: 'contact' },
];

export function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    setMobileMenuOpen(false);
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 px-6 lg:px-12 py-4 flex items-center justify-between pointer-events-none">
        
        {/* Left: Brand */}
        <div className="pointer-events-auto">
          <div className="nav-logo liquid-glass overflow-hidden flex items-center justify-center p-0.5" title="Mayank Portfolio">
            <ClientLogo className="w-full h-full rounded-full" />
          </div>
        </div>

        {/* Center: Desktop Links */}
        <div className="hidden md:flex pointer-events-auto">
          <div className="nav-links liquid-glass">
            {NAV_LINKS.map(link => (
              <button
                key={link.id}
                onClick={() => scrollToSection(link.id)}
                className="px-3 py-2 text-sm font-medium hover:text-cyan transition-colors duration-200"
              >
                {link.label}
              </button>
            ))}
          </div>
        </div>

        {/* Right: CTA & Mobile Toggle */}
        <div className="flex items-center gap-4 pointer-events-auto">
          <button 
            onClick={() => scrollToSection('contact')}
            className="cta-btn hidden sm:flex items-center gap-2 group transition-all duration-300"
          >
            <span>Hire Me</span>
            <ArrowUpRight className="h-4 w-4 transition-colors" />
          </button>
          
          <button 
            className="md:hidden liquid-glass rounded-full p-3 flex items-center justify-center text-stellar"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-void/95 backdrop-blur-xl flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-6 right-6 p-4 text-stellar/60 hover:text-cyan transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X className="w-8 h-8" />
            </button>

            <div className="flex flex-col items-center gap-8 w-full max-w-sm px-6">
              {NAV_LINKS.map((link, i) => (
                <motion.button
                  key={link.id}
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: i * 0.1 }}
                  onClick={() => scrollToSection(link.id)}
                  className="text-4xl font-heading italic text-stellar hover:text-cyan transition-colors"
                >
                  {link.label}
                </motion.button>
              ))}
              
              <motion.button 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={() => scrollToSection('contact')}
                className="btn liquid-glass-strong mt-8 flex items-center gap-2 w-full justify-center"
              >
                <span>Hire Me</span>
                <ArrowUpRight className="h-5 w-5 text-cyan" />
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
