import React from 'react';
import { MapPin, ShoppingBag, ChevronDown } from 'lucide-react';

export const Hero: React.FC = () => {
  return (
    <div className="relative h-screen w-full overflow-hidden flex items-center justify-center">
      {/* Background with Overlay */}
      <div className="absolute inset-0 z-0">
        <img 
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=2400&auto=format&fit=crop" 
          alt="Juicy Smash Burger" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-brand-black via-brand-black/60 to-transparent"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-5xl mx-auto animate-slide-up">
        <div className="flex items-center justify-center gap-2 mb-6">
            <span className="h-[1px] w-12 bg-brand-gold"></span>
            <span className="text-brand-gold font-display font-bold uppercase tracking-[0.2em] text-sm">Est. 2021 • Stuttgart & Heidelberg</span>
            <span className="h-[1px] w-12 bg-brand-gold"></span>
        </div>
        
        <h1 className="text-6xl md:text-8xl lg:text-9xl font-display font-bold text-white mb-2 leading-none tracking-tighter text-glow">
          SMASH IT
        </h1>
        <p className="text-2xl md:text-5xl font-display font-bold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-orange mb-8 uppercase italic transform -skew-x-12 leading-tight">
          MAXIMUM CRUNCH, ZERO BULLSHIT.
        </p>
        
        <p className="text-gray-200 text-lg md:text-xl font-light mb-10 max-w-2xl mx-auto leading-relaxed shadow-black drop-shadow-md">
          Fresh Minced Meat. Homemade Buns. Crispy Edges. <br/>
          Dein Streetfood Erlebnis der nächsten Generation.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
          <button onClick={() => document.getElementById('menu')?.scrollIntoView()} className="w-full sm:w-auto px-8 py-4 bg-brand-gold text-black font-bold font-display uppercase tracking-wider hover:bg-white transition-colors flex items-center justify-center gap-2 rounded-sm shadow-[0_0_20px_rgba(251,191,36,0.4)]">
            <ShoppingBag size={20} /> Jetzt Bestellen
          </button>
          <button onClick={() => document.getElementById('locations')?.scrollIntoView()} className="w-full sm:w-auto px-8 py-4 bg-brand-black/50 backdrop-blur-md border border-white/30 text-white font-bold font-display uppercase tracking-wider hover:bg-white/10 transition-colors rounded-sm flex items-center justify-center gap-2">
            <MapPin size={20} /> Truck finden
          </button>
        </div>
      </div>

      <div className="absolute bottom-10 left-1/2 transform -translate-x-1/2 animate-bounce text-white/50 cursor-pointer" onClick={() => document.getElementById('locations')?.scrollIntoView()}>
        <ChevronDown size={32} />
      </div>
    </div>
  );
};