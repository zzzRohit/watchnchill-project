import { createServer } from 'http';
import { parse } from 'url';
import next from 'next';
import { initSocketIO } from './src/backend/socket';
import { checkRateLimit, getRateLimitConfig } from './src/backend/rate-limit';

const dev = process.env.NODE_ENV !== 'production';
const hostname = process.env.HOSTNAME || (dev ? 'localhost' : '0.0.0.0');
const port = parseInt(process.env.PORT || '3000');

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

app.prepare().then(() => {
  const { windowMs } = getRateLimitConfig();
  const retryAfterSec = Math.ceil(windowMs / 1000);

  const httpServer = createServer(async (req, res) => {
    try {
      if (req.url && (req.url === '/health')) {
        res.statusCode = 200;
        res.setHeader('content-type', 'text/plain; charset=utf-8');
        res.setHeader('cache-control', 'no-store');
        res.end("heart beating");
        return;
      }

      if (!dev) {
        const { allowed, remaining } = await checkRateLimit(req);
        res.setHeader('X-RateLimit-Limit', String(getRateLimitConfig().maxRequests));
        res.setHeader('X-RateLimit-Remaining', String(remaining));
        if (!allowed) {
          res.statusCode = 429;
          res.setHeader('Retry-After', String(retryAfterSec));
          res.setHeader('content-type', 'text/plain; charset=utf-8');
          res.end('Too Many Requests');
          return;
        }
      }

      const parsedUrl = parse(req.url!, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error occurred handling', req.url, err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  });

  // Initialize Socket.IO with the TypeScript implementation
  initSocketIO(httpServer);

  httpServer
    .once('error', err => {
      console.error(err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log(`> Ready on http://${hostname}:${port}`);
      console.log(`> Socket.IO server running on path: /api/socket/io`);
    });
});
