import { Router } from 'express';
import { AuthController } from '../controllers/authController';
import { protect, isSuperAdmin } from '../middleware/authMiddleware';

const router = Router();
const authController = new AuthController();

// Public routes
router.post('/login', authController.login.bind(authController));

// Protected routes
router.get('/me', protect, authController.getMe.bind(authController));

// Super admin only - register new admin
router.post('/register', protect, isSuperAdmin, authController.register.bind(authController));

export default router;
