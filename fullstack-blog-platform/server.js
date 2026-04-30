require('dotenv').config();
const db = require('./config/db');

const start = async () => {
  try {
    await db();
    require('./app').listen(process.env.PORT || 5000, () => console.log('Running'));
  } catch (error) {
    console.error('Database connection failed:', error);
    process.exit(1);
  }
};

start();