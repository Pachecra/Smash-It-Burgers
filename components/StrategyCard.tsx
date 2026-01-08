import React from 'react';
import { Flame,  Utensils, ChefHat } from 'lucide-react';

interface InfoCardProps {
  title: string;
  description: string;
  icon: 'fire' | 'meat' | 'chef';
}

export const InfoCard: React.FC<InfoCardProps> = ({ title, description, icon }) => {
  const getIcon = () => {
    switch (icon) {
      case 'fire': return <Flame className="text-brand-orange w-8 h-8" />;
      case 'meat': return <Utensils className="text-brand-red w-8 h-8" />;
      case 'chef': return <ChefHat className="text-brand-gold w-8 h-8" />;
      default: return <Flame />;
    }
  };

  return (
    <div className="bg-brand-dark p-8 rounded-xl border border-white/5 hover:border-brand-gold/30 transition-all duration-300 group hover:-translate-y-2">
      <div className="bg-white/5 w-16 h-16 rounded-full flex items-center justify-center mb-6 group-hover:bg-brand-gold/20 transition-colors">
        {getIcon()}
      </div>
      
      <h3 className="text-xl font-display font-bold text-white uppercase tracking-wide mb-4 group-hover:text-brand-gold transition-colors">{title}</h3>
      <p className="text-gray-400 text-sm leading-relaxed">{description}</p>
    </div>
  );
};