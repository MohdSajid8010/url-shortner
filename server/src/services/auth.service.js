import bcrypt from 'bcrypt';
import { findUserByEmail, createUser } from '../repositories/user.repo.js';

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
