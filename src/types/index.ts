export interface Product {
  id: string;
  name: string;
  slug: string;
  description: string;
  categoryId: string;
  basePrice: number;
  mrpPrice?: number;
  isVerified: boolean;
  educationTitle?: string;
  educationContent?: string;
  sourceTransparency?: string;
  imageUrl?: string;
  ratings: number;
  reviewsCount: number;
  variants: ProductVariant[];
}

export interface ProductVariant {
  id: string;
  productId: string;
  name: string;
  price: number;
  stockCount: number;
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  description?: string;
  products: Product[];
}

export interface CartItem {
  id: string; // unique cart item id (usually variantId)
  product: Product;
  variant: ProductVariant;
  quantity: number;
}
