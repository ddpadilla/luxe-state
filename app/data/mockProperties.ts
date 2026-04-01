export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  priceType: 'sale' | 'rent';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  badge?: string;
  featured?: boolean;
}

export const featuredProperties: Property[] = [
  {
    id: '1',
    title: 'The Glass Pavilion',
    location: 'Beverly Hills, California',
    price: 5250000,
    priceType: 'sale',
    beds: 5,
    baths: 4.5,
    sqft: 4200,
    image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=800&q=80',
    badge: 'Exclusive',
    featured: true,
  },
  {
    id: '2',
    title: 'Azure Heights Penthouse',
    location: 'Downtown, Vancouver',
    price: 3800000,
    priceType: 'sale',
    beds: 3,
    baths: 3,
    sqft: 2100,
    image: 'https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?w=800&q=80',
    badge: 'New Arrival',
    featured: true,
  },
];

export const nearbyProperties: Property[] = [
  {
    id: '3',
    title: 'Modern Family Home',
    location: '123 Pine St, Seattle',
    price: 850000,
    priceType: 'sale',
    beds: 3,
    baths: 2,
    sqft: 120,
    image: 'https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=600&q=80',
  },
  {
    id: '4',
    title: 'Urban Loft',
    location: '456 Elm Ave, Portland',
    price: 3200,
    priceType: 'rent',
    beds: 1,
    baths: 1,
    sqft: 85,
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=600&q=80',
  },
  {
    id: '5',
    title: 'Highland Retreat',
    location: '789 Mountain Rd, Bend',
    price: 620000,
    priceType: 'sale',
    beds: 2,
    baths: 2,
    sqft: 98,
    image: 'https://images.unsplash.com/photo-1518780664697-55e3ad937233?w=600&q=80',
  },
  {
    id: '6',
    title: 'Sea View Penthouse',
    location: '321 Ocean Dr, Miami',
    price: 4500,
    priceType: 'rent',
    beds: 3,
    baths: 3,
    sqft: 180,
    image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=600&q=80',
  },
  {
    id: '7',
    title: 'Central Studio',
    location: '555 Main St, Chicago',
    price: 550000,
    priceType: 'sale',
    beds: 1,
    baths: 1,
    sqft: 50,
    image: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=600&q=80',
  },
  {
    id: '8',
    title: 'Garden Villa',
    location: '999 Oak Ln, Austin',
    price: 2800,
    priceType: 'rent',
    beds: 2,
    baths: 2,
    sqft: 110,
    image: 'https://images.unsplash.com/photo-1600047509807-ba8f99d2cdde?w=600&q=80',
  },
];

export const categories = [
  { id: 'all', label: 'All', active: true },
  { id: 'house', label: 'House', active: false },
  { id: 'apartment', label: 'Apartment', active: false },
  { id: 'villa', label: 'Villa', active: false },
  { id: 'penthouse', label: 'Penthouse', active: false },
];
