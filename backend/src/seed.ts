import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';
import dotenv from 'dotenv';
import { User } from './db';

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/configapp';

async function seedDefaultUser() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    // Check if user already exists
    const existingUser = await User.findOne({ email: 'user@gmail.com' });
    
    if (existingUser) {
      console.log('Default user already exists');
      process.exit(0);
    }

    // Create default user
    const hashedPassword = await bcrypt.hash('user123', 10);
    await User.create({
      email: 'user@gmail.com',
      password: hashedPassword,
      provider: 'email'
    });

    console.log('✅ Default user created successfully!');
    console.log('Email: user@gmail.com');
    console.log('Password: user123');
    
    process.exit(0);
  } catch (error) {
    console.error('Error seeding user:', error);
    process.exit(1);
  }
}

seedDefaultUser();
