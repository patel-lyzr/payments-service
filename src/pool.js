// Postgres connection pool config for the payments service.
// These numbers are tuned for checkout fan-out (orders + inventory + tender).
export const POOL_SIZE = 4;         // max concurrent DB connections
export const POOL_TIMEOUT_MS = 250; // how long a checkout waits for a free conn
export const IDLE_TIMEOUT_MS = 30000;
