'use client';

import { useEffect } from 'react';
import { getSocket } from '../lib/socket';
import type { Feed } from '../types/feed';

export function useSocket(onNewFeed: (feed: Feed) => void) {
  useEffect(() => {
    const socket = getSocket();

    const handleFeedUpdate = (payload: Feed) => {
      const normalizedFeed: Feed = {
        id: payload.id || payload.createdAt,
        message: payload.message,
        createdAt: payload.createdAt,
      };
      onNewFeed(normalizedFeed);
    };

    socket.on('feed:update', handleFeedUpdate);

    socket.on('connect', () => {
      console.log('Socket connected:', socket.id);
    });

    socket.on('reconnect_attempt', () => {
      console.log('Socket attempting reconnect');
    });

    return () => {
      socket.off('feed:update', handleFeedUpdate);
      socket.off('connect');
      socket.off('reconnect_attempt');
    };
  }, [onNewFeed]);
}
