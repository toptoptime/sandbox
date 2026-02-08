'use client';

import { useEffect, useState } from 'react';

export default function Home() {
  const [sessions, setSessions] = useState<unknown>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    fetch('http://localhost:3001/api/sessions')
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((data) => {
        setSessions(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return (
    <main className="mx-auto max-w-5xl px-6 py-10">
      <h1 className="mb-6 text-2xl font-semibold text-gray-800">Sessions</h1>

      {loading && (
        <p className="animate-pulse text-gray-500">Loading sessions...</p>
      )}

      {error && (
        <p className="rounded-lg bg-red-50 p-4 text-red-600">
          Error: {error}
        </p>
      )}

      {sessions && (
        <pre className="overflow-auto rounded-xl border border-gray-200 bg-white p-6 font-mono text-sm leading-relaxed text-gray-700 shadow-sm">
          {JSON.stringify(sessions, null, 2)}
        </pre>
      )}
    </main>
  );
}
