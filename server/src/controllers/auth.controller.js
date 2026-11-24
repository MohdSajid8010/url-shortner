import { registerUser } from '../services/auth.service.js';

export async function register(req, res) {
  try {
    const { email, password } = req.body;

    // Basic input validation
    if (!email || !password || password.length < 6) {
      return res.status(400).json({
        message: 'Email and a password of at least 6 characters are required',
      });
    }

    // Call the service layer
    const newUser = await registerUser(email, password);
    res.status(201).json({
      message: 'User registered successfully',
      user: newUser,
    });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
}
