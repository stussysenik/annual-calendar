import { serve } from '@hono/node-server';

import { app } from './app.js';

const port = Number(process.env.PORT ?? 8787);
const server = serve({ fetch: app.fetch, port });

console.log(`api ready on http://localhost:${port}`);

process.on('SIGINT', () => {
  server.close();
  process.exit(0);
});

process.on('SIGTERM', () => {
  server.close((error) => {
    process.exit(error ? 1 : 0);
  });
});
