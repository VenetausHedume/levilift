
import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';

import cors from 'cors';
import logger from './utils/logger'; // ✅ fix: default import

dotenv.config(); // ✅ load .env early

const app = express();
app.use(express.json());
app.use(cors());

// ✅ Safely get MONGODB_URI
const mongoURI = process.env.MONGODB_URI as string;
if (!mongoURI) {
  console.error('❌ MONGODB_URI is not defined in .env file');
  process.exit(1);
}

// ✅ MongoDB connection
mongoose.connect(mongoURI)

  .then(() => logger.info('✅ Connected to MongoDB'))
  .catch((err: any) => logger.error('❌ MongoDB connection error:', err));

const PORT = process.env.PORT || 5000;
app.get('/', (req, res) => res.send('🚀 Foresaken backend running'));

app.listen(PORT, () => {
  logger.info(`✅ Server running on port ${PORT}`);
});
