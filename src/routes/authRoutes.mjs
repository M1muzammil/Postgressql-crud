import express from 'express';
const router = express.Router();
import AuthController from '../controllers/authController.mjs';
import { protect, superAdmin } from '../middlewares/authMiddleware.mjs';

// Auth Routes

// Register a new user - only superadmins can register new users
router.post('/register', protect, superAdmin, AuthController.register);

// Special route for first superadmin registration (should be disabled in production)
router.post('/register-superadmin', AuthController.register);

// Check if a superadmin exists in the system
router.get('/check-superadmin', AuthController.checkSuperadminExists);

// Login user
router.post('/login', AuthController.login);

// Logout user
router.post('/logout', AuthController.logout);

// Get user profile (protected route)
router.get('/profile', protect, AuthController.getProfile);

export default router;