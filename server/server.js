import 'dotenv/config';
import app from './src/app.js';
import { connectDB } from './src/db/pool.js';

const PORT = process.env.PORT || 5000;

async function startServer() {
  // Step A: Ensure MySQL is connected before accepting HTTP traffic
  await connectDB();

  // Step B: Start the Express server
  app.listen(PORT, () => {
    console.log(`🚀 Server is running on http://localhost:${PORT}`);
  });
}

startServer();
