import React from 'react';
import { Star } from 'lucide-react';

export const Reviews: React.FC = () => {
  const reviews = [
    { name: "Lisa M.", text: "Der beste Burger in Stuttgart, ohne Diskussion. Die Kruste ist insane!", rating: 5, location: "Stuttgart" },
    { name: "Dennis K.", text: "Endlich echte Smash Burger wie in den USA. Die Buns sind super soft.", rating: 5, location: "Heidelberg" },
    { name: "Sarah B.", text: "Habe sie für unsere Firmenfeier gebucht. Der Truck war das Highlight!", rating: 5, location: "Corporate Event" },
  ];

  return (
    <div className="grid md:grid-cols-3 gap-6">
      {reviews.map((r, i) => (
        <div key={i} className="bg-white/5 p-6 rounded-xl border border-white/5 relative">
          <div className="flex gap-1 mb-4 text-brand-gold">
            {[...Array(r.rating)].map((_, i) => <Star key={i} size={16} fill="currentColor" />)}
          </div>
          <p className="text-gray-300 italic mb-4">"{r.text}"</p>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 bg-brand-dark rounded-full flex items-center justify-center font-bold text-gray-500 text-xs">
              {r.name.charAt(0)}
            </div>
            <div>
              <p className="text-white font-bold text-sm">{r.name}</p>
              <p className="text-xs text-gray-500">{r.location}</p>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
};