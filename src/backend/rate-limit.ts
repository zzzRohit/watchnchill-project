import { IncomingMessage } from 'http';
import { redis } from '@/backend/redis/client';

const RATE_LIMIT_WINDOW_MS = parseInt(process.env.RATE_LIMIT_WINDOW_MS || '60000', 10); // 1 minute
const RATE_LIMIT_MAX_REQUESTS = parseInt(process.env.RATE_LIMIT_MAX_REQUESTS || '360', 10);
const RATE_LIMIT_KEY_PREFIX = 'rl:';

// Lua script: increment key, set expiry on first request in window, return current count
const LUA_SCRIPT = `
  local current = redis.call('INCR', KEYS[1])
  if current == 1 then
    redis.call('PEXPIRE', KEYS[1], ARGV[1])
  end
  return current
`;

function getClientIp(req: IncomingMessage): string {
  const forwarded = req.headers['x-forwarded-for'];
  if (forwarded) {
    const first = typeof forwarded === 'string' ? forwarded.split(',')[0] : forwarded[0];
    return first?.trim() ?? req.socket.remoteAddress ?? 'unknown';
  }
  const realIp = req.headers['x-real-ip'];
  if (realIp) {
    return typeof realIp === 'string' ? realIp : realIp[0] ?? 'unknown';
  }
  return req.socket.remoteAddress ?? 'unknown';
}

// In-memory fallback when Redis is unavailable (per-process, not distributed)
const memoryStore = new Map<string, { count: number; resetAt: number }>();
const MEMORY_CLEANUP_INTERVAL_MS = 60_000;

function cleanupMemoryStore() {
  const now = Date.now();
  for (const [key, data] of memoryStore.entries()) {
    if (data.resetAt <= now) memoryStore.delete(key);
  }
}
let cleanupTimer: NodeJS.Timeout | null = null;

async function checkMemoryRateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
  const now = Date.now();
  const key = ip;
  let entry = memoryStore.get(key);
  if (!entry || entry.resetAt <= now) {
    entry = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS };
    memoryStore.set(key, entry);
  }
  entry.count += 1;
  if (!cleanupTimer) {
    cleanupTimer = setInterval(cleanupMemoryStore, MEMORY_CLEANUP_INTERVAL_MS);
    cleanupTimer.unref();
  }
  const allowed = entry.count <= RATE_LIMIT_MAX_REQUESTS;
  const remaining = Math.max(0, RATE_LIMIT_MAX_REQUESTS - entry.count);
  return { allowed, remaining };
}

const REDIS_RATE_LIMIT_TIMEOUT_MS = parseInt(process.env.RATE_LIMIT_REDIS_TIMEOUT_MS || '1500', 10);

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return new Promise<T>((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('redis rate-limit timeout')), ms);
    promise.then(
      value => {
        clearTimeout(timer);
        resolve(value);
      },
      err => {
        clearTimeout(timer);
        reject(err);
      }
    );
  });
}

async function checkRedisRateLimit(ip: string): Promise<{ allowed: boolean; remaining: number }> {
  const key = `${RATE_LIMIT_KEY_PREFIX}${ip}`;
  const windowMs = RATE_LIMIT_WINDOW_MS.toString();
  const current = (await redis.eval(LUA_SCRIPT, 1, key, windowMs)) as number;
  const allowed = current <= RATE_LIMIT_MAX_REQUESTS;
  const remaining = Math.max(0, RATE_LIMIT_MAX_REQUESTS - current);
  return { allowed, remaining };
}

export async function checkRateLimit(req: IncomingMessage): Promise<{ allowed: boolean; remaining: number }> {
  const ip = getClientIp(req);
  try {
    return await withTimeout(checkRedisRateLimit(ip), REDIS_RATE_LIMIT_TIMEOUT_MS);
  } catch {
    return await checkMemoryRateLimit(ip);
  }
}

export function getRateLimitConfig(): {
  windowMs: number;
  maxRequests: number;
} {
  return { windowMs: RATE_LIMIT_WINDOW_MS, maxRequests: RATE_LIMIT_MAX_REQUESTS };
}

// Socket.IO: max concurrent connections per IP
const SOCKET_CONN_MAX_PER_IP = parseInt(process.env.RATE_LIMIT_SOCKET_MAX_PER_IP || '10', 10);
const SOCKET_KEY_PREFIX = 'rl:socket:';

export function getSocketConnLimit(): number {
  return SOCKET_CONN_MAX_PER_IP;
}

export async function checkSocketConnectionAllowed(ip: string): Promise<{ allowed: boolean }> {
  const key = `${SOCKET_KEY_PREFIX}${ip}`;
  try {
    const current = await redis.incr(key);
    if (current === 1) await redis.expire(key, 3600); // 1h TTL so key is cleaned if client never disconnects cleanly
    return { allowed: current <= SOCKET_CONN_MAX_PER_IP };
  } catch {
    return { allowed: true }; // allow on Redis failure to avoid blocking all connections
  }
}

export async function decrementSocketConnection(ip: string): Promise<void> {
  const key = `${SOCKET_KEY_PREFIX}${ip}`;
  try {
    await redis.decr(key);
  } catch {
    // ignore
  }
}
