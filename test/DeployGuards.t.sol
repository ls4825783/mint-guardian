// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import {Test} from "forge-std/Test.sol";
import {DeployGuards} from "../script/DeployGuards.sol";

contract DeployGuardsTest is Test {
    address internal constant CANONICAL = 0x60B9262456dE011F7d15a54CdD8c48bAaa8B022F;

    function test_CanonicalAddressMatchesTheKnownRegistry() public pure {
        assertEq(DeployGuards.canonicalAgentId(), CANONICAL);
    }

    function test_MainnetRequiresTheCanonicalRegistry() public {
        vm.expectRevert(DeployGuards.UnexpectedMainnetRegistry.selector);
        DeployGuards.checkMintGuardian(56, address(0x1234));

        DeployGuards.checkMintGuardian(56, CANONICAL);
    }

    function test_OtherChainsMayUseAnotherRegistry() public pure {
        DeployGuards.checkMintGuardian(97, address(0x1234));
        DeployGuards.checkMintGuardian(31337, address(0x1234));
    }

    function test_ZeroRegistryIsRejected() public {
        vm.expectRevert(DeployGuards.ZeroRegistry.selector);
        DeployGuards.checkMintGuardian(97, address(0));
    }

    function test_MockIsBlockedOnlyOnMainnet() public {
        vm.expectRevert(DeployGuards.MockOnMainnet.selector);
        DeployGuards.checkMockAgentId(56);

        DeployGuards.checkMockAgentId(97);
        DeployGuards.checkMockAgentId(31337);
    }
}
