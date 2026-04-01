'use server';

import { supabase, Property } from '@/lib/supabase';

const PAGE_SIZE = 8;

export interface PropertiesResponse {
  data: Property[];
  count: number;
  hasMore: boolean;
}

export async function getProperties(
  page: number = 1,
  priceType?: 'sale' | 'rent' | 'all'
): Promise<PropertiesResponse> {
  const from = (page - 1) * PAGE_SIZE;
  const to = from + PAGE_SIZE - 1;

  let query = supabase
    .from('properties')
    .select('*', { count: 'exact' })
    .eq('featured', false)
    .order('created_at', { ascending: false })
    .range(from, to);

  if (priceType && priceType !== 'all') {
    query = query.eq('price_type', priceType);
  }

  const { data, error, count } = await query;

  if (error) {
    console.error('Error fetching properties:', error);
    return { data: [], count: 0, hasMore: false };
  }

  const totalCount = count || 0;
  const hasMore = from + (data?.length || 0) < totalCount;

  return {
    data: data || [],
    count: totalCount,
    hasMore,
  };
}

export async function getFeaturedProperties(): Promise<Property[]> {
  const { data, error } = await supabase
    .from('properties')
    .select('*')
    .eq('featured', true)
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching featured properties:', error);
    return [];
  }

  return data || [];
}
