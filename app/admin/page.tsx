'use client';

import { useState, useEffect } from 'react';
import { Plus, Pencil, Trash } from 'lucide-react';
import Modal from '../components/Modal';
import CategoryForm from '@/app/components/CategoryForm';
import ProductForm from '@/app/components/ProductForm';

interface Product {
  _id: string;
  title: string;
  price: number;
  stock: number;
  description: string;
  image: string;
  category: {
    _id: string;
    title: string;
  };
}

interface Category {
  _id: string;
  title: string;
  slug: string;
  description: string;
  image: string;
}

export default function AdminPage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Состояния для модальных окон
  const [isAddProductOpen, setIsAddProductOpen] = useState(false);
  const [showCategoryForm, setShowCategoryForm] = useState(false);
  
  // Состояния для форм
  const [newProduct, setNewProduct] = useState({
    title: '',
    description: '',
    price: '',
    stock: '',
    image: '',
    category: ''
  });
  
  const [newCategory, setNewCategory] = useState({
    title: '',
    description: '',
    image: '',
    slug: ''
  });

  // Добавьте новые состояния для редактирования
  const [editingCategory, setEditingCategory] = useState<Category | null>(null);

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const [productsRes, categoriesRes] = await Promise.all([
        fetch('/api/products'),
        fetch('/api/categories')
      ]);
      
      const productsData = await productsRes.json();
      const categoriesData = await categoriesRes.json();
      
      setProducts(productsData);
      setCategories(categoriesData);
    } catch (err) {
      setError('Failed to fetch data');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleAddProduct = async (data: {
    title: string;
    description: string;
    price: number;
    stock: number;
    image: string;
    category: string;
  }) => {
    try {
      const response = await fetch('/api/products', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || 'Ошибка при добавлении товара');
        return;
      }

      setIsAddProductOpen(false);
      fetchData();
    } catch (error) {
      console.error('Error adding product:', error);
      alert('Произошла ошибка при добавлении товара');
    }
  };

  // Добавьте функцию для обновления категории
  const handleUpdateCategory = async (data: { title: string; description: string; slug: string; image: string }) => {
    if (!editingCategory) return;

    try {
      const response = await fetch(`/api/categories/${editingCategory._id}`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || 'Ошибка при обновлении категории');
        return;
      }

      setEditingCategory(null);
      fetchData();
    } catch (error) {
      console.error('Error updating category:', error);
      alert('Произошла ошибка при обновлении категории');
    }
  };

  // Обновите обработчик для кнопки редактирования
  const handleEditCategory = (category: Category) => {
    setEditingCategory(category);
  };

  const handleAddCategory = async (data: { title: string; description: string; slug: string; image: string }) => {
    try {
      const response = await fetch('/api/categories', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        const errorData = await response.json();
        alert(errorData.error || 'Ошибка при добавлении категории');
        return;
      }

      // Обновить список категорий
      setShowCategoryForm(false);
      fetchData();
    } catch (error) {
      console.error('Error adding category:', error);
      alert('Произошла ошибка при добавлении категории');
    }
  };

  const handleDeleteProduct = async (id: string) => {
    if (!confirm('Вы уверены, что хотите удалить этот товар?')) return;
    
    try {
      const response = await fetch(`/api/products/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete product');
      
      fetchData(); // Обновляем данные
    } catch (err) {
      console.error('Error deleting product:', err);
    }
  };

  const handleDeleteCategory = async (id: string) => {
    if (!confirm('Вы уверены, что хотите удалить эту категорию?')) return;
    
    try {
      const response = await fetch(`/api/categories/${id}`, {
        method: 'DELETE',
      });

      if (!response.ok) throw new Error('Failed to delete category');
      
      fetchData(); // Обновляем данные
    } catch (err) {
      console.error('Error deleting category:', err);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-t-2 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-red-500 text-xl">{error}</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-100 py-12">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-4">
            Панель администратора
          </h1>
          <p className="text-gray-600">
            Управление товарами и категориями магазина
          </p>
        </div>

        {/* Categories Section */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Санаттар
            </h2>
            <button 
              onClick={() => setShowCategoryForm(true)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-blue-600 transition"
            >
              <Plus className="w-5 h-5" />
              Санат қосу
            </button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((category) => (
              <div 
                key={category._id}
                className="border rounded-lg p-4 flex justify-between items-center"
              >
                <div>
                  <h3 className="font-semibold text-gray-900">
                    {category.title}
                  </h3>
                  <p className="text-sm text-gray-500">
                    Slug: {category.slug}
                  </p>
                </div>
                <div className="flex gap-2">
                  <button 
                    onClick={() => handleEditCategory(category)}
                    className="text-blue-500 hover:text-blue-700"
                  >
                    <Pencil className="w-5 h-5" />
                  </button>
                  <button 
                    onClick={() => handleDeleteCategory(category._id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    <Trash className="w-5 h-5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Products Section */}
        <div className="bg-white rounded-lg shadow-sm p-6">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-2xl font-semibold text-gray-900">
              Товары
            </h2>
            <button 
              onClick={() => setIsAddProductOpen(true)}
              className="bg-green-500 text-white px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-green-600 transition"
            >
              <Plus className="w-5 h-5" />
              Добавить товар
            </button>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b">
                  <th className="text-left py-3 px-4">Название</th>
                  <th className="text-left py-3 px-4">Категория</th>
                  <th className="text-left py-3 px-4">Цена</th>
                  <th className="text-left py-3 px-4">В наличии</th>
                  <th className="text-left py-3 px-4">Действия</th>
                </tr>
              </thead>
              <tbody>
                {products.map((product) => (
                  <tr key={product._id} className="border-b">
                    <td className="py-3 px-4">{product.title}</td>
                    <td className="py-3 px-4">{product.category?.title}</td>
                    <td className="py-3 px-4">{product.price.toLocaleString()} ₸</td>
                    <td className="py-3 px-4">{product.stock}</td>
                    <td className="py-3 px-4">
                      <div className="flex gap-2">
                        <button className="text-blue-500 hover:text-blue-700">
                          <Pencil className="w-5 h-5" />
                        </button>
                        <button 
                          onClick={() => handleDeleteProduct(product._id)}
                          className="text-red-500 hover:text-red-700"
                        >
                          <Trash className="w-5 h-5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Modal for adding new product */}
      {isAddProductOpen && (
        <ProductForm
          onClose={() => setIsAddProductOpen(false)}
          onSubmit={handleAddProduct}
          categories={categories}
        />
      )}

      {/* Модальное окно добавления категории */}
      {(showCategoryForm || editingCategory) && (
        <CategoryForm
          onClose={() => {
            setShowCategoryForm(false);
            setEditingCategory(null);
          }}
          onSubmit={editingCategory ? handleUpdateCategory : handleAddCategory}
          initialData={editingCategory || undefined}
          mode={editingCategory ? 'edit' : 'create'}
        />
      )}
    </div>
  );
} 