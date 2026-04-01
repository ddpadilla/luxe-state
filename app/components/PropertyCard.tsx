'use client';

import { Heart, BedDouble, Bath, Maximize } from 'lucide-react';
import type { Property } from '../data/mockProperties';

interface PropertyCardProps {
  property: Property;
}

export default function PropertyCard({ property }: PropertyCardProps) {
  const formatPrice = (price: number, type: 'sale' | 'rent') => {
    if (type === 'rent') {
      return `$${price.toLocaleString()}<span class="text-sm font-normal text-nordic-muted">/mo</span>`;
    }
    return `$${price.toLocaleString()}`;
  };

  return (
    <article className="bg-white rounded-xl overflow-hidden shadow-card hover:shadow-soft transition-all duration-300 group cursor-pointer h-full flex flex-col">
      {/* Image Container */}
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
        />
        
        {/* Favorite Button */}
        <button className="absolute top-3 right-3 p-2 bg-white/90 rounded-full hover:bg-mosque hover:text-white transition-colors text-nordic-dark">
          <Heart className="w-5 h-5" />
        </button>
        
        {/* Status Badge */}
        <div
          className={`absolute bottom-3 left-3 text-white text-xs font-bold px-2 py-1 rounded ${
            property.priceType === 'rent' ? 'bg-mosque/90' : 'bg-nordic-dark/90'
          }`}
        >
          FOR {property.priceType === 'rent' ? 'RENT' : 'SALE'}
        </div>
      </div>

      {/* Content */}
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-baseline mb-2">
          <h3
            className="font-bold text-lg text-nordic-dark"
            dangerouslySetInnerHTML={{
              __html: formatPrice(property.price, property.priceType),
            }}
          />
        </div>
        <h4 className="text-nordic-dark font-medium truncate mb-1">{property.title}</h4>
        <p className="text-nordic-muted text-xs mb-4">{property.location}</p>
        
        {/* Property Features */}
        <div className="mt-auto flex items-center justify-between pt-3 border-t border-gray-100">
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <BedDouble className="w-4 h-4 text-mosque/80" /> {property.beds}
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <Bath className="w-4 h-4 text-mosque/80" /> {property.baths}
          </div>
          <div className="flex items-center gap-1 text-nordic-muted text-xs">
            <Maximize className="w-4 h-4 text-mosque/80" /> {property.sqft}m²
          </div>
        </div>
      </div>
    </article>
  );
}
