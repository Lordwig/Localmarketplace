const mongoose = require('mongoose');
const dotenv = require('dotenv');
const app = require('./app');

// Load environment variables
dotenv.config({ path: './config.env' });

// Replace password placeholder if present
const DB = process.env.DATABASE.replace(
  '<PASSWORD>',
  process.env.DATABASE_PASSWORD
);

// Connect to MongoDB (mongoose 6+ doesn't need deprecated options)
mongoose
  .connect(DB)
  .then(() => {
    console.log('✅ MongoDB connection successful!');
    console.log('📦 Database: marketplace');
    console.log('📁 Collection: products');
  })
  .catch(err => {
    console.log('❌ MongoDB connection error:', err.message);
    // Exit the process if DB connection fails (optional)
    process.exit(1);
  });

const port = process.env.PORT || 3000;
const server = app.listen(port, () => {
  console.log(`🚀 Server running on port ${port}...`);
  console.log(`📝 API: http://localhost:${port}/api/v1/products`);
  console.log(`🌐 Web: http://localhost:${port}`);
});

// Handle unhandled promise rejections (e.g., database errors, async bugs)
process.on('unhandledRejection', err => {
  console.log('❌ UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});

// Handle uncaught exceptions (synchronous bugs)
process.on('uncaughtException', err => {
  console.log('❌ UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  process.exit(1);
});

process.on('unhandledRejection', err => {
  console.log('UNHANDLED REJECTION! 💥 Shutting down...');
  console.log(err.name, err.message);
  server.close(() => {
    process.exit(1);
  });
});