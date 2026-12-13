// SPDX-License-Identifier: MIT
pragma solidity 0.8.19;

import {Test} from "forge-std/Test.sol";
import {MintGuardian} from "../contracts/MintGuardian.sol";
import {MockAgentId} from "../contracts/MockAgentId.sol";

/// @notice Behavior of the registry as it is deployed. Empty evidence strings
///         and whitespace-only names are accepted on purpose here: that is what
///         the current contract does. A future deployment can tighten those
///         rules and should change these tests in the same patch.
contract MintGuardianTest is Test {
    event ReportSubmitted(
        uint256 indexed reportId, address indexed mintContract, address indexed reporter, MintGuardian.Verdict verdict
    );
    event Endorsed(uint256 indexed reportId, address indexed endorser);

    MockAgentId internal ids;
    MintGuardian internal guardian;

    address internal alice;
    address internal bob;
    address internal carol;

    function setUp() public {
        ids = new MockAgentId();
        guardian = new MintGuardian(address(ids));
        alice = makeAddr("alice");
        bob = makeAddr("bob");
        carol = makeAddr("carol");
        ids.mintTestId(alice);
        ids.mintTestId(bob);
    }

    function test_ConstructorRejectsZeroRegistry() public {
        vm.expectRevert(MintGuardian.ZeroAddress.selector);
        new MintGuardian(address(0));
    }

    function test_StoresRegistryAndDeployerAsOwner() public view {
        assertEq(guardian.agentIdRegistry(), address(ids));
        assertEq(guardian.owner(), address(this));
        assertFalse(guardian.paused());
        assertEq(guardian.reportsCount(), 0);
    }

    function test_HolderGate() public {
        assertTrue(guardian.isAgentHolder(alice));
        assertTrue(guardian.isAgentHolder(bob));
        assertFalse(guardian.isAgentHolder(carol));
        assertEq(ids.balanceOf(alice), 1);

        uint256 second = ids.mintTestId(alice);
        assertEq(ids.balanceOf(alice), 2);
        assertEq(ids.ownerOf(second), alice);
        assertTrue(guardian.isAgentHolder(alice));
    }

    function test_MockRejectsZeroAddress() public {
        vm.expectRevert(bytes("zero address"));
        ids.mintTestId(address(0));
        vm.expectRevert(bytes("zero address"));
        ids.balanceOf(address(0));
    }

    function test_NonHolderCannotSubmitOrEndorse() public {
        address mint = makeAddr("mint");
        vm.prank(alice);
        uint256 id = guardian.submitReport(mint, "FIND", 0, "evidence");

        vm.prank(carol);
        vm.expectRevert(MintGuardian.NotAgentHolder.selector);
        guardian.submitReport(mint, "FIND", 0, "evidence");

        vm.prank(carol);
        vm.expectRevert(MintGuardian.NotAgentHolder.selector);
        guardian.endorse(id);
    }

    function test_SubmitStoresReportAndIndexesByMint() public {
        address mint = makeAddr("mint");
        vm.warp(1_700_000_000);

        vm.expectEmit(true, true, true, true);
        emit ReportSubmitted(0, mint, alice, MintGuardian.Verdict.Safe);
        vm.prank(alice);
        uint256 id = guardian.submitReport(mint, "FIND", 0, "https://bscscan.com/tx/abc");

        assertEq(id, 0);
        assertEq(guardian.reportsCount(), 1);
        assertTrue(guardian.hasReported(alice, mint));
        assertFalse(guardian.hasReported(bob, mint));

        MintGuardian.Report memory report = guardian.getReport(0);
        assertEq(report.mintContract, mint);
        assertEq(report.name, "FIND");
        assertEq(uint8(report.verdict), uint8(MintGuardian.Verdict.Safe));
        assertEq(report.evidenceURI, "https://bscscan.com/tx/abc");
        assertEq(report.reporter, alice);
        assertEq(report.createdAt, 1_700_000_000);
        assertEq(report.endorsements, 0);

        uint256[] memory reportIds = guardian.reportsByMint(mint);
        assertEq(reportIds.length, 1);
        assertEq(reportIds[0], 0);
    }

    function test_AllThreeVerdicts() public {
        for (uint8 verdict = 0; verdict < 3; verdict++) {
            address mint = address(uint160(0x1000 + verdict));
            vm.prank(alice);
            uint256 id = guardian.submitReport(mint, "N", verdict, "e");
            assertEq(uint8(guardian.getReport(id).verdict), verdict);
        }
    }

    function test_RejectsBadInputs() public {
        vm.startPrank(alice);
        vm.expectRevert(MintGuardian.ZeroAddress.selector);
        guardian.submitReport(address(0), "N", 0, "e");

        vm.expectRevert(MintGuardian.EmptyName.selector);
        guardian.submitReport(address(0xBEEF), "", 0, "e");

        vm.expectRevert(MintGuardian.InvalidVerdict.selector);
        guardian.submitReport(address(0xBEEF), "N", 3, "e");
        vm.stopPrank();
    }

    function testFuzz_RejectsVerdictAboveScam(uint8 verdict) public {
        vm.assume(verdict > 2);
        vm.prank(alice);
        vm.expectRevert(MintGuardian.InvalidVerdict.selector);
        guardian.submitReport(address(0xBEEF), "N", verdict, "e");
    }

    function test_EmptyEvidenceAndWhitespaceNameAreCurrentlyAccepted() public {
        vm.prank(alice);
        guardian.submitReport(address(0xBEEF), "   ", 1, "");
        MintGuardian.Report memory report = guardian.getReport(0);
        assertEq(report.name, "   ");
        assertEq(report.evidenceURI, "");
    }

    function test_OneReportPerHolderPerMint() public {
        address mint = makeAddr("mint");
        address other = makeAddr("other");

        vm.startPrank(alice);
        guardian.submitReport(mint, "A", 0, "e");
        vm.expectRevert(MintGuardian.AlreadyReported.selector);
        guardian.submitReport(mint, "A again", 2, "e2");
        guardian.submitReport(other, "B", 2, "e3");
        vm.stopPrank();

        vm.prank(bob);
        guardian.submitReport(mint, "A from bob", 1, "e4");

        assertEq(guardian.reportsCount(), 3);
        uint256[] memory reportIds = guardian.reportsByMint(mint);
        assertEq(reportIds.length, 2);
        assertEq(reportIds[0], 0);
        assertEq(reportIds[1], 2);
        assertEq(guardian.getReport(2).reporter, bob);
        assertEq(uint8(guardian.getReport(2).verdict), uint8(MintGuardian.Verdict.Risky));
    }

    function test_EndorseOncePerHolderAndNotSelf() public {
        address mint = makeAddr("mint");
        vm.prank(alice);
        uint256 id = guardian.submitReport(mint, "FIND", 0, "e");

        vm.expectEmit(true, true, false, true);
        emit Endorsed(id, bob);
        vm.prank(bob);
        guardian.endorse(id);

        assertEq(guardian.getReport(id).endorsements, 1);
        assertTrue(guardian.hasEndorsed(id, bob));
        assertFalse(guardian.hasEndorsed(id, alice));

        vm.prank(bob);
        vm.expectRevert(MintGuardian.AlreadyEndorsed.selector);
        guardian.endorse(id);

        vm.prank(alice);
        vm.expectRevert(MintGuardian.SelfEndorse.selector);
        guardian.endorse(id);
    }

    function test_MissingReport() public {
        vm.expectRevert(MintGuardian.ReportNotFound.selector);
        guardian.getReport(0);

        vm.prank(alice);
        vm.expectRevert(MintGuardian.ReportNotFound.selector);
        guardian.endorse(0);

        assertFalse(guardian.hasEndorsed(0, alice));
    }

    function test_PauseBlocksWritesAndLeavesReads() public {
        address mint = makeAddr("mint");
        vm.prank(alice);
        uint256 id = guardian.submitReport(mint, "FIND", 0, "e");

        vm.prank(alice);
        vm.expectRevert(MintGuardian.NotOwner.selector);
        guardian.pause();

        guardian.pause();
        assertTrue(guardian.paused());

        vm.prank(alice);
        vm.expectRevert(MintGuardian.PausedContract.selector);
        guardian.submitReport(makeAddr("other"), "X", 0, "e");

        vm.prank(bob);
        vm.expectRevert(MintGuardian.PausedContract.selector);
        guardian.endorse(id);

        assertEq(guardian.getReport(id).name, "FIND");
        assertEq(guardian.reportsCount(), 1);

        guardian.unpause();
        assertFalse(guardian.paused());
        vm.prank(bob);
        guardian.endorse(id);
        assertEq(guardian.getReport(id).endorsements, 1);
    }

    function test_TransferOwnership() public {
        address next = makeAddr("next");
        vm.expectRevert(MintGuardian.ZeroAddress.selector);
        guardian.transferOwnership(address(0));

        guardian.transferOwnership(next);
        assertEq(guardian.owner(), next);

        vm.expectRevert(MintGuardian.NotOwner.selector);
        guardian.pause();

        vm.prank(next);
        guardian.pause();
        assertTrue(guardian.paused());
    }
}
