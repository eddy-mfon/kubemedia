import React, { useEffect, useState, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

const CallToAction: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [offsetY, setOffsetY] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    setIsVisible(true);

    const handleScroll = () => {
        if (sectionRef.current) {
            const rect = sectionRef.current.getBoundingClientRect();
            // Start parallax when section is somewhat in view
            if (rect.top < window.innerHeight && rect.bottom > 0) {
                setOffsetY((window.innerHeight - rect.top) * 0.1);
            }
        }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Pre-calculate random confetti properties with expanded count and vibrant colors
  const confettiParticles = Array.from({ length: 50 }).map((_, i) => ({
    id: i,
    tx: Math.random() * 200 - 100, // -100px to 100px horizontal
    ty: Math.random() * -150 - 50, // -50px to -200px vertical
    r: Math.random() * 360, // random rotation
    color: [
      '#FF0055', // Vibrant Pink
      '#00FF88', // Neon Green
      '#00CCFF', // Cyan
      '#FFDD00', // Yellow
      '#9D00FF', // Electric Purple
      '#FF5500', // Bright Orange
      '#FFFFFF'  // White accent
    ][Math.floor(Math.random() * 7)],
    delay: Math.random() * 0.4, // varied start times
    scale: 0.5 + Math.random() * 0.8 // Random sizes
  }));

  return (
    <section ref={sectionRef} className="py-32 bg-brand-beige text-brand-black overflow-hidden relative group/section">
      <div 
        className={`container mx-auto px-6 text-center relative z-10 transition-all duration-1000 transform ${
          isVisible ? 'translate-y-0 opacity-100' : 'translate-y-12 opacity-0'
        }`}
      >
        <h2 className="text-6xl md:text-9xl font-display font-bold tracking-tighter leading-none mb-8 mix-blend-color-burn relative z-20">
            READY TO <br /> MAKE NOISE?
        </h2>
        <p className="max-w-xl mx-auto text-lg md:text-xl font-medium mb-12 opacity-80 relative z-20">
            Let's turn your raw footage into a visual masterpiece that demands attention.
        </p>
        <a 
            href="#contact" 
            className="group relative inline-flex items-center gap-3 px-8 py-4 bg-black text-white rounded-full font-medium hover:bg-neutral-900 hover:scale-110 transition-all duration-300 shadow-xl z-20"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
        >
            <span className="relative z-10 flex items-center gap-2">
              Start Your Project <ArrowRight size={20} />
            </span>

            {/* Confetti Effect */}
            {isHovered && confettiParticles.map((p) => (
              <span
                key={p.id}
                className="absolute w-2 h-2 rounded-full pointer-events-none animate-confetti"
                style={{
                  left: '50%',
                  top: '50%',
                  backgroundColor: p.color,
                  width: `${p.scale * 8}px`,
                  height: `${p.scale * 8}px`,
                  '--tx': `${p.tx}px`,
                  '--ty': `${p.ty}px`,
                  '--r': `${p.r}deg`,
                  animationDelay: `${p.delay}s`,
                } as React.CSSProperties}
              />
            ))}
        </a>
      </div>
      
      {/* Dynamic Animated Background Elements */}
      <div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[140%] h-[140%] border border-black/5 rounded-full pointer-events-none animate-spin-slow opacity-10 border-dashed"
        style={{ transform: `translate(-50%, -50%) rotate(${offsetY * 0.2}deg)` }}
      ></div>
      
      {/* Enhanced Pulsing Gradient Background with more distinct stops */}
      <div className="absolute inset-0 bg-gradient-to-tr from-cyan-600/30 via-purple-600/30 to-amber-500/30 blur-3xl pointer-events-none animate-pulse-slow mix-blend-overlay"></div>
      
      {/* Second Gradient Layer for depth and movement */}
      <div 
        className="absolute -inset-1/2 bg-gradient-to-bl from-transparent via-orange-500/20 to-transparent blur-[100px] pointer-events-none animate-blob"
        style={{ transform: `translateY(${offsetY * -0.5}px)` }}
      ></div>

      {/* Subtle Moving Background Blob */}
      <div 
        className="absolute -bottom-1/4 -left-1/4 w-[600px] h-[600px] bg-gradient-to-tr from-pink-600/30 via-red-500/20 to-yellow-500/30 rounded-full blur-[80px] pointer-events-none animate-blob opacity-60"
        style={{ transform: `translateY(${offsetY * 0.3}px)` }}
      ></div>
    </section>
  );
};

export default CallToAction;