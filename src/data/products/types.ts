export type ProductCategory = 'umbrellas' | 'tarpaulins' | 'raincoats' | 'bagCovers';

export interface Product {
  id: string;
  name: string;
  category: ProductCategory;
  price: string;
  discounted_price: string;
  discount: string;
  brand?: string;
  color?: string;
  image_url: string;
}
