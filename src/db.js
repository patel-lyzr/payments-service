import pg from "pg";
import { POOL_SIZE, POOL_TIMEOUT_MS, IDLE_TIMEOUT_MS } from "./pool.js";

// One shared pool per process. When the pool is exhausted, acquire() waits up
// to POOL_TIMEOUT_MS, then throws — surfaced to the caller as a 503.
export const pool = new pg.Pool({
  connectionString: process.env.DATABASE_URL,
  max: POOL_SIZE,
  connectionTimeoutMillis: POOL_TIMEOUT_MS,
  idleTimeoutMillis: IDLE_TIMEOUT_MS,
});

export async function withConn(fn) {
  const client = await pool.connect(); // throws on pool exhaustion / timeout
  try { return await fn(client); }
  finally { client.release(); }
}
