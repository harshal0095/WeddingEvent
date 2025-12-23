
import React, { useEffect, useState, Suspense } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import Testimonials from './components/Testimonials';
import Contact from './components/Contact';
import Footer from './components/Footer';
import ThreeBackground from './components/ThreeBackground';
import Preloader from './components/Preloader';
import ServicesPage from './components/ServicesPage';
import GalleryPage from './components/GalleryPage';
import AboutPage from './components/AboutPage';
import ContactPage from './components/ContactPage';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const App: React.FC = () => {
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState('home');

  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2500);
    return () => clearTimeout(timer);
  }, []);

  // Handle navigation and scroll to top on page change
  const navigate = (page: string) => {
    setLoading(true);
    setTimeout(() => {
      setCurrentPage(page);
      window.scrollTo(0, 0);
      setLoading(false);
    }, 800);
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'services':
        return <ServicesPage />;
      case 'gallery':
        return <GalleryPage />;
      case 'about':
        return <AboutPage />;
      case 'contact':
        return <ContactPage />;
      default:
        return (
          <>
            <section id="home"><Hero /></section>
            <section id="services"><Services /></section>
            <section id="gallery"><Gallery /></section>
            <section id="about"><About /></section>
            <section id="testimonials"><Testimonials /></section>
            <section id="contact"><Contact /></section>
          </>
        );
    }
  };

  return (
    <div className="relative min-h-screen selection:bg-gold selection:text-white overflow-hidden bg-ivory">
      {loading && <Preloader />}
      
      {/* Immersive Cinematic Background - Persists across all pages */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <ThreeBackground />
      </div>

      <div className="relative z-10">
        <Navbar onNavigate={navigate} currentPage={currentPage} />
        
        <main className="transition-opacity duration-500">
          {renderPage()}
        </main>

        <Footer onNavigate={navigate} />
      </div>
    </div>
  );
};

export default App;
