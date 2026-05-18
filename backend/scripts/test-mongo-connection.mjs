import dotenv from 'dotenv';
import mongoose from 'mongoose';

dotenv.config({ path: '.env' });

if (!process.env.MONGODB_URI) {
  console.error('MONGODB_URI is missing');
  process.exit(1);
}

try {
  await mongoose.connect(process.env.MONGODB_URI, {
    serverSelectionTimeoutMS: 10000
  });

  console.log(`MongoDB connected to database: ${mongoose.connection.name}`);
  await mongoose.disconnect();
  process.exit(0);
} catch (error) {
  console.error(`MongoDB connection failed: ${error.message}`);
  process.exit(1);
}
