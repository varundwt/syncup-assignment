import { redisClient } from '../config/redis';

export async function getCache(key: string): Promise<string | null> {
  try {
    return await redisClient.get(key);
  } catch (error) {
    // Redis is optional for local development
    return null;
  }
}

export async function setCache(key: string, value: string, ttlSeconds: number): Promise<void> {
  try {
    await redisClient.set(key, value, { EX: ttlSeconds });
  } catch (error) {
    // Redis is optional for local development
    console.warn('Cache set failed (continuing without cache):', error instanceof Error ? error.message : 'unknown error');
  }
}

export async function deleteCache(key: string): Promise<void> {
  try {
    await redisClient.del(key);
  } catch (error) {
    // Redis is optional for local development
    console.warn('Cache delete failed (continuing without cache):', error instanceof Error ? error.message : 'unknown error');
  }
}
