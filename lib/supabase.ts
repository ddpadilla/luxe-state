import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!;

export const supabase = createClient(supabaseUrl, supabaseKey);

export interface Property {
  id: string;
  title: string;
  location: string;
  price: number;
  price_type: 'sale' | 'rent';
  beds: number;
  baths: number;
  sqft: number;
  image: string;
  badge: string | null;
  featured: boolean;
  created_at: string;
}
