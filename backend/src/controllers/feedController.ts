import { Request, Response, NextFunction } from 'express';
import Feed from '../models/feedModel';
import { getCache, setCache, deleteCache } from '../services/cacheService';
import { broadcastNewFeed } from '../sockets/socketHandler';

const CACHE_KEY = 'coaching_feed_cache';
const CACHE_TTL_SECONDS = 60;

export async function getFeed(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
  try {
    const cached = await getCache(CACHE_KEY);

    if (cached) {
      // Return cached feed if available.
      return res.json({ source: 'cache', feeds: JSON.parse(cached) });
    }

    const feeds = await Feed.find().sort({ createdAt: -1 }).lean();
    await setCache(CACHE_KEY, JSON.stringify(feeds), CACHE_TTL_SECONDS);

    return res.json({ source: 'db', feeds });
  } catch (error) {
    return next(error);
  }
}

export async function createFeed(req: Request, res: Response, next: NextFunction): Promise<Response | void> {
  try {
    const { message } = req.body;

    if (!message || typeof message !== 'string' || message.trim().length === 0) {
      return res.status(400).json({ error: 'Message is required for a feed item.' });
    }

    const feedItem = await Feed.create({ message: message.trim() });
    await deleteCache(CACHE_KEY);
    broadcastNewFeed(feedItem);

    // Save feed item and return the newly created record.
    return res.status(201).json({ feed: feedItem });
  } catch (error) {
    return next(error);
  }
}
