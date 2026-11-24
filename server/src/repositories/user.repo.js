import pool from '../db/pool.js';

// 1. Check if a user already exists
export async function findUserByEmail(email) {
  const sql = 'SELECT id, email FROM users WHERE email = ? LIMIT 1';
  const [rows] = await pool.execute(sql, [email]);
  return rows[0] || null; // Returns the user object, or null if not found
}

// 2. Insert a new user into MySQL
export async function createUser(email, passwordHash) {
  const sql = 'INSERT INTO users (email, password_hash) VALUES (?, ?)';
  const [result] = await pool.execute(sql, [email, passwordHash]);
  console.log('New user created with ID:', result);
  return result.insertId; // MySQL gives back the auto-incremented ID
}
