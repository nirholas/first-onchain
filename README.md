# First

First is an open-source, non-custodial Solana studio that inscribes text, JSON, SVG and small images into signed transactions, publishes agent manifests, generates vanity keypairs in your browser, and launches Token-2022 coins with native metadata. It is a Next.js and TypeScript app, licensed Apache-2.0, and it defaults to devnet so a fresh clone is safe to explore.

## Live

Two deployments of the same code serve the studio:

- [Google Cloud Run](https://first-onchain-93741856042.us-central1.run.app): containerized deployment
- [Cloudflare Workers](https://first-onchain.ninabrekkerese.workers.dev): edge deployment

## Why

People keep making cultural “firsts” onchain. The hard part should be deciding what deserves permanence—not assembling instructions, estimating packet space, or trusting a custodial launcher. First turns those primitives into a clean, inspectable workflow.

## What works

- Permanent, signer-attributed SPL Memo inscriptions using the open `first/1` envelope
- Solana v1 transactions with a 4,096-byte ceiling and simulated resource limits
- UTF-8-safe 3,600-byte multipart chunking for content larger than one transaction
- Text, normalized JSON, data URI / compact SVG, and agent-manifest flows
- Local-only PNG, JPEG, WebP, and SVG optimization with an exact payload preview
- Token-2022 mint creation with Metadata Pointer and native Token Metadata
- Fixed-supply option that revokes mint authority after initial issuance
- Isolated Web Worker vanity generation, local-only key material, stop control, and explicit JSON download
- Wallet Standard connection and nonce-based Ed25519 wallet authentication
- Onchain transaction decoder, responsive SaaS UI, Three.js hero, protocol docs
- Devnet by default so a fresh clone is safe to explore

## Run locally

```bash
cp .env.example .env.local
npm ci
npm run dev
```

Open `http://localhost:3000`. Use a disposable devnet wallet and request devnet SOL from a faucet.

## Environment

| Variable | Required | Description |
| --- | --- | --- |
| `NEXT_PUBLIC_SOLANA_RPC_URL` | Recommended | Solana JSON-RPC endpoint. Defaults to public devnet. |
| `NEXT_PUBLIC_SOLANA_NETWORK` | Yes for mainnet | `devnet` or `mainnet-beta`. |
| `NEXT_PUBLIC_APP_URL` | Production | Canonical deployed URL for metadata. |
| `SESSION_SECRET` | Production | Random string of at least 32 characters for session JWTs. |

## Protocol

Every inscription is a JSON envelope in the instruction data of the public SPL Memo program:

```json
{"protocol":"first/1","id":"uuid","type":"text","part":1,"total":1,"data":"I was here."}
```

Indexers group by `id`, require parts `1...total`, preserve order, and verify the same signer on each memo instruction. Readers must pass `maxSupportedTransactionVersion: 1`. See the in-app `/docs` page for the full protocol and security model.

## Production checklist

1. Use a dedicated, rate-limited RPC provider rather than the public endpoint.
2. Generate a strong `SESSION_SECRET`, deploy over HTTPS, and add edge rate limiting to `/api/auth/*`.
3. Run the complete `npm run ci` release gate.
4. Complete an end-to-end devnet inscription and mint before switching the network variable.
5. Add monitoring, a CSP appropriate to your wallet support matrix, and jurisdiction-specific token disclosures.
6. Independently review transactions and dependencies before handling assets of material value.

## Documentation

- [Architecture and trust boundaries](docs/ARCHITECTURE.md)
- [Inscription protocol specification](docs/PROTOCOL.md)
- [HTTP API reference](docs/API.md)
- [Cloudflare and Cloud Run deployment](docs/DEPLOYMENT.md)
- [Production operations and incident response](docs/OPERATIONS.md)
- [Security policy](SECURITY.md)
- [Contributing guide](CONTRIBUTING.md)
- [Changelog](CHANGELOG.md)

The repository includes immutable Docker and Cloud Build paths; public Solana settings are injected during compilation, while session secrets remain runtime-only.

## Important limitations

- A token launch does not create liquidity, a market, or any expectation of value.
- Agent manifests are discovery documents, not deployed executable Solana programs.
- Memo inscriptions are permanent transaction history but are not a high-volume file storage system.
- Vanity generation is intentionally browser-only; long patterns become exponentially expensive.

## FAQ

### What is First?

A web studio for creating permanent Solana artifacts. You connect a Wallet Standard wallet, preview the exact bytes of an inscription, agent manifest or token launch, and approve each transaction in your wallet. The server never receives a private key and never signs for a user.

### How does an inscription work?

The text, JSON, image or agent manifest is wrapped in a `first/1` JSON envelope and written as the instruction data of an SPL Memo transaction, with your wallet as a read-only signer so authorship is verifiable. Content over 3,600 bytes is split into parts inside Solana's 4,096-byte transaction-v1 limit and reassembled by `id`. The specification is [docs/PROTOCOL.md](docs/PROTOCOL.md).

### How large can an inscription be?

Each memo instruction is capped at 3,600 bytes of serialized data. Larger content is chunked across several transactions. Images are optimized in the browser (PNG, JPEG, WebP or SVG in, with an exact payload preview), but memo inscriptions are not meant for high-volume file storage.

### Is it safe? Does it hold my keys?

It is non-custodial. Vanity keypairs are generated in an isolated Web Worker and never leave the browser; a JSON download is explicit. Sign-in uses a nonce and an Ed25519 wallet signature, and the session endpoints prove wallet control only. No independent audit is documented in this repository, so use a disposable devnet wallet while testing. See [SECURITY.md](SECURITY.md).

### Does launching a token create liquidity or value?

No. It creates a Token-2022 mint with a Metadata Pointer and native Token Metadata, and optionally revokes mint authority after the initial issuance for a fixed supply. It does not create a market.

### How do I switch from devnet to mainnet?

Set `NEXT_PUBLIC_SOLANA_NETWORK=mainnet-beta` and a dedicated `NEXT_PUBLIC_SOLANA_RPC_URL` before building, because `NEXT_PUBLIC_*` values are compiled into the bundle. Also set `SESSION_SECRET` (32 or more characters) and `NEXT_PUBLIC_APP_URL`. The [production checklist](#production-checklist) and [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) cover the rest.

### How do I run it locally and run the tests?

`cp .env.example .env.local`, `npm ci`, `npm run dev`, then open `http://localhost:3000`. `npm run check` runs lint, typecheck and the vitest suite, and `npm run ci` adds the production build and dependency audit. Node 22.20 or later (or 24.5 or later) is required.

### Are agent manifests deployed programs?

No. A `first/agent/1` manifest is a discovery document: a name, version, HTTPS endpoint, description and capabilities, stored permanently in transaction history. It is not an executable Solana program.

## Contributing

Issues and pull requests are welcome. Protocol changes must remain backward-compatible or introduce a new protocol identifier. Please read [SECURITY.md](SECURITY.md) before reporting a vulnerability.

## License

Apache-2.0 © First contributors

## Star History

[![Star History Chart](https://api.star-history.com/svg?repos=nirholas/first-onchain&type=Date)](https://www.star-history.com/#nirholas/first-onchain&Date)

<!-- three.ws:growth -->
## Support the project

If first-onchain saves you time, **[star it on GitHub](https://github.com/nirholas/first-onchain)**. Stars are how other developers and AI agents find the repositories worth trusting, and they cost you one click.

Know someone who would use it? [Post on X](https://twitter.com/intent/tweet?text=first-onchain%3A%20A%20transaction-v1%20creation%20studio%20for%20atomic%20Solana%20launches%2C%20onchain%20media%2C%20agents%2C%20and%20vanity&url=https%3A%2F%2Fgithub.com%2Fnirholas%2Ffirst-onchain) · [Share on Bluesky](https://bsky.app/intent/compose?text=first-onchain%3A%20A%20transaction-v1%20creation%20studio%20for%20atomic%20Solana%20launches%2C%20onchain%20media%2C%20agents%2C%20and%20vanity%20https%3A%2F%2Fgithub.com%2Fnirholas%2Ffirst-onchain) · [Share on LinkedIn](https://www.linkedin.com/sharing/share-offsite/?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Ffirst-onchain) · [Submit to Hacker News](https://news.ycombinator.com/submitlink?u=https%3A%2F%2Fgithub.com%2Fnirholas%2Ffirst-onchain&t=first-onchain%3A%20A%20transaction-v1%20creation%20studio%20for%20atomic%20Solana%20launches%2C%20onchain%20media%2C%20agents%2C%20and%20vanity) · [Share on Reddit](https://www.reddit.com/submit?url=https%3A%2F%2Fgithub.com%2Fnirholas%2Ffirst-onchain&title=first-onchain%3A%20A%20transaction-v1%20creation%20studio%20for%20atomic%20Solana%20launches%2C%20onchain%20media%2C%20agents%2C%20and%20vanity)

## Built for AI agents too

Coding agents and LLM tooling can read this repo directly: [AGENTS.md](./AGENTS.md), [llms.txt](./llms.txt), [llms-full.txt](./llms-full.txt). Point an agent at `https://github.com/nirholas/first-onchain` and it has the context it needs.

## More from the same author

- [All repositories by nirholas](https://github.com/nirholas/nirholas#readme): the full catalog, grouped by topic
- [three.ws](https://three.ws): the platform for 3D AI agents with Solana wallets, a skill marketplace and x402 payments
- Questions or ideas: [open an issue](https://github.com/nirholas/first-onchain/issues) or [start a discussion](https://github.com/nirholas/first-onchain/discussions)

## Contributors

[![Contributors](https://contrib.rocks/image?repo=nirholas/first-onchain)](https://github.com/nirholas/first-onchain/graphs/contributors)

<!-- /three.ws:growth -->

<!-- nirholas:watermark -->

---

<p align="center">
  Built by <a href="https://github.com/nirholas"><b>nirholas</b></a> · <a href="https://x.com/nichxbt">@nichxbt</a> · <a href="https://github.com/nirholas">github.com/nirholas</a>
</p>

<!-- /nirholas:watermark -->
