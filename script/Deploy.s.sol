// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import {Script, console2} from "forge-std/Script.sol";
import {MintGuardian} from "../contracts/MintGuardian.sol";
import {DeployGuards} from "./DeployGuards.sol";

/// @notice Deploy MintGuardian.
/// @dev The private key never lives in this file. Pass it with forge's
///      `--private-key`, `--account` / keystore, or `ETH_PRIVATE_KEY`.
///      Set `AGENT_ID_REGISTRY` in the environment.
///      On BSC mainnet (chain 56) the registry must be the canonical Agent ID
///      ERC-721. A different registry is rejected before broadcast.
contract DeployMintGuardian is Script {
    function run() external returns (MintGuardian guardian) {
        address registry = vm.envAddress("AGENT_ID_REGISTRY");
        DeployGuards.checkMintGuardian(block.chainid, registry);

        vm.startBroadcast();
        guardian = new MintGuardian(registry);
        vm.stopBroadcast();

        console2.log("MintGuardian", address(guardian));
        console2.log("agentIdRegistry", registry);
    }
}
