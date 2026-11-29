import { fileURLToPath } from 'node:url';

import { isYearData } from '@annual-calendar/core';
import { serveStatic } from '@hono/node-server/serve-static';
import { cors } from 'hono/cors';
import { Hono } from 'hono';

import { deleteYear, readYear, storageMode, writeYear } from './store';

export const app = new Hono();

app.use('/api/*', cors());

const publicDir = fileURLToPath(new URL('../../../public/', import.meta.url));
app.use(
  '/*',
  serveStatic({
    root: publicDir,
    rewriteRequestPath: (path) =>
      path.includes('.') ? path : `${path === '/' ? '/index' : path}.html`,
  }),
);

app.get('/', (c) =>
  c.json({
    service: 'annual-calendar-api',
    endpoints: ['/api/health', '/api/years/:year'],
  }),
);

app.get('/api/health', (c) =>
  c.json({ ok: true, service: 'annual-calendar-api', storage: storageMode() }),
);

app.get('/api/years/:year', (c) => {
  const year = Number(c.req.param('year'));
  if (!Number.isInteger(year)) return c.json({ error: 'Invalid year' }, 400);
  const data = readYear(year);
  return data ? c.json(data) : c.json({ error: 'Not found' }, 404);
});

app.put('/api/years/:year', async (c) => {
  const year = Number(c.req.param('year'));
  const body: unknown = await c.req.json().catch(() => null);
  if (!Number.isInteger(year) || !isYearData(body) || body.year !== year) {
    return c.json({ error: 'Invalid payload' }, 400);
  }
  writeYear(body);
  return c.json({ ...body, persisted: storageMode() === 'file' });
});

app.delete('/api/years/:year', (c) => {
  const year = Number(c.req.param('year'));
  if (!Number.isInteger(year)) return c.json({ error: 'Invalid year' }, 400);
  deleteYear(year);
  return c.json({ year, deleted: true });
});
