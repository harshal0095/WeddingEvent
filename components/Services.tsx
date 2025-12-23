
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { Heart, Globe, Calendar, Music } from 'lucide-react';

const services = [
  {
    title: 'Wedding Planning',
    description: 'Bespoke end-to-end planning tailored to your unique love story and cultural heritage.',
    icon: <Heart className="w-8 h-8" />,
    img: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Destination Weddings',
    description: 'Exquisite ceremonies in the world\'s most breathtaking and romantic hidden gems.',
    icon: <Globe className="w-8 h-8" />,
    img: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Engagement Events',
    description: 'Celebrating the beginning of your forever with curated elegance and intimate style.',
    icon: <Calendar className="w-8 h-8" />,
    img: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf?auto=format&fit=crop&q=80&w=800'
  },
  {
    title: 'Private Galas',
    description: 'Sophisticated corporate and private events that leave a lasting, meaningful impression.',
    icon: <Music className="w-8 h-8" />,
    img: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed?auto=format&fit=crop&q=80&w=800'
  }
];

const Services: React.FC = () => {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const cards = gsap.utils.toArray('.service-card');
    
    cards.forEach((card: any) => {
      gsap.fromTo(card, 
        { opacity: 0, y: 40 },
        { 
          opacity: 1, 
          y: 0, 
          duration: 1.2,
          scrollTrigger: {
            trigger: card,
            start: 'top 85%',
          }
        }
      );
    });
  }, []);

  return (
    <div ref={containerRef} className="py-32 bg-ivory">
      <div className="container mx-auto px-6">
        <div className="text-center mb-24">
          <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-5">Our Expertise</h2>
          <h3 className="text-4xl md:text-6xl text-maroon font-serif leading-tight">The Art of Celebration</h3>
          <div className="w-16 h-[2px] bg-gold/30 mx-auto mt-10"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {services.map((service, index) => (
            <div 
              key={index} 
              className="service-card group relative bg-white overflow-hidden p-10 rounded-sm shadow-sm hover:shadow-2xl transition-all duration-700 cursor-pointer"
            >
              <div className="absolute inset-0 border border-transparent group-hover:border-gold/20 transition-all duration-700 m-4"></div>
              
              <div className="mb-8 text-gold group-hover:scale-110 transition-transform duration-700 origin-left">
                {service.icon}
              </div>
              
              <h4 className="text-2xl font-serif text-maroon-dark mb-5 group-hover:text-gold transition-colors duration-500">
                {service.title}
              </h4>
              
              <p className="text-maroon/60 font-light text-sm leading-relaxed mb-10 group-hover:text-maroon-dark transition-colors duration-500">
                {service.description}
              </p>

              <div className="h-44 overflow-hidden opacity-30 group-hover:opacity-100 transition-all duration-1000 grayscale group-hover:grayscale-0">
                <img src={service.img} alt={service.title} className="w-full h-full object-cover transform scale-110 group-hover:scale-100 transition-transform duration-[1.5s]" />
              </div>
              
              <div className="mt-8 opacity-0 group-hover:opacity-100 transition-opacity duration-700">
                <span className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold">Discover More →</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Services;
