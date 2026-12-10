# AGENTS.md

Operating notes for AI coding agents (Claude Code, Codex, Cursor, Copilot and others) working in this repository. Everything here is derived from the files actually in the tree, so trust it over guesses, and update it when the facts change.

## What this repository is

First: a Next.js 16 and TypeScript studio for Solana. It inscribes text, JSON, SVG and small images as SPL Memo transactions in the `first/1` envelope, publishes `first/agent/1` manifests, generates vanity keypairs in a browser Web Worker, and launches Token-2022 coins. Non-custodial: the server never sees a private key. Devnet by default.

- Live: https://first-onchain-93741856042.us-central1.run.app (Cloud Run) and https://first-onchain.ninabrekkerese.workers.dev (Cloudflare Workers)
- Source: https://github.com/nirholas/first-onchain
- License: Apache License 2.0 (see the LICENSE file)

## Repository layout

- `app/`: App Router pages (`/`, `/studio`, `/explore`, `/docs`), `robots.ts`, `sitemap.ts` and the API routes under `app/api` (`health`, `auth/nonce`, `auth/verify`, `auth/session`)
- `components/`: UI, including `studio.tsx` (all creation flows) and `orb.tsx` (Three.js hero)
- `lib/`: protocol and validation code (`inscribe.ts`, `validation.ts`, `image-artifact.ts`, `auth.ts`, `rate-limit.ts`, `site.ts`)
- `public/`: `vanity-worker.js` and the site's `llms.txt`
- `tests/`: vitest suites, one per `lib/` module
- `docs/`: `PROTOCOL.md`, `ARCHITECTURE.md`, `API.md`, `DEPLOYMENT.md`, `OPERATIONS.md`
- `Dockerfile`, `cloudbuild.yaml`, `wrangler.jsonc`, `open-next.config.ts`: Cloud Run and Cloudflare deployment

## Setup

```bash
npm install
```

## Commands

| Task | Command |
|---|---|
| dev | `npm run dev` |
| start | `npm start` |
| build | `npm run build` |
| test | `npm test` |
| lint | `npm run lint` |
| typecheck | `npm run typecheck` |
| check | `npm run check` |
| build image | `docker build .` |

Run the test and lint commands above before you consider a change finished. If a command fails on code you did not touch, say so in your report instead of silently skipping it.

## Conventions

- TypeScript runs in strict mode; do not loosen `tsconfig.json` to make an error go away.
- `.env` files are gitignored; never commit credentials, and read configuration from environment variables.
- Commit messages follow Conventional Commits (`type(scope): summary`), matching the existing history.
- Read `CONTRIBUTING.md` before opening a pull request.
- User-visible changes get an entry in `CHANGELOG.md`.
- Read the surrounding code before adding to it, and match its naming, file organisation and error-handling style.
- Keep `README.md` accurate: if a change alters behaviour, commands or configuration, update the docs in the same commit.
- Do not leave TODO comments, stub functions, placeholder data or commented-out code behind. Finish what you start or leave it out.
- Small, focused commits with a subject line that describes the change, not the act of committing.

## Rules specific to this repository

- Protocol changes must stay backward-compatible or introduce a new protocol identifier. Existing `first/1` envelopes are immutable (`docs/PROTOCOL.md`).
- A memo instruction is capped at 3,600 bytes (`MAX_MEMO_BYTES` in `lib/constants.ts`) inside the 4,096-byte transaction-v1 limit.
- `NEXT_PUBLIC_*` values are compiled into the bundle at build time. `SESSION_SECRET` is runtime-only and must be 32 or more characters in production.
- Never log or persist key material. Vanity generation stays in the browser Web Worker.
- `npm run ci` is the release gate: lint, typecheck, tests, build and the production dependency audit.

## Where to raise things

- Bugs and feature requests: https://github.com/nirholas/first-onchain/issues
- Questions and ideas: https://github.com/nirholas/first-onchain/discussions
- Security issues: follow `SECURITY.md`, never a public issue.
