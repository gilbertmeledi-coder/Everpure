import { Product, Industry } from './types';

export const PRODUCTS: Product[] = [
  {
    id: 'claris-ultra',
    name: 'Everpure Claris Ultra',
    category: 'Commercial',
    description: 'The world’s first filter system that effectively combines mineral reduction and corrosion protection.',
    specs: {
      capacity: '2,500 - 20,000 Liters',
      flowRate: '2.0 - 4.0 LPM',
      micronRating: '0.5 Micron'
    },
    image: 'https://picsum.photos/seed/filter1/600/800'
  }
];

export const INDUSTRIES: Industry[] = [
  {
    id: 'foodservice',
    name: 'Foodservice',
    description: 'Perfect water for coffee, ice, and steam applications.',
    icon: 'Coffee'
  },
  {
    id: 'residential',
    name: 'Residential',
    description: 'Clinical-grade filtration for your home and family.',
    icon: 'Home'
  },
  {
    id: 'industrial',
    name: 'Industrial',
    description: 'High-capacity solutions for hospitals and data centers.',
    icon: 'Factory'
  }
];

export const TRUST_PARTNERS = [
  'Starbucks', 'McDonald\'s', 'Coca-Cola', 'Hilton', 'Marriott'
];
