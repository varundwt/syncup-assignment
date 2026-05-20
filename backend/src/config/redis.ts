import { createClient } from 'redis';
import dotenv from 'dotenv';

dotenv.config();

const REDIS_URL = process.env.REDIS_URL || 'redis://127.0.0.1:6379';

export const redisClient = createClient({
  url: REDIS_URL,
  socket: {
    reconnectStrategy: false,
  },
  disableOfflineQueue: true,
});

redisClient.on('error', (error) => {
  console.warn('Redis connection warning (cache disabled):', error.message);
});

redisClient.on('connect', () => {
  console.log('Connected to Redis');
});
