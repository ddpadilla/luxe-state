'use client';

import { Heart, MapPin, BedDouble, Bath, Maximize } from 'lucide-react';
import type { Property } from '../data/mockProperties';

interface FeaturedCardProps {
  property: Property;
}

export default function FeaturedCard({ property }: FeaturedCardProps) {
  const formatPrice = (price: number, type: 'sale' | 'rent') => {
    if (type === 'rent') {
      return `$${price.toLocaleString()}<span class="text-sm font-normal text-nordic-muted">/mo</span>`;
    }
    return `$${(price / 1000000).toFixed(2)}M`;
  };

  return (
    <div className="group relative rounded-xl overflow-hidden shadow-soft bg-white cursor-pointer">
      {/* Image Container */}
      <div className="aspect-[4/3] w-full overflow-hidden relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Badge */}
        {property.badge && (
          <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold uppercase tracking-wider text-nordic-dark">
            {property.badge}
          </div>
        )}
        
        {/* Favorite Button */}
        <button className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 backdrop-blur-sm flex items-center justify-center text-nordic-dark hover:bg-mosque hover:text-white transition-all">
          <Heart className="w-5 h-5" />
        </button>
        
        {/* Gradient Overlay */}
        <div className="absolute bottom-0 inset-x-0 h-1/2 bg-gradient-to-t from-black/60 to-transparent opacity-60" />
      </div>

      {/* Content */}
      <div className="p-6 relative">
        <div className="flex justify-between items-start mb-2">
          <div>
            <h3 className="text-xl font-medium text-nordic-dark group-hover:text-mosque transition-colors">
              {property.title}
            </h3>
            <p className="text-nordic-muted text-sm flex items-center gap-1 mt-1">
              <MapPin className="w-4 h-4" /> {property.location}
            </p>
          </div>
          <span
            className="text-xl font-semibold text-mosque"
            dangerouslySetInnerHTML={{
              __html: formatPrice(property.price, property.priceType),
            }}
          />
        </div>
        
        {/* Property Features */}
        <div className="flex items-center gap-6 mt-6 pt-6 border-t border-nordic-dark/5">
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <BedDouble className="w-5 h-5" /> {property.beds} Beds
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <Bath className="w-5 h-5" /> {property.baths} Baths
          </div>
          <div className="flex items-center gap-2 text-nordic-muted text-sm">
            <Maximize className="w-5 h-5" /> {property.sqft.toLocaleString()} m²
          </div>
        </div>
      </div>
    </div>
  );
}
