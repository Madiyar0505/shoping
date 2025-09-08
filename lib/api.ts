import { Product, Category } from '@/app/types';

// API endpoints
const API_ROUTES = {
  PRODUCTS: '/api/products',
  CATEGORIES: '/api/categories',
};

// Demo data for categories
const categories: Category[] = [
  {
    _id: '1',
    title: 'Электроника',
    slug: 'electronics',
    description: 'Заманауи электроника құрылғылары',
    image: '/categories/electronics.jpg',
    icon: '🔌',
    subcategories: [
      {
        _id: '1-1',
        title: 'Смартфондар',
        slug: 'smartphones',
        description: 'Жаңа буын смартфондары',
        image: '/subcategories/smartphones.jpg',
        parentId: '1'
      },
      {
        _id: '1-2',
        title: 'Ноутбуктер',
        slug: 'laptops',
        description: 'Қуатты ноутбуктер',
        image: '/subcategories/laptops.jpg',
        parentId: '1'
      },
      {
        _id: '1-3',
        title: 'Игровые приставки',
        slug: 'gaming-consoles',
        description: 'Ойын консольдері',
        image: '/subcategories/gaming.jpg',
        parentId: '1'
      },
      {
        _id: '1-4',
        title: 'Планшеттер',
        slug: 'tablets',
        description: 'Заманауи планшеттер',
        image: '/subcategories/tablets.jpg',
        parentId: '1'
      }
    ]
  },
  {
    _id: '2',
    title: 'Гаджеттер мен аксессуарлар',
    slug: 'gadgets-accessories',
    description: 'Пайдалы гаджеттер мен аксессуарлар',
    image: '/categories/gadgets.jpg',
    icon: '⌚',
    subcategories: [
      {
        _id: '2-1',
        title: 'Смарт-сағаттар',
        slug: 'smartwatches',
        description: 'Ақылды сағаттар',
        image: '/subcategories/smartwatches.jpg',
        parentId: '2'
      },
      {
        _id: '2-2',
        title: 'Сымсыз құлаққаптар',
        slug: 'wireless-headphones',
        description: 'Сымсыз құлаққаптар',
        image: '/subcategories/headphones.jpg',
        parentId: '2'
      },
      {
        _id: '2-3',
        title: 'Пауэрбанктер',
        slug: 'powerbanks',
        description: 'Қуат банктері',
        image: '/subcategories/powerbanks.jpg',
        parentId: '2'
      },
      {
        _id: '2-4',
        title: 'Bluetooth колонкалар',
        slug: 'bluetooth-speakers',
        description: 'Сымсыз колонкалар',
        image: '/subcategories/speakers.jpg',
        parentId: '2'
      },
      {
        _id: '2-5',
        title: 'Авто гаджеттер',
        slug: 'auto-gadgets',
        description: 'Автокөлік гаджеттері',
        image: '/subcategories/auto-gadgets.jpg',
        parentId: '2'
      }
    ]
  },
  {
    _id: '3',
    title: 'Киім және аксессуарлар',
    slug: 'clothing-accessories',
    description: 'Сапалы киімдер мен аксессуарлар',
    image: '/categories/clothing.jpg',
    icon: '👕',
    subcategories: [
      {
        _id: '3-1',
        title: 'Спорттық киімдер',
        slug: 'sportswear',
        description: 'Nike, Adidas, Puma спорттық киімдері',
        image: '/subcategories/sportswear.jpg',
        parentId: '3'
      },
      {
        _id: '3-2',
        title: 'Сөмкелер мен рюкзактар',
        slug: 'bags-backpacks',
        description: 'Сапалы сөмкелер',
        image: '/subcategories/bags.jpg',
        parentId: '3'
      },
      {
        _id: '3-3',
        title: 'Сағаттар',
        slug: 'watches',
        description: 'Классикалық сағаттар',
        image: '/subcategories/watches.jpg',
        parentId: '3'
      }
    ]
  },
  {
    _id: '4',
    title: 'Үйге және тұрмыстық техника',
    slug: 'home-appliances',
    description: 'Үй тұрмысына арналған техника',
    image: '/categories/appliances.jpg',
    icon: '🏠',
    subcategories: [
      {
        _id: '4-1',
        title: 'Робот-шаңсорғыштар',
        slug: 'robot-vacuums',
        description: 'Ақылды шаңсорғыштар',
        image: '/subcategories/robot-vacuums.jpg',
        parentId: '4'
      },
      {
        _id: '4-2',
        title: 'Кофемашиналар',
        slug: 'coffee-machines',
        description: 'Кофе дайындау құрылғылары',
        image: '/subcategories/coffee-machines.jpg',
        parentId: '4'
      },
      {
        _id: '4-3',
        title: 'Блендерлер мен шырынсыққыштар',
        slug: 'blenders-juicers',
        description: 'Ас үй техникасы',
        image: '/subcategories/blenders.jpg',
        parentId: '4'
      },
      {
        _id: '4-4',
        title: 'Ақылды шамдар',
        slug: 'smart-lights',
        description: 'Ақылды үй жарықтандыру',
        image: '/subcategories/smart-lights.jpg',
        parentId: '4'
      }
    ]
  },
  {
    _id: '5',
    title: 'Күнделікті қолданылатын тауарлар',
    slug: 'daily-use',
    description: 'Күнделікті қолданысқа арналған заттар',
    image: '/categories/daily.jpg',
    icon: '🛍️',
    subcategories: [
      {
        _id: '5-1',
        title: 'Фитнес білезіктері',
        slug: 'fitness-trackers',
        description: 'Спорттық білезіктер',
        image: '/subcategories/fitness-trackers.jpg',
        parentId: '5'
      },
      {
        _id: '5-2',
        title: 'Туристік керек-жарақтар',
        slug: 'travel-accessories',
        description: 'Саяхат жабдықтары',
        image: '/subcategories/travel.jpg',
        parentId: '5'
      },
      {
        _id: '5-3',
        title: 'Кеңсе жабдықтары',
        slug: 'office-supplies',
        description: 'Кеңсе тауарлары',
        image: '/subcategories/office.jpg',
        parentId: '5'
      }
    ]
  }
];

// Demo products data
const products: Product[] = [
  {
    _id: '1',
    title: 'iPhone 14 Pro',
    description: 'Apple iPhone 14 Pro 256GB Deep Purple',
    price: 599990,
    image: '/products/iphone14pro.jpg',
    category: 'electronics',
    subcategory: 'smartphones',
    brand: 'Apple',
    rating: {
      rate: 4.8,
      count: 120
    }
  },
  // Add more products...
];

// API functions
export async function getProducts(): Promise<Product[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return products;
}

export const createProduct = async (productData: any) => {
  const response = await fetch(API_ROUTES.PRODUCTS, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(productData),
  });
  if (!response.ok) {
    throw new Error('Failed to create product');
  }
  return response.json();
};

export async function getCategories(): Promise<Category[]> {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));
  return categories;
}

export const createCategory = async (categoryData: any) => {
  const response = await fetch(API_ROUTES.CATEGORIES, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(categoryData),
  });
  if (!response.ok) {
    throw new Error('Failed to create category');
  }
  return response.json();
};

// Функция для получения продукта по ID
export async function getProduct(id: string) {
  try {
    const response = await fetch(`/api/products/${id}`);
    if (!response.ok) throw new Error('Failed to fetch product');
    return response.json();
  } catch (error) {
    console.error('Error fetching product:', error);
    return null;
  }
}

// Функция для получения категории по slug
export async function getCategory(slug: string) {
  try {
    const response = await fetch(`/api/categories/${slug}`);
    if (!response.ok) throw new Error('Failed to fetch category');
    return response.json();
  } catch (error) {
    console.error('Error fetching category:', error);
    return null;
  }
}

export async function getProductsByCategory(categorySlug: string): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return products.filter(product => product.category === categorySlug);
}

export async function getProductsBySubcategory(subcategorySlug: string): Promise<Product[]> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return products.filter(product => product.subcategory === subcategorySlug);
}

export async function getProductById(id: string): Promise<Product | null> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return products.find(product => product._id === id) || null;
}

export async function getCategoryBySlug(slug: string): Promise<Category | null> {
  await new Promise(resolve => setTimeout(resolve, 1000));
  return categories.find(category => category.slug === slug) || null;
} 