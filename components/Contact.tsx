
import React, { useState } from 'react';

const Contact: React.FC = () => {
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    phone: '',
    eventType: 'Wedding',
    message: ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert("Your inquiry has been received. Our concierge will contact you within 24 hours.");
  };

  return (
    <div className="py-32 bg-ivory">
      <div className="container mx-auto px-6">
        <div className="max-w-6xl mx-auto bg-white rounded-sm shadow-[0_40px_100px_-20px_rgba(45,4,8,0.15)] overflow-hidden flex flex-col lg:flex-row border border-gold/10">
          <div className="lg:w-2/5 bg-maroon p-16 text-ivory flex flex-col justify-between relative">
            {/* Decorative texture overlay */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/pinstriped-suit.png')]"></div>
            
            <div className="relative z-10">
              <h2 className="text-[10px] uppercase tracking-[0.5em] text-gold-light font-bold mb-6">Concierge</h2>
              <h3 className="text-4xl font-serif mb-10 leading-tight">Your Legacy Starts Here</h3>
              <p className="font-light text-ivory/70 leading-relaxed text-sm">
                Every great journey begins with a conversation. We invite you to share your vision with us for a curated, one-of-a-kind experience.
              </p>
            </div>
            
            <div className="space-y-10 pt-16 relative z-10">
              <div className="flex items-start space-x-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-light text-xs">Ph</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-ivory/40 mb-1">Direct Line</span>
                  <span className="text-lg font-light">+1 (212) 888 1234</span>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-light text-xs">Em</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-ivory/40 mb-1">Inquiries</span>
                  <span className="text-lg font-light">atelier@trinetra.com</span>
                </div>
              </div>
              <div className="flex items-start space-x-6">
                <div className="w-10 h-10 rounded-full bg-gold/20 flex items-center justify-center flex-shrink-0">
                  <span className="text-gold-light text-xs">Lo</span>
                </div>
                <div>
                  <span className="block text-[9px] uppercase tracking-widest text-ivory/40 mb-1">Studio</span>
                  <span className="text-lg font-light">Madison Avenue, NY</span>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:w-3/5 p-16 lg:p-24 bg-white relative">
            <form onSubmit={handleSubmit} className="space-y-14">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                <div className="relative group">
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-transparent border-b border-maroon-dark/10 py-3 focus:border-gold outline-none transition-all peer text-maroon-dark font-light"
                    value={formState.name}
                    onChange={(e) => setFormState({...formState, name: e.target.value})}
                  />
                  <label className={`absolute left-0 top-3 text-maroon-dark/40 uppercase tracking-[0.2em] text-[10px] font-bold transition-all pointer-events-none ${formState.name ? '-translate-y-7 text-gold' : 'peer-focus:-translate-y-7 peer-focus:text-gold'}`}>
                    Full Name
                  </label>
                </div>

                <div className="relative group">
                  <input 
                    type="email" 
                    required 
                    className="w-full bg-transparent border-b border-maroon-dark/10 py-3 focus:border-gold outline-none transition-all peer text-maroon-dark font-light"
                    value={formState.email}
                    onChange={(e) => setFormState({...formState, email: e.target.value})}
                  />
                  <label className={`absolute left-0 top-3 text-maroon-dark/40 uppercase tracking-[0.2em] text-[10px] font-bold transition-all pointer-events-none ${formState.email ? '-translate-y-7 text-gold' : 'peer-focus:-translate-y-7 peer-focus:text-gold'}`}>
                    Email Address
                  </label>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-14">
                <div className="relative group">
                  <input 
                    type="tel" 
                    className="w-full bg-transparent border-b border-maroon-dark/10 py-3 focus:border-gold outline-none transition-all peer text-maroon-dark font-light"
                    value={formState.phone}
                    onChange={(e) => setFormState({...formState, phone: e.target.value})}
                  />
                  <label className={`absolute left-0 top-3 text-maroon-dark/40 uppercase tracking-[0.2em] text-[10px] font-bold transition-all pointer-events-none ${formState.phone ? '-translate-y-7 text-gold' : 'peer-focus:-translate-y-7 peer-focus:text-gold'}`}>
                    Phone Number
                  </label>
                </div>

                <div className="relative group">
                  <select 
                    className="w-full bg-transparent border-b border-maroon-dark/10 py-3 focus:border-gold outline-none transition-all peer appearance-none text-maroon-dark font-light"
                    value={formState.eventType}
                    onChange={(e) => setFormState({...formState, eventType: e.target.value})}
                  >
                    <option value="Wedding">Wedding Celebration</option>
                    <option value="Destination">Destination Ceremony</option>
                    <option value="Private">High-End Private Event</option>
                    <option value="Corporate">Corporate Gala</option>
                  </select>
                  <label className="absolute left-0 -translate-y-7 text-gold uppercase tracking-[0.2em] text-[10px] font-bold transition-all pointer-events-none">
                    Service Required
                  </label>
                </div>
              </div>

              <div className="relative group">
                <textarea 
                  rows={4}
                  className="w-full bg-transparent border-b border-maroon-dark/10 py-3 focus:border-gold outline-none transition-all peer text-maroon-dark font-light"
                  value={formState.message}
                  onChange={(e) => setFormState({...formState, message: e.target.value})}
                />
                <label className={`absolute left-0 top-3 text-maroon-dark/40 uppercase tracking-[0.2em] text-[10px] font-bold transition-all pointer-events-none ${formState.message ? '-translate-y-7 text-gold' : 'peer-focus:-translate-y-7 peer-focus:text-gold'}`}>
                  Tell us about your dream vision
                </label>
              </div>

              <button className="w-full py-6 bg-maroon-dark text-ivory rounded-full tracking-[0.4em] uppercase text-[11px] font-bold hover:bg-gold transition-all duration-700 shadow-2xl group flex items-center justify-center space-x-4">
                <span>Request Consultation</span>
                <span className="transition-transform duration-500 group-hover:translate-x-3 text-lg">→</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
