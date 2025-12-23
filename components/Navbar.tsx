
import React, { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (page: string) => void;
  currentPage: string;
}

const Navbar: React.FC<NavbarProps> = ({ onNavigate, currentPage }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: 'Home', id: 'home' },
    { name: 'Services', id: 'services' },
    { name: 'Gallery', id: 'gallery' },
    { name: 'About', id: 'about' },
    { name: 'Contact', id: 'contact' },
  ];

  const handleNavClick = (e: React.MouseEvent, id: string) => {
    e.preventDefault();
    onNavigate(id);
    setIsMobileMenuOpen(false);
  };

  return (
    <nav 
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-700 ${
        isScrolled ? 'bg-ivory/95 backdrop-blur-md py-4 shadow-md' : 'bg-transparent py-8'
      }`}
    >
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a 
          href="#" 
          onClick={(e) => handleNavClick(e, 'home')}
          className="group flex flex-col items-center"
        >
          <span className={`text-2xl font-serif tracking-[0.25em] transition-colors duration-500 text-maroon`}>
            TRINETRA
          </span>
          <span className="text-[9px] uppercase tracking-[0.4em] text-gold mt-[-2px] font-semibold">Weddings & Events</span>
        </a>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-12">
          {menuItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => handleNavClick(e, item.id)}
              className={`relative text-[11px] uppercase tracking-[0.2em] transition-colors duration-300 group font-semibold ${
                currentPage === item.id ? 'text-gold' : 'text-maroon/80 hover:text-gold'
              }`}
            >
              {item.name}
              <span className={`absolute -bottom-1 left-1/2 -translate-x-1/2 h-[1.5px] bg-gold transition-all duration-500 ${
                currentPage === item.id ? 'w-full opacity-100' : 'w-0 opacity-0 group-hover:w-full group-hover:opacity-100'
              }`}></span>
            </a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <button 
          className="md:hidden text-maroon hover:text-gold transition-colors"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        >
          {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-ivory z-[60] flex flex-col items-center justify-center space-y-8 transition-all duration-700 ${
          isMobileMenuOpen ? 'opacity-100 pointer-events-auto translate-y-0' : 'opacity-0 pointer-events-none -translate-y-10'
        } md:hidden`}
      >
        <button 
          className="absolute top-8 right-6 text-maroon"
          onClick={() => setIsMobileMenuOpen(false)}
        >
          <X size={32} />
        </button>
        {menuItems.map((item) => (
          <a
            key={item.id}
            href={`#${item.id}`}
            onClick={(e) => handleNavClick(e, item.id)}
            className={`text-3xl font-serif tracking-widest transition-colors ${
              currentPage === item.id ? 'text-gold' : 'text-maroon hover:text-gold'
            }`}
          >
            {item.name}
          </a>
        ))}
        <div className="pt-12 text-[10px] uppercase tracking-widest text-gold font-semibold">
          Est. 2012
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
