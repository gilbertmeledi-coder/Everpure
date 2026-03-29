export interface Product {
  id: string;
  name: string;
  category: 'Residential' | 'Commercial' | 'Industrial';
  description: string;
  specs: {
    capacity: string;
    flowRate: string;
    micronRating: string;
  };
  image: string;
}

export interface Industry {
  id: string;
  name: string;
  description: string;
  icon: string;
}

export type Page = 'home' | 'commercial' | 'residential' | 'technology' | 'find-filter' | 'product-detail' | 'trust-center';
