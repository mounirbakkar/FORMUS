import dotenv from 'dotenv';
import connect from './src/shared/config/connect.js';
dotenv.config();
import app from './src/app.js';
const PORT = process.env.PORT || 5000;

// connect to database first
connect();

// start server
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});