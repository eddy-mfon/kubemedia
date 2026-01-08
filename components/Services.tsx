import React, { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';

interface ServiceData {
    title: string;
    description: string;
}

const services: ServiceData[] = [
  { title: "Creative Direction", description: "Shaping the visual language and narrative arc of your project from concept to completion." },
  { title: "Brand Strategy", description: "Defining your voice in a crowded marketplace with data-driven creative positioning." },
  { title: "Video Editing", description: "Precision cutting that maximizes impact, pacing, and emotional resonance." },
  { title: "Motion Graphics", description: "Adding layers of dynamism and information through bespoke animation and kinetics." },
  { title: "3D Animation", description: "Building immersive worlds and assets that push the boundaries of reality." },
  { title: "Sound Design", description: "Sculpting the sonic landscape to enhance immersion and emotional weight." },
  { title: "Color Grading", description: "Establishing the mood and atmosphere through expert color science and stylization." },
  { title: "VFX & Compositing", description: "Seamlessly integrating CGI and practical effects for cinematic realism." },
  { title: "Content Strategy", description: "Optimizing formats and distribution for maximum engagement across platforms." },
  { title: "Social Media Management", description: "Curating and deploying content where your audience lives." }
];

const Services: React.FC = () => {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [visibleItems, setVisibleItems] = useState<number[]>([]);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
        (entries) => {
            if (entries[0].isIntersecting) {
                // Trigger staggered fade-in
                services.forEach((_, i) => {
                    setTimeout(() => {
                        setVisibleItems(prev => [...prev, i]);
                    }, i * 100); // 100ms delay between each item
                });
                observer.disconnect();
            }
        },
        { threshold: 0.1 } 
    );

    if (sectionRef.current) {
        observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    
    if (element) {
      const headerOffset = 100; // Height of the fixed header + some padding
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.scrollY - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <section id="services" ref={sectionRef} className="py-32 bg-brand-bone text-brand-black relative z-20 overflow-hidden">
      {/* Editorial Grid Lines */}
      <div className="absolute inset-0 pointer-events-none flex justify-between px-6 max-w-4xl mx-auto opacity-10">
        <div className="hidden md:block w-px h-full bg-brand-black"></div>
        <div className="hidden md:block w-px h-full bg-brand-black"></div>
      </div>

      <div className="container mx-auto px-6 flex flex-col items-center text-center relative z-10">
        
        {/* Top Subtitle */}
        <h3 className="font-sans text-xs md:text-sm font-semibold tracking-[0.2em] uppercase mb-12 text-neutral-500">
          Full Service Post-Production Studio
        </h3>

        {/* Main Heading */}
        <h2 className="text-[15vw] md:text-[12vw] leading-[0.8] font-display font-bold tracking-tighter mb-20 md:mb-28 text-brand-black mix-blend-multiply">
          SERVICES
        </h2>

        {/* Services List */}
        <div className="w-full max-w-4xl flex flex-col relative">
          {/* Top border for the list */}
          <div className="w-full h-px bg-brand-black/10"></div>
          
          {services.map((service, index) => (
            <div 
              key={index}
              className={`group relative border-b border-brand-black/10 transition-all duration-700 cursor-pointer overflow-hidden transform ${
                visibleItems.includes(index) 
                    ? 'opacity-100 translate-y-0' 
                    : 'opacity-0 translate-y-10'
              }`}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
               {/* Hover Gradient Background (Subtle Rainbow Splash) */}
               <div className="absolute inset-0 bg-gradient-to-r from-cyan-400/10 via-purple-400/10 to-yellow-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none"></div>
               
              <div className="py-6 md:py-8 flex flex-col justify-center items-center relative z-10">
                <div className="flex items-center gap-4 w-full justify-center relative">
                    {/* Numbering - Subtle Element appearing on left */}
                    <span className="absolute left-4 md:left-8 text-xs font-mono text-neutral-400 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300 hidden md:block">
                        {(index + 1).toString().padStart(2, '0')}
                    </span>

                    <span className={`font-display text-lg md:text-2xl font-medium tracking-wide uppercase group-hover:tracking-widest transition-all duration-500 group-hover:text-brand-beige ${hoveredIndex === index ? 'opacity-100' : 'opacity-80'}`}>
                        {service.title}
                    </span>
                    
                    {/* Arrow Icon - New Element appearing on right */}
                    <ArrowRight className={`w-5 h-5 absolute right-4 md:right-8 transition-all duration-300 text-brand-beige hidden md:block ${
                        hoveredIndex === index ? 'opacity-100 translate-x-0 rotate-90' : 'opacity-0 -translate-x-4'
                    }`} />
                </div>

                {/* Centralized Dropdown Brief Explanation */}
                <div 
                    className={`transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] overflow-hidden ${
                        hoveredIndex === index ? 'max-h-24 opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'
                    }`}
                >
                    <p className="font-sans text-sm text-neutral-600 max-w-md mx-auto leading-relaxed">
                        {service.description}
                    </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom Navigation */}
        <div className="w-full max-w-4xl flex justify-between items-center mt-12 font-sans text-xs md:text-sm font-bold tracking-[0.15em] uppercase text-neutral-600">
          <a 
            href="#contact" 
            onClick={(e) => handleNavClick(e, '#contact')}
            className="hover:text-brand-black transition-colors border-b border-transparent hover:border-brand-black pb-1 cursor-pointer"
          >
            Book a Discovery Call
          </a>
          <span className="opacity-50 select-none">
            KUBE MEDIA
          </span>
        </div>

      </div>
    </section>
  );
};

export default Services;