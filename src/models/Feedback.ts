import mongoose, { Schema, model, Document } from 'mongoose';

// Feedback categories enum
export enum FeedbackCategory {
  TEACHER = 'Teacher',
  COURSE = 'Course',
  INFRASTRUCTURE = 'Infrastructure'
}

// Feedback interface
export interface IFeedback extends Document {
  feedbackId: string;
  college: string;
  category: FeedbackCategory;
  message: string;
  rating: number;
  timestamp: Date;
  isAddressed: boolean;
  adminResponse?: string;
}

const feedbackSchema = new Schema({
    feedbackId: {
        type: String,
        required: true,
        unique: true,
        index: true
    },
    college: {
        type: String,
        required: true,
        trim: true,
        index: true
    },
    category: {
        type: String,
        required: true,
        enum: Object.values(FeedbackCategory),
        index: true
    },
    message: {
        type: String,
        required: true,
        trim: true,
        minlength: 10,
        maxlength: 1000
    },
    rating: {
        type: Number,
        required: true,
        min: 1,
        max: 5
    },
    timestamp: {
        type: Date,
        default: Date.now,
        index: true
    },
    isAddressed: {
        type: Boolean,
        default: false
    },
    adminResponse: {
        type: String,
        trim: true,
        maxlength: 500
    }
}, {
    timestamps: true,
    collection: 'feedbacks'
});

// Indexes for better query performance
feedbackSchema.index({ category: 1, timestamp: -1 });
feedbackSchema.index({ rating: 1 });

const Feedback = model<IFeedback>('Feedback', feedbackSchema);

export default Feedback;
