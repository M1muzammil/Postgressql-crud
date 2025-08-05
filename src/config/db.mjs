import { Pool } from 'pg';
import { config } from 'dotenv';

config();

// PostgreSQL connection configuration
const pool = new Pool({
  user: process.env.DB_USER || '',
  host: process.env.DB_HOST || 'localhost',
  database: process.env.DB_NAME || '',
  password: process.env.DB_PASSWORD || '',
  port: process.env.DB_PORT ,
});

// Test database connection
pool.connect((err, client, done) => {
  if (err) {
    console.error('Error connecting to the database:', err);
  } else {
    console.log('Successfully connected to PostgreSQL database');
    done();
  }
});

// Helper function to execute database queries
export const query = async (text, params) => {
  try {
    const result = await pool.query(text, params);
    return result;
  } catch (error) {
    console.error('Database query error:', error);
    throw error;
  }
};

export default pool;