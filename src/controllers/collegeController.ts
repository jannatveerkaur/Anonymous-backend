import { Request, Response } from 'express';
import College from '../models/College';

export class CollegeController {
    // @desc    Get all colleges
    // @route   GET /api/colleges
    // @access  Public
    async getColleges(req: Request, res: Response): Promise<void> {
        try {
            const colleges = await College.find({ isActive: true })
                .select('name location')
                .sort({ name: 1 });

            res.status(200).json({
                success: true,
                count: colleges.length,
                colleges
            });
        } catch (error) {
            console.error('Get colleges error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error while fetching colleges',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }

    // @desc    Add a new college
    // @route   POST /api/colleges
    // @access  Private (Admin only)
    async addCollege(req: Request, res: Response): Promise<void> {
        try {
            const { name, location } = req.body;

            if (!name || !location) {
                res.status(400).json({
                    success: false,
                    message: 'Please provide college name and location'
                });
                return;
            }

            // Check if college already exists
            const existingCollege = await College.findOne({ name });
            if (existingCollege) {
                res.status(400).json({
                    success: false,
                    message: 'College with this name already exists'
                });
                return;
            }

            const college = await College.create({
                name,
                location
            });

            res.status(201).json({
                success: true,
                message: 'College added successfully',
                college
            });
        } catch (error) {
            console.error('Add college error:', error);
            res.status(500).json({
                success: false,
                message: 'Server error while adding college',
                error: error instanceof Error ? error.message : 'Unknown error'
            });
        }
    }
}

export const collegeController = new CollegeController();
