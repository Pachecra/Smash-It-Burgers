export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
  category: 'burger' | 'sides' | 'drinks';
  popular?: boolean;
}

export interface TruckLocation {
  id: string;
  name: string;
  status: 'open' | 'closed' | 'moving';
  nextStop: string;
  coordinates: { lat: number; lng: number }; // Mock coordinates
  hours: string;
}

export interface RoiData {
  monthlyRevenue: number;
  deliveryCommission: number; // Percentage 0-100
  avgOrderValue: number;
}

export enum Section {
  HERO = 'hero',
  STRATEGY = 'strategy',
  DESIGN = 'design',
  FEATURES = 'features',
  ROI = 'roi',
  TECH = 'tech'
}