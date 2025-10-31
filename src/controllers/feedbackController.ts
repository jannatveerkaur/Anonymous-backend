import { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import Feedback, { FeedbackCategory } from '../models/Feedback';
import ResponseModel from '../models/Response';
import { CreateFeedbackRequest, CreateResponseRequest, AuthRequest } from '../types/index';
import FeedbackService from '../services/feedbackService';

class FeedbackController {
    // @desc    Submit anonymous feedback
    // @route   POST /api/feedback
    // @access  Public
    async submitFeedback(req: Request, res: Response) {
        try {
            const { college, category, message, rating }: CreateFeedbackRequest = req.body;

            // Validation
            if (!college || !category || !message || !rating) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide college, category, message, and rating'
                });
            }

            // Validate college (minimum length check)
            if (college.trim().length < 3) {
                return res.status(400).json({
                    success: false,
                    message: 'Please provide a valid college name'
                });
            }

            // Validate category
            if (!Object.values(FeedbackCategory).includes(category as FeedbackCategory)) {
                return res.status(400).json({
                    success: false,
                    message: 'Invalid category. Must be Teacher, Course, or Infrastructure'
                });
            }

            // Validate rating
            if (rating < 1 || rating > 5) {
                return res.status(400).json({
                    success: false,
                    message: 'Rating must be between 1 and 5'
                });
            }

            // Validate message length
            if (message.length < 10 || message.length > 1000) {
                return res.status(400).json({
                    success: false,
                    message: 'Message must be between 10 and 1000 characters'
                });
            }

            // Generate unique feedback ID
            const feedbackId = uuidv4();

            // Create feedback
            const feedback = await Feedback.create({
                feedbackId,
                college: college.trim(),
                category,
                message,
                rating,
                timestamp: new Date()
            });

            res.status(201).json({
                success: true,
                message: 'Thank you for your valuable feedback!',
                data: {
                    feedbackId: feedback.feedbackId
                }
            });
        } catch (error) {
            console.error('Submit feedback error:', error);
            res.status(500).json({ 
                success: false,
                message: 'Error submitting feedback', 
                error 
            });
        }
    }

    // @desc    Get all feedbacks (admin only)
    // @route   GET /api/feedback/all
    // @access  Private/Admin
    async getFeedback(req: Request, res: Response) {
        try {
            const feedbackList = await FeedbackService.getAllFeedback();
            res.status(200).json({
                success: true,
                data: feedbackList
            });
        } catch (error) {
            res.status(500).json({ message: 'Error retrieving feedback', error });
        }
    }

    // @desc    Get feedback analytics
    // @route   GET /api/feedback/analytics
    // @access  Private/Admin
    async getAnalytics(req: AuthRequest, res: Response): Promise<void> {
        try {
            // Total feedbacks
            const totalFeedbacks = await Feedback.countDocuments();

            // Average rating
            const avgRatingResult = await Feedback.aggregate([
                { $group: { _id: null, averageRating: { $avg: '$rating' } } }
            ]);
            const averageRating = avgRatingResult[0]?.averageRating || 0;

            // Category breakdown
            const categoryBreakdown = await Feedback.aggregate([
                {
                    $group: {
                        _id: '$category',
                        count: { $sum: 1 },
                        averageRating: { $avg: '$rating' }
                    }
                },
                {
                    $project: {
                        category: '$_id',
                        count: 1,
                        averageRating: { $round: ['$averageRating', 2] },
                        _id: 0
                    }
                }
            ]);

            // Rating distribution
            const ratingDistribution = await Feedback.aggregate([
                {
                    $group: {
                        _id: '$rating',
                        count: { $sum: 1 }
                    }
                },
                {
                    $project: {
                        rating: '$_id',
                        count: 1,
                        _id: 0
                    }
                },
                { $sort: { rating: 1 } }
            ]);

            // Recent feedbacks (last 7 days)
            const sevenDaysAgo = new Date();
            sevenDaysAgo.setDate(sevenDaysAgo.getDate() - 7);
            const recentFeedbacks = await Feedback.countDocuments({
                timestamp: { $gte: sevenDaysAgo }
            });

            res.status(200).json({
                success: true,
                data: {
                    totalFeedbacks,
                    averageRating: Number(averageRating.toFixed(2)),
                    categoryBreakdown,
                    ratingDistribution,
                    recentFeedbacks
                }
            });
        } catch (error) {
            console.error('Get analytics error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error while fetching analytics',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    // @desc    Create admin response/notice
    // @route   POST /api/feedback/response
    // @access  Private/Admin
    async createResponse(req: AuthRequest, res: Response): Promise<void> {
        try {
            if (!req.user) {
                res.status(401).json({
                    success: false,
                    message: 'Not authenticated'
                });
                return;
            }

            const { title, message, relatedFeedbackIds }: CreateResponseRequest = req.body;

            // Validation
            if (!title || !message) {
                res.status(400).json({
                    success: false,
                    message: 'Please provide title and message'
                });
                return;
            }

            // Create response
            const response = await ResponseModel.create({
                adminId: req.user._id,
                adminName: req.user.name,
                title,
                message,
                relatedFeedbackIds: relatedFeedbackIds || [],
                date: new Date(),
                isPublic: true
            });

            res.status(201).json({
                success: true,
                message: 'Response created successfully',
                data: response
            });
        } catch (error) {
            console.error('Create response error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error while creating response',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    // @desc    Get all public responses/notices
    // @route   GET /api/feedback/notices
    // @access  Public
    async getNotices(req: Request, res: Response): Promise<void> {
        try {
            const page = parseInt(req.query.page as string) || 1;
            const limit = parseInt(req.query.limit as string) || 10;
            const skip = (page - 1) * limit;

            const notices = await ResponseModel.find({ isPublic: true })
                .sort({ date: -1 })
                .limit(limit)
                .skip(skip)
                .select('-adminId')
                .lean();

            const total = await ResponseModel.countDocuments({ isPublic: true });

            res.status(200).json({
                success: true,
                data: notices,
                pagination: {
                    page,
                    limit,
                    total,
                    pages: Math.ceil(total / limit)
                }
            });
        } catch (error) {
            console.error('Get notices error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error while fetching notices',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}

export default new FeedbackController();
