// This file defines TypeScript types and interfaces used throughout the backend application.

import { Request } from 'express';
import { IUser } from '../models/User';

// Extend Express Request to include user
export interface AuthRequest extends Request {
  user?: IUser;
}

// Feedback Request Types
export interface CreateFeedbackRequest {
  college: string;
  category: 'Teacher' | 'Course' | 'Infrastructure';
  message: string;
  rating: number;
}

// Admin Login Request
export interface LoginRequest {
  email: string;
  password: string;
}

// Admin Response Request
export interface CreateResponseRequest {
  title: string;
  message: string;
  relatedFeedbackIds?: string[];
}

// Analytics Response Types
export interface FeedbackAnalytics {
  totalFeedbacks: number;
  averageRating: number;
  categoryBreakdown: CategoryBreakdown[];
  ratingDistribution: RatingDistribution[];
  recentFeedbacks: number;
}

export interface CategoryBreakdown {
  category: string;
  count: number;
  averageRating: number;
}

export interface RatingDistribution {
  rating: number;
  count: number;
}

// API Response Types
export interface ApiResponse<T = any> {
  success: boolean;
  message: string;
  data?: T;
  error?: string;
}

export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    pages: number;
  };
}
export interface AuthPayload {
    email: string;
    password: string;
}

export interface JwtPayload {
    userId: string;
    email: string;
}