/* Pure helpers for the Mint Guardian page.
 * No DOM and no network. The browser gets a global `MintGuardianLib`;
 * Node tests require() this file.
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) {
    module.exports = api;
  } else {
    root.MintGuardianLib = api;
  }
})(typeof globalThis !== "undefined" ? globalThis : this, function () {
  var BSC_CHAIN_ID = 56;
  var TX_HASH = /^0x[0-9a-fA-F]{64}$/;
  var ADDRESS = /^0x[0-9a-fA-F]{40}$/;

  function isValidAddress(value) {
    return ADDRESS.test(String(value || "").trim());
  }

  function isTxHash(value) {
    return TX_HASH.test(String(value || "").trim());
  }

  function verdictName(code) {
    var n = Number(code);
    if (n === 0) return "safe";
    if (n === 1) return "risky";
    if (n === 2) return "scam";
    return "unknown";
  }

  function shortAddr(value) {
    if (!value) return "";
    var text = String(value);
    return text.slice(0, 6) + "…" + text.slice(-4);
  }

  function isBareUrl(value) {
    return /^https?:\/\/\S+$/.test(String(value || "").trim());
  }

  function isLottery(report) {
    return /lottery ticket/i.test((report && report.reason) || "");
  }

  function txHashFromEvidence(value) {
    var match = String(value || "").match(/bscscan\.com\/tx\/(0x[0-9a-fA-F]{64})/);
    return match ? match[1] : null;
  }

  function balanceIsPositive(value) {
    if (typeof value === "bigint") return value > 0n;
    if (typeof value === "number") return isFinite(value) && value > 0;
    if (typeof value === "string" && value) {
      try {
        return BigInt(value) > 0n;
      } catch (err) {
        return false;
      }
    }
    return false;
  }

  function formatBalance(value) {
    if (typeof value === "bigint") return value.toString();
    if (value == null || value === "") return "0";
    return String(value);
  }

  function verdictsMatch(seed, chain) {
    if (seed.verdictCode != null && chain.verdictCode != null && seed.verdictCode !== "" && chain.verdictCode !== "") {
      return Number(seed.verdictCode) === Number(chain.verdictCode);
    }
    return seed.verdict === chain.verdict;
  }

  function sameHash(left, right) {
    if (!left || !right) return false;
    return String(left).toLowerCase() === String(right).toLowerCase();
  }

  /* Fold curated seed rows into on-chain reports that name the same contract.
   * Matching verdicts keep the seed write-up. A different on-chain verdict
   * does not inherit that write-up. Distinct on-chain reports stay distinct.
   * Seed rows with no contract address are never matched.
   */
  function mergeReports(seedReports, registryReports) {
    var seedByContract = {};
    var i;
    var report;
    var key;
    for (i = 0; i < seedReports.length; i++) {
      report = seedReports[i];
      if (report.mintContract) seedByContract[String(report.mintContract).toLowerCase()] = report;
    }

    var usedSeed = {};
    var out = [];
    for (i = 0; i < registryReports.length; i++) {
      report = registryReports[i];
      key = report.mintContract ? String(report.mintContract).toLowerCase() : null;
      var seed = key ? seedByContract[key] : null;
      if (!seed) {
        out.push(report);
        continue;
      }
      usedSeed[key] = true;
      if (verdictsMatch(seed, report)) {
        var chainTx = seed.txHash && report.txHash && !sameHash(report.txHash, seed.txHash) ? report.txHash : null;
        out.push({
          id: report.id,
          mintContract: report.mintContract,
          name: seed.name || report.name,
          verdict: report.verdict,
          verdictCode: report.verdictCode,
          reason: seed.reason,
          txHash: seed.txHash || report.txHash || null,
          txHashIsCurated: !!seed.txHash,
          chainTxHash: chainTx,
          evidenceUrl: report.evidenceUrl || null,
          reporter: report.reporter,
          endorsements: report.endorsements,
          mintedAt: seed.mintedAt || report.mintedAt,
          source: "registry",
          seedConflict: false
        });
      } else {
        out.push({
          id: report.id,
          mintContract: report.mintContract,
          name: report.name || seed.name,
          verdict: report.verdict,
          verdictCode: report.verdictCode,
          reason: report.reason,
          txHash: report.txHash || null,
          txHashIsCurated: false,
          chainTxHash: null,
          evidenceUrl: report.evidenceUrl || null,
          reporter: report.reporter,
          endorsements: report.endorsements,
          mintedAt: report.mintedAt,
          source: "registry",
          seedConflict: true,
          seedVerdict: seed.verdict,
          seedReason: seed.reason
        });
      }
    }

    for (i = 0; i < seedReports.length; i++) {
      report = seedReports[i];
      key = report.mintContract ? String(report.mintContract).toLowerCase() : null;
      if (key && usedSeed[key]) continue;
      out.push(report);
    }
    return out;
  }

  function filterReports(reports, filter, query) {
    var active = filter || "all";
    var q = String(query || "").toLowerCase().trim();
    var out = [];
    for (var i = 0; i < reports.length; i++) {
      var report = reports[i];
      if (active !== "all" && report.verdict !== active) continue;
      if (q) {
        var name = String(report.name || "").toLowerCase();
        var addr = String(report.mintContract || "").toLowerCase();
        if (name.indexOf(q) === -1 && addr.indexOf(q) === -1) continue;
      }
      out.push(report);
    }
    return out;
  }

  function countByVerdict(reports) {
    var counts = { total: reports.length, safe: 0, risky: 0, scam: 0, unknown: 0 };
    for (var i = 0; i < reports.length; i++) {
      var verdict = reports[i].verdict;
      if (Object.prototype.hasOwnProperty.call(counts, verdict) && verdict !== "total") counts[verdict] += 1;
    }
    return counts;
  }

  function writeGate(state) {
    state = state || {};
    if (!state.guardianConfigured) {
      return {
        ok: false,
        code: "unconfigured",
        submitEnabled: false,
        message: "The registry address is not configured in this build, so submissions are off."
      };
    }
    if (!state.address || !state.signerPresent) {
      return {
        ok: false,
        code: "disconnected",
        submitEnabled: false,
        message: "Registry is live. Connect a BSC wallet holding an Agent ID to submit."
      };
    }
    if (state.chainId != null && Number(state.chainId) !== BSC_CHAIN_ID) {
      return {
        ok: false,
        code: "wrong-chain",
        submitEnabled: false,
        message: "Switch your wallet to BNB Smart Chain (chain 56) before submitting or endorsing."
      };
    }
    if (state.isHolder === true) {
      return {
        ok: true,
        code: "ready",
        submitEnabled: true,
        message: "You hold an Agent ID. Your report will be written to the MintGuardian contract on BSC."
      };
    }
    if (state.isHolder === false) {
      return {
        ok: false,
        code: "not-holder",
        submitEnabled: false,
        message: "This wallet does not hold an Agent ID. Only holders can submit reports."
      };
    }
    return {
      ok: false,
      code: "holder-unknown",
      submitEnabled: false,
      message: "Submit stays off until a live Agent ID check succeeds for this wallet."
    };
  }

  function isoFromUnix(seconds) {
    var n = Number(seconds);
    if (!isFinite(n)) return null;
    var date = new Date(n * 1000);
    if (isNaN(date.getTime())) return null;
    return date.toISOString();
  }

  function chainReportFromRpc(id, raw) {
    raw = raw || {};
    var evidence = String(raw.evidenceURI || "").trim();
    var verdictCode = Number(raw.verdict);
    var endorsements = Number(raw.endorsements);
    return {
      id: id,
      mintContract: raw.mintContract,
      name: raw.name,
      verdict: verdictName(verdictCode),
      verdictCode: verdictCode,
      reason: evidence,
      evidenceUrl: isBareUrl(evidence) ? evidence : null,
      reporter: raw.reporter,
      endorsements: isFinite(endorsements) ? endorsements : 0,
      mintedAt: isoFromUnix(raw.createdAt),
      txHash: txHashFromEvidence(evidence),
      source: "registry"
    };
  }

  function hostnameOf(href) {
    var match = String(href).match(/^https?:\/\/([^\/?#]+)/i);
    return match ? match[1].toLowerCase() : "";
  }

  function isBscScanHost(host) {
    return host === "bscscan.com" || host.slice(-12) === ".bscscan.com";
  }

  function labelForUrl(href) {
    if (!isBareUrl(href)) return "External evidence link";
    var host = hostnameOf(href);
    if (!isBscScanHost(host)) return "External evidence link";
    if (/\/tx\/0x[0-9a-fA-F]{64}/.test(href)) return "Transaction on BscScan";
    if (/\/address\/0x[0-9a-fA-F]{40}/.test(href)) return "Address on BscScan";
    return "View on BscScan";
  }

  function evidenceLinks(report) {
    var links = [];
    var seen = {};
    function add(label, href) {
      if (!href || !isBareUrl(href)) return;
      var key = href.toLowerCase();
      if (seen[key]) return;
      seen[key] = true;
      links.push({ label: label, href: href });
    }

    if (isTxHash(report.txHash)) {
      var curated = report.source === "seed" || report.txHashIsCurated;
      add(
        curated ? "Curated mint receipt on BscScan" : "Transaction on BscScan",
        "https://bscscan.com/tx/" + String(report.txHash).trim()
      );
    }
    if (isTxHash(report.chainTxHash)) {
      add(
        "Transaction recorded in the registry",
        "https://bscscan.com/tx/" + String(report.chainTxHash).trim()
      );
    }
    if (report.evidenceUrl) add(labelForUrl(report.evidenceUrl), String(report.evidenceUrl).trim());
    return links;
  }

  return {
    BSC_CHAIN_ID: BSC_CHAIN_ID,
    isValidAddress: isValidAddress,
    isTxHash: isTxHash,
    verdictName: verdictName,
    shortAddr: shortAddr,
    isBareUrl: isBareUrl,
    isLottery: isLottery,
    txHashFromEvidence: txHashFromEvidence,
    balanceIsPositive: balanceIsPositive,
    formatBalance: formatBalance,
    mergeReports: mergeReports,
    filterReports: filterReports,
    countByVerdict: countByVerdict,
    writeGate: writeGate,
    chainReportFromRpc: chainReportFromRpc,
    evidenceLinks: evidenceLinks,
    labelForUrl: labelForUrl
  };
});
