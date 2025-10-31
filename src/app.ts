import express, { Application, Request, Response } from 'express';
import bodyParser from 'body-parser';
import cors from 'cors';
import helmet from 'helmet';
import feedbackRoutes from './routes/feedback';
import authRoutes from './routes/auth';
import collegesRoutes from './routes/colleges';
import { errorHandler, notFound } from './middleware/errorHandler';
import config from './config/config';

const app: Application = express();

// Security Middleware
app.use(helmet());

// CORS Configuration
app.use(cors(config.corsOptions));

// Body Parser Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(express.json());

// Health check route
app.get('/health', (req: Request, res: Response) => {
    res.status(200).json({
        success: true,
        message: 'Anonymous Feedback Portal API is running',
        timestamp: new Date().toISOString()
    });
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/feedback', feedbackRoutes);
app.use('/api/colleges', collegesRoutes);

// Welcome route
app.get('/', (req: Request, res: Response) => {
    res.json({
        message: 'Welcome to Anonymous Feedback Portal API',
        version: '1.0.0',
        endpoints: {
            health: '/health',
            auth: '/api/auth',
            feedback: '/api/feedback',
            colleges: '/api/colleges'
        }
    });
});

// Error Handling Middleware (must be last)
app.use(notFound);
app.use(errorHandler);

export default app;
