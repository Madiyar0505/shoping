import { NextResponse } from 'next/server';
import { products } from '@/app/data/categories';

// Получить конкретный продукт
export async function GET(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const product = products.find((p) => p._id === params.id);
    if (!product) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }
    return NextResponse.json(product);
  } catch (error) {
    console.error('Error fetching product:', error);
    return NextResponse.json(
      { error: 'Failed to fetch product' },
      { status: 500 }
    );
  }
}

// Обновить продукт
export async function PUT(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const body = await request.json();
    const index = products.findIndex((p) => p._id === params.id);
    if (index === -1) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }
    products[index] = { ...products[index], ...body };
    return NextResponse.json(products[index]);
  } catch (error) {
    console.error('Error updating product:', error);
    return NextResponse.json(
      { error: 'Failed to update product' },
      { status: 500 }
    );
  }
}

// Удалить продукт
export async function DELETE(
  request: Request,
  { params }: { params: { id: string } }
) {
  try {
    const index = products.findIndex((p) => p._id === params.id);
    if (index === -1) {
      return NextResponse.json(
        { error: 'Product not found' },
        { status: 404 }
      );
    }
    const deletedProduct = products.splice(index, 1)[0];
    return NextResponse.json(deletedProduct);
  } catch (error) {
    console.error('Error deleting product:', error);
    return NextResponse.json(
      { error: 'Failed to delete product' },
      { status: 500 }
    );
  }
} 