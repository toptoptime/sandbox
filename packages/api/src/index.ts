import { Hono } from 'hono';
import { cors } from 'hono/cors';
import { serve } from '@hono/node-server';
import { getSessions } from '@interview/db';

const app = new Hono();

app.use('*', cors());

app.get('/api/sessions', async (c) => {
  const sessions = await getSessions();
  return c.json(sessions);
});

serve({ fetch: app.fetch, port: 3001 }, (info) => {
  console.log(`API server running on http://localhost:${info.port}`);
});
