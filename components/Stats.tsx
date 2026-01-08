import React, { useState, useEffect, useRef } from 'react';

interface StatData {
    value: number;
    suffix: string;
    label: string;
}

const statsData: StatData[] = [
  { value: 200, suffix: '+', label: 'Projects Completed' },
  { value: 15, suffix: 'M+', label: 'Views Generated' },
  { value: 10, suffix: '+', label: 'Years Experience' },
  { value: 100, suffix: '%', label: 'Client Satisfaction' },
];

const Stats: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [counts, setCounts] = useState<number[]>(statsData.map(() => 0));
  const [completed, setCompleted] = useState<boolean[]>(statsData.map(() => false));

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
          observer.disconnect();
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 2000; // 2 seconds
    const steps = 60;
    const intervalTime = duration / steps;
    
    const timers = statsData.map((stat, index) => {
      let currentStep = 0;
      return setInterval(() => {
        currentStep++;
        const progress = currentStep / steps;
        // Ease out function for smooth landing
        const easeOut = 1 - Math.pow(1 - progress, 3);
        
        setCounts(prev => {
          const newCounts = [...prev];
          newCounts[index] = Math.floor(easeOut * stat.value);
          return newCounts;
        });

        if (currentStep >= steps) {
            // Ensure final value is exact and mark as completed
            setCounts(prev => {
                const newCounts = [...prev];
                newCounts[index] = stat.value;
                return newCounts;
            });
            setCompleted(prev => {
                const newCompleted = [...prev];
                newCompleted[index] = true;
                return newCompleted;
            });
            clearInterval(timers[index]);
        }
      }, intervalTime);
    });

    return () => {
        timers.forEach(timer => clearInterval(timer));
    };
  }, [isVisible]);

  return (
    <section ref={sectionRef} className="py-24 bg-brand-black border-y border-white/5 relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[300px] bg-brand-beige/5 blur-[120px] rounded-full pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center md:text-left">
          {statsData.map((stat, index) => (
            <div key={index} className="flex flex-col group">
              <span className={`text-4xl md:text-6xl font-display font-bold text-white mb-2 tabular-nums group-hover:text-brand-beige transition-colors duration-300 inline-block origin-left ${completed[index] ? 'animate-bump' : ''}`}>
                {counts[index]}{stat.suffix}
              </span>
              <span className="text-xs md:text-sm font-mono text-neutral-500 uppercase tracking-widest group-hover:text-white transition-colors duration-300">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;