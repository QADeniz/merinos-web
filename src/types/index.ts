export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  images: string[];
  width: number | null;
  length: number | null;
  material: string | null;
  category: string;
  origin: string | null;
  in_stock: boolean;
  featured: boolean;
  created_at: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface CheckoutFormData {
  ime: string;
  prezime: string;
  adresa: string;
  grad: string;
  telefon: string;
  postanski_broj: string;
  email: string;
}

export interface Review {
  id: string;
  author_name: string;
  city: string;
  text: string;
  rating: number;
  source: 'google' | 'manual';
  created_at: string;
}
