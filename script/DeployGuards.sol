// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

/// @title DeployGuards
/// @notice Pure checks for the deployment scripts. This is not part of the
///         on-chain MintGuardian bytecode. The canonical Agent ID registry
///         exists only on BSC mainnet; MockAgentId must never be deployed there,
///         and a mainnet MintGuardian must point at the canonical registry.
library DeployGuards {
    address internal constant CANONICAL_AGENT_ID = 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F;
    uint256 internal constant BSC_MAINNET = 56;

    error ZeroRegistry();
    error UnexpectedMainnetRegistry();
    error MockOnMainnet();

    function canonicalAgentId() external pure returns (address) {
        return CANONICAL_AGENT_ID;
    }

    /// @dev `registry` is the ERC-721 MintGuardian will trust for holder checks.
    function checkMintGuardian(uint256 chainId, address registry) external pure {
        if (registry == address(0)) revert ZeroRegistry();
        if (chainId == BSC_MAINNET && registry != CANONICAL_AGENT_ID) revert UnexpectedMainnetRegistry();
    }

    function checkMockAgentId(uint256 chainId) external pure {
        if (chainId == BSC_MAINNET) revert MockOnMainnet();
    }
}
