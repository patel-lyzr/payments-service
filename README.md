# payments-service

Nordstrom **payments / checkout** service. `POST /checkout` reserves inventory,
creates the order, and records tender in one short DB transaction. Latency- and
error-sensitive: every checkout holds a pooled Postgres connection for the whole
round-trip, so the connection pool (`src/pool.js`) is the critical tunable.

Observability: emits `PaymentTxn` events to New Relic (`appName=payments`).
On-call: `team-payments` (see the triage agent's service-ownership map).

## Run
```bash
npm install && DATABASE_URL=postgres://… npm start   # :8080
```
