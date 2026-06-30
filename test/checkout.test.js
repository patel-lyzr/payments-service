import { test } from "node:test";
import assert from "node:assert";
import { POOL_SIZE, POOL_TIMEOUT_MS } from "../src/pool.js";

// Guardrail: the pool must be sized for checkout fan-out. If someone shrinks
// it below what peak concurrency needs, checkout starves under load.
test("pool is sized for checkout fan-out", () => {
  assert.ok(POOL_SIZE >= 12, `POOL_SIZE ${POOL_SIZE} too small for checkout fan-out`);
  assert.ok(POOL_TIMEOUT_MS >= 1000, `POOL_TIMEOUT_MS ${POOL_TIMEOUT_MS} too aggressive`);
});
