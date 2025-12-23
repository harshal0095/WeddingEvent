
import React, { useState, useEffect } from 'react';
import { Quote } from 'lucide-react';

const testimonials = [
  {
    text: "Trinetra transformed our vision into a reality that was even more beautiful than we could have imagined. The attention to detail was simply breathtaking.",
    author: "Elena & Marcus",
    location: "Lake Como, Italy"
  },
  {
    text: "Professional, elegant, and entirely stress-free. Choosing them was the best decision we made for our wedding. Every guest was blown away.",
    author: "Sarah & Jonathan",
    location: "The Hamptons, NY"
  },
  {
    text: "From the initial consultation to the final dance, everything was orchestrated with perfection. They truly are the elite in wedding planning.",
    author: "Isabella & Thomas",
    location: "Provence, France"
  }
];

const Testimonials: React.FC = () => {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % testimonials.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="py-24 bg-maroon text-ivory overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mx-auto text-center relative">
          <Quote className="w-16 h-16 text-gold/20 mx-auto mb-8 absolute -top-10 left-1/2 -translate-x-1/2" />
          
          <div className="h-64 flex flex-col justify-center">
            {testimonials.map((t, idx) => (
              <div 
                key={idx}
                className={`transition-all duration-1000 absolute w-full inset-0 flex flex-col items-center justify-center space-y-8 ${
                  idx === current ? 'opacity-100 scale-100' : 'opacity-0 scale-95 pointer-events-none'
                }`}
              >
                <p className="text-2xl md:text-3xl font-serif leading-relaxed italic">
                  "{t.text}"
                </p>
                <div className="flex flex-col items-center">
                  <span className="text-gold tracking-[0.3em] uppercase text-sm font-semibold">{t.author}</span>
                  <span className="text-ivory/40 text-xs tracking-widest mt-1">{t.location}</span>
                </div>
              </div>
            ))}
          </div>

          <div className="flex justify-center space-x-4 mt-12">
            {testimonials.map((_, idx) => (
              <button 
                key={idx}
                onClick={() => setCurrent(idx)}
                className={`w-2 h-2 rounded-full transition-all duration-500 ${idx === current ? 'bg-gold w-8' : 'bg-gold/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;
