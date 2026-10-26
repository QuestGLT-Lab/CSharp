// SPDX-License-Identifier: MIT
pragma solidity ^0.8.20;

/// @title Token Vesting example
/// @notice Learning and assessment example only. Do not deploy this contract to production.
/// @dev Candidates do not compile or deploy this file during the timed C# assessment.
contract TokenVesting {
    address public beneficiary;
    uint256 public allocation;
    uint256 public claimed;

    error BeneficiaryRequired();
    error AllocationRequired();
    error NotBeneficiary();
    error AmountRequired();
    error ExceedsClaimable(uint256 requested, uint256 available);

    constructor(address beneficiary_, uint256 allocation_) {
        if (beneficiary_ == address(0)) revert BeneficiaryRequired();
        if (allocation_ == 0) revert AllocationRequired();

        beneficiary = beneficiary_;
        allocation = allocation_;
    }

    function claimable() public view returns (uint256) {
        return allocation - claimed;
    }

    function claim(uint256 amount) external {
        if (msg.sender != beneficiary) revert NotBeneficiary();
        if (amount == 0) revert AmountRequired();

        uint256 available = claimable();
        if (amount > available) revert ExceedsClaimable(amount, available);

        claimed += amount;
    }
}
