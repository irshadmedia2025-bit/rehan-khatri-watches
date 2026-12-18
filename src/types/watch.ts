export interface Watch {
  id: string;
  name: string;
  brand: string;
  price: number; // in PKR
  originalPrice?: number; // optional comparison price in PKR
  image: string;
  referenceNumber: string;
  caseMaterial: string;
  dialColor: string;
  movement: string;
  condition: 'Brand New / Unworn' | 'Pre-Owned Mint' | 'Collector Grade';
  isSold: boolean;
  isFeatured?: boolean;
  description: string;
  caseDiameter?: string;
  boxAndPapers?: boolean;
  year?: string;
  createdAt: string;
}

export interface StoreSettings {
  whatsappNumber: string; // e.g. "923002842841" without + or dashes for wa.me
  whatsappDisplay: string; // e.g. "+92 300 2842841"
  shopName: string;
  tagline: string;
  city: string;
  address: string;
  openingHours: string;
  instagram: string;
  currency: string;
}
