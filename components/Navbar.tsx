import React, { useState, useEffect } from 'react';
import { Menu, X, ArrowUp } from 'lucide-react';
import { NavItem } from '../types';

const navItems: NavItem[] = [
  { label: 'Work', href: '#work' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Reviews', href: '#reviews' },
  { label: 'Contact', href: '#contact' },
];

const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      setIsScrolled(currentScrollY > 50);
      setShowScrollTop(currentScrollY > 500);

      // Calculate scroll progress
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? currentScrollY / totalHeight : 0;
      setScrollProgress(progress);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleLogoClick = (e: React.MouseEvent) => {
    e.preventDefault();
    scrollToTop();
    setIsMobileOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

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
      setIsMobileOpen(false);
    }
  };

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-white/5 ${
          isScrolled ? 'bg-brand-black/80 backdrop-blur-md py-4' : 'bg-transparent py-6'
        }`}
      >
        <div className="container mx-auto px-6 flex justify-between items-center relative z-50">
          <a 
            href="#" 
            onClick={handleLogoClick}
            className="text-2xl font-display font-bold tracking-tighter flex items-center gap-1 group"
          >
            <span className="w-3 h-3 bg-brand-beige rounded-sm group-hover:rotate-45 transition-transform duration-300"></span>
            KUBE
          </a>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center space-x-12">
            {navItems.map((item) => (
              <a 
                key={item.label} 
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className="text-sm uppercase tracking-widest text-neutral-400 hover:text-brand-beige transition-all duration-300 cursor-pointer transform hover:scale-110 origin-center"
              >
                {item.label}
              </a>
            ))}
            <a 
              href="#contact"
              onClick={(e) => handleNavClick(e, '#contact')}
              className="px-6 py-2 bg-brand-white text-black font-medium text-sm hover:bg-brand-beige transition-colors duration-300 cursor-pointer"
            >
              Start Project
            </a>
          </div>

          {/* Mobile Toggle */}
          <button 
            className="md:hidden text-white hover:text-brand-beige transition-colors relative z-50"
            onClick={() => setIsMobileOpen(!isMobileOpen)}
            aria-label="Toggle menu"
          >
            {isMobileOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Scroll Progress Bar */}
        <div className="absolute bottom-0 left-0 h-[2px] bg-brand-beige transition-all duration-150 ease-out z-50" style={{ width: `${scrollProgress * 100}%` }}></div>

        {/* Mobile Menu - Side Slide-in Effect */}
        <div 
          className={`fixed inset-y-0 right-0 w-full bg-brand-black/90 backdrop-blur-3xl z-40 flex flex-col justify-center items-center space-y-8 md:hidden transition-transform duration-500 ease-in-out ${
            isMobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
           {/* Extra background layer for better blur consistency across browsers */}
           <div className="absolute inset-0 bg-brand-black/60 -z-10"></div>

          {navItems.map((item) => (
            <a 
              key={item.label} 
              href={item.href}
              className="text-4xl font-display font-medium text-white hover:text-brand-beige cursor-pointer transition-transform duration-300 hover:scale-105"
              onClick={(e) => handleNavClick(e, item.href)}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#contact"
            className="text-4xl font-display font-medium text-brand-beige hover:text-white pt-8 cursor-pointer transition-transform duration-300 hover:scale-105"
            onClick={(e) => handleNavClick(e, '#contact')}
          >
            Start Project
          </a>
        </div>
      </nav>

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className={`fixed bottom-8 right-8 z-40 p-4 bg-brand-beige text-black rounded-full shadow-lg transition-all duration-500 transform hover:scale-110 hover:bg-white ${
            showScrollTop ? 'translate-y-0 opacity-100' : 'translate-y-20 opacity-0'
        }`}
        aria-label="Scroll to top"
      >
        <ArrowUp size={24} />
      </button>
    </>
  );
};

export default Navbar;