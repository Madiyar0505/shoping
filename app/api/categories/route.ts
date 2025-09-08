import { NextResponse } from 'next/server';
import { categories } from '@/app/data/categories';
import { connectToDatabase } from '@/app/lib/db';
import Category from '@/app/models/Category';

export async function GET() {
  try {
    return NextResponse.json(categories);
  } catch (error) {
    console.error('Error fetching categories:', error);
    return NextResponse.json(
      { error: 'Failed to fetch categories' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    await connectToDatabase();
    const body = await request.json();
    
    const category = await Category.create(body);
    return NextResponse.json(category);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create category' },
      { status: 500 }
    );
  }
} 