import { Request, Response, NextFunction } from 'express';

export function errorHandler(err: Error, _req: Request, res: Response, _next: NextFunction) {
  console.error('Unhandled error:', err.message || err);
  return res.status(500).json({ error: 'Internal server error. Please try again later.' });
}
