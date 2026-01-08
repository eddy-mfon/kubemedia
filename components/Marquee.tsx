import React from 'react';

const brands = [
  "NIKE", "ADIDAS", "SONY", "RED BULL", "SPOTIFY", "SAMSUNG", "VICE", "VOX"
];

const Marquee: React.FC = () => {
  return (
    <div className="py-8 bg-brand-beige overflow-hidden flex whitespace-nowrap">
      <div className="animate-marquee flex items-center">
        {[...brands, ...brands, ...brands, ...brands].map((brand, index) => (
          <div key={index} className="mx-8 flex items-center">
            <span className="text-brand-black font-display font-bold text-4xl md:text-6xl tracking-tighter">
              {brand}
            </span>
            <span className="ml-8 w-4 h-4 bg-brand-black rounded-full block"></span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Marquee;