import { Router } from 'express';
import FeedbackController from '../controllers/feedbackController';
import { protect, isAdmin } from '../middleware/authMiddleware';

const router = Router();

// Public routes
// Submit anonymous feedback - no authentication required
router.post('/submit', FeedbackController.submitFeedback.bind(FeedbackController));
router.post('/', FeedbackController.submitFeedback.bind(FeedbackController));

// Get public notices
router.get('/notices', FeedbackController.getNotices.bind(FeedbackController));

// Protected routes - Admin only
// Get all feedbacks
router.get('/', protect, isAdmin, FeedbackController.getFeedback.bind(FeedbackController));
router.get('/all', protect, isAdmin, FeedbackController.getFeedback.bind(FeedbackController));

// Get analytics
router.get('/analytics', protect, isAdmin, FeedbackController.getAnalytics.bind(FeedbackController));

// Create admin response/notice
router.post('/response', protect, isAdmin, FeedbackController.createResponse.bind(FeedbackController));

export default router;
