import http from 'http';
import app from './app';
import { connectMongo } from './config/db';
import { redisClient } from './config/redis';
import { attachSocket } from './sockets/socketHandler';
import dotenv from 'dotenv';

dotenv.config();

const PORT = Number(process.env.PORT) || 4000;

async function bootstrap() {
  try {
    await connectMongo();

    // Redis is optional for local development. Do not block startup if Redis is unavailable.
    redisClient.connect().catch((redisError) => {
      console.warn('Redis connection failed (caching disabled):', redisError instanceof Error ? redisError.message : 'unknown error');
    });

    const server = http.createServer(app);
    attachSocket(server);

    server.listen(PORT, () => {
      console.log(`Backend running on http://localhost:${PORT}`);
      console.log(`Health check: http://localhost:${PORT}/health`);
      console.log(`API: http://localhost:${PORT}/feed`);
    });
  } catch (error) {
    console.error('Server failed to start:', error);
    process.exit(1);
  }
}

bootstrap();
