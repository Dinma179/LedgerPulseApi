# LedgerPulseApi

LedgerPulseApi gives teams live, contract-level pulse checks on Stellar instead of raw ledger dumps. It tracks contract calls, storage growth, and error spikes, then sends webhook alerts the moment a metric crosses a set limit. Fast to deploy, easy to read, and made for on-call engineers.

## Why it exists
Raw ledger history answers "what happened" long after an incident. LedgerPulseApi answers "what changed on my contract right now" and pushes an alert before users notice.

## What you get
- Contract-level call counts, storage growth, and error spikes.
- Plain threshold rules with webhook alerts.
- Readable metric snapshots for on-call engineers.
- Node 22+ TypeScript service with Vitest unit tests.

## Quick start
```bash
npm ci
npm run dev
npm test
```

## Position
A compact Stellar contract monitoring API for small teams that need live signal, not a full chain indexer.
