# Security policy

Do not open a public issue for a suspected vulnerability. Use GitHub's private vulnerability reporting for this repository and include impact, reproduction steps, and a minimal proof of concept.

First never needs a seed phrase or private key. The vanity tool creates a keypair in browser memory and only exports it on explicit user action. If any hosted copy asks users to paste a secret key, treat it as malicious.

## Supported version

Security fixes target the latest release on `main`. Older commits and third-party forks are unsupported.

## Scope

Reports about wallet authentication, transaction construction, protocol parsing, key generation, secret exposure, dependency compromise, or the official deployments are in scope. Spam, social engineering, denial-of-service traffic, issues requiring a compromised user device, and vulnerabilities in Solana or wallet software without a First-specific impact are out of scope.

## Response process

Maintainers will acknowledge a complete report, reproduce it privately, prepare a tested fix, rotate affected secrets, and publish a coordinated advisory when appropriate. Do not access other users' data, submit mainnet transactions, or retain secrets while testing.

## Deployment expectations

Official deployments use HTTPS, HTTP-only SameSite cookies, exact-origin signature challenges, security headers, provider secret stores, and client-side wallet signing. Per-instance application throttling is not a replacement for distributed edge rate limiting. Operators are responsible for their RPC provider, monitoring, legal disclosures, and timely dependency upgrades.

<!-- pq-crypto:start -->
## Cryptography and post-quantum readiness

Reviewed 2026-12-10 against NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA) and FIPS 205 (SLH-DSA), NIST IR 8547 and NSA CNSA 2.0.

| Area | What this repository uses | Quantum status |
|---|---|---|
| Transport (Node.js) | TLS comes from the OpenSSL bundled with Node. `engines.node` is `^22.20.0 \|\| >=24.5.0`. | Node 22.20+ and 24.5+ bundle OpenSSL 3.5, which offers the hybrid X25519MLKEM768 key exchange (X25519 plus ML-KEM-768, FIPS 203) by default. Node 18 and 20 are end of life and bundle OpenSSL 3.0, which cannot negotiate it. |
| Solana keys | Solana accounts and transactions are signed with Ed25519. | Quantum-vulnerable. NIST IR 8547 deprecates EdDSA after 2030 and disallows it after 2035. Account keys can only move to a post-quantum scheme through a Solana protocol change; this repository will follow one when it ships. |

Dates that apply: NIST IR 8547 (final, October 2026) deprecates quantum-vulnerable signatures and key establishment (RSA, ECDSA, EdDSA, ECDH) after 2030 and disallows them after 2035, and disallows 112-bit symmetric ciphers in 2030. CNSA 2.0 requires quantum-resistant algorithms in new US National Security System acquisitions from 2027-01-01. AES-256 and SHA-256 or stronger keep their security margin against quantum search.

Report a weakness in this section the same way as any other vulnerability. To re-run the scan: `node scripts/pq-scan.mjs <path-to-this-repo>` from [nirholas/three.ws](https://github.com/nirholas/three.ws).
<!-- pq-crypto:end -->
