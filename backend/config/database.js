const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
  process.env.DB_NAME || 'book_review_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASSWORD || '',
  {
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    dialect: 'mysql',
    logging: false,
    pool: {
      max: 5,
      min: 0,
      acquire: 30000,
      idle: 10000
    }
  }
);

// Test connection
const initDB = async () => {
  try {
    console.log('🔄 Attempting to connect to MySQL...');
    console.log(`   Host: ${process.env.DB_HOST || 'localhost'}`);
    console.log(`   Port: ${process.env.DB_PORT || 3306}`);
    console.log(`   User: ${process.env.DB_USER || 'root'}`);
    console.log(`   Database: ${process.env.DB_NAME || 'book_review_db'}`);
    
    await sequelize.authenticate();
    console.log('✅ Connected to MySQL database');
    
  } catch (error) {
    console.error('❌ Database connection error:', error.message);
    console.error('Error Details:', error);
    process.exit(1);
  }
};

module.exports = {
  sequelize,
  initDB
};
