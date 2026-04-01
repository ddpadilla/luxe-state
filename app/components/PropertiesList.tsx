'use client';

import { useState } from 'react';
import PropertyCard from './PropertyCard';
import { getProperties, PropertiesResponse } from '../actions/properties';
import type { Property } from '@/lib/supabase';

interface PropertiesListProps {
  initialData: PropertiesResponse;
  priceType?: 'sale' | 'rent' | 'all';
}

export default function PropertiesList({ initialData, priceType }: PropertiesListProps) {
  const [properties, setProperties] = useState<Property[]>(initialData.data);
  const [page, setPage] = useState(1);
  const [hasMore, setHasMore] = useState(initialData.hasMore);
  const [isLoading, setIsLoading] = useState(false);

  const loadMore = async () => {
    if (isLoading || !hasMore) return;

    setIsLoading(true);
    const nextPage = page + 1;

    try {
      const result = await getProperties(nextPage, priceType);
      setProperties((prev) => [...prev, ...result.data]);
      setPage(nextPage);
      setHasMore(result.hasMore);
    } catch (error) {
      console.error('Error loading more properties:', error);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {properties.map((property) => (
          <PropertyCard key={property.id} property={{
            id: property.id,
            title: property.title,
            location: property.location,
            price: property.price,
            priceType: property.price_type,
            beds: property.beds,
            baths: property.baths,
            sqft: property.sqft,
            image: property.image,
            badge: property.badge || undefined,
            featured: property.featured,
          }} />
        ))}
      </div>

      {hasMore && (
        <div className="mt-12 text-center">
          <button
            onClick={loadMore}
            disabled={isLoading}
            className="px-8 py-3 bg-white border border-nordic-dark/10 hover:border-mosque hover:text-mosque text-nordic-dark font-medium rounded-lg transition-all hover:shadow-md disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isLoading ? 'Loading...' : 'Load more properties'}
          </button>
        </div>
      )}
    </>
  );
}
