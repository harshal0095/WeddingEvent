
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { Calendar, Award, Star, Globe } from 'lucide-react';

const timeline = [
  { year: '2012', event: 'The Trinetra Studio was founded in the heart of Manhattan.', icon: <Calendar className="w-5 h-5" /> },
  { year: '2015', event: 'Expanded operations to Europe, opening our Lake Como atelier.', icon: <Globe className="w-5 h-5" /> },
  { year: '2018', event: 'Named "Best Luxury Wedding Planner" by International Lifestyle Awards.', icon: <Award className="w-5 h-5" /> },
  { year: '2021', event: 'Launched the Trinetra Collection, a boutique rental line.', icon: <Star className="w-5 h-5" /> },
  { year: '2024', event: 'Celebrating 12 years of curated excellence worldwide.', icon: <Calendar className="w-5 h-5" /> },
];

const AboutPage: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.about-hero', { opacity: 0 }, { opacity: 1, duration: 1.5 });
    gsap.fromTo('.timeline-item', 
      { opacity: 0, y: 30 }, 
      { 
        opacity: 1, 
        y: 0, 
        stagger: 0.2, 
        duration: 1,
        scrollTrigger: {
          trigger: '.timeline-container',
          start: 'top 70%'
        }
      }
    );
  }, []);

  return (
    <div className="pt-40 pb-32 bg-ivory min-h-screen">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32 about-hero">
          <div className="space-y-12">
            <div>
              <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-6">Our Studio</h2>
              <h1 className="text-5xl md:text-8xl text-maroon font-serif leading-[1.1]">
                A Decade of <br />
                <span className="italic text-gold-dark">Curated Artistry</span>
              </h1>
            </div>
            <p className="text-maroon-dark/70 font-light text-xl leading-relaxed">
              At Trinetra, we believe that luxury is not just a standard of service, but a standard of storytelling. Every event is a canvas, and we are the artists who bring your vision to life.
            </p>
            <div className="w-20 h-[2px] bg-gold/30"></div>
            <p className="text-maroon/60 font-light leading-relaxed">
              Led by a team of visionary designers, we have spent twelve years perfecting the art of the celebration. From intimate gatherings to global galas, our approach remains the same: deeply personal, obsessively detailed, and entirely bespoke.
            </p>
          </div>
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden rounded-sm shadow-2xl relative z-10 border-[15px] border-white">
              <img src="https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&q=80&w=1000" className="w-full h-full object-cover" />
            </div>
            <div className="absolute -top-10 -right-10 w-full h-full bg-gold/5 -z-10"></div>
          </div>
        </div>

        <div className="mb-32">
          <h3 className="text-center text-maroon font-serif text-4xl mb-20 italic">Our Journey</h3>
          <div className="max-w-3xl mx-auto timeline-container relative">
            <div className="absolute left-[21px] top-0 bottom-0 w-[1px] bg-gold/20"></div>
            <div className="space-y-16">
              {timeline.map((item, idx) => (
                <div key={idx} className="timeline-item flex items-start gap-10 group">
                  <div className="w-11 h-11 rounded-full bg-white shadow-lg flex items-center justify-center text-gold z-10 border border-gold/10 group-hover:bg-gold group-hover:text-white transition-colors duration-500">
                    {item.icon}
                  </div>
                  <div className="flex-1 pt-2">
                    <span className="text-gold-dark font-serif text-2xl mb-2 block">{item.year}</span>
                    <p className="text-maroon/60 font-light text-lg">{item.event}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="bg-maroon p-20 rounded-sm text-center text-ivory">
          <h4 className="text-gold uppercase tracking-[0.4em] text-xs font-bold mb-8">The Philosophy</h4>
          <blockquote className="text-3xl md:text-5xl font-serif italic max-w-4xl mx-auto leading-tight">
            "True luxury is found in the moments that take your breath away, orchestrated with a level of precision that feels entirely effortless."
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default AboutPage;
