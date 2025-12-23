
import React, { useEffect } from 'react';
import Contact from './Contact';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import { gsap } from 'gsap';

const ContactPage: React.FC = () => {
  useEffect(() => {
    gsap.fromTo('.contact-header', 
      { opacity: 0, y: 30 }, 
      { opacity: 1, y: 0, duration: 1.2 }
    );
  }, []);

  return (
    <div className="pt-40 pb-32 bg-ivory min-h-screen">
      <div className="container mx-auto px-6">
        <div className="text-center max-w-3xl mx-auto mb-24 contact-header">
          <h2 className="text-gold uppercase tracking-[0.5em] text-[11px] font-bold mb-6">Connect</h2>
          <h1 className="text-5xl md:text-7xl text-maroon font-serif mb-10 leading-tight">Let's Create <br /><span className="italic text-gold-dark">Something Extraordinary</span></h1>
          <p className="text-maroon/60 font-light text-lg leading-relaxed">
            We are currently accepting inquiries for late 2024 and 2025. Please fill out the form below or reach out to us directly to schedule a private consultation.
          </p>
        </div>

        <Contact />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mt-32 text-center">
          <div className="space-y-4 group">
            <div className="w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center mx-auto text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
              <MapPin className="w-6 h-6" />
            </div>
            <h4 className="text-maroon font-serif text-xl pt-4">Global Studios</h4>
            <p className="text-maroon/50 text-xs tracking-widest leading-loose">NEW YORK | LAKE COMO | PARIS</p>
          </div>
          <div className="space-y-4 group">
            <div className="w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center mx-auto text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
              <Phone className="w-6 h-6" />
            </div>
            <h4 className="text-maroon font-serif text-xl pt-4">Direct Line</h4>
            <p className="text-maroon/50 text-xs tracking-widest leading-loose">+1 (212) 888 1234</p>
          </div>
          <div className="space-y-4 group">
            <div className="w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center mx-auto text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
              <Mail className="w-6 h-6" />
            </div>
            <h4 className="text-maroon font-serif text-xl pt-4">Email Atelier</h4>
            <p className="text-maroon/50 text-xs tracking-widest leading-loose">CONCIERGE@TRINETRA.COM</p>
          </div>
          <div className="space-y-4 group">
            <div className="w-16 h-16 bg-white shadow-xl rounded-full flex items-center justify-center mx-auto text-gold group-hover:bg-gold group-hover:text-white transition-all duration-500">
              <Clock className="w-6 h-6" />
            </div>
            <h4 className="text-maroon font-serif text-xl pt-4">Studio Hours</h4>
            <p className="text-maroon/50 text-xs tracking-widest leading-loose">MON - FRI: 09:00 - 18:00 EST</p>
          </div>
        </div>

        <div className="mt-32 w-full h-96 grayscale rounded-sm overflow-hidden shadow-2xl relative">
          <div className="absolute inset-0 bg-maroon/10 pointer-events-none"></div>
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d193595.15830869428!2d-74.11976373946229!3d40.69766374874431!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c24fa5d33f083b%3A0xc80b8f06e177fe62!2sNew%20York%2C%20NY%2C%20USA!5e0!3m2!1sen!2s!4v1655000000000!5m2!1sen!2s" 
            width="100%" 
            height="100%" 
            style={{ border: 0 }} 
            loading="lazy"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default ContactPage;
