export interface Product {
  id: string;
  name: string;
  category: "printed" | "embroidered" | "cotton" | "silk" | "festive";
  price: number;
  originalPrice?: number;
  colors: string[];
  colorNames: string[];
  sizes: string[];
  images: string[];
  description: string;
  fabric: string;
  isNew: boolean;
  isSale: boolean;
  rating: number;
  reviewCount: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedSize: string;
  selectedColor: string;
}

export interface Filters {
  category: string[];
  priceRange: [number, number] | null;
  colors: string[];
}
