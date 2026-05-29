import { SVGProps } from 'react';

export function ClientLogo({ className, ...props }: SVGProps<SVGSVGElement>) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={className} 
      {...props}
    >
      <defs>
        {/* Soft, rich gradient backdrop representing a high-end luxury cocktail lounge */}
        <linearGradient id="bgGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e112a" />
          <stop offset="50%" stopColor="#2c143a" />
          <stop offset="100%" stopColor="#0e0717" />
        </linearGradient>
        
        {/* Flawless high-contrast gradient skin tones */}
        <linearGradient id="skinGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#e5ba92" />
          <stop offset="100%" stopColor="#bfa17c" />
        </linearGradient>
        
        {/* Premium jet black hair shadow gradations */}
        <linearGradient id="hairGrad" x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor="#242424" />
          <stop offset="100%" stopColor="#080808" />
        </linearGradient>
        
        {/* Cyberpunk ambient lighting reflection on glasses */}
        <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(0, 240, 255, 0.45)" />
          <stop offset="50%" stopColor="rgba(168, 85, 247, 0.25)" />
          <stop offset="100%" stopColor="rgba(0, 240, 255, 0.45)" />
        </linearGradient>

        {/* Ambient neon outer glow ring */}
        <radialGradient id="ringGlow" cx="50%" cy="50%" r="50%">
          <stop offset="85%" stopColor="#00f0ff" stopOpacity="0.15" />
          <stop offset="100%" stopColor="#c084fc" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Backdrop plate */}
      <circle cx="50" cy="50" r="48" fill="url(#bgGrad)" />
      
      {/* Outer ambient framing ring */}
      <circle cx="50" cy="50" r="47.5" fill="none" stroke="url(#ringGlow)" strokeWidth="1" />
      <circle cx="50" cy="50" r="46.5" fill="none" stroke="rgba(0, 240, 255, 0.4)" strokeWidth="0.8" />
      
      {/* Upper chest and shoulders in clean custom black shirt */}
      <path 
        d="M20 90 C20 72, 30 66, 50 66 C70 66, 80 72, 80 90 Z" 
        fill="#0a0a0c" 
      />
      
      {/* Deep unbuttoned collar V-shape showing Indian tan skin tone */}
      <path 
        d="M43 66 L50 78 L57 66 Z" 
        fill="url(#skinGrad)" 
      />
      
      {/* Lapels/collar points of black shirt */}
      <path d="M40 66 L50 78 L47 87 L33 74 Z" fill="#141416" stroke="#242428" strokeWidth="0.5" />
      <path d="M60 66 L50 78 L53 87 L67 74 Z" fill="#141416" stroke="#242428" strokeWidth="0.5" />

      {/* Elegant neck */}
      <path 
        d="M42 48 L42 66 C42 66, 45 69, 50 69 C55 69, 58 66, 58 66 L58 48 Z" 
        fill="url(#skinGrad)" 
      />
      
      {/* Ears nestled behind his stylish hair */}
      <circle cx="33.5" cy="40" r="4.5" fill="url(#skinGrad)" />
      <circle cx="66.5" cy="40" r="4.5" fill="url(#skinGrad)" />

      {/* Chiseled face contour */}
      <path 
        d="M35 32 C35 21, 65 21, 65 32 L65 44 C65 54, 50 58, 50 58 C50 58, 35 54, 35 44 Z" 
        fill="url(#skinGrad)" 
      />

      {/* Styled volumed dark hair combed smoothly backward */}
      <path 
        d="M32 29 C30 20, 37 8, 50 9 C63 10, 68 17, 68 25 C68 28, 64 29, 64 25 C64 16, 52 14, 44 17 C37 19, 34 23, 34 29 Z" 
        fill="url(#hairGrad)" 
      />
      <path 
        d="M35 23 C37 17, 43 13, 52 13 C61 13, 66 18, 67 22 C63 20, 55 20, 46 21 C39 22, 36 24, 35 23 Z" 
        fill="#1e1e20" 
      />

      {/* Precisely groomed, sharp beard contour + mustache */}
      <path 
        d="M35 41 L35 45 C35 53, 50 58, 50 58 C50 58, 65 53, 65 45 L65 41 C65 47, 59 54, 50 54 C41 54, 35 47, 35 41 Z" 
        fill="url(#hairGrad)" 
      />
      <path 
        d="M41 46 C44 43.5, 48 43.5, 50 45.5 C52 43.5, 56 43.5, 59 46 C56 45, 44 45, 41 46 Z" 
        fill="#0d0d0f" 
      />

      {/* Cool sunglasses/clean thin rectangular spectacles */}
      {/* Left heavy black rimmed frame */}
      <rect 
        x="36.5" 
        y="32.5" 
        width="11" 
        height="7.5" 
        rx="1.5" 
        fill="url(#glassGrad)" 
        stroke="#060608" 
        strokeWidth="1.2" 
      />
      {/* Right heavy black rimmed frame */}
      <rect 
        x="52.5" 
        y="32.5" 
        width="11" 
        height="7.5" 
        rx="1.5" 
        fill="url(#glassGrad)" 
        stroke="#060608" 
        strokeWidth="1.2" 
      />
      {/* Solid metal nose bridge */}
      <line 
        x1="47.5" 
        y1="35.5" 
        x2="52.5" 
        y2="35.5" 
        stroke="#060608" 
        strokeWidth="1.5" 
        strokeLinecap="round" 
      />
      {/* Temples connecting to ears */}
      <line 
        x1="32.5" 
        y1="35" 
        x2="36.5" 
        y2="35" 
        stroke="#060608" 
        strokeWidth="1" 
      />
      <line 
        x1="63.5" 
        y1="35" 
        x2="67.5" 
        y2="35" 
        stroke="#060608" 
        strokeWidth="1" 
      />
    </svg>
  );
}
