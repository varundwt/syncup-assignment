'use client';

import { useState } from 'react';
import api from '../../services/api';

export default function AdminPage() {
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [status, setStatus] = useState<{ type: 'success' | 'error'; message: string } | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (message.trim().length === 0) {
      setStatus({ type: 'error', message: 'Please enter a message before sending.' });
      return;
    }

    setSubmitting(true);
    setStatus(null);

    try {
      await api.post('/feed', { message: message.trim() });
      setMessage('');
      setStatus({ type: 'success', message: 'Feed item delivered to all viewers.' });
    } catch (error) {
      setStatus({ type: 'error', message: 'Unable to send feed. Please try again.' });
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <main className="mx-auto flex min-h-screen max-w-4xl flex-col px-4 py-10 sm:px-6 lg:px-8">
      <header className="mb-10 rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-500">Admin panel</p>
        <h1 className="mt-3 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">
          Publish coaching updates instantly
        </h1>
        <p className="mt-4 max-w-2xl text-slate-600 sm:text-base">
          Use this page to add new feed items. Backend will invalidate Redis cache and broadcast the update.
        </p>
      </header>

      <section className="rounded-[2rem] border border-slate-200 bg-white p-8 shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="message" className="block text-sm font-medium text-slate-700">
              Coaching message
            </label>
            <textarea
              id="message"
              rows={6}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              className="mt-2 w-full rounded-3xl border border-slate-300 bg-slate-50 px-4 py-3 text-slate-900 shadow-sm focus:border-accent focus:outline-none focus:ring-2 focus:ring-accent/20"
              placeholder="Write a helpful coaching tip, interview note, or candidate encouragement."
            />
          </div>

          <button
            type="submit"
            disabled={submitting}
            className="inline-flex min-h-[3rem] items-center justify-center rounded-full bg-accent px-6 py-3 text-sm font-semibold text-white transition hover:bg-blue-600 disabled:cursor-not-allowed disabled:bg-slate-300"
          >
            {submitting ? 'Sending...' : 'Send feed item'}
          </button>

          {status ? (
            <div
              className={`rounded-3xl px-5 py-4 text-sm ${
                status.type === 'success' ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
              }`}
            >
              {status.message}
            </div>
          ) : null}
        </form>
      </section>
    </main>
  );
}
