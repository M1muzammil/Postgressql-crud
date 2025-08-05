import AuthModel from '../models/authModel.mjs';
import { sanitizeInput } from '../utils/validation.mjs';
import db from '../config/db.mjs';

const AuthController = {
  // Check if a superadmin exists in the system
  async checkSuperadminExists(req, res) {
    try {
      const query = 'SELECT COUNT(*) FROM users WHERE role = $1';
      const result = await db.query(query, ['superadmin']);
      
      const superadminExists = parseInt(result.rows[0].count) > 0;
      
      return res.status(200).json({
        success: true,
        superadminExists
      });
    } catch (error) {
      console.error('Error checking superadmin existence:', error);
      return res.status(500).json({
        success: false,
        message: 'Failed to check if superadmin exists',
        error: error.message
      });
    }
  },
  
  // Register a new user
  async register(req, res) {
    try {
      // Sanitize input data
      const userData = sanitizeInput(req.body);

      // Check required fields
      if (!userData.name || !userData.email || !userData.password) {
        return res.status(400).json({
          success: false,
          message: 'Please provide name, email, and password',
        });
      }
      
      // Check if this is the superadmin registration route
      if (req.originalUrl.includes('/register-superadmin')) {
        // Set role to superadmin
        userData.role = 'superadmin';
        
        // In production, this should be disabled or have additional security
        if (process.env.NODE_ENV === 'production') {
          // Check if there's already a superadmin in the system
          const query = 'SELECT * FROM users WHERE role = $1';
          const result = await db.query(query, ['superadmin']);
          if (result.rows.length > 0) {
            return res.status(403).json({
              success: false,
              message: 'Superadmin already exists. This route is disabled.',
            });
          }
        }
      } else if (!req.user || req.user.role !== 'superadmin') {
        // For normal registration, set default role to user
        userData.role = 'user';
      }

      // Register user
      const user = await AuthModel.register(userData);

      // Generate token
      const token = AuthModel.generateToken(user.id);

      // Set cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.status(201).json({
        success: true,
        message: 'User registered successfully',
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age,
          role: user.role,
          created_at: user.created_at,
        },
        token,
      });
    } catch (error) {
      console.error('Error registering user:', error);

      // Handle duplicate email error
      if (error.message === 'User with this email already exists') {
        return res.status(409).json({
          success: false,
          message: 'Email already exists',
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to register user',
        error: error.message,
      });
    }
  },

  // Login user
  async login(req, res) {
    try {
      const { email, password } = sanitizeInput(req.body);

      // Check required fields
      if (!email || !password) {
        return res.status(400).json({
          success: false,
          message: 'Please provide email and password',
        });
      }

      // Login user
      const user = await AuthModel.login(email, password);

      // Generate token
      const token = AuthModel.generateToken(user.id);

      // Set cookie
      res.cookie('token', token, {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
      });

      res.status(200).json({
        success: true,
        message: 'Login successful',
        data: {
          id: user.id,
          name: user.name,
          email: user.email,
          age: user.age,
          role: user.role,
          created_at: user.created_at,
        },
        token,
      });
    } catch (error) {
      console.error('Error logging in:', error);

      // Handle invalid credentials
      if (error.message === 'Invalid credentials') {
        return res.status(401).json({
          success: false,
          message: 'Invalid email or password',
        });
      }

      res.status(500).json({
        success: false,
        message: 'Failed to login',
        error: error.message,
      });
    }
  },

  // Logout user
  logout(req, res) {
    res.cookie('token', '', {
      httpOnly: true,
      expires: new Date(0),
    });

    res.status(200).json({
      success: true,
      message: 'Logged out successfully',
    });
  },

  // Get current user profile
  async getProfile(req, res) {
    try {
      res.status(200).json({
        success: true,
        data: {
          id: req.user.id,
          name: req.user.name,
          email: req.user.email,
          age: req.user.age,
          role: req.user.role,
          created_at: req.user.created_at,
        },
      });
    } catch (error) {
      console.error('Error getting profile:', error);
      res.status(500).json({
        success: false,
        message: 'Failed to get profile',
        error: error.message,
      });
    }
  },
};

export default AuthController;