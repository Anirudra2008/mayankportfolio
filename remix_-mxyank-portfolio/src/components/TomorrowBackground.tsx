import { useEffect, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export function TomorrowBackground() {
  const { scrollY } = useScroll();
  const [dimensions, setDimensions] = useState({ pageHeight: 1200, viewHeight: 800 });

  useEffect(() => {
    const handleResize = () => {
      const pageHeight = Math.max(
        document.documentElement.scrollHeight,
        document.body.scrollHeight,
        document.documentElement.offsetHeight,
        1200
      );
      const viewHeight = window.innerHeight || 800;
      setDimensions({ pageHeight, viewHeight });
    };

    handleResize();

    // Monitor for lazy loaded elements, routing switches, or layout shifts
    const observer = new MutationObserver(handleResize);
    observer.observe(document.body, { childList: true, subtree: true, attributes: true });

    window.addEventListener('resize', handleResize);
    window.addEventListener('scroll', handleResize, { passive: true });
    
    const timer = setTimeout(handleResize, 800);

    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('scroll', handleResize);
      observer.disconnect();
      clearTimeout(timer);
    };
  }, []);

  const k = 0.08;
  const maxScroll = Math.max(0, dimensions.pageHeight - dimensions.viewHeight);
  // Elegant parallax math: sets background height wider than page height so that
  // when scrolled to peak, bottom of the lines aligns pixel-perfect with bottom of footer.
  const bgHeight = Math.max(1200, dimensions.pageHeight + k * maxScroll);

  // Parallax translation: moves the background by 8% upside as user scrolls down
  const y = useTransform(scrollY, (value) => value * -k);

  return (
    <div className="absolute inset-0 w-full h-full z-0 overflow-hidden pointer-events-none bg-black">
      {/* Premium Glass Blur Overlay - Blurs the background elements to look frosted, high-end and luxurious */}
      <div className="absolute inset-0 z-20 backdrop-blur-[5px] bg-black/20 pointer-events-none" />

      {/* Film Grain / Overlay effect, matching the poster's photography vibe */}
      <div 
        className="absolute inset-0 z-15 opacity-[0.24] pointer-events-none mix-blend-screen bg-repeat"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 250 250' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
        }}
      />
      
      {/* Parallax-animated illustration container */}
      <motion.div 
        style={{ y, height: bgHeight }} 
        className="absolute left-1/2 -translate-x-1/2 top-0 w-full max-w-[1100px] flex items-center justify-center z-0"
      >
        <svg 
          viewBox={`0 0 1000 ${bgHeight}`} 
          className="w-full h-full select-none"
          preserveAspectRatio="xMidYMin slice"
        >
          <defs>
            {/* Multi-layered glow filter for neon effects */}
            <filter id="neon-glow" x="-50%" y="-50%" width="200%" height="200%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="15" result="blur1" />
              <feGaussianBlur in="SourceGraphic" stdDeviation="30" result="blur2" />
              <feMerge>
                <feMergeNode in="blur2" />
                <feMergeNode in="blur1" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Glowing Text Filter */}
            <filter id="text-glow" x="-20%" y="-20%" width="140%" height="140%">
              <feGaussianBlur stdDeviation="5" result="blur" />
              <feComponentTransfer in="blur" result="boost">
                <feFuncA type="linear" slope="1.5" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode in="boost" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>

            {/* Subtle shadow behind TOMORROW */}
            <filter id="text-shadow" x="-30%" y="-30%" width="160%" height="160%">
              <feDropShadow dx="0" dy="6" stdDeviation="8" floodColor="#000000" floodOpacity="0.8" />
            </filter>

            {/* Outer Deep Purple Glow Gradient */}
            <linearGradient id="purple-glow" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#8A2BE2" stopOpacity="0.45" />
              <stop offset="25%" stopColor="#4B0082" stopOpacity="0.7" />
              <stop offset="55%" stopColor="#1E004B" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#0B001F" stopOpacity="0.95" />
            </linearGradient>

            {/* Middle Fire Gradient - Hot red, orange, and golden colors */}
            <linearGradient id="fire-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#7F00FF" />
              <stop offset="10%" stopColor="#FF007F" />
              <stop offset="25%" stopColor="#FF3300" />
              <stop offset="40%" stopColor="#FFA500" />
              <stop offset="65%" stopColor="#4B0082" />
              <stop offset="100%" stopColor="#0F002F" />
            </linearGradient>

            {/* Inner Core Gradient */}
            <linearGradient id="core-gradient" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="15%" stopColor="#FFFFD0" />
              <stop offset="30%" stopColor="#FFD385" />
              <stop offset="50%" stopColor="#E6C5FF" />
              <stop offset="100%" stopColor="#2E006F" />
            </linearGradient>
            
            {/* Letter Text Gradient */}
            <linearGradient id="tomorrow-text-grad" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="100%" stopColor="#F0EDF5" />
            </linearGradient>
          </defs>

          {/* BACKGROUND VIGNETTE (Rich textured pure deep poster layout) */}
          <rect width="1000" height={bgHeight} fill="#000000" />
          
          {/* Top text area ambient glow */}
          <circle cx="500" cy="550" r="420" fill="url(#purple-glow)" opacity="0.32" filter="blur(70px)" />
          
          {/* Bottom curves area ambient glow */}
          <circle cx="500" cy={bgHeight - 220} r="450" fill="url(#purple-glow)" opacity="0.25" filter="blur(80px)" />

          {/* TOP DECORATIVE HEADER */}
          <line x1="80" y1="76" x2="355" y2="76" stroke="#9CA3AF" strokeWidth="0.8" opacity="0.25" />
          <text 
            x="500" 
            y="80" 
            textAnchor="middle" 
            fontFamily="var(--font-body)" 
            fontWeight="300" 
            fontSize="10" 
            fill="#F3F4F6" 
            letterSpacing="2.5" 
            opacity="0.85"
          >
            believe in a better tomorrow
          </text>
          <line x1="645" y1="76" x2="920" y2="76" stroke="#9CA3AF" strokeWidth="0.8" opacity="0.25" />

          {/* BOTTOM DECORATIONS */}
          <text 
            x="120" 
            y={bgHeight - 60} 
            textAnchor="start" 
            fontFamily="var(--font-body)" 
            fontWeight="300" 
            fontSize="10" 
            fill="#9CA3AF" 
            letterSpacing="2" 
            opacity="0.4"
          >
            @oceanisst
          </text>
          
          <text 
            x="500" 
            y={bgHeight - 60} 
            textAnchor="middle" 
            fontFamily="var(--font-body)" 
            fontWeight="300" 
            fontSize="10" 
            fill="#9CA3AF" 
            letterSpacing="1.5" 
            opacity="0.4"
          >
            believe in a better tomorrow
          </text>

          <text 
            x="880" 
            y={bgHeight - 60} 
            textAnchor="end" 
            fontFamily="var(--font-body)" 
            fontWeight="300" 
            fontSize="10" 
            fill="#9CA3AF" 
            letterSpacing="2" 
            opacity="0.4"
          >
            2023
          </text>

          {/* THE 8 COLUMNS OF LIQUID GLOW LINES */}
          <g>
            {/* LAYER 1: Purple Ambient Glow (Wide & Highly Blurred) */}
            {LANES_CONFIG.map((conf, idx) => (
              <path 
                key={`outer-${idx}`}
                d={getLanePath(conf.x_top, conf.x_bottom, bgHeight)}
                stroke="url(#purple-glow)"
                strokeWidth="32"
                strokeLinecap="round"
                fill="none"
                opacity="0.65"
                filter="url(#neon-glow)"
              />
            ))}

            {/* LAYER 2: Vibrant Mid-stripe (Medium stroke with fire gradient) */}
            {LANES_CONFIG.map((conf, idx) => (
              <path 
                key={`mid-${idx}`}
                d={getLanePath(conf.x_top, conf.x_bottom, bgHeight)}
                stroke="url(#fire-gradient)"
                strokeWidth="18"
                strokeLinecap="round"
                fill="none"
                opacity="0.95"
              />
            ))}

            {/* LAYER 3: Core Warm Light (Thin stroke) */}
            {LANES_CONFIG.map((conf, idx) => (
              <path 
                key={`core-${idx}`}
                d={getLanePath(conf.x_top, conf.x_bottom, bgHeight)}
                stroke="url(#core-gradient)"
                strokeWidth="8"
                strokeLinecap="round"
                fill="none"
                opacity="1"
              />
            ))}

            {/* LAYER 4: Absolute Highlight (Pin slim white core for peak detail) */}
            {LANES_CONFIG.map((conf, idx) => (
              <path 
                key={`center-${idx}`}
                d={getLanePath(conf.x_top, conf.x_bottom, bgHeight)}
                stroke="#FFFFFF"
                strokeWidth="2"
                strokeLinecap="round"
                fill="none"
                opacity="0.9"
              />
            ))}

            {/* HORIZONTAL GLOW BLEED LINE connecting bottom of letters together */}
            <path 
              d="M 390,432 L 610,432" 
              stroke="#FFA500" 
              strokeWidth="4" 
              opacity="0.6" 
              filter="url(#neon-glow)"
            />
            <path 
              d="M 398,432 L 602,432" 
              stroke="#FFFFFF" 
              strokeWidth="1.5" 
              opacity="0.8"
            />
          </g>

          {/* UPPER CENTER TEXT: "believe in a better" */}
          <text 
            x="500" 
            y="374" 
            textAnchor="middle" 
            fontFamily="var(--font-display)" 
            fontStyle="italic" 
            fontSize="34" 
            fill="#DCD2FF" 
            filter="url(#text-glow)"
            style={{ textShadow: '0 0 16px rgba(186, 163, 255, 0.45)' }}
          >
            believe in a better
          </text>

          {/* CONDENSED ALIGNED CAPITALS: "TOMORROW" */}
          <g filter="url(#text-shadow)">
            {LANES_CONFIG.map((conf, idx) => (
              <text
                key={`tomorrow-letter-${idx}`}
                x={conf.x_top}
                y="426"
                textAnchor="middle"
                fontFamily="var(--font-body)"
                fontWeight="900"
                fontSize="35"
                fill="url(#tomorrow-text-grad)"
                filter="url(#text-glow)"
                className="select-none"
                style={{ 
                  textShadow: '0 4px 10px rgba(0,0,0,0.6)',
                  letterSpacing: '-1.5px' 
                }}
              >
                {conf.letter}
              </text>
            ))}
          </g>
        </svg>
      </motion.div>
    </div>
  );
}

// Configuration for the lanes
// Spaced by ~27px, centered about 500px.
// Curves sweep outward to fanned positions separated by exactly 150px!
const LANES_CONFIG = [
  { letter: 'T', x_top: 405, x_bottom: -100 },
  { letter: 'O', x_top: 432, x_bottom: 50 },
  { letter: 'M', x_top: 459, x_bottom: 200 },
  { letter: 'O', x_top: 486, x_bottom: 350 },
  { letter: 'R', x_top: 514, x_bottom: 650 },
  { letter: 'R', x_top: 541, x_bottom: 800 },
  { letter: 'O', x_top: 568, x_bottom: 950 },
  { letter: 'W', x_top: 595, x_bottom: 1100 }
];

function getLanePath(x_top: number, x_bottom: number, bgHeight: number) {
  // Gracefully starts curving outwards at the last 470px of the page height, fanning out beautifully at the footer.
  const curveStart_y = Math.max(730, bgHeight - 470);
  return `M ${x_top},433 L ${x_top},${curveStart_y} C ${x_top},${curveStart_y + 190} ${x_bottom},${curveStart_y + 250} ${x_bottom},${bgHeight}`;
}
