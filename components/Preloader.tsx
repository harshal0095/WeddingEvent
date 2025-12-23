
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const Preloader: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const tl = gsap.timeline();

    tl.to(textRef.current, {
      opacity: 1,
      y: 0,
      duration: 1.5,
      ease: 'power3.out'
    })
    .to(textRef.current, {
      opacity: 0,
      y: -20,
      duration: 0.8,
      delay: 0.5,
      ease: 'power3.in'
    })
    .to(containerRef.current, {
      yPercent: -100,
      duration: 1.2,
      ease: 'power4.inOut'
    });
  }, []);

  return (
    <div 
      ref={containerRef}
      className="fixed inset-0 z-[100] bg-ivory flex items-center justify-center"
    >
      <div 
        ref={textRef}
        className="text-center opacity-0 translate-y-10"
      >
        <span className="text-4xl md:text-6xl font-serif text-maroon tracking-widest block mb-2">
          TRINETRA
        </span>
        <span className="text-xs uppercase tracking-[0.5em] text-gold">
          Elevating Your Most Precious Moments
        </span>
      </div>
    </div>
  );
};

export default Preloader;
