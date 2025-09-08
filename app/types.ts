export interface Product {
  _id: string;
  title: string;
  description: string;
  price: number;
  image: string;
  category: string;
  subcategory: string;
  brand: string;
  rating?: {
    rate: number;
    count: number;
  };
  reviews?: Array<{
    user: string;
    rating: number;
    comment: string;
    date: string;
  }>;
}

export interface Subcategory {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  parentId: string;
}

export interface Category {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
  icon?: string;
  subcategories: Subcategory[];
} 