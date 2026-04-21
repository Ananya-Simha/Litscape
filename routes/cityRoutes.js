import express from 'express';
import { connectDB } from '../db/MongoConnector.js';

const router = express.Router();

// GET all cities
router.get('/', async (req, res) => {
  try {
    const db = await connectDB();
    const cities = await db.collection('Cities').find({}).toArray();
    res.json(cities);
  } catch (error) {
    console.error('Error fetching cities:', error);
    res.status(500).json({ error: 'Failed to fetch cities' });
  }
});

export default router;
