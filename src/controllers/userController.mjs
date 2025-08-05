import User from '../models/userModel.mjs';
import { isValidEmail, validateRequiredFields, sanitizeInput } from '../utils/validation.mjs';

// User Controller
const UserController = {
  // Create a new user
  async createUser(req, res) {
    try {
      // Sanitize input data
      const userData = sanitizeInput(req.body);
      
      // Validate required fields
      const { isValid, missingFields } = validateRequiredFields(userData, ['name', 'email', 'password']);
      if (!isValid) {
        return res.status(400).json({ 
          success: false, 
          message: `Required fields missing: ${missingFields.join(', ')}` 
        });
      }
      
      // Validate email format
      if (!isValidEmail(userData.email)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid email format' 
        });
      }
      
      // Only superadmin can set role
      if (userData.role && req.user.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to set user role'
        });
      }
      
      const newUser = await User.create(userData);
      res.status(201).json({
        success: true,
        message: 'User created successfully',
        data: newUser
      });
      console.log('User created:', newUser);
    } catch (error) {
      console.error('Error creating user:', error);
      
      // Handle duplicate email error
      if (error.code === '23505') { // PostgreSQL unique constraint violation
        return res.status(409).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
      
      res.status(500).json({ 
        success: false, 
        message: 'Failed to create user', 
        error: error.message 
      });
    }
  },

  // Get all users
  async getAllUsers(req, res) {
    try {
      const users = await User.findAll();
      res.status(200).json({
        success: true,
        count: users.length,
        data: users
      });
    } catch (error) {
      console.error('Error getting users:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to retrieve users', 
        error: error.message 
      });
    }
  },

  // Get user by ID
  async getUserById(req, res) {
    try {
      const id = parseInt(req.params.id);
      
      // Check if user is trying to access their own profile or has admin/superadmin privileges
      if (id !== req.user.id && req.user.role !== 'admin' && req.user.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to access this profile'
        });
      }
      
      const user = await User.findById(id);
      
      if (!user) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }
      
      res.status(200).json({
        success: true,
        data: user
      });
    } catch (error) {
      console.error('Error getting user:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to retrieve user', 
        error: error.message 
      });
    }
  },

  // Update user
  async updateUser(req, res) {
    try {
      const id = parseInt(req.params.id);
      
      // Check if user is trying to update their own profile or has superadmin privileges
      if (id !== req.user.id && req.user.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to update this profile'
        });
      }
      
      // Sanitize input data
      const userData = sanitizeInput(req.body);
      
      // Check if user exists
      const existingUser = await User.findById(id);
      if (!existingUser) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }
      
      // Prevent changing role unless superadmin
      if (userData.role && req.user.role !== 'superadmin') {
        return res.status(403).json({
          success: false,
          message: 'Not authorized to change role'
        });
      }
      
      // Validate required fields
      const { isValid, missingFields } = validateRequiredFields(userData, ['name', 'email']);
      if (!isValid) {
        return res.status(400).json({ 
          success: false, 
          message: `Required fields missing: ${missingFields.join(', ')}` 
        });
      }
      
      // Validate email format
      if (!isValidEmail(userData.email)) {
        return res.status(400).json({ 
          success: false, 
          message: 'Invalid email format' 
        });
      }
      
      const updatedUser = await User.update(id, userData);
      res.status(200).json({
        success: true,
        message: 'User updated successfully',
        data: updatedUser
      });
    } catch (error) {
      console.error('Error updating user:', error);
      
      // Handle duplicate email error
      if (error.code === '23505') {
        return res.status(409).json({ 
          success: false, 
          message: 'Email already exists' 
        });
      }
      
      res.status(500).json({ 
        success: false, 
        message: 'Failed to update user', 
        error: error.message 
      });
    }
  },

  // Delete user
  async deleteUser(req, res) {
    try {
      const id = parseInt(req.params.id);
      
      // Check if user exists
      const existingUser = await User.findById(id);
      if (!existingUser) {
        return res.status(404).json({ 
          success: false, 
          message: 'User not found' 
        });
      }
      
      await User.delete(id);
      res.status(200).json({
        success: true,
        message: 'User deleted successfully'
      });
    } catch (error) {
      console.error('Error deleting user:', error);
      res.status(500).json({ 
        success: false, 
        message: 'Failed to delete user', 
        error: error.message 
      });
    }
  }
};

export default UserController;