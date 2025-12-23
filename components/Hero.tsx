
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ChevronDown } from 'lucide-react';

const Hero: React.FC = () => {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtextRef = useRef<HTMLParagraphElement>(null);
  const ctaRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

    tl.fromTo(titleRef.current, 
      { opacity: 0, y: 60 }, 
      { opacity: 1, y: 0, duration: 1.8, delay: 0.6 }
    )
    .fromTo(subtextRef.current, 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1.2 }, 
      '-=1.2'
    )
    .fromTo(ctaRef.current, 
      { opacity: 0, scale: 0.95 }, 
      { opacity: 1, scale: 1, duration: 1 }, 
      '-=0.8'
    );
  }, []);

  return (
    <div ref={heroRef} className="relative h-screen flex flex-col items-center justify-center text-center px-6 overflow-hidden bg-gradient-to-b from-ivory to-blush">
      <div className="max-w-5xl z-10">
        <h1 
          ref={titleRef}
          className="text-5xl md:text-8xl font-serif text-maroon-dark leading-[1.1] mb-8"
        >
          Turning Your <span className="italic text-gold block md:inline">Dream Wedding</span> <br className="hidden md:block" /> Into Reality
        </h1>
        <p 
          ref={subtextRef}
          className="text-lg md:text-xl text-maroon/70 font-light tracking-wide mb-14 max-w-2xl mx-auto leading-relaxed"
        >
          Exquisite planning for life's most beautiful beginnings. We specialize in luxury experiences that reflect your unique legacy.
        </p>
        
        <div ref={ctaRef} className="flex flex-col sm:flex-row gap-6 justify-center items-center">
          <button className="px-12 py-5 bg-maroon text-ivory rounded-full tracking-[0.2em] uppercase text-[11px] font-semibold hover:bg-maroon-dark transition-all duration-500 transform hover:-translate-y-1 shadow-2xl hover:shadow-maroon/20">
            Plan Your Journey
          </button>
          <button className="px-12 py-5 border border-maroon/20 text-maroon-dark rounded-full tracking-[0.2em] uppercase text-[11px] font-semibold hover:border-gold hover:text-gold transition-all duration-500 transform hover:-translate-y-1">
            Explore Galleries
          </button>
        </div>
      </div>

      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hover:opacity-100 cursor-pointer transition-opacity">
        <ChevronDown size={36} className="text-gold" />
      </div>
      
      {/* Refined decorative elements */}
      <div className="absolute top-1/2 left-12 w-32 h-[1px] bg-gold/20 hidden lg:block -rotate-45 origin-left"></div>
      <div className="absolute top-1/2 right-12 w-32 h-[1px] bg-gold/20 hidden lg:block rotate-45 origin-right"></div>
      
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_transparent_0%,_#FCF9F2_100%)] pointer-events-none opacity-40"></div>
    </div>
  );
};

export default Hero;
