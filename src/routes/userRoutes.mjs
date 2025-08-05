import express from 'express';
const router = express.Router();
import UserController from '../controllers/userController.mjs';
import { protect, admin, superAdmin } from '../middlewares/authMiddleware.mjs';

// User Routes

// GET all users - only admins and superadmins can see all users
router.get('/', protect, admin, UserController.getAllUsers);

// GET user by ID - users can only see their own profile
router.get('/:id', protect, UserController.getUserById);

// POST create new user - only superadmins can register new users
router.post('/', protect, superAdmin, UserController.createUser);

// PUT update user - users can only update their own profile
router.put('/:id', protect, UserController.updateUser);

// DELETE user - only superadmins can delete any user
router.delete('/:id', protect, superAdmin, UserController.deleteUser);

export default router;