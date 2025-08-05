import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { query } from '../config/db.mjs';

const AuthModel = {
  // Register a new user
  async register(userData) {
    const { name, email, password, age, role } = userData;

    if (!name || !email || !password) {
      throw new Error('Name, email, and password are required fields');
    }

    // Check if user already exists
    const existingUser = await this.findUserByEmail(email);
    if (existingUser) {
      throw new Error('User with this email already exists');
    }

    // Hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const insertQuery = 'INSERT INTO users (name, email, password, age, role) VALUES ($1, $2, $3, $4, $5) RETURNING id, name, email, age, role, created_at';
    const values = [name, email, hashedPassword, age, role || 'user'];

    try {
      const result = await query(insertQuery, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Login user
  async login(email, password) {
    if (!email || !password) {
      throw new Error('Email and password are required');
    }

    try {
      // Find user by email
      const user = await this.findUserByEmail(email);
      if (!user) {
        throw new Error('Invalid credentials');
      }

      // Check password
      const isMatch = await bcrypt.compare(password, user.password);
      if (!isMatch) {
        throw new Error('Invalid credentials');
      }

      return user;
    } catch (error) {
      throw error;
    }
  },

  // Find user by email
  async findUserByEmail(email) {
    try {
      const result = await query('SELECT * FROM users WHERE email = $1', [email]);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  },

  // Generate JWT token
  generateToken(userId) {
    return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
      expiresIn: '30d',
    });
  },
};

export default AuthModel;