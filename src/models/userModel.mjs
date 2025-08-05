import { query as _query } from '../config/db.mjs';

// User Model
const User = {
  // Create a new user
  async create(userData) {
    const { name, email, age, role, password } = userData;

    if (!name || !email) {
      throw new Error('Name and email are required fields');
    }

    // Check if user already exists
    const existingUser = await this.findByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    let query;
    let values;
    
    if (password) {
      // If password is provided, hash it
      const bcrypt = await import('bcrypt');
      const salt = await bcrypt.default.genSalt(10);
      const hashedPassword = await bcrypt.default.hash(password, salt);
      
      query = 'INSERT INTO users (name, email, age, role, password) VALUES ($1, $2, $3, $4, $5) RETURNING *';
      values = [name, email, age, role || 'user', hashedPassword];
    } else {
      query = 'INSERT INTO users (name, email, age, role) VALUES ($1, $2, $3, $4) RETURNING *';
      values = [name, email, age, role || 'user'];
    }

    try {
      const result = await _query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Get all users
  async findAll() {
    try {
      const result = await _query('SELECT * FROM users ORDER BY id ASC');
      return result.rows;
    } catch (error) {
      throw error;
    }
  },

  // Get user by ID
  async findById(id) {
    try {
      const result = await _query('SELECT * FROM users WHERE id = $1', [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Get user by email
  async findByEmail(email) {
    try {
      const result = await _query('SELECT * FROM users WHERE email = $1', [email]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Update user
  async update(id, userData) {
    const { name, email, age, role } = userData;
    let query;
    let values;
    
    if (role) {
      query = 'UPDATE users SET name = $1, email = $2, age = $3, role = $4 WHERE id = $5 RETURNING *';
      values = [name, email, age, role, id];
    } else {
      query = 'UPDATE users SET name = $1, email = $2, age = $3 WHERE id = $4 RETURNING *';
      values = [name, email, age, id];
    }

    try {
      const result = await _query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Delete user
  async delete(id) {
    try {
      const result = await _query('DELETE FROM users WHERE id = $1 RETURNING *', [id]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Initialize the users table if it doesn't exist
  async initTable() {
    const createTableQuery = `
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        name VARCHAR(100) NOT NULL,
        email VARCHAR(100) UNIQUE NOT NULL,
        password VARCHAR(255),
        age INTEGER,
        role VARCHAR(20) DEFAULT 'user',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      )
    `;

    try {
      await _query(createTableQuery);
      console.log('Users table initialized successfully');
    } catch (error) {
      console.error('Error initializing users table:', error);
      throw error;
    }
  }
};

export const initTable = User.initTable.bind(User);
export default User;