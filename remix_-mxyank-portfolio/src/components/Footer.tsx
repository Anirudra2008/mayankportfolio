import { Instagram, MessageCircle, Mail } from 'lucide-react';
import { ClientLogo } from './ClientLogo';

export function Footer() {
  return (
    <footer className="py-10 border-t border-slate-800/30 relative z-10 w-full overflow-hidden">
      <div className="flex flex-col md:flex-row items-center justify-between gap-6 px-6 lg:px-12 max-w-[1600px] mx-auto w-full">
        
        {/* Left */}
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 liquid-glass rounded-full overflow-hidden flex items-center justify-center p-0.5">
            <ClientLogo className="w-full h-full rounded-full" />
          </div>
          <span className="font-heading italic text-xl text-stellar tracking-tighter">MXYANK</span>
        </div>

        {/* Center: Socials */}
        <div className="flex items-center gap-4">
          <a href="https://www.instagram.com/maynixar/?utm_source=ig_web_button_share_sheet" target="_blank" rel="noopener noreferrer" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-steel hover:text-white transition-all" aria-label="Instagram">
            <Instagram className="w-4 h-4" />
          </a>
          <a href="https://wa.me/919310180597" target="_blank" rel="noopener noreferrer" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-steel hover:text-white transition-all" aria-label="WhatsApp">
            <MessageCircle className="w-4 h-4" />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=mayyyankk.2110@gmail.com" target="_blank" rel="noopener noreferrer" className="liquid-glass w-10 h-10 rounded-full flex items-center justify-center text-steel hover:text-white transition-all" aria-label="Email">
            <Mail className="w-4 h-4" />
          </a>
        </div>

        {/* Right */}
        <div>
          <span className="text-xs text-steel/60 font-body">
            &copy; {new Date().getFullYear()} Mayank. All rights reserved.
          </span>
        </div>

      </div>
    </footer>
  );
}
