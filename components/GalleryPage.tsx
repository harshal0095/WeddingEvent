
import React, { useState, useEffect } from 'react';
import { gsap } from 'gsap';

const categories = ['All', 'Weddings', 'Decor', 'Stage', 'Events'];

const galleryImages = [
  { url: 'https://images.unsplash.com/photo-1511795409834-ef04bbd61622', cat: 'Weddings' },
  { url: 'https://images.unsplash.com/photo-1519167758481-83f550bb49b3', cat: 'Decor' },
  { url: 'https://images.unsplash.com/photo-1519225421980-715cb0215aed', cat: 'Stage' },
  { url: 'https://images.unsplash.com/photo-1520854221256-17451cc331bf', cat: 'Events' },
  { url: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b', cat: 'Weddings' },
  { url: 'https://images.unsplash.com/photo-1507676184212-d03ab07a01bf', cat: 'Decor' },
  { url: 'https://images.unsplash.com/photo-1515934751635-c81c6bc9a2d8', cat: 'Weddings' },
  { url: 'https://images.unsplash.com/photo-1544078751-58fee2d8a03b', cat: 'Stage' },
  { url: 'https://images.unsplash.com/photo-1519741497674-611481863552', cat: 'Events' },
];

const GalleryPage: React.FC = () => {
  const [filter, setFilter] = useState('All');
  const [selectedImg, setSelectedImg] = useState<string | null>(null);

  useEffect(() => {
    gsap.fromTo('.gallery-card', 
      { opacity: 0, scale: 0.95 }, 
      { opacity: 1, scale: 1, duration: 0.8, stagger: 0.1, ease: 'power2.out' }
    );
  }, [filter]);

  const filteredImages = filter === 'All' 
    ? galleryImages 
    : galleryImages.filter(img => img.cat === filter);

  return (
    <div className="pt-40 pb-32 bg-ivory min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center mb-20">
          <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-6">Gallery</h2>
          <h1 className="text-5xl md:text-7xl text-maroon font-serif mb-12 italic">A Symphony of Moments</h1>
          
          <div className="flex flex-wrap justify-center gap-8 border-y border-maroon/5 py-8">
            {categories.map(cat => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-500 ${
                  filter === cat ? 'text-gold' : 'text-maroon/30 hover:text-maroon'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredImages.map((img, idx) => (
            <div 
              key={idx}
              className="gallery-card group relative aspect-[4/5] overflow-hidden cursor-pointer rounded-sm shadow-lg bg-white"
              onClick={() => setSelectedImg(img.url)}
            >
              <img 
                src={`${img.url}?auto=format&fit=crop&q=80&w=800`} 
                alt={img.cat} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 grayscale group-hover:grayscale-0"
              />
              <div className="absolute inset-0 bg-maroon/60 opacity-0 group-hover:opacity-100 transition-opacity duration-700 flex flex-col items-center justify-center space-y-4">
                <span className="text-gold text-[9px] uppercase tracking-[0.5em] font-bold">{img.cat}</span>
                <div className="w-10 h-[1px] bg-white/30"></div>
                <span className="text-ivory text-xs uppercase tracking-[0.3em] font-light">View Details</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Lightbox */}
      {selectedImg && (
        <div 
          className="fixed inset-0 z-[100] bg-maroon-dark/95 backdrop-blur-xl flex items-center justify-center p-10 animate-in fade-in duration-500"
          onClick={() => setSelectedImg(null)}
        >
          <div className="relative max-w-5xl w-full h-full flex items-center justify-center">
            <button className="absolute top-0 right-0 text-white p-4 uppercase tracking-widest text-xs font-bold">Close X</button>
            <img 
              src={`${selectedImg}?auto=format&fit=crop&q=90&w=1600`} 
              className="max-w-full max-h-full object-contain shadow-2xl" 
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default GalleryPage;
