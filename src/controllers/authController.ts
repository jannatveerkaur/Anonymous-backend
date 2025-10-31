import { Request, Response } from 'express';
import jwt, { Secret, SignOptions } from 'jsonwebtoken';
import User, { IUser } from '../models/User';
import { LoginRequest, AuthRequest } from '../types/index';

// Generate JWT Token
const generateToken = (id: string): string => {
  const jwtSecret = process.env.JWT_SECRET || 'your-secret-key-change-in-production';
  const jwtExpire = process.env.JWT_EXPIRE || '7d';

  const secret: Secret = jwtSecret as Secret;
  const signOptions: SignOptions = { expiresIn: jwtExpire } as SignOptions;

  return jwt.sign({ id }, secret, signOptions);
};

export class AuthController {
    // @desc    Login admin
    // @route   POST /api/auth/login
    // @access  Public
    async login(req: Request, res: Response): Promise<void> {
      try {
        const { email, password }: LoginRequest = req.body;

        // Validation
        if (!email || !password) {
          res.status(400).json({
            success: false,
            message: 'Please provide email and password'
          });
          return;
        }

        // Basic email validation
        const emailRegex = /^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/;
        if (!emailRegex.test(email)) {
          res.status(400).json({
            success: false,
            message: 'Please provide a valid email address'
          });
          return;
        }

        // Password length validation
        if (password.length < 6) {
          res.status(400).json({
            success: false,
            message: 'Password must be at least 6 characters'
          });
          return;
        }

        // Check if user exists
        let user = await User.findOne({ email }).select('+password');

        // If user doesn't exist, create new user automatically
        if (!user) {
          user = await User.create({
            email,
            password,
            name: email.split('@')[0], // Use email prefix as name
            role: 'admin',
            isActive: true
          });
          
          console.log(`New user auto-registered: ${email}`);
        } else {
          // Check if user is active
          if (!user.isActive) {
            res.status(401).json({
              success: false,
              message: 'Account is inactive. Please contact administrator.'
            });
            return;
          }

          // Verify password for existing users
          const isPasswordMatch = await user.comparePassword(password);

          if (!isPasswordMatch) {
            res.status(401).json({
              success: false,
              message: 'Invalid credentials'
            });
            return;
          }
        }

        // Update last login
        user.lastLogin = new Date();
        await user.save();

        // Generate token
        const token = this.generateToken(user);

        res.status(200).json({
          success: true,
          message: 'Login successful',
          data: {
            token,
            user: {
              id: user._id,
              email: user.email,
              name: user.name,
              role: user.role
            }
          }
        });
      } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({
          success: false,
          message: 'Server error during login',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    // Logic for generating JWT token
    generateToken(user: IUser): string {
        return generateToken(user._id.toString());
    }

    // @desc    Get current logged in admin
    // @route   GET /api/auth/me
    // @access  Private
    async getMe(req: AuthRequest, res: Response): Promise<void> {
      try {
        if (!req.user) {
          res.status(401).json({
            success: false,
            message: 'Not authenticated'
          });
          return;
        }

        const user = await User.findById(req.user._id);

        res.status(200).json({
          success: true,
          data: {
            id: user?._id,
            email: user?.email,
            name: user?.name,
            role: user?.role,
            lastLogin: user?.lastLogin
          }
        });
      } catch (error) {
        res.status(500).json({
          success: false,
          message: 'Server error',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }

    // @desc    Register new admin (for development/seeding)
    // @route   POST /api/auth/register
    // @access  Private (SuperAdmin only)
    async register(req: Request, res: Response): Promise<void> {
      try {
        const { email, password, name, role } = req.body;

        // Validation
        if (!email || !password || !name) {
          res.status(400).json({
            success: false,
            message: 'Please provide all required fields'
          });
          return;
        }

        // Check if user already exists
        const userExists = await User.findOne({ email });

        if (userExists) {
          res.status(400).json({
            success: false,
            message: 'Admin with this email already exists'
          });
          return;
        }

        // Create user
        const user = await User.create({
          email,
          password,
          name,
          role: role || 'admin'
        });

        // Generate token
        const token = this.generateToken(user);

        res.status(201).json({
          success: true,
          message: 'Admin registered successfully',
          data: {
            token,
            user: {
              id: user._id,
              email: user.email,
              name: user.name,
              role: user.role
            }
          }
        });
      } catch (error) {
        console.error('Register error:', error);
        res.status(500).json({
          success: false,
          message: 'Server error during registration',
          error: error instanceof Error ? error.message : 'Unknown error'
        });
      }
    }
}
