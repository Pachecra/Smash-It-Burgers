import React, { useState } from 'react';
import { MapPin, ShoppingBag, Clock, Plus, Star, Truck, Calendar, CheckCircle, Navigation, Trash2, ArrowRight, Loader2 } from 'lucide-react';
import { DEMO_MENU, TRUCK_LOCATIONS } from '../../constants';
import { MenuItem } from '../../types';

// --- LIVE TRUCK TRACKER ---
export const TruckTracker: React.FC = () => {
  const openMap = (lat: number, lng: number) => {
    window.open(`https://www.google.com/maps/search/?api=1&query=${lat},${lng}`, '_blank');
  };

  return (
    <div className="flex flex-col md:flex-row min-h-[500px] glass-panel rounded-2xl overflow-hidden border border-white/10">
        <div className="md:w-1/3 p-8 border-r border-white/10 bg-brand-dark/90 flex flex-col justify-center">
            <div className="flex items-center gap-3 mb-6">
                <span className="relative flex h-4 w-4">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-brand-green opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-4 w-4 bg-brand-green"></span>
                </span>
                <h3 className="text-2xl font-display font-bold text-white uppercase">Live Status</h3>
            </div>
            
            <div className="space-y-6">
            {TRUCK_LOCATIONS.map(truck => (
                <div key={truck.id} className="relative p-6 rounded-xl bg-white/5 border border-white/10 hover:border-brand-gold/50 transition-all group overflow-hidden">
                    <div className="absolute top-0 right-0 p-2 opacity-10 group-hover:opacity-20 transition-opacity">
                        <Truck size={64} />
                    </div>
                    <h4 className="font-bold text-xl text-white mb-1">{truck.name}</h4>
                    <div className="flex items-center gap-2 text-brand-gold font-bold text-sm uppercase tracking-wide mb-3">
                        <span className={`w-2 h-2 rounded-full ${truck.status === 'open' ? 'bg-brand-green' : 'bg-yellow-500'}`}></span>
                        {truck.status === 'open' ? 'Geöffnet' : 'Unterwegs'}
                    </div>
                    
                    <div className="space-y-2">
                        <div className="text-gray-300 flex items-start gap-3">
                            <MapPin size={18} className="text-gray-500 mt-1 shrink-0" /> 
                            <span>{truck.nextStop}</span>
                        </div>
                        <div className="text-gray-300 flex items-center gap-3">
                            <Clock size={18} className="text-gray-500 shrink-0" /> 
                            <span>{truck.hours}</span>
                        </div>
                    </div>
                    
                    <button 
                        onClick={() => openMap(truck.coordinates.lat, truck.coordinates.lng)}
                        className="mt-4 w-full py-2 bg-white/10 hover:bg-brand-gold hover:text-black rounded text-sm font-bold uppercase tracking-wider transition-colors flex items-center justify-center gap-2 cursor-pointer z-10 relative">
                        <Navigation size={14} /> Route
                    </button>
                </div>
            ))}
            </div>
        </div>
        <div className="md:w-2/3 bg-gray-800 relative bg-[url('https://picsum.photos/seed/map/1200/800')] bg-cover bg-center grayscale opacity-80 hover:grayscale-0 transition-all duration-700">
            <div className="absolute inset-0 bg-brand-black/20 pointer-events-none"></div>
             {/* Fake Map Markers */}
              <div 
                onClick={() => openMap(48.7758, 9.1829)}
                className="absolute top-1/3 left-1/2 transform -translate-x-1/2 -translate-y-1/2 group cursor-pointer transition-transform hover:scale-110">
                <div className="relative">
                  <div className="w-16 h-16 bg-brand-gold rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(251,191,36,0.6)] animate-bounce">
                    <Truck className="text-black w-8 h-8" />
                  </div>
                  <div className="absolute top-full mt-4 left-1/2 -translate-x-1/2 bg-black/90 backdrop-blur border border-white/20 px-4 py-2 rounded text-sm font-bold whitespace-nowrap text-white">
                    Truck #1 <br/> <span className="text-brand-green text-xs font-normal">Online</span>
                  </div>
                </div>
              </div>
        </div>
    </div>
  );
};

// --- DIGITAL MENU & CART ---
export const DigitalMenu: React.FC = () => {
    const [cart, setCart] = useState<MenuItem[]>([]);
    const [isCheckingOut, setIsCheckingOut] = useState(false);
    const [orderPlaced, setOrderPlaced] = useState(false);

    const addToCart = (item: MenuItem) => {
        setCart([...cart, item]);
    };

    const removeFromCart = (index: number) => {
        const newCart = [...cart];
        newCart.splice(index, 1);
        setCart(newCart);
    };

    const total = cart.reduce((sum, item) => sum + item.price, 0);

    const handleCheckout = () => {
        if(cart.length === 0) return;
        setIsCheckingOut(true);
        // Simulate API call
        setTimeout(() => {
            setIsCheckingOut(false);
            setOrderPlaced(true);
            setCart([]);
            // Reset after 5 seconds
            setTimeout(() => setOrderPlaced(false), 5000);
        }, 1500);
    };

    return (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-6">
                {DEMO_MENU.map(item => (
                  <div key={item.id} className="group flex flex-col h-full bg-brand-dark rounded-xl overflow-hidden border border-white/5 hover:border-brand-gold/50 transition-all duration-300 shadow-lg hover:shadow-brand-gold/10">
                    <div className="h-48 overflow-hidden relative">
                      <img src={item.image} alt={item.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                      {item.popular && (
                        <div className="absolute top-3 left-3 bg-brand-gold text-black text-xs font-bold px-3 py-1 rounded-sm uppercase tracking-wider shadow-md">
                           Bestseller
                        </div>
                      )}
                    </div>
                    <div className="p-6 flex flex-col flex-1">
                      <div className="flex justify-between items-start mb-3">
                        <h4 className="font-display font-bold text-white text-2xl uppercase">{item.name}</h4>
                        <span className="font-display font-bold text-brand-gold text-xl">{item.price.toFixed(2)}€</span>
                      </div>
                      <p className="text-gray-400 text-sm leading-relaxed mb-6 flex-1">{item.description}</p>
                      <button 
                        onClick={() => addToCart(item)}
                        className="w-full py-3 bg-white/5 hover:bg-brand-gold hover:text-black border border-white/10 hover:border-transparent rounded text-sm font-bold uppercase tracking-widest transition-colors flex items-center justify-center gap-2 group-hover:bg-white/10 cursor-pointer active:scale-95 duration-100">
                        <Plus size={16} /> Zum Warenkorb
                      </button>
                    </div>
                  </div>
                ))}
            </div>

            {/* Sticky Cart Promo */}
            <div className="lg:col-span-1">
                <div className="sticky top-24 bg-brand-dark/90 backdrop-blur border border-brand-gold/20 p-6 rounded-xl shadow-[0_0_50px_rgba(0,0,0,0.5)] transition-all">
                    
                    {!orderPlaced ? (
                        <>
                            <h3 className="text-xl font-display font-bold text-white mb-6 border-b border-white/10 pb-4 flex justify-between items-center">
                                Dein Order
                                <span className="bg-white/10 text-xs px-2 py-1 rounded-full text-gray-300">{cart.length}</span>
                            </h3>
                            
                            <div className="space-y-4 mb-8 max-h-[300px] overflow-y-auto pr-2 custom-scrollbar">
                                {cart.length === 0 ? (
                                    <div className="flex justify-between items-center text-gray-500 text-sm italic py-4">
                                        Wähle deinen Burger...
                                    </div>
                                ) : (
                                    cart.map((item, idx) => (
                                        <div key={idx} className="flex justify-between items-center animate-fade-in group">
                                            <div className="flex items-center gap-3">
                                                <div className="w-1 h-8 bg-brand-gold rounded-full"></div>
                                                <div>
                                                    <p className="text-white font-bold text-sm">{item.name}</p>
                                                    <p className="text-gray-500 text-xs">{item.price.toFixed(2)}€</p>
                                                </div>
                                            </div>
                                            <button onClick={() => removeFromCart(idx)} className="text-gray-600 hover:text-red-500 transition-colors">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    ))
                                )}
                            </div>

                            {cart.length > 0 && (
                                <div className="border-t border-white/10 pt-4 mb-6">
                                    <div className="flex justify-between items-center text-white font-bold text-lg">
                                        <span>Total</span>
                                        <span className="font-mono text-brand-gold">{total.toFixed(2)}€</span>
                                    </div>
                                </div>
                            )}

                            <div className="bg-brand-gold/10 p-4 rounded-lg border border-brand-gold/30 mb-6">
                                <div className="flex items-start gap-3">
                                    <Star className="text-brand-gold w-5 h-5 mt-0.5" fill="currentColor" />
                                    <div>
                                        <p className="text-white font-bold text-sm">Online Deal</p>
                                        <p className="text-xs text-gray-400 mt-1">Bestelle direkt hier und erhalte <span className="text-brand-gold">1 Gratis Drink</span> ab 15€ Bestellwert.</p>
                                    </div>
                                </div>
                            </div>

                            <button 
                                onClick={handleCheckout}
                                disabled={cart.length === 0 || isCheckingOut}
                                className={`w-full py-4 font-display font-bold text-lg uppercase tracking-wide transition-all flex items-center justify-center gap-2
                                    ${cart.length === 0 
                                        ? 'bg-gray-800 text-gray-500 cursor-not-allowed' 
                                        : 'bg-brand-gold text-black hover:bg-white cursor-pointer shadow-[0_0_20px_rgba(251,191,36,0.2)]'
                                    }`}>
                                {isCheckingOut ? <Loader2 className="animate-spin" /> : 'Zur Kasse'}
                            </button>
                        </>
                    ) : (
                        <div className="text-center py-12 animate-fade-in">
                            <div className="inline-flex p-4 rounded-full bg-green-500/20 text-green-500 mb-4">
                                <CheckCircle size={48} />
                            </div>
                            <h3 className="text-2xl font-display font-bold text-white mb-2">Order Success!</h3>
                            <p className="text-gray-400 text-sm mb-6">Deine Bestellung #4209 wird frisch zubereitet.</p>
                            <p className="text-brand-gold font-bold animate-pulse">Abholbereit in ca. 15 Min.</p>
                        </div>
                    )}
                    
                    <p className="text-center text-xs text-gray-600 mt-4 flex items-center justify-center gap-1">
                        <CheckCircle size={12} /> Powered by Smash It Direct
                    </p>
                </div>
            </div>
        </div>
    );
};

// --- CATERING FORM ---
export const CateringForm: React.FC = () => {
    const [isSubmitted, setIsSubmitted] = useState(false);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setIsSubmitted(true);
        // Reset view for demo after 6 seconds
        setTimeout(() => setIsSubmitted(false), 6000);
    };

    return (
        <div className="flex flex-col md:flex-row items-center gap-12 glass-panel p-8 md:p-12 rounded-3xl transition-all duration-500">
            <div className="md:w-1/2 text-left">
                <div className="inline-block p-3 rounded-full bg-brand-gold/20 text-brand-gold mb-6">
                    <Calendar size={32} />
                </div>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-white mb-6">Smash It for your Event.</h3>
                <p className="text-gray-300 text-lg leading-relaxed mb-8">
                    Hochzeiten, Firmenfeiern oder Festivals. Wir bringen den Truck und die Energie zu dir. 
                    <br/><br/>
                    <span className="text-brand-gold">✓</span> Live Cooking Experience<br/>
                    <span className="text-brand-gold">✓</span> Individuelles Menü<br/>
                    <span className="text-brand-gold">✓</span> Ab 50 Personen
                </p>
            </div>
            
            <div className="md:w-1/2 w-full bg-brand-black p-6 md:p-8 rounded-xl border border-white/10 relative overflow-hidden">
                {!isSubmitted ? (
                    <form className="space-y-4 animate-fade-in" onSubmit={handleSubmit}>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="text-xs uppercase text-gray-500 font-bold mb-1 block">Name</label>
                                <input required type="text" className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold outline-none transition-colors" placeholder="Max Mustermann" />
                            </div>
                            <div>
                                <label className="text-xs uppercase text-gray-500 font-bold mb-1 block">Datum</label>
                                <input required type="date" className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold outline-none transition-colors" />
                            </div>
                        </div>
                        <div>
                             <label className="text-xs uppercase text-gray-500 font-bold mb-1 block">Email</label>
                             <input required type="email" className="w-full bg-brand-dark border border-white/10 rounded p-3 text-white focus:border-brand-gold outline-none transition-colors" placeholder="hello@company.com" />
                        </div>
                        <div>
                            <label className="text-xs uppercase text-gray-500 font-bold mb-2 block">Gästeanzahl (ca.)</label>
                            <input type="range" className="w-full accent-brand-gold h-2 bg-brand-dark rounded-lg appearance-none cursor-pointer" min="20" max="200" defaultValue="50" />
                            <div className="flex justify-between text-xs text-gray-500 mt-2 font-mono">
                                <span>20</span>
                                <span>50</span>
                                <span>100</span>
                                <span>200+</span>
                            </div>
                        </div>
                        <button type="submit" className="w-full py-4 bg-brand-gold text-black font-bold font-display uppercase tracking-wider hover:bg-white transition-colors mt-4 flex justify-center items-center gap-2 group">
                            Angebot Anfordern <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform"/>
                        </button>
                    </form>
                ) : (
                    <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8 bg-brand-black animate-fade-in z-10">
                        <div className="w-20 h-20 bg-brand-green/20 rounded-full flex items-center justify-center text-brand-green mb-6 animate-pulse-slow">
                            <CheckCircle size={40} />
                        </div>
                        <h4 className="text-2xl font-display font-bold text-white mb-2">Anfrage Gesendet!</h4>
                        <p className="text-gray-400">Wir haben deine Daten erhalten und melden uns innerhalb von 24 Stunden bei dir.</p>
                        <button onClick={() => setIsSubmitted(false)} className="mt-8 text-sm text-brand-gold hover:text-white underline underline-offset-4">
                            Neue Anfrage stellen
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};