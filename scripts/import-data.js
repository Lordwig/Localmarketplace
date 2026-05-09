const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/Product');

dotenv.config({ path: './config.env' });

// Connect to MongoDB
const DB = process.env.DATABASE;
mongoose.connect(DB, {
  useNewUrlParser: true,
  useUnifiedTopology: true
}).then(() => console.log('✅ DB connection successful!'));

// Read JSON file
const products = JSON.parse(
  fs.readFileSync(`${__dirname}/../data/10-products.json`, 'utf-8')
);

// Import data into DB
const importData = async () => {
  try {
    await Product.create(products);
    console.log('✅ 10 products successfully imported!');
  } catch (err) {
    console.log('❌ Error:', err);
  }
  process.exit();
};

// Delete all data from DB
const deleteData = async () => {
  try {
    await Product.deleteMany();
    console.log('✅ All products successfully deleted!');
  } catch (err) {
    console.log('❌ Error:', err);
  }
  process.exit();
};

// Run command: node scripts/import-data.js --import
// Run command: node scripts/import-data.js --delete
if (process.argv[2] === '--import') {
  importData();
} else if (process.argv[2] === '--delete') {
  deleteData();
}