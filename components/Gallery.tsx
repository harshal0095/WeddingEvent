
import React, { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

const galleryItems = [
  { url: 'https://picsum.photos/seed/g1/800/600', span: 'col-span-2 row-span-2' },
  { url: 'https://picsum.photos/seed/g2/800/1200', span: 'col-span-1 row-span-2' },
  { url: 'https://picsum.photos/seed/g3/800/600', span: 'col-span-1 row-span-1' },
  { url: 'https://picsum.photos/seed/g4/800/800', span: 'col-span-1 row-span-1' },
  { url: 'https://picsum.photos/seed/g5/1200/800', span: 'col-span-2 row-span-1' },
];

const Gallery: React.FC = () => {
  const galleryRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = gsap.utils.toArray('.gallery-item');
    items.forEach((item: any) => {
      gsap.fromTo(item, 
        { opacity: 0, scale: 0.9 },
        { 
          opacity: 1, 
          scale: 1, 
          duration: 1,
          scrollTrigger: {
            trigger: item,
            start: 'top 90%',
          }
        }
      );
    });
  }, []);

  return (
    <div className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 space-y-4">
          <div className="max-w-xl">
            <h2 className="text-gold uppercase tracking-[0.4em] text-sm mb-4">The Portfolio</h2>
            <h3 className="text-4xl md:text-6xl text-maroon">A Symphony of Moments</h3>
          </div>
          <button className="text-maroon border-b border-maroon/20 pb-2 uppercase tracking-widest text-xs hover:text-gold hover:border-gold transition-all">
            Browse All Galleries
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 grid-rows-3 gap-4 h-[1200px] md:h-[800px]">
          {galleryItems.map((item, index) => (
            <div 
              key={index} 
              className={`gallery-item relative overflow-hidden cursor-pointer group rounded-sm ${item.span}`}
            >
              <img 
                src={item.url} 
                alt="Wedding Moment" 
                className="w-full h-full object-cover transform transition-transform duration-1000 group-hover:scale-110" 
              />
              <div className="absolute inset-0 bg-maroon/40 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                <span className="text-ivory uppercase tracking-[0.3em] text-xs border border-ivory/30 px-6 py-2">View Detail</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;
