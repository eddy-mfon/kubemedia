import React, { useEffect, useState } from 'react';
import { Play } from 'lucide-react';

const Hero: React.FC = () => {
  const [mounted, setMounted] = useState(false);
  const [scrollY, setScrollY] = useState(0);

  useEffect(() => {
    setMounted(true);

    const handleScroll = () => {
        setScrollY(window.scrollY);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="relative min-h-screen pt-32 pb-20 flex flex-col justify-center overflow-hidden border-b border-white/10">
      {/* Background Grid Lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-6 opacity-20">
        <div className="hidden md:block w-px h-full bg-white/20"></div>
        <div className="hidden md:block w-px h-full bg-white/20"></div>
        <div className="hidden md:block w-px h-full bg-white/20"></div>
        <div className="hidden md:block w-px h-full bg-white/20"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-6xl">
          <h2 className={`text-brand-beige font-mono text-sm mb-6 tracking-widest uppercase animate-pulse transition-all duration-1000 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
            // Digital Production Agency
          </h2>
          <h1 className="text-5xl md:text-7xl lg:text-9xl font-display font-bold leading-[0.9] tracking-tighter mb-12">
            <span className={`block transition-all duration-1000 delay-100 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                WE CRAFT
            </span>
            <span className={`block text-transparent bg-clip-text bg-gradient-to-r from-brand-white via-brand-beige to-neutral-500 transition-all duration-1000 delay-300 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
              VISUAL NOISE
            </span>
            <span className={`block transition-all duration-1000 delay-500 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                THAT MATTERS.
            </span>
          </h1>
          
          <div className={`flex flex-col md:flex-row items-start md:items-end justify-between gap-12 mt-12 transition-all duration-1000 delay-700 transform ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
            <div className="max-w-md">
              <p className="text-neutral-400 text-lg leading-relaxed">
                With top-of-the-line execution and an innovative team, we handle 
                the important issues of developing brands in a digitally aware world. 
                We don't just edit video; we engineer attention.
              </p>
            </div>

            <button className="group relative flex items-center justify-center w-24 h-24 bg-brand-beige hover:bg-white transition-all duration-300 rounded-sm">
              <Play className="text-black fill-current w-8 h-8 group-hover:scale-110 transition-transform duration-300" />
              <span className="absolute -bottom-8 text-xs uppercase tracking-widest text-neutral-500 group-hover:text-white transition-colors">
                Showreel
              </span>
            </button>
          </div>
        </div>
      </div>
      
      {/* Decorative Rainbow Splash with Parallax */}
      <div 
        className="absolute top-1/4 -right-40 w-96 h-96 bg-gradient-to-r from-blue-500 via-purple-500 to-pink-500 rounded-full blur-[120px] opacity-30 pointer-events-none animate-blob mix-blend-screen"
        style={{ transform: `translateY(${scrollY * 0.2}px)` }}
      ></div>
      <div 
        className="absolute -bottom-20 -left-20 w-80 h-80 bg-gradient-to-tr from-cyan-500 via-emerald-500 to-yellow-500 rounded-full blur-[100px] opacity-20 pointer-events-none animate-blob animation-delay-2000 mix-blend-screen"
        style={{ transform: `translateY(${scrollY * -0.15}px)` }}
      ></div>
    </section>
  );
};

export default Hero;