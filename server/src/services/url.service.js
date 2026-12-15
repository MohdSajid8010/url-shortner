import { nanoid } from 'nanoid';
import { createShortUrl, findUrlByShortCode , incrementClickCount } from '../repositories/url.repo.js';



// Helper to verify the URL is a valid http/https web address
export function isValidHttpUrl(string) {
  try {
    const url = new URL(string);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}


export async function shortenUrl(userId, originalUrl) {
  // Generate a 7-character short code
  let shortCode = nanoid(7);

  // Safety check: if a rare collision occurs, generate a new one
  const existing = await findUrlByShortCode(shortCode);
  if (existing) {
    shortCode = nanoid(7);
  }

  const insertId = await createShortUrl({
    userId,
    originalUrl,
    shortCode,
  });

  return {
    id: insertId,
    originalUrl,
    shortCode,
    shortUrl: `${process.env.BASE_URL || 'http://localhost:5000'}/${shortCode}`,
  };
}




export async function resolveShortUrl(shortCode) {
  const [urlRecord] = await findUrlByShortCode(shortCode);

  if (!urlRecord) {
    return null; // Not found
  }

  // Optional check: If expires_at is set and in the past, treat as expired
  if (urlRecord.expires_at && new Date(urlRecord.expires_at) < new Date()) {
    return null;
  }
console.log('Incrementing click count for URL ID:', urlRecord); // Debugging line to check the URL ID before incrementing
  await incrementClickCount(urlRecord.id);

  return urlRecord.original_url;
}
