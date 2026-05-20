'use client';

import { useEffect, useMemo, useRef } from 'react';
import FeedCard from '../components/FeedCard';
import { useFeeds } from '../hooks/useFeeds';
import { useSocket } from '../hooks/useSocket';
import type { Feed } from '../types/feed';

export default function HomePage() {
  const { feeds, loading, error, refresh, addFeed } = useFeeds();
  const feedListRef = useRef<HTMLDivElement | null>(null);

  useSocket((feed: Feed) => {
    addFeed(feed);
  });

  const sortedFeeds = useMemo(
    () => [...feeds].sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime()),
    [feeds]
  );

  useEffect(() => {
    if (sortedFeeds.length === 0) {
      return;
    }

    feedListRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  }, [sortedFeeds]);

  const content = () => {
    if (loading) {
      return (
        <div className="rounded-3xl border border-dashed border-slate-300 bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-700">Loading coaching feed...</p>
        </div>
      );
    }

    if (error) {
      return (
        <div className="rounded-3xl border border-red-200 bg-red-50 p-8 text-center shadow-sm">
          <p className="text-lg font-medium text-red-700">{error}</p>
          <button
            type="button"
            onClick={() => void refresh()}
            className="mt-4 inline-flex items-center rounded-full bg-red-600 px-5 py-2 text-sm font-semibold text-white transition hover:bg-red-700"
          >
            Retry
          </button>
        </div>
      );
    }

    if (sortedFeeds.length === 0) {
      return (
        <div className="rounded-3xl border border-slate-200 bg-white p-10 text-center shadow-sm">
          <p className="text-lg font-medium text-slate-700">No coaching updates yet.</p>
          <p className="mt-2 text-slate-500">Create a new feed item from the admin page to get started.</p>
        </div>
      );
    }

    return (
      <div ref={feedListRef} className="space-y-4">
        {sortedFeeds.map((feed) => (
          <FeedCard key={feed.id} feed={feed} />
        ))}
      </div>
    );
  };

  const handleRefresh = async () => {
    await refresh();
    feedListRef.current?.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-6xl flex-col px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 flex flex-col gap-6 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Realtime Coaching Feed</p>
          <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
            Live feed for hiring conversations
          </h1>
          <p className="mt-4 max-w-2xl text-slate-600 sm:text-base">
            New coach updates arrive instantly with Socket.IO, and Redis cache keeps reads fast for all viewers.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href="/admin"
            className="rounded-full bg-accent px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-600"
          >
            Add new feed
          </a>
          <button
            type="button"
            onClick={handleRefresh}
            className="rounded-full border border-slate-200 bg-white px-5 py-3 text-sm font-medium text-slate-700 transition hover:border-slate-300"
          >
            Refresh
          </button>
        </div>
      </header>

      <section className="space-y-6">{content()}</section>
    </main>
  );
}
