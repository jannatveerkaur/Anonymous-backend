import mongoose, { Document, Schema } from 'mongoose';

// Response interface for Admin Responses
export interface IResponse extends Document {
  adminId: mongoose.Types.ObjectId;
  adminName: string;
  message: string;
  title: string;
  date: Date;
  isPublic: boolean;
  relatedFeedbackIds?: string[];
}

// Response Schema
const ResponseSchema: Schema = new Schema(
  {
    adminId: {
      type: Schema.Types.ObjectId,
      ref: 'User',
      required: true,
      index: true
    },
    adminName: {
      type: String,
      required: true,
      trim: true
    },
    title: {
      type: String,
      required: true,
      trim: true,
      maxlength: 200
    },
    message: {
      type: String,
      required: true,
      trim: true,
      minlength: 10,
      maxlength: 1000
    },
    date: {
      type: Date,
      default: Date.now,
      index: true
    },
    isPublic: {
      type: Boolean,
      default: true
    },
    relatedFeedbackIds: [{
      type: String,
      trim: true
    }]
  },
  {
    timestamps: true,
    collection: 'responses'
  }
);

// Index for better query performance
ResponseSchema.index({ date: -1, isPublic: 1 });

export default mongoose.model<IResponse>('Response', ResponseSchema);
