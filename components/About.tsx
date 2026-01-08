import React from 'react';
import { Users, Target, History } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-32 bg-brand-black text-white relative overflow-hidden border-t border-white/5">
       {/* Background accent */}
       <div className="absolute top-0 right-0 w-1/3 h-full bg-gradient-to-l from-white/5 to-transparent pointer-events-none"></div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto mb-20 text-center">
            <span className="text-brand-beige font-mono text-sm tracking-widest uppercase mb-4 block">
              // Who We Are
            </span>
            <h2 className="text-4xl md:text-6xl font-display font-bold tracking-tighter mb-8">
              THE COLLECTIVE BEHIND <br /> THE CHAOS.
            </h2>
            <p className="text-neutral-400 text-lg md:text-xl leading-relaxed max-w-2xl mx-auto">
              We are a team of visual engineers, storytellers, and technologists obsessed with the space between frame A and frame B.
            </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Story */}
          <div className="group p-8 border border-white/10 hover:border-brand-beige/50 transition-all duration-300 bg-white/5 hover:bg-white/10 rounded-sm">
            <div className="w-12 h-12 bg-brand-beige/10 flex items-center justify-center mb-6 rounded-full group-hover:scale-110 transition-transform duration-300">
                <History className="text-brand-beige" size={24} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">Our Story</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              Founded in 2020, Kube Media emerged from a desire to break the mold of traditional post-production. We saw a disconnect between high-end cinema and the speed of social media, and built a pipeline to bridge that gap.
            </p>
          </div>

          {/* Mission */}
          <div className="group p-8 border border-white/10 hover:border-brand-beige/50 transition-all duration-300 bg-white/5 hover:bg-white/10 rounded-sm">
            <div className="w-12 h-12 bg-brand-beige/10 flex items-center justify-center mb-6 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Target className="text-brand-beige" size={24} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">Our Mission</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              To engineer attention. We believe that in an economy of infinite scrolling, only the boldest visuals survive. Our mission is to arm brands with the visual weaponry they need to stop the scroll and start a conversation.
            </p>
          </div>

          {/* Team */}
          <div className="group p-8 border border-white/10 hover:border-brand-beige/50 transition-all duration-300 bg-white/5 hover:bg-white/10 rounded-sm">
            <div className="w-12 h-12 bg-brand-beige/10 flex items-center justify-center mb-6 rounded-full group-hover:scale-110 transition-transform duration-300">
                <Users className="text-brand-beige" size={24} />
            </div>
            <h3 className="text-2xl font-display font-bold mb-4">The Team</h3>
            <p className="text-neutral-400 leading-relaxed text-sm">
              We are a decentralized collective of Directors, Editors, Motion Designers, and VFX artists spread across 4 time zones. This allows us to work around the clock, delivering speed without sacrificing craftsmanship.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;