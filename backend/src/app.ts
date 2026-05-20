import express, { Application, Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import feedRoutes from './routes/feedRoutes';
import { errorHandler } from './middleware/errorMiddleware';
import { loggerMiddleware } from './middleware/loggerMiddleware';

dotenv.config();

// Create Express application.
const app: Application = express();

// Middleware to parse JSON request bodies.
app.use(express.json());

// Simple request logger for debugging and production observability.
app.use(loggerMiddleware);

// Configure CORS for frontend and production safety.
const allowedOrigin = process.env.FRONTEND_URL || 'http://localhost:3000';
app.use(
  cors({
    origin: allowedOrigin,
    methods: ['GET', 'POST'],
  })
);

// Health check route helps deployment platforms verify the service is running.
app.get('/health', (_req: Request, res: Response) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Feed routes handle the main user-facing API.
app.use('/feed', feedRoutes);

// Centralized error handling middleware.
app.use(errorHandler);

export default app;
