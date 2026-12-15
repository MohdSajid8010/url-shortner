import pool from '../db/pool.js';

export async function createShortUrl({ userId, originalUrl, shortCode }) {
  const sql = `
    INSERT INTO urls (user_id, original_url, short_code)
    VALUES (?, ?, ?)
  `;
  const [result] = await pool.execute(sql, [userId, originalUrl, shortCode]);
  return result.insertId;
}

export async function findUrlByShortCode(shortCode) {
  const sql = `
    SELECT *
    FROM urls
    WHERE short_code = ?
    LIMIT 1
  `;
  const [rows] = await pool.execute(sql, [shortCode]);
  return rows || null;
}

export async function incrementClickCount(urlId) {
  const sql = 'UPDATE urls SET click_count = click_count + 1 WHERE id = ?';
  await pool.execute(sql, [urlId]);
}

