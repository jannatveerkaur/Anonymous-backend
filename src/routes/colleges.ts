import { Router } from 'express';
import { collegeController } from '../controllers/collegeController';
import { protect, isAdmin } from '../middleware/authMiddleware';

const router = Router();

// Public routes
router.get('/', collegeController.getColleges.bind(collegeController));

// Protected routes (Admin only)
router.post('/', protect, isAdmin, collegeController.addCollege.bind(collegeController));

export default router;
