import express from 'express';
import { ObjectId } from 'mongodb';
import { connectDB } from '../db/MongoConnector.js';

const router = express.Router();

// GET books by City ID
router.get('/:cityId', async (req, res) => {
  try {
    const db = await connectDB();
    const cityId = new ObjectId(req.params.cityId);

    // Fetch books linked to this specific city
    const books = await db
      .collection('Books')
      .find({ city_id: cityId })
      .toArray();
    res.json(books);
  } catch (error) {
    console.error('Error fetching books:', error);
    res.status(500).json({ error: 'Failed to fetch books' });
  }
});

// POST a new book (Fulfills the Form/CRUD requirement)
router.post('/', async (req, res) => {
  try {
    const db = await connectDB();
    const { title, author, city_id, synopsis, genre } = req.body;

    const newBook = {
      title,
      author,
      city_id: new ObjectId(city_id),
      synopsis,
      genre,
      isbn: 'User Submitted',
    };

    const result = await db.collection('Books').insertOne(newBook);
    res
      .status(201)
      .json({ message: 'Book added successfully', bookId: result.insertedId });
  } catch (error) {
    console.error('Error adding book:', error);
    res.status(500).json({ error: 'Failed to add book' });
  }
});

export default router;
