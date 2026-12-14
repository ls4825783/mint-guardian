const test = require("node:test");
const assert = require("node:assert/strict");
const lib = require("../src/registry.js");

const SEED_ADDR = "0x4158b701eaa30e8fadbaa526f70780a38318c1c4";
const OTHER = "0x1111111111111111111111111111111111111111";
const REPORTER = "0x2222222222222222222222222222222222222222";
const TX_A = "0x" + "ab".repeat(32);
const TX_B = "0x" + "cd".repeat(32);

function seed(overrides) {
  return Object.assign({
    mintContract: SEED_ADDR,
    name: "FIND",
    verdict: "safe",
    verdictCode: 0,
    reason: "Free mint. Sourcify exact match. Pre-liquidity lottery ticket.",
    txHash: TX_A,
    mintedAt: "2026-11-18T04:04:53+00:00",
    source: "seed"
  }, overrides);
}

function chain(overrides) {
  return Object.assign({
    id: 0,
    mintContract: SEED_ADDR,
    name: "FIND on chain",
    verdict: "safe",
    verdictCode: 0,
    reason: "https://bscscan.com/tx/" + TX_A,
    evidenceUrl: "https://bscscan.com/tx/" + TX_A,
    reporter: REPORTER,
    endorsements: 2,
    mintedAt: "2026-11-20T00:00:00.000Z",
    txHash: TX_A,
    source: "registry"
  }, overrides);
}

test("address and verdict helpers", () => {
  assert.equal(lib.isValidAddress(SEED_ADDR), true);
  assert.equal(lib.isValidAddress("0x" + "ab".repeat(20)), true);
  assert.equal(lib.isValidAddress("0x1234"), false);
  assert.equal(lib.isValidAddress("4158b701eaa30e8fadbaa526f70780a38318c1c4"), false);
  assert.equal(lib.isValidAddress(""), false);
  assert.equal(lib.verdictName(0), "safe");
  assert.equal(lib.verdictName(1), "risky");
  assert.equal(lib.verdictName(2), "scam");
  assert.equal(lib.verdictName(3), "unknown");
  assert.equal(lib.verdictName("nope"), "unknown");
  assert.equal(lib.shortAddr(SEED_ADDR), "0x4158…c1c4");
  assert.equal(lib.shortAddr(""), "");
});

test("balance checks do not treat a huge balance as zero", () => {
  assert.equal(lib.balanceIsPositive(0n), false);
  assert.equal(lib.balanceIsPositive(1n), true);
  assert.equal(lib.balanceIsPositive(10n ** 30n), true);
  assert.equal(lib.balanceIsPositive(0), false);
  assert.equal(lib.balanceIsPositive(2), true);
  assert.equal(lib.balanceIsPositive("0x0"), false);
  assert.equal(lib.balanceIsPositive("0x10"), true);
  assert.equal(lib.balanceIsPositive("not-hex"), false);
  assert.equal(lib.formatBalance(10n ** 30n), "1000000000000000000000000000000");
  assert.equal(lib.formatBalance(null), "0");
});

test("matching verdicts keep the seed write-up and chain metadata", () => {
  const merged = lib.mergeReports([seed()], [chain()]);
  assert.equal(merged.length, 1);
  assert.equal(merged[0].source, "registry");
  assert.equal(merged[0].name, "FIND");
  assert.equal(merged[0].reason, seed().reason);
  assert.equal(merged[0].endorsements, 2);
  assert.equal(merged[0].reporter, REPORTER);
  assert.equal(merged[0].seedConflict, false);
  assert.equal(merged[0].txHashIsCurated, true);
  assert.equal(merged[0].chainTxHash, null);
});

test("address matching ignores checksum case", () => {
  const merged = lib.mergeReports(
    [seed({ mintContract: SEED_ADDR.toUpperCase().replace("0X", "0x") })],
    [chain({ mintContract: SEED_ADDR.toLowerCase() })]
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].source, "registry");
});

test("a conflicting on-chain verdict does not inherit the seed write-up", () => {
  const merged = lib.mergeReports(
    [seed()],
    [chain({
      verdict: "scam",
      verdictCode: 2,
      name: "FIND drainer",
      reason: "https://evil.example/evidence",
      evidenceUrl: "https://evil.example/evidence",
      txHash: null
    })]
  );
  assert.equal(merged.length, 1);
  assert.equal(merged[0].verdict, "scam");
  assert.equal(merged[0].name, "FIND drainer");
  assert.equal(merged[0].reason, "https://evil.example/evidence");
  assert.equal(merged[0].seedConflict, true);
  assert.equal(merged[0].seedVerdict, "safe");
  assert.equal(merged[0].seedReason.includes("Sourcify"), true);
  const labels = lib.evidenceLinks(merged[0]).map((link) => link.label);
  assert.equal(labels.includes("External evidence link"), true);
  assert.equal(labels.some((label) => /bscscan/i.test(label)), false);
});

test("distinct on-chain reports stay distinct and the seed row is not repeated", () => {
  const merged = lib.mergeReports(
    [seed(), seed({ mintContract: null, name: "Grokiefun", verdict: "scam", verdictCode: 2, txHash: null })],
    [chain({ id: 0 }), chain({ id: 1, reporter: "0x3333333333333333333333333333333333333333", endorsements: 0 })]
  );
  assert.equal(merged.length, 3);
  assert.equal(merged.filter((row) => row.name === "FIND").length, 2);
  assert.equal(merged[2].name, "Grokiefun");
  assert.equal(merged[2].source, "seed");
});

test("an on-chain report with no seed partner is kept", () => {
  const merged = lib.mergeReports(
    [seed()],
    [chain({ id: 7, mintContract: OTHER, name: "AgentGate Pass", txHash: TX_B, evidenceUrl: "https://bscscan.com/tx/" + TX_B, reason: "https://bscscan.com/tx/" + TX_B })]
  );
  assert.equal(merged.length, 2);
  assert.equal(merged[0].name, "AgentGate Pass");
  assert.equal(merged[1].name, "FIND");
});

test("different transactions are both linked when verdicts agree", () => {
  const merged = lib.mergeReports([seed()], [chain({ txHash: TX_B, evidenceUrl: "https://bscscan.com/tx/" + TX_B, reason: "https://bscscan.com/tx/" + TX_B })]);
  assert.equal(merged[0].txHash, TX_A);
  assert.equal(merged[0].chainTxHash, TX_B);
  const links = lib.evidenceLinks(merged[0]);
  assert.equal(links.length, 2);
  assert.match(links[0].label, /Curated mint receipt/);
  assert.match(links[1].label, /recorded in the registry/);
  assert.equal(links[0].href, "https://bscscan.com/tx/" + TX_A);
  assert.equal(links[1].href, "https://bscscan.com/tx/" + TX_B);
});

test("evidence links do not call a non-BscScan URL BscScan, and ignore javascript URLs", () => {
  const external = lib.evidenceLinks({ source: "registry", evidenceUrl: "https://evil.example/phish" });
  assert.equal(external.length, 1);
  assert.equal(external[0].label, "External evidence link");
  assert.equal(external[0].href, "https://evil.example/phish");

  const script = lib.evidenceLinks({ source: "registry", evidenceUrl: "javascript:alert(1)" });
  assert.equal(script.length, 0);

  const address = lib.evidenceLinks({
    source: "registry",
    evidenceUrl: "https://bscscan.com/address/" + SEED_ADDR
  });
  assert.equal(address[0].label, "Address on BscScan");

  const dup = lib.evidenceLinks({
    source: "seed",
    txHash: TX_A,
    evidenceUrl: "https://bscscan.com/tx/" + TX_A
  });
  assert.equal(dup.length, 1);
});

test("filter and counts", () => {
  const rows = [
    seed(),
    seed({ name: "WARCoin", verdict: "risky", verdictCode: 1, mintContract: OTHER, txHash: null, reason: "paid" }),
    { name: "Mystery", verdict: "unknown", mintContract: null, reason: "" }
  ];
  assert.deepEqual(lib.countByVerdict(rows), { total: 3, safe: 1, risky: 1, scam: 0, unknown: 1 });
  assert.equal(lib.filterReports(rows, "risky", "").length, 1);
  assert.equal(lib.filterReports(rows, "all", "war").length, 1);
  assert.equal(lib.filterReports(rows, "all", OTHER.slice(0, 8)).length, 1);
  assert.equal(lib.filterReports(rows, "safe", "war").length, 0);
  assert.equal(lib.isLottery(seed()), true);
  assert.equal(lib.isLottery(rows[1]), false);
});

test("write gate", () => {
  assert.equal(lib.writeGate({}).code, "unconfigured");
  assert.equal(lib.writeGate({ guardianConfigured: true }).code, "disconnected");
  assert.equal(lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: false,
    chainId: 56,
    isHolder: true
  }).code, "disconnected");
  assert.equal(lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: true,
    chainId: 1,
    isHolder: true
  }).code, "wrong-chain");
  assert.equal(lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: true,
    chainId: "0x1",
    isHolder: true
  }).code, "wrong-chain");
  assert.equal(lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: true,
    chainId: 56,
    isHolder: false
  }).code, "not-holder");
  assert.equal(lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: true,
    chainId: 56,
    isHolder: null
  }).code, "holder-unknown");
  const ready = lib.writeGate({
    guardianConfigured: true,
    address: REPORTER,
    signerPresent: true,
    chainId: null,
    isHolder: true
  });
  assert.equal(ready.ok, true);
  assert.equal(ready.submitEnabled, true);
  assert.equal(lib.BSC_CHAIN_ID, 56);
});

test("chain report decoding", () => {
  const report = lib.chainReportFromRpc(4, {
    mintContract: SEED_ADDR,
    name: "PXIO Miners",
    verdict: 0,
    evidenceURI: "https://bscscan.com/tx/" + TX_A,
    reporter: REPORTER,
    endorsements: 0n,
    createdAt: 1700000000n
  });
  assert.equal(report.id, 4);
  assert.equal(report.verdict, "safe");
  assert.equal(report.txHash, TX_A);
  assert.equal(report.evidenceUrl, "https://bscscan.com/tx/" + TX_A);
  assert.equal(report.endorsements, 0);
  assert.equal(report.mintedAt, "2023-11-14T22:13:20.000Z");
  assert.equal(report.source, "registry");

  const broken = lib.chainReportFromRpc(1, { verdict: 9, createdAt: "nope", endorsements: "x" });
  assert.equal(broken.verdict, "unknown");
  assert.equal(broken.mintedAt, null);
  assert.equal(broken.endorsements, 0);
  assert.equal(lib.txHashFromEvidence("see https://bscscan.com/tx/" + TX_B + " please"), TX_B);
  assert.equal(lib.txHashFromEvidence("no tx here"), null);
});
