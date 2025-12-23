
import React, { useEffect, useState } from 'react';
import { useInView } from 'react-intersection-observer';

const Counter: React.FC<{ end: number, suffix?: string }> = ({ end, suffix = "" }) => {
  const [count, setCount] = useState(0);
  const { ref, inView } = useInView({ triggerOnce: true });

  useEffect(() => {
    if (inView) {
      let startTime: number | null = null;
      const duration = 2500;

      const animate = (timestamp: number) => {
        if (!startTime) startTime = timestamp;
        const progress = Math.min((timestamp - startTime) / duration, 1);
        setCount(Math.floor(progress * end));
        if (progress < 1) requestAnimationFrame(animate);
      };

      requestAnimationFrame(animate);
    }
  }, [inView, end]);

  return <span ref={ref} className="text-5xl md:text-6xl font-serif text-gold-dark">{count}{suffix}</span>;
};

const About: React.FC = () => {
  return (
    <div className="py-32 relative overflow-hidden bg-blush/30">
      {/* Floating typography accent */}
      <div className="absolute -left-32 top-1/4 text-[20rem] font-serif text-gold/5 pointer-events-none select-none italic -rotate-12">
        Curate
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center">
          <div className="relative order-2 lg:order-1">
            <div className="w-full aspect-[4/5] overflow-hidden rounded-sm shadow-2xl relative z-10 border-[12px] border-white">
              <img 
                src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000" 
                alt="Bespoke Design" 
                className="w-full h-full object-cover"
              />
            </div>
            {/* Soft accent background box */}
            <div className="absolute -top-10 -left-10 w-full h-full bg-gold/10 -z-10 rounded-sm"></div>
            
            {/* Secondary image parallax effect */}
            <div className="absolute -bottom-16 -right-16 w-3/5 aspect-square overflow-hidden rounded-sm shadow-2xl border-[10px] border-white hidden md:block z-20">
              <img src="https://images.unsplash.com/photo-1544078751-58fee2d8a03b?auto=format&fit=crop&q=80&w=600" alt="Detail" className="w-full h-full object-cover" />
            </div>
          </div>

          <div className="space-y-10 order-1 lg:order-2">
            <div>
              <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-5">Our Philosophy</h2>
              <h3 className="text-4xl md:text-6xl text-maroon font-serif leading-[1.2]">
                We Curate <span className="italic text-gold-dark">Timeless Legacies</span>
              </h3>
            </div>
            
            <p className="text-maroon-dark/70 font-light leading-relaxed text-lg">
              Trinetra was born from a passion for the extraordinary. We believe that true luxury lies in the details that often go unnoticed but are felt deeply.
            </p>
            
            <div className="space-y-6 text-maroon/60 font-light text-sm leading-loose">
              <p>
                Our approach is deeply personal. We don’t just manage logistics; we weave your story into every texture, light, and moment. With over a decade of experience in the world’s most iconic venues, our team ensures your celebration is as seamless as it is spectacular.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-10 pt-10 border-t border-gold/20">
              <div className="flex flex-col">
                <Counter end={185} suffix="+" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-maroon-dark/40 mt-3 font-bold">Weddings</span>
              </div>
              <div className="flex flex-col">
                <Counter end={28} />
                <span className="text-[9px] uppercase tracking-[0.3em] text-maroon-dark/40 mt-3 font-bold">Excellence Awards</span>
              </div>
              <div className="flex flex-col">
                <Counter end={15} suffix="k" />
                <span className="text-[9px] uppercase tracking-[0.3em] text-maroon-dark/40 mt-3 font-bold">Moments Created</span>
              </div>
            </div>

            <div className="pt-8">
              <button className="px-14 py-5 bg-transparent border border-gold-dark text-gold-dark rounded-full tracking-[0.2em] uppercase text-[11px] font-bold hover:bg-gold-dark hover:text-ivory transition-all duration-700 transform hover:scale-105">
                Our Story & Vision
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About;
