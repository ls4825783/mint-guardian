# Security

Mint Guardian stores opinions about other people's contracts and gates writes on an NFT balance. A bug here can block reports, let a non-holder write, or show a verdict next to evidence that does not support it.

## Reporting a vulnerability

Email the maintainer at ls4825783@gmail.com. That address is the one on this repository's commits. Use a different published contact if the maintainer has posted one since.

Please include the contract or file, the version or commit, and a way to reproduce the issue. Give the maintainer a chance to respond before you write about it in public. A public GitHub issue is the wrong place for an unfixed vulnerability.

There is no bug bounty. You will get a credit in the changelog if you want one.

## What is in scope

- `contracts/MintGuardian.sol` and `contracts/MockAgentId.sol`
- `script/Deploy.s.sol`, `script/DeployMock.s.sol`, and `script/DeployGuards.sol`
- The frontend write path (connect, chain check, submit, endorse) and the way evidence links are labelled
- A deployment of MintGuardian that uses the canonical Agent ID registry

## What is out of scope

- The Agent ID ERC-721 at `0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F`. This repository does not maintain it.
- Whether a particular Safe / Risky / Scam opinion is correct. Disagree by filing or endorsing a report, and bring evidence.
- Social-engineering of the owner key. The owner address is public. The key is not in this repository.

## Supported deployments

The deployment this repository documents is the BSC mainnet contract at `0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2`. Other deployments are the operator's responsibility. The contract is not upgradeable. A fix in git does not change that address.

## Known limitations of the deployed contract

These are properties of the source in `contracts/MintGuardian.sol`. Tests lock several of them in so a change is deliberate.

1. **The registry address is a trust root.** `onlyAgentHolder` calls `balanceOf` on the constructor argument before `submitReport` or `endorse` writes its duplicate-check flag. The canonical deployment sets that address once, to the Agent ID ERC-721, and nothing can change it. A MintGuardian pointed at some other contract is trusting that contract's `balanceOf`, including any callback it makes. Deploy with `script/Deploy.s.sol`, which rejects a non-canonical registry on BSC mainnet. A later version should use a reentrancy guard. Shipping that guard here without a new deployment would make this file diverge from the bytecode at the address above, so this tree does not pretend the guard is live.

2. **Evidence can be empty, and names are not trimmed.** `submitReport` rejects an empty name and a verdict above 2. It accepts `""` as evidence and a name that is only spaces. The web form requires evidence and a non-empty name. A direct call does not.

3. **No length cap.** `name` and `evidenceURI` are unbounded strings. A holder can write a very large report. Readers pay the cost of loading it.

4. **Reports are permanent.** There is no edit, retract, or dispute method. A second holder can file a different verdict on the same mint. The page keeps those as separate cards.

5. **One owner can pause writes.** `pause` and `unpause` are owner-only. Reads stay open while paused. Ownership transfer is a single transaction, with no accept step. The owner of the documented deployment is `0xDAee9eF06d9f51254DDdcd592eF53A3BF1836383`.

6. **A verdict is a report, not a guarantee.** "Safe" means the reporter said the checks they describe passed at that time.

## Known limitations of the frontend

- Evidence URIs are chosen by the reporter. The page will link an `https` URL that is not on BscScan, and it labels that link "External evidence link". Treat it as untrusted content.
- Reads use the public BSC endpoint `https://bsc-dataseed.binance.org`. Writes use the connected wallet. The ethers library is loaded from jsDelivr (`ethers@6.13.2`). A failure of either dependency breaks the corresponding feature. The page does not invent a verdict when a read fails.
- The curated list in `frontend/src/seed-reports.js` is the maintainer's write-up. It is merged with chain data only when the contract address matches and the verdict agrees.

## Secrets

Do not open an issue that contains a private key, seed phrase, or API key. If you have already pushed one, rotate it. Nothing in this repository should need a committed secret.
