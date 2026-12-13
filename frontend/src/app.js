"use strict";
/* DOM wiring for the static dApp. Rules for merging, filtering, and the
 * write gate live in registry.js so they can be tested without a browser.
 */
if (typeof MintGuardianLib !== "object" || typeof SEED_REPORTS === "undefined") {
  throw new Error("Mint Guardian failed to load src/registry.js or src/seed-reports.js");
}

var MINT_GUARDIAN_ADDRESS = "0xEF4318fB3fDc9de236E8Fdc9C1Bdd2AA67e272F2";
var AGENT_ID_ADDRESS = "0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F";
var BSC_RPC_URL = "https://bsc-dataseed.binance.org";
var BSC_CHAIN_ID = MintGuardianLib.BSC_CHAIN_ID;

var isValidAddress = MintGuardianLib.isValidAddress;
var shortAddr = MintGuardianLib.shortAddr;
var isLottery = MintGuardianLib.isLottery;

var AGENT_ID_ABI = ["function balanceOf(address owner) view returns (uint256)"];
var MINT_GUARDIAN_ABI = [
  {"inputs": [{"internalType": "address", "name": "_agentIdRegistry", "type": "address"}], "stateMutability": "nonpayable", "type": "constructor"},
  {"inputs": [], "name": "AlreadyEndorsed", "type": "error"},
  {"inputs": [], "name": "AlreadyReported", "type": "error"},
  {"inputs": [], "name": "EmptyName", "type": "error"},
  {"inputs": [], "name": "InvalidVerdict", "type": "error"},
  {"inputs": [], "name": "NotAgentHolder", "type": "error"},
  {"inputs": [], "name": "NotOwner", "type": "error"},
  {"inputs": [], "name": "PausedContract", "type": "error"},
  {"inputs": [], "name": "ReportNotFound", "type": "error"},
  {"inputs": [], "name": "SelfEndorse", "type": "error"},
  {"inputs": [], "name": "ZeroAddress", "type": "error"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "uint256", "name": "reportId", "type": "uint256"}, {"indexed": true, "internalType": "address", "name": "endorser", "type": "address"}], "name": "Endorsed", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "address", "name": "previousOwner", "type": "address"}, {"indexed": true, "internalType": "address", "name": "newOwner", "type": "address"}], "name": "OwnershipTransferred", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "address", "name": "by", "type": "address"}], "name": "Paused", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "uint256", "name": "reportId", "type": "uint256"}, {"indexed": true, "internalType": "address", "name": "mintContract", "type": "address"}, {"indexed": true, "internalType": "address", "name": "reporter", "type": "address"}, {"indexed": false, "internalType": "enum MintGuardian.Verdict", "name": "verdict", "type": "uint8"}], "name": "ReportSubmitted", "type": "event"},
  {"anonymous": false, "inputs": [{"indexed": true, "internalType": "address", "name": "by", "type": "address"}], "name": "Unpaused", "type": "event"},
  {"inputs": [], "name": "agentIdRegistry", "outputs": [{"internalType": "address", "name": "", "type": "address"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "uint256", "name": "reportId", "type": "uint256"}], "name": "endorse", "outputs": [], "stateMutability": "nonpayable", "type": "function"},
  {"inputs": [{"internalType": "uint256", "name": "reportId", "type": "uint256"}], "name": "getReport", "outputs": [{"components": [{"internalType": "address", "name": "mintContract", "type": "address"}, {"internalType": "string", "name": "name", "type": "string"}, {"internalType": "enum MintGuardian.Verdict", "name": "verdict", "type": "uint8"}, {"internalType": "string", "name": "evidenceURI", "type": "string"}, {"internalType": "address", "name": "reporter", "type": "address"}, {"internalType": "uint256", "name": "createdAt", "type": "uint256"}, {"internalType": "uint256", "name": "endorsements", "type": "uint256"}], "internalType": "struct MintGuardian.Report", "name": "", "type": "tuple"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "uint256", "name": "reportId", "type": "uint256"}, {"internalType": "address", "name": "endorser", "type": "address"}], "name": "hasEndorsed", "outputs": [{"internalType": "bool", "name": "", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "reporter", "type": "address"}, {"internalType": "address", "name": "mintContract", "type": "address"}], "name": "hasReported", "outputs": [{"internalType": "bool", "name": "", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "account", "type": "address"}], "name": "isAgentHolder", "outputs": [{"internalType": "bool", "name": "", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [], "name": "owner", "outputs": [{"internalType": "address", "name": "", "type": "address"}], "stateMutability": "view", "type": "function"},
  {"inputs": [], "name": "pause", "outputs": [], "stateMutability": "nonpayable", "type": "function"},
  {"inputs": [], "name": "paused", "outputs": [{"internalType": "bool", "name": "", "type": "bool"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "mintContract", "type": "address"}], "name": "reportsByMint", "outputs": [{"internalType": "uint256[]", "name": "", "type": "uint256[]"}], "stateMutability": "view", "type": "function"},
  {"inputs": [], "name": "reportsCount", "outputs": [{"internalType": "uint256", "name": "", "type": "uint256"}], "stateMutability": "view", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "mintContract", "type": "address"}, {"internalType": "string", "name": "name", "type": "string"}, {"internalType": "uint8", "name": "verdict", "type": "uint8"}, {"internalType": "string", "name": "evidenceURI", "type": "string"}], "name": "submitReport", "outputs": [{"internalType": "uint256", "name": "reportId", "type": "uint256"}], "stateMutability": "nonpayable", "type": "function"},
  {"inputs": [{"internalType": "address", "name": "newOwner", "type": "address"}], "name": "transferOwnership", "outputs": [], "stateMutability": "nonpayable", "type": "function"},
  {"inputs": [], "name": "unpause", "outputs": [], "stateMutability": "nonpayable", "type": "function"}
];

var readProvider = null;
var wallet = { address: null, signer: null, isHolder: null, chainId: null };
var registryReports = [];
var registryReadError = false;
var activeFilter = "all";
var submitting = false;

function $(id) { return document.getElementById(id); }
function fmtDate(iso) {
  if (!iso) return null;
  var d = new Date(iso);
  if (isNaN(d.getTime())) return null;
  return d.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
}
function esc(s) {
  return String(s == null ? "" : s).replace(/[&<>"']/g, function (c) {
    return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
  });
}
function getReadProvider() {
  if (readProvider) return readProvider;
  if (window.ethers) {
    readProvider = new ethers.JsonRpcProvider(BSC_RPC_URL);
    return readProvider;
  }
  return null;
}

function rpcCall(method, params) {
  return fetch(BSC_RPC_URL, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ jsonrpc: "2.0", id: 1, method: method, params: params })
  })
    .then(function (r) { return r.json(); })
    .then(function (j) {
      if (j.error) throw new Error(j.error.message || "RPC error");
      return j.result;
    });
}
function balanceOfViaRpc(address) {
  var data = "0x70a08231" + "000000000000000000000000" + address.slice(2).toLowerCase();
  return rpcCall("eth_call", [{ to: AGENT_ID_ADDRESS, data: data }, "latest"]).then(function (hex) {
    return BigInt(hex);
  });
}
function balanceOf(address) {
  var p = getReadProvider();
  if (p) {
    var c = new ethers.Contract(AGENT_ID_ADDRESS, AGENT_ID_ABI, p);
    return c.balanceOf(address);
  }
  return balanceOfViaRpc(address);
}

function pingRpc() {
  var done = function (block) {
    $("rpcDot").className = "dot live";
    $("rpcStatus").textContent = "BSC RPC live · block #" + Number(block).toLocaleString("en-IN");
  };
  var fail = function () {
    $("rpcDot").className = "dot err";
    $("rpcStatus").textContent = "BSC RPC unreachable — checks will retry on demand";
  };
  var p = getReadProvider();
  if (p) {
    p.getBlockNumber().then(done).catch(function () {
      rpcCall("eth_blockNumber", []).then(function (h) { done(parseInt(h, 16)); }).catch(fail);
    });
  } else {
    rpcCall("eth_blockNumber", []).then(function (h) { done(parseInt(h, 16)); }).catch(fail);
  }
}

function renderCheckLoading(addr) {
  var el = $("checkResult");
  el.className = "result show not";
  el.innerHTML = "<b class='big'>Checking BSC…</b><p style='margin:6px 0 0'>Reading <span class='mono'>balanceOf</span> for <span class='mono'>" + esc(addr) + "</span> from the public RPC.</p>";
}
function checkAgentId(addr) {
  addr = (addr || "").trim();
  if (!isValidAddress(addr)) {
    var bad = $("checkResult");
    bad.className = "result show error";
    bad.innerHTML = "<b class='big'>That is not a valid BSC address.</b><p style='margin:6px 0 0'>Paste a full 0x address (42 characters) and try again.</p>";
    return Promise.resolve(null);
  }
  if (wallet.address && wallet.address.toLowerCase() === addr.toLowerCase()) {
    wallet.isHolder = null;
    updateWalletPill();
    updateSubmitGate();
  }
  renderCheckLoading(addr);
  return balanceOf(addr).then(function (raw) {
    var holder = MintGuardianLib.balanceIsPositive(raw);
    var shown = MintGuardianLib.formatBalance(raw);
    var el = $("checkResult");
    el.className = "result show " + (holder ? "holder" : "not");
    el.innerHTML =
      "<b class='big'>" + (holder ? "Agent ID holder" : "No Agent ID found") + "</b>" +
      "<dl class='kv'>" +
      "<dt>Address</dt><dd class='mono'>" + esc(addr) + "</dd>" +
      "<dt>Agent ID balance</dt><dd>" + esc(shown) + " (live from BSC, block-checked just now)</dd>" +
      "<dt>Can submit / endorse</dt><dd>" + (holder ? "Yes. This wallet passes the holder gate on the live MintGuardian registry." : "No. Submitting and endorsing are gated to Agent ID holders.") + "</dd>" +
      "<dt>Agent ID contract</dt><dd><a href='https://bscscan.com/address/" + AGENT_ID_ADDRESS + "' target='_blank' rel='noopener'>View Agent ID on BscScan</a></dd>" +
      "</dl>";
    if (wallet.address && wallet.address.toLowerCase() === addr.toLowerCase()) {
      wallet.isHolder = holder;
      updateWalletPill();
      updateSubmitGate();
    }
    return holder;
  }).catch(function (err) {
    var el = $("checkResult");
    el.className = "result show error";
    el.innerHTML = "<b class='big'>The live check failed.</b><p style='margin:6px 0 0'>The BSC public RPC did not answer (" + esc(err && err.message ? err.message : "network error") + "). Check your connection and try again. No result has been guessed or cached.</p>";
    return null;
  });
}

function currentGate() {
  return MintGuardianLib.writeGate({
    guardianConfigured: isValidAddress(MINT_GUARDIAN_ADDRESS),
    address: wallet.address,
    signerPresent: !!wallet.signer,
    chainId: wallet.chainId,
    isHolder: wallet.isHolder
  });
}
function updateWalletPill() {
  var pill = $("walletPill");
  if (!wallet.address) {
    pill.textContent = "No wallet connected";
    return;
  }
  var net = wallet.chainId != null && Number(wallet.chainId) !== BSC_CHAIN_ID ? " · wrong network" : "";
  var id = wallet.isHolder === true ? " · Agent ID holder" : wallet.isHolder === false ? " · no Agent ID" : "";
  pill.textContent = shortAddr(wallet.address) + id + net;
}
function updateSubmitGate() {
  var gate = currentGate();
  $("submitBtn").disabled = submitting || !gate.submitEnabled;
  $("submitGateNote").textContent = gate.message;
}
function readChainId() {
  return window.ethereum.request({ method: "eth_chainId" }).then(function (hex) {
    return parseInt(hex, 16);
  });
}
function bindSigner() {
  if (!window.ethereum || !window.ethers) return Promise.resolve();
  var provider = new ethers.BrowserProvider(window.ethereum);
  return provider.getSigner().then(function (signer) {
    return Promise.all([signer.getAddress(), readChainId()]).then(function (pair) {
      wallet.address = pair[0];
      wallet.signer = signer;
      wallet.chainId = pair[1];
      wallet.isHolder = null;
      $("connectBtn").textContent = "Connected · " + shortAddr(pair[0]);
      $("checkAddress").value = pair[0];
      updateWalletPill();
      updateSubmitGate();
      return checkAgentId(pair[0]);
    });
  });
}
function connectWallet() {
  if (!window.ethereum) {
    alertInPage("No wallet found in this browser. Install MetaMask or use the Binance Wallet browser, then try again. All reads on this page still work without one.");
    return;
  }
  if (!window.ethers) {
    alertInPage("The ethers library has not loaded yet. Check your connection and reload the page.");
    return;
  }
  window.ethereum.request({ method: "eth_requestAccounts" }).then(function (accounts) {
    if (!accounts || !accounts.length) return null;
    return window.ethereum.request({ method: "eth_chainId" });
  }).then(function (chainId) {
    if (chainId == null) return null;
    if (parseInt(chainId, 16) === BSC_CHAIN_ID) return null;
    return window.ethereum.request({ method: "wallet_switchEthereumChain", params: [{ chainId: "0x38" }] }).catch(function () {
      return null;
    });
  }).then(function () {
    return bindSigner();
  }).then(function () {
    if (isValidAddress(MINT_GUARDIAN_ADDRESS)) loadRegistryReports();
  }).catch(function (err) {
    alertInPage("Wallet connection was rejected or failed" + (err && err.message ? ": " + err.message : "."));
  });
}
function alertInPage(msg) {
  var el = $("checkResult");
  el.className = "result show error";
  el.innerHTML = "<b class='big'>Heads up</b><p style='margin:6px 0 0'>" + esc(msg) + "</p>";
  el.scrollIntoView({ behavior: "smooth", block: "center" });
}
if (window.ethereum && window.ethereum.on) {
  window.ethereum.on("accountsChanged", function (accounts) {
    if (accounts && accounts.length) {
      wallet.isHolder = null;
      wallet.signer = null;
      updateSubmitGate();
      bindSigner();
    } else {
      wallet = { address: null, signer: null, isHolder: null, chainId: null };
      $("connectBtn").textContent = "Connect wallet";
      updateWalletPill();
      updateSubmitGate();
    }
  });
  window.ethereum.on("chainChanged", function (hex) {
    wallet.chainId = parseInt(hex, 16);
    wallet.signer = null;
    updateWalletPill();
    updateSubmitGate();
    if (wallet.address) bindSigner();
  });
}

function guardianContract(signerOrProvider) {
  var p = getReadProvider();
  if (!p && !signerOrProvider) return null;
  return new ethers.Contract(MINT_GUARDIAN_ADDRESS, MINT_GUARDIAN_ABI, signerOrProvider || p);
}
function loadRegistryReports() {
  if (!isValidAddress(MINT_GUARDIAN_ADDRESS) || !window.ethers) return;
  var c = guardianContract();
  if (!c) return;
  c.reportsCount().then(function (count) {
    var n = Number(count);
    var jobs = [];
    for (var i = 0; i < n; i++) {
      (function (id) {
        jobs.push(c.getReport(id).then(function (r) {
          return MintGuardianLib.chainReportFromRpc(id, {
            evidenceURI: r.evidenceURI,
            mintContract: r.mintContract,
            name: r.name,
            verdict: r.verdict,
            reporter: r.reporter,
            endorsements: r.endorsements,
            createdAt: r.createdAt
          });
        }));
      })(i);
    }
    return Promise.all(jobs);
  }).then(function (list) {
    if (!list) return;
    registryReports = list;
    registryReadError = false;
    renderReports();
  }).catch(function () {
    registryReadError = true;
    renderReports();
  });
}
function initRegistry() {
  var deployed = isValidAddress(MINT_GUARDIAN_ADDRESS);
  if (deployed) {
    $("registryNotice").classList.add("live");
    $("registryNoticeText").innerHTML = "MintGuardian is live on BSC mainnet at <a class='mono' href='https://bscscan.com/address/" + MINT_GUARDIAN_ADDRESS + "' target='_blank' rel='noopener'>" + MINT_GUARDIAN_ADDRESS + "</a>. On-chain reports are read from the contract and shown with the curated seed history. Deploy tx: <a class='mono' href='https://bscscan.com/tx/0x0974b1a88a0a5a707dc90e89a7b38ae3d083ed9bf96d12b495787d5125b8ac81' target='_blank' rel='noopener'>0x0974b1…b8ac81</a>. The runtime bytecode matches the source in this repository under solc 0.8.19 (optimizer 200), aside from the constructor argument and the metadata hash. <a href='https://bscscan.com/address/" + MINT_GUARDIAN_ADDRESS + "#code' target='_blank' rel='noopener'>Source on BscScan</a>.";
    $("footerGuardian").textContent = MINT_GUARDIAN_ADDRESS;
    loadRegistryReports();
  } else {
    $("registryNoticeText").textContent = "Registry address is not configured in this build. Showing curated seed data only.";
  }
  updateSubmitGate();
}

function allReports() {
  return MintGuardianLib.mergeReports(SEED_REPORTS, registryReports);
}
function evidenceHtml(report) {
  var links = MintGuardianLib.evidenceLinks(report);
  if (!links.length) {
    return report.verdict === "safe" ? "" : "<div>No mint taken. This one was skipped, so there is no receipt.</div>";
  }
  return links.map(function (link) {
    return "<div><a href='" + esc(link.href) + "' target='_blank' rel='noopener noreferrer'>" + esc(link.label) + " ↗</a></div>";
  }).join("");
}
function reportCard(r) {
  var isSeed = r.source !== "registry";
  var date = fmtDate(r.mintedAt);
  var reasonText = (r.reason || "").trim();
  if (MintGuardianLib.isBareUrl(reasonText)) reasonText = "";
  if (!reasonText) reasonText = "Recorded in the on-chain MintGuardian registry. Open the evidence link below to verify this verdict on BscScan.";
  var contract = r.mintContract
    ? "<div>Contract: <a class='mono' href='https://bscscan.com/address/" + esc(r.mintContract) + "' target='_blank' rel='noopener'>" + esc(r.mintContract) + "</a></div>"
    : "<div>Contract: none verified. That is the point of the warning.</div>";
  var conflict = r.seedConflict
    ? "<div>Curated seed listed this project as " + esc(r.seedVerdict) + ". This card follows the on-chain verdict, so the seed write-up is not used as the reason.</div>"
    : "";
  var endorseBtn = isSeed
    ? "<button class='btn small' type='button' disabled>Endorse</button>"
    : "<button class='btn small' type='button' data-endorse-id='" + Number(r.id) + "'>Endorse (" + (r.endorsements || 0) + ")</button>";
  var endorseNote = isSeed
    ? "<span class='endorse-note'>Seed entries are not themselves endorsable. Endorsements apply to on-chain reports.</span>"
    : "<span class='endorse-note'>Requires a connected BSC wallet holding an Agent ID.</span>";
  return "<article class='report'>" +
    "<div class='report-top'><h3>" + esc(r.name) + "</h3><div class='badges'>" +
    "<span class='badge " + esc(r.verdict) + "'>" + esc(r.verdict) + "</span>" +
    (isSeed ? "<span class='badge seed'>Curated seed</span>" : "<span class='badge registry'>On-chain registry</span>") +
    (isLottery(r) ? "<span class='badge lottery'>Lottery ticket · pre-liquidity</span>" : "") +
    "</div></div>" +
    "<p class='reason'>" + esc(reasonText) + "</p>" +
    "<div class='meta'>" + contract + evidenceHtml(r) + conflict + (date ? "<div>Recorded: " + esc(date) + "</div>" : "") +
    (r.reporter ? "<div>Reporter: <a class='mono' href='https://bscscan.com/address/" + esc(r.reporter) + "' target='_blank' rel='noopener'>" + esc(shortAddr(r.reporter)) + "</a></div>" : "") +
    "</div>" +
    "<div class='report-foot'>" + endorseBtn + endorseNote + "</div>" +
    "</article>";
}
function renderReports() {
  var list = MintGuardianLib.filterReports(allReports(), activeFilter, $("searchInput").value);
  $("reportsList").innerHTML = list.map(reportCard).join("");
  $("reportsEmpty").hidden = list.length > 0;
  var totalReports = allReports();
  var onChainCount = totalReports.filter(function (x) { return x.source === "registry"; }).length;
  var summary;
  if (registryReadError) {
    summary = "Showing " + list.length + " of " + totalReports.length + " reports. The live registry read failed, so this list is the curated seed until a read succeeds.";
  } else if (registryReports.length) {
    summary = "Showing " + list.length + " of " + totalReports.length + " reports (" + onChainCount + " tied to the live registry, including curated write-ups merged when the verdict agrees).";
  } else {
    summary = "Showing " + list.length + " of " + totalReports.length + " reports from the curated seed. No on-chain reports have been read yet. The registry is at " + shortAddr(MINT_GUARDIAN_ADDRESS) + ".";
  }
  $("resultCount").textContent = summary;
  var errEl = $("registryReadError");
  if (errEl) errEl.hidden = !registryReadError;
  updateStats();
  var btns = document.querySelectorAll("[data-endorse-id]");
  for (var i = 0; i < btns.length; i++) {
    btns[i].addEventListener("click", function () {
      endorseReport(Number(this.getAttribute("data-endorse-id")));
    });
  }
}
function updateStats() {
  var counts = MintGuardianLib.countByVerdict(allReports());
  $("statTotal").textContent = counts.total;
  $("statSafe").textContent = counts.safe;
  $("statRisky").textContent = counts.risky;
  $("statScam").textContent = counts.scam;
}

function setSubmitStatus(msg) {
  var s = $("submitStatus");
  s.textContent = msg;
  s.className = "status-msg show";
}
function submitReport(e) {
  e.preventDefault();
  if (submitting) return;
  var gate = currentGate();
  if (!gate.ok) {
    setSubmitStatus(gate.message);
    return;
  }
  var mint = $("fContract").value.trim();
  var name = $("fName").value.trim();
  var verdict = Number($("fVerdict").value);
  var evidence = $("fEvidence").value.trim();
  if (!isValidAddress(mint)) {
    setSubmitStatus("Enter a valid mint contract address.");
    return;
  }
  if (!name) {
    setSubmitStatus("Give the project a name.");
    return;
  }
  if (!evidence) {
    setSubmitStatus("Add evidence: a BscScan link and the reason for your verdict.");
    return;
  }
  submitting = true;
  updateSubmitGate();
  setSubmitStatus("Sending to MintGuardian on BSC. Confirm in your wallet.");
  var c = guardianContract(wallet.signer);
  c.submitReport(mint, name, verdict, evidence).then(function (tx) {
    setSubmitStatus("Transaction sent: " + tx.hash + ". Waiting for confirmation.");
    return tx.wait();
  }).then(function () {
    setSubmitStatus("Report recorded on-chain. Reloading the registry.");
    $("submitForm").reset();
    loadRegistryReports();
  }).catch(function (err) {
    setSubmitStatus("Submission failed" + (err && err.shortMessage ? ": " + err.shortMessage : err && err.message ? ": " + err.message : "."));
  }).then(function () {
    submitting = false;
    updateSubmitGate();
  });
}
function endorseReport(id) {
  if (!isFinite(id)) return;
  var gate = currentGate();
  if (!gate.ok) {
    alertInPage(gate.message);
    return;
  }
  var c = guardianContract(wallet.signer);
  c.endorse(id).then(function (tx) { return tx.wait(); }).then(function () {
    loadRegistryReports();
  }).catch(function (err) {
    alertInPage("Endorse failed" + (err && err.shortMessage ? ": " + err.shortMessage : "."));
  });
}

$("connectBtn").addEventListener("click", connectWallet);
$("checkBtn").addEventListener("click", function () { checkAgentId($("checkAddress").value); });
$("checkAddress").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    e.preventDefault();
    checkAgentId(this.value);
  }
});
$("submitForm").addEventListener("submit", submitReport);
$("searchInput").addEventListener("input", renderReports);
var chips = document.querySelectorAll("[data-filter]");
for (var i = 0; i < chips.length; i++) {
  chips[i].addEventListener("click", function () {
    activeFilter = this.getAttribute("data-filter");
    for (var j = 0; j < chips.length; j++) chips[j].setAttribute("aria-pressed", chips[j] === this ? "true" : "false");
    renderReports();
  });
}
pingRpc();
initRegistry();
renderReports();
