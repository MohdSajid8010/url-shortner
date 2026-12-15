import { shortenUrl, isValidHttpUrl , resolveShortUrl } from '../services/url.service.js';

export async function createUrl(req, res, next) {
  try {

    const { originalUrl } = req.body || {};

    if (!originalUrl || !isValidHttpUrl(originalUrl)) {
      return res.status(400).json({
        message: 'Please provide a valid URL starting with http:// or https://',
      });
    }

    // req.user.id comes from the verifyJWT middleware!
        const data = await shortenUrl(req.user.id, originalUrl);

    res.status(201).json({
      message: 'Short URL created successfully',
      data,
    });
  } catch (error) {
    // Pass to your global Express error handler instead of sending a response twice
    return next(error);
  }
}

export async function redirectUrl(req, res,next) {
  try {
    const { shortCode } = req.params;
    console.log('Received shortCode:', shortCode); // Debugging line to check the received shortCode
    const originalUrl = await resolveShortUrl(shortCode);

    if (!originalUrl) {
      return res.status(404).json({ message: 'Short URL not found or has expired' });
    }

    // Use 302 (Temporary Redirect) so browsers don't cache it and every click is counted!
    return res.redirect(302, originalUrl);
  } catch (error) {
    // Pass to your global Express error handler instead of sending a response twice
    return next(error);
  }
}
