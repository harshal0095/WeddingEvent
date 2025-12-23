
import React, { useEffect } from 'react';
import { gsap } from 'gsap';
import { Heart, Globe, Calendar, Music, Sparkles, Camera, MapPin, Users } from 'lucide-react';

const detailedServices = [
  {
    title: 'Full Wedding Planning',
    subtitle: 'End-to-End Excellence',
    description: 'Our signature service covers every detail from the first spark of an idea to the final dance. We handle venue scouting, vendor management, budget tracking, and conceptual design.',
    icon: <Heart className="w-10 h-10" />,
    features: ['Venue Curation', 'Design & Concept', 'Vendor Coordination', 'Logistics Management']
  },
  {
    title: 'Destination Weddings',
    subtitle: 'Worldwide Romance',
    description: 'We specialize in multi-day wedding experiences in iconic locations. From private villas in Tuscany to beach ceremonies in Bali, we bring the luxury to you.',
    icon: <Globe className="w-10 h-10" />,
    features: ['Travel Concierge', 'Local Vendor Liaison', 'Guest Management', 'Multi-day Itineraries']
  },
  {
    title: 'Engagement & Reception',
    subtitle: 'Intimate Elegance',
    description: 'Celebrate the major milestones leading up to and following your big day. We curate stylish engagement parties and high-energy reception celebrations.',
    icon: <Sparkles className="w-10 h-10" />,
    features: ['Styling & Decor', 'Entertainment Curation', 'Catering Excellence', 'Photography Integration']
  },
  {
    title: 'Corporate & Private Galas',
    subtitle: 'Sophisticated Events',
    description: 'Beyond weddings, we design immersive experiences for luxury brands and private individuals who demand the highest standards of hospitality.',
    icon: <Users className="w-10 h-10" />,
    features: ['Brand Storytelling', 'High-level Production', 'Exclusive Access', 'Media Management']
  }
];

const ServicesPage: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.page-title', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1.2, ease: 'power3.out' }
    );
    gsap.fromTo('.service-item', 
      { opacity: 0, x: -30 }, 
      { 
        opacity: 1, 
        x: 0, 
        duration: 1, 
        stagger: 0.2, 
        ease: 'power3.out',
        scrollTrigger: {
          trigger: '.services-grid',
          start: 'top 80%'
        }
      }
    );
  }, []);

  return (
    <div className="pt-40 pb-32 bg-ivory min-h-screen">
      <div className="container mx-auto px-6">
        <div className="max-w-4xl mb-24 page-title">
          <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-6">Services</h2>
          <h1 className="text-5xl md:text-7xl text-maroon font-serif leading-tight">
            Curating Life's Most <br />
            <span className="italic text-gold-dark">Exquisite Chapters</span>
          </h1>
          <p className="mt-10 text-maroon/60 font-light text-xl leading-relaxed max-w-2xl">
            We offer a comprehensive suite of planning and design services, each tailored to the unique narrative of our clients.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-20 services-grid">
          {detailedServices.map((service, idx) => (
            <div 
              key={idx} 
              className="service-item flex flex-col lg:flex-row items-center gap-16 group"
            >
              <div className="lg:w-1/2 relative overflow-hidden aspect-video rounded-sm shadow-2xl">
                <img 
                  src={`https://images.unsplash.com/photo-${idx % 2 === 0 ? '1511795409834-ef04bbd61622' : '1519741497674-611481863552'}?auto=format&fit=crop&q=80&w=1200`}
                  alt={service.title}
                  className="w-full h-full object-cover transition-transform duration-[2s] group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-maroon/10 group-hover:bg-transparent transition-colors duration-700"></div>
              </div>

              <div className="lg:w-1/2 space-y-6">
                <div className="text-gold mb-2">{service.icon}</div>
                <h3 className="text-[10px] uppercase tracking-[0.4em] text-gold font-bold">{service.subtitle}</h3>
                <h4 className="text-4xl font-serif text-maroon-dark">{service.title}</h4>
                <p className="text-maroon/60 font-light leading-relaxed">{service.description}</p>
                
                <div className="grid grid-cols-2 gap-4 pt-6">
                  {service.features.map((feature, fIdx) => (
                    <div key={fIdx} className="flex items-center space-x-3 text-xs uppercase tracking-widest text-maroon/40 font-bold">
                      <div className="w-1.5 h-1.5 rounded-full bg-gold"></div>
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>

                <div className="pt-10">
                  <button className="text-[11px] uppercase tracking-[0.3em] text-gold font-bold border-b border-gold pb-2 hover:text-maroon hover:border-maroon transition-all">
                    Inquire About This Service
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default ServicesPage;
