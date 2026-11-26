import { registerUser ,loginUser} from '../services/auth.service.js';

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

export async function login(req, res) {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    const { user, accessToken, refreshToken } = await loginUser(email, password);

    // Attach Refresh Token as an HttpOnly cookie
    res.cookie('refreshToken', refreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      maxAge: 7 * 24 * 60 * 60 * 1000, // 7 days in milliseconds
    });

    res.status(200).json({
      message: 'Login successful',
      user,
      accessToken,
    });
  } catch (error) {
    res.status(401).json({ message: error.message }); // 401 = Unauthorized
  }
}