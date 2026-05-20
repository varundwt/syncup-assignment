'use client';

import type { Feed } from '../types/feed';

interface FeedCardProps {
  feed: Feed;
}

const formatTimestamp = (timestamp: string) => {
  return new Intl.DateTimeFormat('en-US', {
    dateStyle: 'medium',
    timeStyle: 'short',
  }).format(new Date(timestamp));
};

export default function FeedCard({ feed }: FeedCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition hover:border-slate-300 sm:p-6">
      <p className="text-base leading-7 text-slate-900">{feed.message}</p>
      <div className="mt-4 flex items-center justify-between text-sm text-slate-500">
        <span>{formatTimestamp(feed.createdAt)}</span>
        <span className="rounded-full bg-slate-100 px-2 py-1 text-slate-600">#{feed.id.slice(-4)}</span>
      </div>
    </article>
  );
}
