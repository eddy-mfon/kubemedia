import React from 'react';
import { Quote } from 'lucide-react';
import { TestimonialItem } from '../types';

const testimonials: TestimonialItem[] = [
  {
    quote: "Kube Media didn't just edit our footage; they completely reimagined our brand narrative. The visual language they developed is now the core of our identity.",
    author: "Sarah Jenkins",
    role: "CMO",
    company: "Apex Sport"
  },
  {
    quote: "Fast, precise, and incredibly creative. They understand the rhythm of social media better than any agency we've worked with.",
    author: "Marcus Thorne",
    role: "Creative Director",
    company: "Neon Horizon"
  }
];

const Testimonials: React.FC = () => {
  return (
    <section id="reviews" className="py-32 bg-brand-black relative border-t border-white/5">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 md:gap-24">
            
          <div className="flex flex-col justify-between">
            <div>
                 <Quote className="text-brand-beige w-12 h-12 mb-8" />
                 <h2 className="text-4xl md:text-5xl font-display font-bold tracking-tighter leading-tight">
                    TRUSTED BY <br />
                    <span className="text-neutral-500">INDUSTRY LEADERS</span>
                 </h2>
            </div>
            <div className="hidden lg:block">
                 <p className="text-neutral-400 max-w-sm">
                    Our partners choose us for our uncompromising attention to detail and ability to deliver at scale.
                 </p>
            </div>
          </div>

          <div className="flex flex-col gap-16">
            {testimonials.map((item, idx) => (
                <div key={idx} className="relative group">
                    <div className="absolute left-0 top-0 bottom-0 w-1 bg-neutral-800 group-hover:bg-brand-beige transition-colors duration-300"></div>
                    <div className="pl-8">
                        <p className="text-xl md:text-2xl font-display leading-relaxed mb-6 text-neutral-200">
                            "{item.quote}"
                        </p>
                        <div className="flex items-center gap-3">
                            <div className="h-px w-8 bg-neutral-700"></div>
                            <span className="font-mono text-sm text-brand-beige uppercase tracking-wider">
                                {item.author}, {item.role} @ {item.company}
                            </span>
                        </div>
                    </div>
                </div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
};

export default Testimonials;