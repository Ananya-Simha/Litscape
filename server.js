import express from 'express';
import dotenv from 'dotenv';
import { connectDB } from './db/MongoConnector.js';
import cityRoutes from './routes/cityRoutes.js';
import bookRoutes from './routes/bookRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware to parse incoming JSON from your future frontend forms
app.use(express.json());

// Serve the frontend Single Page App (SPA)
app.use(express.static('public'));

// Mount API Routes
app.use('/api/cities', cityRoutes);
app.use('/api/books', bookRoutes);

// Initialize DB and start server
async function startServer() {
  try {
    await connectDB();
    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
}

startServer();
