import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Showreel } from './components/Showreel';
import { Services } from './components/Services';
import { About } from './components/About';
import { Process } from './components/Process';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { TomorrowBackground } from './components/TomorrowBackground';
import { TypographyControl } from './components/TypographyControl';

export default function App() {
  return (
    <div className="w-full min-h-screen pb-0 relative bg-black selection:bg-cyan/35 selection:text-white">
      {/* Dynamic Cinematic Artwork Background */}
      <TomorrowBackground />
      
      <Navbar />
      
      <main className="relative z-10">
        <Hero />
        <Showreel />
        <Services />
        <About />
        <Process />
        <Contact />
      </main>

      <Footer />
      
      {/* Interactive Brand Style Deck Typographic Switcher */}
      <TypographyControl />
    </div>
  );
}
