import { MongoClient } from 'mongodb';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const url = process.env.MONGO_URL;
const client = new MongoClient(url);

let db;

export async function connectDB() {
  if (db) return db; // Return existing connection if already established
  try {
    await client.connect();
    console.log('Connected successfully to MongoDB server');
    db = client.db('litscape');
    return db;
  } catch (error) {
    console.error('MongoDB connection error:', error);
    process.exit(1);
  }
}
