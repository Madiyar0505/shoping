require('dotenv').config({ path: '.env.local' });
const { MongoClient } = require('mongodb');

async function testConnection() {
  const client = new MongoClient(process.env.MONGODB_URI);

  try {
    await client.connect();
    console.log('Successfully connected to MongoDB!');
    
    // Test database operations
    const db = client.db('shopping');
    const users = await db.collection('users').find({}).toArray();
    console.log('Users in database:', users);
    
  } catch (error) {
    console.error('Error connecting to MongoDB:', error);
  } finally {
    await client.close();
  }
}

testConnection(); 