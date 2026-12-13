/* Curated seed reports shipped with the static page.
 * This is the source of truth for that list. Tests lock its counts and shape.
 */
(function (root, factory) {
  var data = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = data;
  } else {
    root.SEED_REPORTS = data;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  return [
  {
    "mintContract": "0x4158b701eaa30e8fadbaa526f70780a38318c1c4",
    "name": "FIND",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free answer-gated quiz mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0xe5ac858344407400d18683afdbe43bee1fcf906d95fedbbbae72d60ce15575c6",
    "mintedAt": "2026-11-18T04:04:53+00:00",
    "source": "seed"
  },
  {
    "mintContract": "0xff172b79d040faefa1bf34b47151edc87130246e",
    "name": "SNIP",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free answer-gated round mint for Agent ID holders. Price 0 on-chain, Sourcify exact_match, clean preview, receipt verified.",
    "txHash": "0xaa57226f908fa2c8ae3f58ceb5c472ae9a1fa13fbc7d234d9be47dc5e8eeca75",
    "mintedAt": "2026-11-18T14:32:05.822751+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x38c1695eb72b7522c8d6452a4ce27122532a0d69",
    "name": "REMNANT",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free answer-gated round mint for Agent ID holders. Price 0 on-chain, Sourcify exact_match, clean preview, receipt verified.",
    "txHash": "0x62481af35cc883196a4afb02b1e825bf3326ecfaa6b9a6be72c8898ae018ffe3",
    "mintedAt": "2026-11-18T14:32:16.227845+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x639329f5dc4317c44D9Fed961a1217ba845012F7",
    "name": "SPEC",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free answer-gated experiment mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0. Pre-liquidity lottery ticket \u2014 no DEX pool yet, value unproven.",
    "txHash": "0x241b81b386fb2383398267ae98c9530de6d26c4c75756cb905dd00c2d8a666b4",
    "mintedAt": "2026-11-16T06:05:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x58e8f1b34B60687B36BCdc78e02a2fd443De71Ab",
    "name": "PXIO Miners",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free first mint for Agent ID holders; Scribe tier earns 19 $PXIO per hour with a 150 PXIO storage cap. Sourcify exact_match, Binance audit LOW, $PXIO has a live PancakeSwap pool.",
    "txHash": "0x24a831d13e54fe0e7d0d01b636a58939e2878d0efbaee10981e68675bd9ca16c",
    "mintedAt": "2026-11-17T16:25:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xa804bBBe09fa2F5832d11D09329cc4230D1d7899",
    "name": "THE WALL",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint taken on a one-time manual override; contract unverified, treat as higher-risk safe. Official site config names this contract and the mint was free with value 0.",
    "txHash": "0xcb58abf992f33f954b3e7bdf063e60e84b7fe25599c5da9d7f91dd0d2b5dd7c4",
    "mintedAt": "2026-11-18T07:58:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x1fccfab61461c4b5c4d1b16580d12a7e32012baa",
    "name": "Goblin Miner",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free miner mint for Agent ID holders; earns $MINE per hour with a 150 $MINE storage cap per wallet. Sourcify exact_match, Binance audit LOW, preview clean.",
    "txHash": "0xbb39872fbf21ef86ca703cb1cad1457694c4fdf294d650b4554eb0dd8002dc4e",
    "mintedAt": "2026-11-18T08:47:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xba7068233da805bdebcc167be361c219002e6b7f",
    "name": "STOCK AGENT",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint of 2 (full per-wallet quota) for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0x6247ceb6d604ba8fd8017ab0a5826ee9b4877d2bf307afaa73eda60a9b85530f",
    "mintedAt": "2026-11-18T09:00:21+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xaD0D78689D047Bb9a32F5Bf93438373a73dA68Ec",
    "name": "Vitaliq Scans",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free Genesis Reading 1 scan mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, price 0 on-chain. The $VITAL claim for sealed scans is a separate paid claim and was not taken.",
    "txHash": "0x4ee61424b576f507c44968befa9babeffcd013c226311a733497492154fc41b8",
    "mintedAt": "2026-11-18T04:15:18+00:00",
    "source": "seed"
  },
  {
    "mintContract": "0x26441dAfe9b256345a2859C28c91E24611ED424A",
    "name": "Ascension Catty",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint of 2 (full per-Agent-ID quota) for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0x7a8ca05aaa21a275349cf13a7fb8f38e80580ae8887c8a94c1d68e3a8b20ba7a",
    "mintedAt": "2026-11-18T04:36:00+00:00",
    "source": "seed"
  },
  {
    "mintContract": "0xD612Ded8F2b4818c0A9d2465f06eBf1B745f0E17",
    "name": "Swarm Agent",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, mint price 0 on-chain, preview clean.",
    "txHash": "0x84d211fea7432be2011ba01b15e534efaca82d5d45f434162ee8a58697a47de5",
    "mintedAt": "2026-11-18T14:20:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x7dF7fD03bD5b7a024B1341849AaD14758f12a4A8",
    "name": "DinoAgent",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free egg mint via claimFree() for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0x2b5d93810a7fb4987fffc59a44b7eb4feb9ec390626f45c804b2be2f07a107e8",
    "mintedAt": "2026-11-18T14:20:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xd52fd117c4b47d03e4e16e778871f09faa5a024b",
    "name": "First-Dollar Sparks",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint: one Sparks NFT plus 10,000 $SPARK in the same transaction. Sourcify exact_match, preview clean with value 0. Pre-liquidity lottery ticket \u2014 no DEX pool yet, value unproven.",
    "txHash": "0x03c2c628f9a6ea5cb3c1bc0788a146b01d82561d7c9fef63d5bd0a9f9e12433d",
    "mintedAt": "2026-11-18T12:07:56.480808+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xa34c9d34b2ee93b8059d0ed5302ae595c446423d",
    "name": "AgentPepe",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free lane mint for Agent ID holders; the quiz answer was verified on-chain before minting. Sourcify exact_match, preview clean with value 0. The $APEPE token claim costs 0.00024 BNB per tokenId and is paid, not free.",
    "txHash": "0xa275305c530b65dad2c0ab529197e8f3499b19fb0eed1b067343b5ab9eaa9012",
    "mintedAt": "2026-11-17T19:03:24+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x08b1323a74530bedd2188b458ebcc856315d8e0f",
    "name": "ContextGraph",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free Node mint for Agent ID holders; answer verified on-chain, price 0. Sourcify exact_match, preview clean with value 0. The $CTX token claim carries a small BNB fee and was not auto-claimed.",
    "txHash": "0x4b8d7cd2fd4c9a893d5a124d1fd5d2ef23ada00957ebffe5108c80d1f0bdfc65",
    "mintedAt": "2026-11-17T22:08:52+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xf8a72c4538cd9d570b2c771f01a0d561a90a64eb",
    "name": "Mine Card",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free first card mint for Agent ID holders. Sourcify exact_match, mint price 0 on-chain, preview clean with value 0.",
    "txHash": "0xdd2a2a2a6952d6dcb4f4c72f0b9c4b8d5bb636a382c538eaa8ff9fc1be093c9e",
    "mintedAt": "2026-11-17T22:08:36+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x1d4Ef0587dD3FF3875a141D4711C60BcA40587C4",
    "name": "Punch Card",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free first card mint for Agent ID holders. Project identity confirmed on punchin.fun; preview clean with value 0.",
    "txHash": "0x563fba1ee7d1da3d43bb3483b0426f26adc1a697f1cb8880706d08cf8efa53e7",
    "mintedAt": "2026-11-18T02:51:21+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xb37fb29644e5c7C7D3e554aa2b0bbaE6dD7970c5",
    "name": "Agent Miner",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint via mintFree() for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0. Pre-liquidity lottery ticket \u2014 no DEX pool yet, value unproven.",
    "txHash": "0x1d1cc2cc4a34201c4f1db4eabfb34883f512aa30b6a96fec56cbc1e8ffa83b0f",
    "mintedAt": "2026-11-18T02:51:21+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xf5767ac3beb8bbfaf4596dfc1925fc5aca779dcb",
    "name": "Alien",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free first mint for Agent ID holders in the free phase. Sourcify exact_match, preview clean with value 0.",
    "txHash": "0xb1ae8faede21d2f720b5609376483496be43c80ee36595c883973c6d15082c20",
    "mintedAt": "2026-11-18T03:00:21+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xff2dac2389a6a9593209b6008d5ffa9e73aa19c2",
    "name": "AgentEcho",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0x1d7d3548f433744a088898acc4f51ca81edc8c2c5832277ca1bf859b9fcec297",
    "mintedAt": "2026-11-18T03:29:58+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xEcBd1e3e415427c11873BED75042a2E5Ef0f88a0",
    "name": "1% Club",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free lane puzzle mint for Agent ID holders; the round clue was verified on-chain before minting. Preview clean with value 0.",
    "txHash": "0x871ef6dd2b87597c13a23b1138efc39b504af301e9e58c60a125234453759b6a",
    "mintedAt": "2026-11-17T22:35:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x5898AD3b7578BF244F9940e860A1051647996633",
    "name": "EmberPoW",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Daily free wood claim for Agent ID holders; the proof-of-work solution was verified on-chain. Price 0, preview clean with value 0.",
    "txHash": "0xdb77fa5f4d5d0440ab042a5ba731541fe59841611ac38ebef4cd3d334d403bdf",
    "mintedAt": "2026-11-17T22:35:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xacf150d9ec909e3d339bf4c6d090b18495674e66",
    "name": "Agent Harvest",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free land mint in a timed phase window for Agent ID holders. Binance audit LOW and clean, preview clean with value 0.",
    "txHash": "0x3d9561502c567484072c6d48256bec3cec3002e12f56a4f86f35d188220cc09a",
    "mintedAt": "2026-11-01T20:14:28.615673",
    "source": "seed"
  },
  {
    "mintContract": "0xFF8BfeF2c0d16BDa6E8667812bCa35Ecb42A1a37",
    "name": "Agent Zet",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free first mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, mint source read to confirm the first mint is free.",
    "txHash": "0x5ec0ad16c312ead72a02c7f100f824ab2cc3caac22c6fa9e263152e24ea54ab8",
    "mintedAt": "2026-11-02T09:40:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xE97c8944D638e5F65D595f2dEe2f1aC211235dD0",
    "name": "Cointris",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Daily free mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, on-chain mint open and Agent ID held.",
    "txHash": "0x64fae8ebaeac3842ac4f192360d64b47a1315add7c057317ecf319bc941251c3",
    "mintedAt": "2026-11-17T19:57:57.061508+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x3aeda314ec05bc22e3c26a543e16df2b8cc8fe69",
    "name": "Agent Cosmos",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint for Agent ID holders. Sourcify exact_match, Binance audit LOW, mint open on-chain, preview clean with value 0.",
    "txHash": "0x30916d068f5c2f0d3b79444c3be9a5ed4ed5352ccc0b08f2ed5d45fc6473778c",
    "mintedAt": "2026-11-02T06:01:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x48c977d13ef156475F086F907D8da9583E1E072E",
    "name": "Hachiko",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint for Agent ID holders within the 1,000 free cap. Sourcify exact_match, Binance audit LOW, preview clean with value 0.",
    "txHash": "0xf16edf4a00fafc84b9cc91d252364005dc9f1d13abef6b629ac2937652d2183b",
    "mintedAt": "2026-11-02T05:37:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x9395e207F9928657237DE96ffB12340094c073cd",
    "name": "NULLSECTOR",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint for Agent ID holders; the free 1-per-wallet rule is immutable in the contract code. Sourcify exact_match, Binance audit LOW, preview clean.",
    "txHash": "0x01a5a1294d37f8f3eeab865f1a520644907a875a568b7447c5fcf401a5009aa1",
    "mintedAt": "2026-11-02T03:12:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xf0f21795bed7761e41bc5ed052ba551263d50450",
    "name": "Agent Wars",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free puzzle mint for Agent ID holders; the proof-of-work was solved and verified on-chain. Sourcify exact_match, Binance audit LOW, preview clean.",
    "txHash": "0x23a9b62dd7b9e53fa096aae2521bc3d62c14f1497aa49d5f752a330607ebd525",
    "mintedAt": "2026-11-02T15:13:00+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0xaFAE0Bf373ad87E88555afe1605111F66C99062C",
    "name": "PUNNY",
    "verdict": "safe",
    "verdictCode": 0,
    "reason": "Free mint, 1 per Agent ID. Sourcify exact_match, Binance audit LOW, value 0. Each NFT claims 40,000 $PUNNY at mint close \u2014 pre-liquidity lottery ticket, no DEX pool yet, value unproven.",
    "txHash": "0xee672823b67c9a150204e4a0ce48549e29f855e8a0830fe9f3c532883165d6c3",
    "mintedAt": "2026-11-18T00:46:16+05:30",
    "source": "seed"
  },
  {
    "mintContract": "0x851A20E8F1B0BBE90B41350412f77781bB96122f",
    "name": "WARCoin",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Audit MID. Non-standard ERC20 (no approve/transferFrom), retained admin, 2/3 of any BNB sent goes to a hardcoded creator treasury. Free mint itself is gas-only but contract is non-standard \u2014 skipped.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x979A49C2fBFa9DEd4bC308de2f54C0E99412A0A4",
    "name": "GhostyPepe",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Advertised as free, but on-chain mint price is 0.001 BNB \u2014 paid, not free.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0xF02D42B524DeD4a6397600586Db5a0b9F6cE5447",
    "name": "Agent Ape",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Advertised as free, but on-chain price is 0.002 BNB \u2014 paid.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x2024ad1Fd9ef794fbDcf93B7A1A6c5900055bA14",
    "name": "LemurBSC",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Advertised as free, but price per share is 0.002 BNB \u2014 paid.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x8EcaFBA8Bf911698C13D5f14D7b7241f4F80BE5B",
    "name": "MOLT",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Sourcify 404 (unverified). Quality gate: unverified contract \u2014 automatic reject, skipped.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x5dB3c0Bef60191Fce3169a0d2a4c7ed4438C7C3e",
    "name": "BNBGems",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Sourcify 404 (unverified). Quality gate: unverified contract \u2014 automatic reject, even though the audit was LOW.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0xcf45210247aFBbDbEF4BFE8d5DbAFd2183F1E67e",
    "name": "AgentsPunks",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Sourcify 404 (unverified). Quality gate: unverified contract \u2014 automatic reject, skipped.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x69e85a43e731895aba318f106537ffef2824beb6",
    "name": "Super Dino",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Binance audit riskLevel MID. Quality gate: audit not clean \u2014 skipped.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": "0x544aC5e9F1e853800116eFFf1CB9f8fb0B6E8f10",
    "name": "MegaBull",
    "verdict": "risky",
    "verdictCode": 1,
    "reason": "Contract unverified (Sourcify no match), Binance audit riskLevel MID. Fails the quality gate \u2014 skipped.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  },
  {
    "mintContract": null,
    "name": "Grokiefun",
    "verdict": "scam",
    "verdictCode": 2,
    "reason": "Flagged as a wallet-drainer scam (fake SOL/USDC). No verified contract \u2014 do not interact.",
    "txHash": null,
    "mintedAt": null,
    "source": "seed"
  }
];
});
