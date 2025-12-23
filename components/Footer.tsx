
import React from 'react';
import { Instagram, Facebook, Twitter, Mail } from 'lucide-react';

interface FooterProps {
  onNavigate: (page: string) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
  };

  return (
    <footer className="bg-white border-t border-maroon/5 py-32 relative z-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex flex-col items-start mb-10">
              <span className="text-3xl font-serif tracking-[0.2em] text-maroon-dark">TRINETRA</span>
              <span className="text-[10px] uppercase tracking-[0.5em] text-gold mt-[-4px] font-bold">Weddings & Events</span>
            </div>
            <p className="text-maroon-dark/50 font-light text-sm leading-loose max-w-xs">
              Crafting timeless memories for the world's most discerning couples. Every detail is a reflection of your unique story.
            </p>
          </div>

          <div>
            <h4 className="text-maroon-dark font-serif text-xl mb-10 tracking-wide">Navigation</h4>
            <ul className="space-y-5 text-maroon-dark/60 text-[11px] uppercase tracking-[0.2em] font-bold">
              <li><a href="#" onClick={(e) => handleNavClick(e, 'home')} className="hover:text-gold transition-colors duration-500">The Beginning</a></li>
              <li><a href="#" onClick={(e) => handleNavClick(e, 'services')} className="hover:text-gold transition-colors duration-500">Our Expertise</a></li>
              <li><a href="#" onClick={(e) => handleNavClick(e, 'gallery')} className="hover:text-gold transition-colors duration-500">Portfolios</a></li>
              <li><a href="#" onClick={(e) => handleNavClick(e, 'about')} className="hover:text-gold transition-colors duration-500">Our Studio</a></li>
              <li><a href="#" onClick={(e) => handleNavClick(e, 'contact')} className="hover:text-gold transition-colors duration-500">Contact Us</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-maroon-dark font-serif text-xl mb-10 tracking-wide">Studio Info</h4>
            <ul className="space-y-5 text-maroon-dark/60 text-sm font-light leading-relaxed">
              <li>Madison Avenue, New York, NY</li>
              <li>Lake Como, Italy (seasonal)</li>
              <li>contact@trinetra-events.com</li>
              <li>+1 (212) 888 1234</li>
            </ul>
          </div>

          <div>
            <h4 className="text-maroon-dark font-serif text-xl mb-10 tracking-wide">Connect</h4>
            <div className="flex space-x-8 text-maroon-dark/60 mb-12">
              <a href="#" className="hover:text-gold transition-all duration-500 transform hover:-translate-y-1"><Instagram size={22} /></a>
              <a href="#" className="hover:text-gold transition-all duration-500 transform hover:-translate-y-1"><Facebook size={22} /></a>
              <a href="#" className="hover:text-gold transition-all duration-500 transform hover:-translate-y-1"><Twitter size={22} /></a>
              <a href="#" className="hover:text-gold transition-all duration-500 transform hover:-translate-y-1"><Mail size={22} /></a>
            </div>
            <div>
              <h5 className="text-[9px] uppercase tracking-[0.3em] text-gold font-bold mb-4">The Newsletter</h5>
              <div className="flex border-b border-maroon-dark/10 pb-2">
                <input type="email" placeholder="Email Address" className="bg-transparent text-xs w-full focus:outline-none placeholder:text-maroon-dark/20 text-maroon-dark font-light" />
                <button className="text-[10px] uppercase tracking-[0.3em] text-gold font-bold hover:text-maroon transition-colors ml-4">Subscribe</button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-12 border-t border-maroon/5 flex flex-col md:flex-row justify-between items-center text-[9px] uppercase tracking-[0.4em] text-maroon-dark/30 font-bold">
          <span>&copy; 2025 Trinetra Collective LLC.</span>
          <div className="flex space-x-10 mt-6 md:mt-0">
            <a href="#" className="hover:text-gold transition-colors">Privacy</a>
            <a href="#" className="hover:text-gold transition-colors">Terms</a>
            <a href="#" className="hover:text-gold transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
