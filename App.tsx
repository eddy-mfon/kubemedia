import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import Services from './components/Services';
import About from './components/About';
import Marquee from './components/Marquee';
import Work from './components/Work';
import Testimonials from './components/Testimonials';
import CallToAction from './components/CallToAction';
import Contact from './components/Contact';

function App() {
  return (
    <div className="bg-brand-black min-h-screen text-white selection:bg-brand-beige selection:text-black relative">
      {/* Cinematic Noise Overlay */}
      <div 
        className="fixed inset-0 pointer-events-none z-[100] opacity-[0.05] mix-blend-overlay" 
        style={{ 
            backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")`,
            filter: 'contrast(120%) brightness(120%)' 
        }}
      ></div>

      <Navbar />
      <main>
        <Hero />
        <Stats />
        <Services />
        <About />
        <Marquee />
        <Work />
        <Testimonials />
        <CallToAction />
        <Contact />
      </main>
    </div>
  );
}

export default App;