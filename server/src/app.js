import express from 'express';
import cors from 'cors';
import cookieParser from 'cookie-parser';
import pool from './db/pool.js';
const app = express();

// 1. Security & Parsing Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    credentials: true, // Allows cookies (for JWT refresh tokens) to be sent
  })
);
app.use(express.json()); // Parses incoming JSON request bodies (req.body)
app.use(cookieParser()); // Parses cookies from incoming requests (req.cookies)

// 2. Health Check Route (Tests Express + MySQL)
app.get('/', async (req, res) => {
  try {
    // Runs a simple raw SQL query to prove the database responds
    const [rows] = await pool.query('SELECT 1 + 1 AS solution');
    res.status(200).json({
      status: 'OK',
      message: 'Server and MySQL are running smoothly',
      sqlTestResult: rows[0].solution,
    });
  } catch (error) {
    res.status(500).json({
      status: 'ERROR',
      message: 'Database query failed',
      error: error.message,
    });
  }
});


// 3. API Routes
import authRoutes from './routes/auth.routes.js';
import urlRoutes from './routes/url.routes.js';
import { globalErrorHandler } from './middlewares/errorMiddleware.js';
import { redirectUrl } from './controllers/url.controller.js'


app.use('/api/v1/auth', authRoutes);
app.use('/api/v1/urls', urlRoutes);
// Public Redirect Route (Keep this at the bottom of your routes!)

app.get('/:shortCode', redirectUrl);

app.use((req, res, next) => {
  const error = new Error(`Route ${req.originalUrl} not found`);
  error.status = 404;
  return next(error);
});

app.use(globalErrorHandler); // Global error handling middleware
export default app;
