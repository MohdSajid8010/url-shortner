import bcrypt from 'bcrypt';
import { findUserByEmail, createUser, updateRefreshToken } from '../repositories/user.repo.js';
import jwt from 'jsonwebtoken';
export async function registerUser(email, password) {
  // Rule 1: Prevent duplicate accounts
  const existingUser = await findUserByEmail(email);
  if (existingUser) {
    throw new Error('Email is already registered');
  }

  // Rule 2: Hash the password (10 = salt rounds, standard security level)
  const passwordHash = await bcrypt.hash(password, 10);

  // Rule 3: Save to database via Repository
  const userId = await createUser(email, passwordHash);

  return { id: userId, email };
}


export async function loginUser(email, password) {
  try {
    // Rule 1: Check if user exists
    const user = await findUserByEmail(email);
    if (!user) {
      throw new Error('Invalid email or password'); // Keep message vague for security!
    }
    console.log('User found:', user); // Debugging line to check the user object
    // Rule 2: Compare incoming password with stored bcrypt hash
    const isPasswordValid = await bcrypt.compare(password, user.password_hash);
    if (!isPasswordValid) {
      throw new Error('Invalid email or password');
    }

    // Rule 3: Create Access & Refresh JWT tokens
    const payload = { id: user.id, email: user.email };

    const accessToken = jwt.sign(payload, process.env.JWT_ACCESS_SECRET, {
      expiresIn: '15m',
    });

    const refreshToken = jwt.sign(payload, process.env.JWT_REFRESH_SECRET, {
      expiresIn: '7d',
    });

    // Rule 4: Store refresh token in MySQL
    await updateRefreshToken(user.id, refreshToken);

    return {
      user: { id: user.id, email: user.email },
      accessToken,
      refreshToken,
    };
  } catch (error) {
    console.error('Login error:', error); // Log the error for debugging
    throw new Error('Login failed: ' + error.message); // Re-throw with a more descriptive message
  }
}