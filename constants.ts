import { MenuItem, TruckLocation } from './types';

export const DEMO_MENU: MenuItem[] = [
  {
    id: '1',
    name: 'The O.G. Smash',
    description: '100% Rindfleisch (lokal bezogen), American Cheese, Homemade Pickles, Secret Smash Sauce, Butter Brioche Bun.',
    price: 9.50,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?q=80&w=800&auto=format&fit=crop',
    popular: true
  },
  {
    id: '2',
    name: 'Truffle & Onion',
    description: 'Double Smashed Patty, weißer irischer Cheddar, Trüffel-Mayo, karamellisierte Balsamico-Zwiebeln.',
    price: 11.00,
    category: 'burger',
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Chili Cheese Fries',
    description: 'Skin-on Fries, doppelt frittiert, übergossen mit warmer Cheddar-Sauce und Jalapeños.',
    price: 5.50,
    category: 'sides',
    image: 'https://www.730sagestreet.com/wp-content/uploads/2022/11/chili-cheese-fries-Featured-Image-1.jpg'
  }
];

export const TRUCK_LOCATIONS: TruckLocation[] = [
  {
    id: 't1',
    name: 'Truck Stuttgart',
    status: 'open',
    nextStop: 'Marienplatz',
    coordinates: { lat: 48.7644, lng: 9.1666 }, // Marienplatz Coords
    hours: 'Heute: 11:30 - 21:00'
  },
  {
    id: 't2',
    name: 'Truck Heidelberg',
    status: 'moving',
    nextStop: 'Uniplatz (ab 17:00)',
    coordinates: { lat: 49.4106, lng: 8.7064 }, // Uniplatz Coords
    hours: 'Heute: 17:00 - 22:00'
  }
];

export const PHILOSOPHY_POINTS = [
  {
    title: "The Maillard Effect",
    description: "Wir smashen das Fleisch so fest auf die heiße Platte, dass eine durchgehende Kruste entsteht. Maximale Röstaromen, saftiger Kern.",
    icon: "fire"
  },
  {
    title: "Fresh Minced Daily",
    description: "Kein TK-Fleisch. Niemals. Wir wolfen unser Fleisch täglich frisch. Mischverhältnis und Fettgehalt sind unser Geheimnis.",
    icon: "meat"
  },
  {
    title: "Homemade Everything",
    description: "Von den Buns, die wir nach eigenem Rezept backen lassen, bis zu den Pickles und Saucen. Handwerk statt Fertigware.",
    icon: "chef"
  }
];