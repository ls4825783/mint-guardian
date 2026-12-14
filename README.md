# Mint Guardian

[![CI](https://github.com/ls4825783/mint-guardian/actions/workflows/ci.yml/badge.svg)](https://github.com/ls4825783/mint-guardian/actions/workflows/ci.yml)
[![License: MIT](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

Mint Guardian is an on-chain safety registry for free mints on BNB Smart Chain. A wallet can file or endorse a report only when it holds a [Binance Agent ID](https://bscscan.com/address/0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F) (an ERC-721). Anyone can read the reports. The contract takes no payment and does not mint a token of its own.

Free-mint advertisements on BSC often disagree with the contract: the mint is paid, the source is unverified, or an admin can still move funds. This registry is a place for Agent ID holders to attach a Safe, Risky, or Scam verdict and a link to evidence, and for everyone else to read that record before they interact with the mint.

- **Live page:** https://mint-guardian.netlify.app
- **Registry (BSC mainnet):** [`0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2`](https://bscscan.com/address/0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2)
- **Deploy transaction:** [`0x0974b1a88a0a5a707dc90e89a7b38ae3d083ed9bf96d12b495787d5125b8ac81`](https://bscscan.com/tx/0x0974b1a88a0a5a707dc90e89a7b38ae3d083ed9bf96d12b495787d5125b8ac81)
- **Agent ID registry:** [`0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F`](https://bscscan.com/address/0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F)
- **Owner of the deployment above:** `0xDAee9eF06d9f51254DDdcd592eF53A3BF1836383`

## Status

The registry is deployed and unpaused. It is not upgradeable: a change in this repository does not change the bytecode at the address above. CI checks that `contracts/MintGuardian.sol`, compiled with solc 0.8.19 and the optimizer at 200 runs, matches that runtime bytecode once the constructor-filled Agent ID address and the metadata hash are set aside. Both metadata trailers record solc 0.8.19. Source is also published on the [BscScan code tab](https://bscscan.com/address/0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2#code).

The page ships **54 curated reports**: 42 safe verdicts that include a mint receipt, 11 risky, and 1 scam. The deployed page is a single file, `frontend/index.html`, with the list inline; the same list is kept in [`frontend/src/seed-reports.js`](frontend/src/seed-reports.js), and a test checks that the two match. One of the safe reports (THE WALL) is marked in its own text as a manual override of an unverified contract.

On 13 December 2026 a read-only call to `reportsCount()` returned **12**. All 12 were filed by the owner address above, and none had an endorsement. Eleven use a contract that is also in the curated file. One, AgentGate Pass (`0x5b63bd45e61a2e6540548c3509b598b6384206c5`), is only on-chain. Re-read the contract before quoting these figures. The commands are in [Usage](#usage).

The project was built for the Binance Wallet × BNB Chain Agent ID Hackathon (submission deadline 9 December 2026). That deadline has passed. The registry and the page are the part that remains.

The latest release is [`v0.1.0`](https://github.com/ls4825783/mint-guardian/releases/tag/v0.1.0). Its notes are in [CHANGELOG.md](CHANGELOG.md).

## How it works

`MintGuardian` takes the Agent ID registry address in the constructor and stores it as an immutable. A wallet is a holder when `balanceOf(wallet) > 0`.

| Call | Who | What it does |
| --- | --- | --- |
| `submitReport(mint, name, verdict, evidenceURI)` | Holders, while unpaused | One report per holder per mint. Verdict `0` Safe, `1` Risky, `2` Scam. |
| `endorse(reportId)` | Holders, while unpaused | One endorsement per holder per report. The reporter cannot endorse their own report. |
| `reportsCount`, `getReport`, `reportsByMint`, `hasReported`, `hasEndorsed`, `isAgentHolder` | Anyone | Reads. |
| `pause`, `unpause`, `transferOwnership` | Owner | Writes stop while paused. Reads stay open. |

`contracts/MockAgentId.sol` is a tiny ERC-721 used by the tests so the same gate can run without BSC. Do not deploy it on BSC mainnet, and do not point a mainnet MintGuardian at it. `script/Deploy.s.sol` and `script/DeployMock.s.sol` refuse those two mistakes.

The page reads BSC through the public endpoint `https://bsc-dataseed.binance.org`. A check of an address is an `eth_call` and does not ask the wallet to sign. Submit and endorse go through the connected wallet, and only after the page has seen an Agent ID balance and chain id 56.

Curated rows and on-chain rows are merged by contract address:

- Same address and the same verdict: one card, using the curated write-up plus the on-chain reporter and endorsement count.
- Same address and a different verdict: the on-chain report is shown on its own. The curated write-up is not presented as the reason for the new verdict.
- Two on-chain reports about one mint stay as two cards.
- A curated row with no contract address (the scam entry "Grokiefun") is never matched to a chain row.

Evidence links are labelled "BscScan" only when the URL host is `bscscan.com`. Any other `https` URL is labelled as an external evidence link.

## Quick start

Install [Foundry](https://book.getfoundry.sh/getting-started/installation) and Node.js 20 or newer.

```bash
git clone --recurse-submodules https://github.com/ls4825783/mint-guardian.git
cd mint-guardian
forge test
npm test
python3 -m http.server 8080 -d frontend
```

Open `http://127.0.0.1:8080`. Publish the `frontend` directory. The deployed `index.html` is self-contained and does not load `frontend/src/`.

If `lib/forge-std` is missing after a download of the zip archive:

```bash
forge install foundry-rs/forge-std
```

or, from a git clone, `git submodule update --init --recursive`.

## Usage

Read the live registry with [cast](https://book.getfoundry.sh/cast/) (Foundry) and a BSC HTTP endpoint:

```bash
RPC=https://bsc-dataseed.binance.org
REGISTRY=0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2

cast call $REGISTRY "reportsCount()(uint256)" --rpc-url $RPC
cast call $REGISTRY "paused()(bool)" --rpc-url $RPC
cast call $REGISTRY "agentIdRegistry()(address)" --rpc-url $RPC
cast call $REGISTRY "isAgentHolder(address)(bool)" 0xDAee9eF06d9f51254DDdcd592eF53A3BF1836383 --rpc-url $RPC
```

`getReport` returns a struct with two strings, so the ABI decoder wants an extra set of parentheses:

```bash
cast call $REGISTRY \
  "getReport(uint256)((address,string,uint8,string,address,uint256,uint256))" \
  0 --rpc-url $RPC
```

Filing a report is a transaction from a holder wallet. From the page, connect a BSC wallet, pass the Agent ID check, and submit the mint address, a name, a verdict, and an evidence URL. From a script, call `submitReport` on the registry. The contract rejects an empty name, a zero mint address, a verdict above 2, a second report from the same holder on the same mint, a self-endorsement, and a double endorsement. It currently accepts an empty evidence string and a name made only of spaces. The web form requires a non-empty name and evidence. See [SECURITY.md](SECURITY.md) before you depend on that gap.

Deploying a new copy (this does not modify the mainnet address above):

```bash
export AGENT_ID_REGISTRY=0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F
forge script script/Deploy.s.sol \
  --rpc-url "$RPC" \
  --private-key "$PRIVATE_KEY" \
  --broadcast
```

Keep the private key in the environment or a Foundry keystore. Do not write it into a file in this repo. On chain id 56 the script reverts unless `AGENT_ID_REGISTRY` is the canonical Agent ID ERC-721.

## Architecture

```mermaid
flowchart LR
  reader[Anyone]
  holder[Agent ID holder]
  page[Static page]
  guardian[MintGuardian]
  agentId[Agent ID ERC-721]
  reader --> page
  holder --> page
  page -->|eth_call balanceOf and getReport| guardian
  page -->|eth_call balanceOf| agentId
  holder -->|submitReport or endorse| guardian
  guardian -->|balanceOf greater than 0| agentId
```

The page is static files. The chain is the source of record for new reports. The curated file is a starting history the maintainer checked by hand: Sourcify exact match, a low audit risk, and a value-0 preview, with the one named override called out in its own card. Those three gates are described on the page. They are not enforced by the contract. The contract enforces the holder gate, the verdict range, and the one-report / one-endorsement rules.

## Repository layout

```
contracts/MintGuardian.sol     Registry. Source for the mainnet deployment.
contracts/MockAgentId.sol      Test ERC-721. Not for mainnet.
script/                        Deploy scripts and the mainnet/registry guards.
test/                          Foundry tests, plus a snapshot of mainnet runtime code.
frontend/index.html            The page, as deployed: self-contained, with the curated list inline.
frontend/favicon.ico           The site icon.
frontend/upcoming.json         The Upcoming mints feed the page fetches.
frontend/src/seed-reports.js   The 54 curated reports, matching the inline list.
frontend/src/registry.js       Merge, filter, write-gate, and evidence-link rules (tested, not loaded by the page).
frontend/src/app.js            DOM and wallet wiring (not loaded by the page).
frontend/test/                 Node tests for the rules and the curated list.
```

## Roadmap

In the tree now: Foundry and Node tests, CI, deployment guards, and a page that will not present a curated "safe" write-up as the reason for a conflicting on-chain verdict.

Sensible follow-ups, each of which needs a person and, for the contract items, a new deployment:

- Require non-empty evidence, reject whitespace-only names, and cap the length of `name` and `evidenceURI`.
- Add a reentrancy guard and a two-step ownership transfer on that next contract.
- Publish the curated list as a JSON document other tools can fetch without parsing the page.
- Vendor `ethers` (or pin it with subresource integrity) and fall back to a second BSC endpoint.
- Warn before opening an evidence URL that is not on BscScan.

The contract will stay non-upgradeable. A proxy in front of a safety registry would make the record easier to change quietly, which cuts against the point of publishing it.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). [CODE_OF_CONDUCT.md](CODE_OF_CONDUCT.md) applies to issues and pull requests. [SECURITY.md](SECURITY.md) is the place for vulnerabilities, and it lists the limits of the deployed contract.

## License

[MIT](LICENSE). Copyright (c) 2026 ls4825783.
