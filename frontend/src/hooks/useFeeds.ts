'use client';

import { useEffect, useState, useCallback } from 'react';
import api from '../services/api';
import type { Feed, FeedResponse } from '../types/feed';

const normalizeFeed = (item: { _id?: string; message: string; createdAt: string }): Feed => ({
  id: item._id || item.createdAt,
  message: item.message,
  createdAt: item.createdAt,
});

export function useFeeds() {
  const [feeds, setFeeds] = useState<Feed[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const response = await api.get<FeedResponse>('/feed');
      const normalized = response.data.feeds
        .map(normalizeFeed)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      setFeeds(normalized);
    } catch (fetchError) {
      setError('Unable to load feed items. Please try again later.');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void refresh();
  }, [refresh]);

  const addFeed = useCallback((feed: Feed) => {
    setFeeds((previous) => {
      if (previous.some((item) => item.id === feed.id)) {
        return previous;
      }
      return [feed, ...previous];
    });
  }, []);

  return {
    feeds,
    loading,
    error,
    refresh,
    addFeed,
  };
}
