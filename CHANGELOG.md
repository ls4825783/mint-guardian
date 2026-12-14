# Changelog

The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/). Version numbers aim at [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

The BSC mainnet registry is not upgradeable. A version tag in this repository does not change the contract at `0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2`.

## [Unreleased]

### Changed

- The page no longer calls all 54 curated reports "receipt-verified". Its description, dashboard, report list text, and share text now say 54 curated reports, 42 with an on-chain mint receipt.
- `frontend/index.html` is now the page served at https://mint-guardian.netlify.app: a single self-contained file with the stats dashboard, My Guardian, Verify any mint, the fake-free-mint guide, and Upcoming mints. `frontend/favicon.ico` is the icon that site serves, and `frontend/upcoming.json` is the feed the Upcoming mints section loads.
- The curated list has 54 reports (42 safe with a mint receipt, 11 risky, 1 scam), copied from the live page. Five existing reports (FIND, SNIP, REMNANT, SPEC, ContextGraph) carry the newer receipt and wording shown there.
- The seed test checks that the inline list in `index.html` matches `frontend/src/seed-reports.js`.

## [0.1.0] - 2026-12-14

### Added

- Foundry tests for `MintGuardian`, `MockAgentId`, and the deployment guards.
- Node tests for report merging, evidence-link labels, the wallet write gate, and the shape of the 40 curated reports.
- GitHub Actions workflow that builds, tests, and checks mainnet runtime bytecode against `contracts/MintGuardian.sol`.
- Deploy scripts that refuse to put `MockAgentId` on BSC mainnet or to point a mainnet `MintGuardian` at any other registry.
- Issue templates, a pull request template, and maintainer docs: contributing, security, code of conduct, and this changelog.

### Changed

- README describes the deployed contract, the curated list, and a dated on-chain read, and drops an unverifiable review-count claim that this repository does not contain.
- The page merges a curated write-up into an on-chain card only when the verdicts agree.
- Evidence links are labelled as BscScan only when the host is `bscscan.com`.
- Account and chain changes keep or clear the wallet signer, and submit/endorse stay disabled until the wallet is on BSC and a live Agent ID check has succeeded.
- Curated reports live in `frontend/src/seed-reports.js`. Publish the whole `frontend` directory.

### Fixed

- A conflicting on-chain verdict no longer uses the curated seed text as its reason.
- An `https` evidence URL outside BscScan is no longer captioned as a BscScan link.
- Switching accounts left the page looking connected while submit and endorse had no signer.

**Mint Guardian 0.1.0** is the first tagged snapshot of the Agent ID-gated registry for BSC free mints.

- `MintGuardian` is on BSC mainnet at `0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2`. This tag records the source that matches that runtime bytecode under solc 0.8.19 and optimizer 200. It does not upgrade the contract.
- The static page lists 40 curated reports (30 safe with a mint receipt, 9 risky, 1 scam) and reads the on-chain registry. Writes require an Agent ID. Reads are public.
- The repository has Foundry tests, Node tests, CI, deployment guards, and the maintainer docs above.

Known limits, including empty on-chain evidence, unbounded strings, a single pause owner, and a trusted registry address, are in [SECURITY.md](SECURITY.md). Closing those contract gaps means a new deployment and a new address.
