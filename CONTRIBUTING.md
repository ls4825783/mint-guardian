# Contributing

Thanks for looking at Mint Guardian. The useful contributions are bug fixes, tests, documentation, and carefully scoped contract changes. Safety verdicts about a mint belong on the registry (if you hold an Agent ID) or in a GitHub issue that includes evidence someone else can open. They do not belong in a pull request that only asserts an opinion.

## Before you start

- Read [SECURITY.md](SECURITY.md) before touching the holder check, pause, or deployment scripts.
- `contracts/MintGuardian.sol` and `contracts/MockAgentId.sol` are the source published for the contracts described in the README. A change to either file changes the source people will compare with BSC. Call that out in the pull request, and say clearly that the existing mainnet address will keep running the old bytecode until someone deploys a new one.
- `test/fixtures/bsc-mainnet-mintguardian.hex` is the runtime code of that mainnet deployment. CI fails when the Solidity no longer matches it. Do not edit the fixture to silence that failure. A new deployment needs a new fixture, a new address, and a README that still names the old address.
- Do not deploy `MockAgentId` to BSC mainnet, and do not point a mainnet `MintGuardian` at any registry other than `0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F`. The scripts in `script/` refuse those two mistakes. A local or testnet deploy is fine.
- Do not commit private keys, seed phrases, `.env` files, or signed transactions. Forge reads the key from the environment or a keystore at deploy time.

## Setup

Install [Foundry](https://book.getfoundry.sh/getting-started/installation) and Node.js 20 or newer. Clone with submodules so `forge-std` is present:

```bash
git clone --recurse-submodules https://github.com/ls4825783/mint-guardian.git
cd mint-guardian
```

If `lib/forge-std` is empty:

```bash
git submodule update --init --recursive
```

## Checks

```bash
forge test
npm test
npm run check
```

`npm test` covers report merging, the curated seed list, evidence-link labels, and the wallet write gate. `forge test` covers the registry and the deployment guards. `npm run check` is a syntax check of the frontend scripts.

Serve the page from the `frontend` directory. The deployed `index.html` is self-contained, with its CSS, script, and curated list inline.

```bash
python3 -m http.server 8080 -d frontend
```

## Pull requests

- Describe the behavior change and how you tested it.
- Keep contract changes and frontend changes understandable on their own. If a contract change needs a new deployment, say so in the description and in [CHANGELOG.md](CHANGELOG.md).
- If you edit the curated list, change both `frontend/src/seed-reports.js` and the inline `SEED_REPORTS` in `frontend/index.html`, and keep the stat placeholders in sync. The seed test fails when they drift.
- Prefer a small patch with a test over a broad rewrite.

## Reporting issues

Use the issue templates. A vulnerability goes to the contact in [SECURITY.md](SECURITY.md), not to a public issue.

[CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) applies to issues, pull requests, and other project spaces.
