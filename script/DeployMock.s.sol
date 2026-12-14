// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import {Script, console2} from "forge-std/Script.sol";
import {MockAgentId} from "../contracts/MockAgentId.sol";
import {DeployGuards} from "./DeployGuards.sol";

/// @notice Deploy MockAgentId on a test network only.
/// @dev Reverts on BSC mainnet (chain 56) before broadcast. Never point a
///      mainnet MintGuardian at this contract.
contract DeployMockAgentId is Script {
    function run() external returns (MockAgentId mock) {
        DeployGuards.checkMockAgentId(block.chainid);

        vm.startBroadcast();
        mock = new MockAgentId();
        vm.stopBroadcast();

        console2.log("MockAgentId", address(mock));
    }
}
