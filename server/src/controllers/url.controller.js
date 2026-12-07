import { shortenUrl , isValidHttpUrl} from '../services/url.service.js';

export async function createUrl(req, res) {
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
    res.status(500).json({ message: 'Failed to shorten URL', error: error.message });
  }
}
