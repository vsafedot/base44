import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { User } from '../db';

export const registerUser = async (email: string, password: string) => {
  try {
    const hashedPassword = await bcrypt.hash(password, 10);
    const user = await User.create({
      email,
      password: hashedPassword,
      provider: 'email'
    });
    
    return {
      id: user._id.toString(),
      email: user.email,
      createdAt: user.createdAt
    };
  } catch (error: any) {
    if (error.code === 11000) {
      throw new Error('Email already exists');
    }
    throw error;
  }
};

export const loginUser = async (email: string, password: string) => {
  const user = await User.findOne({ email });
  
  if (!user) {
    throw new Error('User not found');
  }

  if (!user.password) {
    throw new Error('Please use OAuth login');
  }

  const isValid = await bcrypt.compare(password, user.password);
  
  if (!isValid) {
    throw new Error('Invalid password');
  }

  const token = jwt.sign(
    { userId: user._id.toString(), email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );

  return { 
    token, 
    user: { 
      id: user._id.toString(), 
      email: user.email,
      hasCompletedSetup: user.hasCompletedSetup || false
    } 
  };
};

export const createOrGetOAuthUser = async (email: string, provider: string) => {
  let user = await User.findOne({ email });
  
  if (!user) {
    user = await User.create({
      email,
      provider
    });
  }

  const token = jwt.sign(
    { userId: user._id.toString(), email: user.email },
    process.env.JWT_SECRET || 'secret',
    { expiresIn: '7d' }
  );

  return { 
    token, 
    user: { 
      id: user._id.toString(), 
      email: user.email 
    } 
  };
};
