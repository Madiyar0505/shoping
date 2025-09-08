import { NextResponse } from 'next/server';
import { connectToDatabase } from '@/app/lib/mongodb';

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');

    console.log('Search API called with query:', query);

    if (!query) {
      console.log('No query provided');
      return NextResponse.json({ products: [] });
    }

    const client = await connectToDatabase();
    const db = client.db();

    console.log('Connected to database, executing search query...');

    const searchQuery = {
      $or: [
        { title: { $regex: query, $options: 'i' } },
        { description: { $regex: query, $options: 'i' } }
      ]
    };

    console.log('Search query:', JSON.stringify(searchQuery));

    const products = await db.collection('products').find(searchQuery)
      .limit(10)
      .project({
        _id: 1,
        title: 1,
        price: 1,
        image: 1,
        description: 1
      })
      .toArray();

    console.log('Search completed. Found products:', products);

    return NextResponse.json({ 
      products,
      query,
      timestamp: new Date().toISOString()
    });

  } catch (error) {
    console.error('Search error:', error);
    return NextResponse.json(
      { 
        error: 'Internal Server Error',
        message: error instanceof Error ? error.message : 'Unknown error'
      }, 
      { status: 500 }
    );
  }
} 