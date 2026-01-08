import React, { useEffect, useState } from 'react';
import { Hero } from './components/Hero';
import { InfoCard } from './components/StrategyCard'; // Renamed export but kept file for simplicity
import { TruckTracker, DigitalMenu, CateringForm } from './components/features/FeatureDemos';
import { Reviews } from './components/features/RoiCalculator'; // Renamed export
import { PHILOSOPHY_POINTS } from './constants';
import { Menu, X, Instagram, Facebook, MapPin, Phone } from 'lucide-react';

const App: React.FC = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="min-h-screen font-sans selection:bg-brand-gold selection:text-black">
      
      {/* Navigation */}
      <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'bg-brand-black/95 backdrop-blur-md py-4 shadow-lg border-b border-white/5' : 'bg-gradient-to-b from-black/80 to-transparent py-6'}`}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="text-3xl font-display font-bold text-white tracking-tighter cursor-pointer" onClick={() => window.scrollTo(0,0)}>
            SMASH IT <span className="text-brand-gold">.</span>
          </div>
          
          <div className="hidden md:flex gap-8 text-sm font-bold uppercase tracking-widest text-white/90">
            <a href="#locations" className="hover:text-brand-gold transition-colors">Locations</a>
            <a href="#menu" className="hover:text-brand-gold transition-colors">Menu</a>
            <a href="#about" className="hover:text-brand-gold transition-colors">Quality</a>
            <a href="#catering" className="hover:text-brand-gold transition-colors">Catering</a>
          </div>

          <button className="hidden md:block px-6 py-2 bg-brand-gold text-black font-bold uppercase text-xs hover:bg-white hover:text-black transition-colors rounded-sm shadow-[0_0_15px_rgba(251,191,36,0.2)]">
            Order Online
          </button>

          <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
            {mobileMenuOpen ? <X /> : <Menu />}
          </button>
        </div>
        
        {/* Mobile Menu */}
        {mobileMenuOpen && (
          <div className="absolute top-full left-0 w-full bg-brand-black/95 backdrop-blur-xl border-b border-white/10 p-6 flex flex-col gap-6 text-center animate-fade-in md:hidden">
            <a href="#locations" onClick={() => setMobileMenuOpen(false)} className="text-white font-display uppercase text-xl">Locations</a>
            <a href="#menu" onClick={() => setMobileMenuOpen(false)} className="text-white font-display uppercase text-xl">Menu</a>
            <a href="#catering" onClick={() => setMobileMenuOpen(false)} className="text-white font-display uppercase text-xl">Catering</a>
          </div>
        )}
      </nav>

      {/* Hero */}
      <section id="hero">
        <Hero />
      </section>

      {/* LOCATIONS SECTION */}
      <section id="locations" className="py-24 bg-brand-black px-6 border-b border-white/5">
        <div className="container mx-auto">
          <div className="mb-12 text-center max-w-3xl mx-auto">
            <h2 className="text-brand-gold font-display font-bold text-sm uppercase tracking-[0.3em] mb-4">Find Us</h2>
            <h3 className="text-4xl md:text-6xl text-white font-display font-bold">Truck Radar</h3>
          </div>
          <TruckTracker />
        </div>
      </section>

      {/* MENU SECTION */}
      <section id="menu" className="py-24 bg-[#121212] relative">
         <div className="absolute top-0 left-0 w-[300px] h-[300px] bg-brand-orange/10 rounded-full blur-[100px] pointer-events-none"></div>
        <div className="container mx-auto px-6 relative z-10">
          <div className="mb-16 text-center">
             <h2 className="text-brand-gold font-display font-bold text-sm uppercase tracking-[0.3em] mb-4">Taste the Hype</h2>
             <h3 className="text-4xl md:text-6xl text-white font-display font-bold">Our Menu</h3>
          </div>
          <DigitalMenu />
        </div>
      </section>

      {/* PHILOSOPHY / ABOUT SECTION */}
      <section id="about" className="py-24 bg-brand-black px-6">
        <div className="container mx-auto">
          <div className="grid md:grid-cols-2 gap-16 items-center mb-16">
            <div>
               <h2 className="text-brand-gold font-display font-bold text-sm uppercase tracking-[0.3em] mb-4">The Philosophy</h2>
               <h3 className="text-4xl md:text-5xl text-white font-display font-bold mb-6 leading-tight">We Don't Just Grill.<br/> We <span className="text-brand-orange">Smash</span>.</h3>
               <p className="text-gray-400 leading-relaxed text-lg mb-6">
                 Ein echter Smash Burger ist Physik. Wenn das Fleisch auf die 300 Grad heiße Plancha trifft, passiert Magie. 
                 Kein Schnickschnack, nur beste Zutaten und die perfekte Technik.
               </p>
               <div className="grid grid-cols-3 gap-4 border-t border-white/10 pt-6">
                 <div>
                    <span className="block text-3xl font-display font-bold text-white">100%</span>
                    <span className="text-xs text-gray-500 uppercase">Fresh Beef</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-display font-bold text-white">300°C</span>
                    <span className="text-xs text-gray-500 uppercase">Searing Heat</span>
                 </div>
                 <div>
                    <span className="block text-3xl font-display font-bold text-white">24/7</span>
                    <span className="text-xs text-gray-500 uppercase">Obsession</span>
                 </div>
               </div>
            </div>
            <div className="grid gap-4">
              {PHILOSOPHY_POINTS.map((point, idx) => (
                // @ts-ignore - Icon string mapping handled inside component
                <InfoCard key={idx} {...point} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* REVIEWS SECTION */}
      <section className="py-20 bg-brand-dark border-y border-white/5">
         <div className="container mx-auto px-6">
            <h2 className="text-center text-white font-display font-bold text-3xl mb-12">Street Credibility</h2>
            <Reviews />
         </div>
      </section>

      {/* CATERING SECTION */}
      <section id="catering" className="py-24 bg-[url('https://images.unsplash.com/photo-1470225620780-dba8ba36b745?q=80&w=2000&auto=format&fit=crop')] bg-cover bg-fixed relative">
        <div className="absolute inset-0 bg-black/80"></div>
        <div className="container mx-auto px-6 relative z-10">
          <CateringForm />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#050505] py-16 border-t border-white/5 px-6">
        <div className="container mx-auto">
            <div className="grid md:grid-cols-4 gap-12 mb-12">
                <div className="col-span-2">
                     <div className="text-3xl font-display font-bold text-white tracking-tighter mb-6">
                        SMASH IT <span className="text-brand-gold">.</span>
                    </div>
                    <p className="text-gray-500 max-w-sm">
                        Der ultimative Burger Experience in Stuttgart & Heidelberg. 
                        Folge dem Truck oder bestelle online.
                    </p>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase mb-4">Links</h4>
                    <ul className="space-y-2 text-gray-500 text-sm">
                        <li><a href="#" className="hover:text-brand-gold">Impressum</a></li>
                        <li><a href="#" className="hover:text-brand-gold">Datenschutz</a></li>
                        <li><a href="#" className="hover:text-brand-gold">Allergene</a></li>
                        <li><a href="#" className="hover:text-brand-gold">Jobs</a></li>
                    </ul>
                </div>
                <div>
                    <h4 className="text-white font-bold uppercase mb-4">Connect</h4>
                    <div className="flex gap-4 mb-4">
                        <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Instagram /></a>
                        <a href="#" className="text-gray-400 hover:text-brand-gold transition-colors"><Facebook /></a>
                    </div>
                    <div className="flex items-center gap-2 text-gray-500 text-sm">
                        <Phone size={14} /> +49 711 123 456 78
                    </div>
                </div>
            </div>
            <div className="border-t border-white/5 pt-8 text-center text-gray-600 text-xs uppercase tracking-widest">
                © 2024 Smash It Burgers GmbH. All Rights Reserved.
            </div>
        </div>
      </footer>
    </div>
  );
};

export default App;