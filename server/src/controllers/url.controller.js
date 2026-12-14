import { shortenUrl, isValidHttpUrl } from '../services/url.service.js';

export async function createUrl(req, res, next) {
  try {
    const { originalUrl } = req.body;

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
