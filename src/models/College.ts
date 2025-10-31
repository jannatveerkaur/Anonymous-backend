import mongoose, { Schema, model, Document } from 'mongoose';

// College interface
export interface ICollege extends Document {
  name: string;
  location: string;
  isActive: boolean;
  createdAt: Date;
}

const collegeSchema = new Schema({
    name: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    location: {
        type: String,
        required: true,
        trim: true
    },
    isActive: {
        type: Boolean,
        default: true
    },
    createdAt: {
        type: Date,
        default: Date.now
    }
}, { 
    timestamps: true,
    collection: 'colleges'
});

// Index for searching
collegeSchema.index({ name: 1 });
collegeSchema.index({ location: 1 });

const College = model<ICollege>('College', collegeSchema);

export default College;
