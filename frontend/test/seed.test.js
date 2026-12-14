const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");
const lib = require("../src/registry.js");
const SEED = require("../src/seed-reports.js");

test("curated seed has a stable, internally consistent shape", () => {
  assert.equal(SEED.length, 40);
  const counts = lib.countByVerdict(SEED);
  assert.deepEqual(
    { total: counts.total, safe: counts.safe, risky: counts.risky, scam: counts.scam },
    { total: 40, safe: 30, risky: 9, scam: 1 }
  );

  const names = new Set();
  const contracts = new Set();
  let overrides = 0;
  for (const report of SEED) {
    assert.equal(report.source, "seed");
    assert.equal(["safe", "risky", "scam"][report.verdictCode], report.verdict);
    assert.equal(names.has(report.name), false);
    names.add(report.name);
    if (report.verdict === "safe") {
      assert.equal(lib.isTxHash(report.txHash), true, report.name);
    } else {
      assert.equal(report.txHash, null, report.name);
    }
    if (report.mintContract == null) {
      assert.equal(report.name, "Grokiefun");
      assert.equal(report.verdict, "scam");
    } else {
      assert.equal(lib.isValidAddress(report.mintContract), true, report.name);
      const key = report.mintContract.toLowerCase();
      assert.equal(contracts.has(key), false, report.name);
      contracts.add(key);
    }
    if (/manual override/i.test(report.reason)) overrides += 1;
    assert.equal(typeof report.reason, "string");
    assert.ok(report.reason.length > 20, report.name);
  }
  assert.equal(contracts.size, 39);
  assert.equal(overrides, 1);
});

test("the page placeholders match the curated counts", () => {
  const html = fs.readFileSync(path.join(__dirname, "../index.html"), "utf8");
  const counts = lib.countByVerdict(SEED);
  assert.match(html, new RegExp('id="statTotal">' + counts.total + "<"));
  assert.match(html, new RegExp('id="statSafe">' + counts.safe + "<"));
  assert.match(html, new RegExp('id="statRisky">' + counts.risky + "<"));
  assert.match(html, new RegExp('id="statScam">' + counts.scam + "<"));
  assert.match(html, /1 flagged override/);
  assert.match(html, /src="src\/seed-reports.js"/);
  assert.match(html, /src="src\/registry.js"/);
  assert.match(html, /src="src\/app.js"/);
  assert.equal(html.includes("var SEED_REPORTS"), false);
  assert.equal(html.includes("40 receipt-verified"), false);
  assert.match(html, /id="registryReadError"/);
  assert.match(html, /0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2/);
  assert.match(html, /0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F/);
});

test("published addresses agree across the page, the app, and the deploy guard", () => {
  const root = path.join(__dirname, "../..");
  const html = fs.readFileSync(path.join(root, "frontend/index.html"), "utf8");
  const app = fs.readFileSync(path.join(root, "frontend/src/app.js"), "utf8");
  const guards = fs.readFileSync(path.join(root, "script/DeployGuards.sol"), "utf8");
  const readme = fs.readFileSync(path.join(root, "README.md"), "utf8");
  const canonical = "0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F";
  const registry = "0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2";
  for (const text of [html, app, guards, readme]) {
    assert.equal(text.includes(canonical), true);
  }
  for (const text of [html, app, readme]) {
    assert.equal(text.includes(registry), true);
  }
  assert.equal(readme.includes("7,500"), false);
  assert.equal(readme.includes("7500"), false);
  assert.match(readme, /CONTRIBUTING\.md/);
  assert.match(readme, /SECURITY\.md/);
  assert.match(readme, /CHANGELOG\.md/);
  assert.match(readme, /CODE_OF_CONDUCT\.md/);
});
